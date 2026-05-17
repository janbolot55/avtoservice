import { Router } from 'express'
import authRoutes from './auth.routes'
import bookingRoutes from './booking.routes'
import serviceRoutes from './service.routes'
import userRoutes from './user.routes'
import adminRoutes from './admin.routes'
import orderRoutes from './order.routes'
import messageRoutes from './message.routes'

const router = Router()

router.use('/auth', authRoutes)
router.use('/bookings', bookingRoutes)
router.use('/services', serviceRoutes)
router.use('/users', userRoutes)
router.use('/admin', adminRoutes)
router.use('/orders', orderRoutes)
router.use('/messages', messageRoutes)

router.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString(), version: '1.0.0' })
})

export default router
