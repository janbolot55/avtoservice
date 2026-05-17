import { Router, Request, Response, NextFunction } from 'express'
import { PrismaClient, OrderStatus } from '@prisma/client'
import { authenticate, authorize } from '../middleware/auth.middleware'
import { sendSuccess, sendPaginated } from '../utils/response'
import { AuthRequest } from '../types'
import { z } from 'zod'
import { v4 as uuidv4 } from 'uuid'

const prisma = new PrismaClient()
const router = Router()

const updateOrderSchema = z.object({
  status: z.nativeEnum(OrderStatus).optional(),
  diagnosis: z.string().optional(),
  workDone: z.string().optional(),
  notes: z.string().optional(),
  laborCost: z.number().optional(),
  partsCost: z.number().optional(),
  masterId: z.string().uuid().optional(),
  estimatedAt: z.string().datetime().optional(),
})

router.get('/my', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { page = 1, limit = 10 } = req.query
    const skip = (Number(page) - 1) * Number(limit)
    const where = { car: { userId: req.user!.sub } }
    const [orders, total] = await Promise.all([
      prisma.repairOrder.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
        include: {
          car: true,
          master: { select: { id: true, firstName: true, lastName: true, avatar: true } },
          payment: true,
        },
      }),
      prisma.repairOrder.count({ where }),
    ])
    sendPaginated(res, orders, total, Number(page), Number(limit))
  } catch (err) { next(err) }
})

router.get('/:id', authenticate, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const order = await prisma.repairOrder.findUnique({
      where: { id: req.params.id },
      include: {
        car: { include: { user: { select: { id: true, firstName: true, lastName: true, email: true, phone: true } } } },
        master: { select: { id: true, firstName: true, lastName: true, avatar: true } },
        booking: { include: { services: { include: { service: true } } } },
        payment: true,
        invoice: true,
        messages: { include: { sender: { select: { id: true, firstName: true, lastName: true, avatar: true, role: true } } }, orderBy: { createdAt: 'asc' } },
      },
    })
    if (!order) { res.status(404).json({ success: false, message: 'Order not found' }); return }
    sendSuccess(res, order)
  } catch (err) { next(err) }
})

router.post('/', authenticate, authorize('ADMIN', 'MASTER'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orderNumber = `ORD-${Date.now()}-${uuidv4().slice(0, 6).toUpperCase()}`
    const order = await prisma.repairOrder.create({
      data: { ...req.body, orderNumber, totalCost: 0 },
    })
    sendSuccess(res, order, 'Order created', 201)
  } catch (err) { next(err) }
})

router.patch('/:id', authenticate, authorize('ADMIN', 'MASTER'), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = updateOrderSchema.parse(req.body)
    const updates: Record<string, unknown> = { ...data }

    if (data.status === OrderStatus.IN_REPAIR) updates.startedAt = new Date()
    if (data.status === OrderStatus.DELIVERED) updates.completedAt = new Date()
    if (data.laborCost !== undefined || data.partsCost !== undefined) {
      const order = await prisma.repairOrder.findUnique({ where: { id: req.params.id } })
      if (order) {
        const labor = data.laborCost ?? Number(order.laborCost)
        const parts = data.partsCost ?? Number(order.partsCost)
        updates.totalCost = labor + parts
      }
    }

    const order = await prisma.repairOrder.update({
      where: { id: req.params.id },
      data: updates,
      include: { car: true, master: { select: { id: true, firstName: true, lastName: true } } },
    })
    sendSuccess(res, order, 'Order updated')
  } catch (err) { next(err) }
})

router.get('/', authenticate, authorize('ADMIN', 'MASTER'), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { page = 1, limit = 20, status, masterId, search } = req.query
    const skip = (Number(page) - 1) * Number(limit)

    const where: Record<string, unknown> = {
      ...(status && { status: status as OrderStatus }),
      ...(req.user!.role === 'MASTER' && { masterId: req.user!.sub }),
      ...(masterId && req.user!.role === 'ADMIN' && { masterId }),
      ...(search && { orderNumber: { contains: search as string, mode: 'insensitive' } }),
    }

    const [orders, total] = await Promise.all([
      prisma.repairOrder.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
        include: {
          car: true,
          master: { select: { id: true, firstName: true, lastName: true } },
          payment: true,
        },
      }),
      prisma.repairOrder.count({ where }),
    ])
    sendPaginated(res, orders, total, Number(page), Number(limit))
  } catch (err) { next(err) }
})

export default router
