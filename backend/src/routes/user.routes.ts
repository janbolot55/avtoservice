import { Router, Response, NextFunction } from 'express'
import { PrismaClient } from '@prisma/client'
import { authenticate } from '../middleware/auth.middleware'
import { sendSuccess } from '../utils/response'
import { AuthRequest } from '../types'
import { z } from 'zod'

const prisma = new PrismaClient()
const router = Router()

const updateProfileSchema = z.object({
  firstName: z.string().min(2).optional(),
  lastName: z.string().min(2).optional(),
  phone: z.string().optional(),
  avatar: z.string().optional(),
})

const carSchema = z.object({
  make: z.string().min(1),
  model: z.string().min(1),
  year: z.number().int().min(1900).max(new Date().getFullYear() + 1),
  vin: z.string().optional(),
  plateNumber: z.string().optional(),
  color: z.string().optional(),
  mileage: z.number().int().optional(),
  fuelType: z.string().optional(),
  transmission: z.string().optional(),
  engineSize: z.string().optional(),
  notes: z.string().optional(),
})

router.get('/profile', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.sub },
      select: { id: true, email: true, phone: true, firstName: true, lastName: true, avatar: true, role: true, isVerified: true, createdAt: true },
    })
    sendSuccess(res, user)
  } catch (err) { next(err) }
})

router.patch('/profile', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = updateProfileSchema.parse(req.body)
    const user = await prisma.user.update({
      where: { id: req.user!.sub },
      data,
      select: { id: true, email: true, phone: true, firstName: true, lastName: true, avatar: true, role: true },
    })
    sendSuccess(res, user, 'Profile updated')
  } catch (err) { next(err) }
})

router.get('/cars', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const cars = await prisma.car.findMany({
      where: { userId: req.user!.sub, isActive: true },
      orderBy: { createdAt: 'desc' },
    })
    sendSuccess(res, cars)
  } catch (err) { next(err) }
})

router.post('/cars', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = carSchema.parse(req.body)
    const car = await prisma.car.create({ data: { ...data, userId: req.user!.sub } })
    sendSuccess(res, car, 'Car added', 201)
  } catch (err) { next(err) }
})

router.put('/cars/:id', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const car = await prisma.car.findFirst({ where: { id: req.params.id, userId: req.user!.sub } })
    if (!car) { res.status(404).json({ success: false, message: 'Car not found' }); return }
    const data = carSchema.partial().parse(req.body)
    const updated = await prisma.car.update({ where: { id: req.params.id }, data })
    sendSuccess(res, updated, 'Car updated')
  } catch (err) { next(err) }
})

router.delete('/cars/:id', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const car = await prisma.car.findFirst({ where: { id: req.params.id, userId: req.user!.sub } })
    if (!car) { res.status(404).json({ success: false, message: 'Car not found' }); return }
    await prisma.car.update({ where: { id: req.params.id }, data: { isActive: false } })
    sendSuccess(res, null, 'Car removed')
  } catch (err) { next(err) }
})

router.get('/notifications', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const notifications = await prisma.notification.findMany({
      where: { userId: req.user!.sub },
      orderBy: { createdAt: 'desc' },
      take: 50,
    })
    sendSuccess(res, notifications)
  } catch (err) { next(err) }
})

router.patch('/notifications/:id/read', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    await prisma.notification.update({
      where: { id: req.params.id },
      data: { isRead: true, readAt: new Date() },
    })
    sendSuccess(res, null, 'Notification marked as read')
  } catch (err) { next(err) }
})

export default router
