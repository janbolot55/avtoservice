import { Router, Response, NextFunction } from 'express'
import { PrismaClient } from '@prisma/client'
import { authenticate, authorize } from '../middleware/auth.middleware'
import { sendSuccess, sendPaginated } from '../utils/response'
import { AuthRequest } from '../types'

const prisma = new PrismaClient()
const router = Router()

router.get('/conversations', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.sub
    const role = req.user!.role

    const where =
      role === 'CLIENT' ? { car: { userId } } :
      role === 'MASTER' ? { masterId: userId } : {}

    const orders = await prisma.repairOrder.findMany({
      where: { ...where, messages: { some: {} } },
      orderBy: { updatedAt: 'desc' },
      include: {
        car: { include: { user: { select: { id: true, firstName: true, lastName: true } } } },
        master: { select: { id: true, firstName: true, lastName: true } },
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1,
          include: { sender: { select: { id: true, firstName: true, lastName: true, role: true } } },
        },
        _count: { select: { messages: { where: { isRead: false, senderId: { not: userId } } } } },
      },
    })
    sendSuccess(res, orders)
  } catch (err) { next(err) }
})

router.get('/order/:orderId', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const messages = await prisma.message.findMany({
      where: { repairOrderId: req.params.orderId },
      orderBy: { createdAt: 'asc' },
      include: { sender: { select: { id: true, firstName: true, lastName: true, avatar: true, role: true } } },
    })
    await prisma.message.updateMany({
      where: { repairOrderId: req.params.orderId, senderId: { not: req.user!.sub }, isRead: false },
      data: { isRead: true },
    })
    sendSuccess(res, messages)
  } catch (err) { next(err) }
})

router.post('/order/:orderId', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { content } = req.body
    if (!content?.trim()) { res.status(400).json({ success: false, message: 'Content required' }); return }
    const message = await prisma.message.create({
      data: { content: content.trim(), senderId: req.user!.sub, repairOrderId: req.params.orderId },
      include: { sender: { select: { id: true, firstName: true, lastName: true, avatar: true, role: true } } },
    })
    sendSuccess(res, message, 'Message sent', 201)
  } catch (err) { next(err) }
})

router.get('/', authenticate, authorize('ADMIN'), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { page = 1, limit = 20 } = req.query
    const skip = (Number(page) - 1) * Number(limit)
    const [messages, total] = await Promise.all([
      prisma.message.findMany({
        skip,
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
        include: {
          sender: { select: { id: true, firstName: true, lastName: true, role: true } },
          repairOrder: { select: { id: true, orderNumber: true } },
        },
      }),
      prisma.message.count(),
    ])
    sendPaginated(res, messages, total, Number(page), Number(limit))
  } catch (err) { next(err) }
})

export default router
