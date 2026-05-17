import { Router, Request, Response, NextFunction } from 'express'
import { PrismaClient, BookingStatus } from '@prisma/client'
import { BookingRepository } from '../repositories/booking.repository'
import { authenticate, authorize } from '../middleware/auth.middleware'
import { sendSuccess, sendPaginated } from '../utils/response'
import { AuthRequest } from '../types'
import { z } from 'zod'

const prisma = new PrismaClient()
const bookingRepo = new BookingRepository(prisma)

const createBookingSchema = z.object({
  carId: z.string().uuid(),
  date: z.string().datetime(),
  timeSlot: z.string(),
  serviceIds: z.array(z.string().uuid()).min(1),
  notes: z.string().optional(),
})

const router = Router()

router.get('/slots', authenticate, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const date = req.query.date as string
    if (!date) { res.status(400).json({ success: false, message: 'Date required' }); return }
    const slots = await bookingRepo.getAvailableSlots(date)
    sendSuccess(res, slots, 'Available slots retrieved')
  } catch (err) { next(err) }
})

router.post('/', authenticate, authorize('CLIENT'), async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = createBookingSchema.parse(req.body)
    const services = await prisma.service.findMany({ where: { id: { in: data.serviceIds }, isActive: true } })
    if (services.length !== data.serviceIds.length) {
      res.status(400).json({ success: false, message: 'Some services not found' }); return
    }
    const totalPrice = services.reduce((sum, s) => sum + Number(s.price), 0)

    const booking = await prisma.booking.create({
      data: {
        clientId: req.user!.sub,
        carId: data.carId,
        date: new Date(data.date),
        timeSlot: data.timeSlot,
        notes: data.notes,
        totalPrice,
        services: {
          create: services.map(s => ({ serviceId: s.id, price: s.price })),
        },
      },
      include: { car: true, services: { include: { service: true } } },
    })
    sendSuccess(res, booking, 'Booking created', 201)
  } catch (err) { next(err) }
})

router.get('/my', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { page = 1, limit = 10, status } = req.query
    const result = await bookingRepo.findByClient(req.user!.sub, {
      page: Number(page), limit: Number(limit),
      status: status as BookingStatus | undefined,
    })
    sendPaginated(res, result.bookings, result.total, Number(page), Number(limit))
  } catch (err) { next(err) }
})

router.get('/:id', authenticate, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const booking = await bookingRepo.findById(req.params.id)
    if (!booking) { res.status(404).json({ success: false, message: 'Booking not found' }); return }
    sendSuccess(res, booking)
  } catch (err) { next(err) }
})

router.patch('/:id/cancel', authenticate, async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const booking = await bookingRepo.findById(req.params.id)
    if (!booking) { res.status(404).json({ success: false, message: 'Booking not found' }); return }
    if (booking.clientId !== req.user!.sub && req.user!.role !== 'ADMIN') {
      res.status(403).json({ success: false, message: 'Access denied' }); return
    }
    const updated = await bookingRepo.update(req.params.id, { status: BookingStatus.CANCELLED })
    sendSuccess(res, updated, 'Booking cancelled')
  } catch (err) { next(err) }
})

router.get('/', authenticate, authorize('ADMIN', 'MASTER'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { page = 1, limit = 20, status, date, clientId, search } = req.query
    const result = await bookingRepo.findMany({
      page: Number(page), limit: Number(limit),
      status: status as BookingStatus | undefined,
      date: date as string | undefined,
      clientId: clientId as string | undefined,
      search: search as string | undefined,
    })
    sendPaginated(res, result.bookings, result.total, Number(page), Number(limit))
  } catch (err) { next(err) }
})

export default router
