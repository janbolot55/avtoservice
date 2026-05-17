import { Router, Request, Response, NextFunction } from 'express'
import { PrismaClient, Role } from '@prisma/client'
import { authenticate, authorize } from '../middleware/auth.middleware'
import { sendSuccess, sendPaginated } from '../utils/response'

const prisma = new PrismaClient()
const router = Router()

router.use(authenticate, authorize(Role.ADMIN))

router.get('/stats', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const [
      totalUsers, totalClients, totalMasters, totalBookings, activeOrders,
      completedOrders, totalRevenue, reviewsStats,
    ] = await Promise.all([
      prisma.user.count({ where: { isActive: true } }),
      prisma.user.count({ where: { role: Role.CLIENT, isActive: true } }),
      prisma.user.count({ where: { role: Role.MASTER, isActive: true } }),
      prisma.booking.count(),
      prisma.repairOrder.count({ where: { status: { in: ['CREATED', 'DIAGNOSED', 'IN_REPAIR', 'PARTS_ORDERED'] } } }),
      prisma.repairOrder.count({ where: { status: { in: ['READY', 'DELIVERED'] } } }),
      prisma.payment.aggregate({ _sum: { paidAmount: true }, where: { status: 'PAID' } }),
      prisma.review.aggregate({ _avg: { rating: true }, _count: true, where: { isApproved: true } }),
    ])

    const now = new Date()
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
    const monthlyRevenue = await prisma.payment.aggregate({
      _sum: { paidAmount: true },
      where: { status: 'PAID', paidAt: { gte: startOfMonth } },
    })

    const recentActivity = await prisma.activityLog.findMany({
      orderBy: { createdAt: 'desc' },
      take: 20,
      include: { user: { select: { firstName: true, lastName: true, role: true } } },
    })

    sendSuccess(res, {
      users: { total: totalUsers, clients: totalClients, masters: totalMasters },
      bookings: { total: totalBookings },
      orders: { active: activeOrders, completed: completedOrders },
      revenue: {
        total: Number(totalRevenue._sum.paidAmount ?? 0),
        monthly: Number(monthlyRevenue._sum.paidAmount ?? 0),
      },
      reviews: {
        count: reviewsStats._count,
        avgRating: Number((reviewsStats._avg.rating ?? 0).toFixed(1)),
      },
      recentActivity,
    })
  } catch (err) { next(err) }
})

router.get('/users', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { page = 1, limit = 20, role, search, isActive } = req.query
    const skip = (Number(page) - 1) * Number(limit)
    const where: Record<string, unknown> = {
      ...(role && { role: role as Role }),
      ...(isActive !== undefined && { isActive: isActive === 'true' }),
      ...(search && {
        OR: [
          { firstName: { contains: search as string, mode: 'insensitive' } },
          { lastName: { contains: search as string, mode: 'insensitive' } },
          { email: { contains: search as string, mode: 'insensitive' } },
        ],
      }),
    }
    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
        select: {
          id: true, email: true, phone: true, firstName: true, lastName: true,
          avatar: true, role: true, isActive: true, isVerified: true, createdAt: true,
          _count: { select: { bookings: true, cars: true } },
        },
      }),
      prisma.user.count({ where }),
    ])
    sendPaginated(res, users, total, Number(page), Number(limit))
  } catch (err) { next(err) }
})

router.patch('/users/:id/status', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { isActive } = req.body
    const user = await prisma.user.update({
      where: { id: req.params.id },
      data: { isActive },
      select: { id: true, email: true, firstName: true, lastName: true, isActive: true },
    })
    sendSuccess(res, user, `User ${isActive ? 'activated' : 'deactivated'}`)
  } catch (err) { next(err) }
})

router.patch('/users/:id/role', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { role } = req.body
    const user = await prisma.user.update({
      where: { id: req.params.id },
      data: { role },
      select: { id: true, email: true, firstName: true, lastName: true, role: true },
    })
    sendSuccess(res, user, 'Role updated')
  } catch (err) { next(err) }
})

router.get('/reviews', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { page = 1, limit = 20, isApproved } = req.query
    const skip = (Number(page) - 1) * Number(limit)
    const where: Record<string, unknown> = {
      ...(isApproved !== undefined && { isApproved: isApproved === 'true' }),
    }
    const [reviews, total] = await Promise.all([
      prisma.review.findMany({
        where, skip, take: Number(limit), orderBy: { createdAt: 'desc' },
        include: { client: { select: { id: true, firstName: true, lastName: true, avatar: true } } },
      }),
      prisma.review.count({ where }),
    ])
    sendPaginated(res, reviews, total, Number(page), Number(limit))
  } catch (err) { next(err) }
})

router.patch('/reviews/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const review = await prisma.review.update({
      where: { id: req.params.id },
      data: { isApproved: req.body.isApproved, isVisible: req.body.isVisible },
    })
    sendSuccess(res, review, 'Review updated')
  } catch (err) { next(err) }
})

export default router
