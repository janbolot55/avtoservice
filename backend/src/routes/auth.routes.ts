import { Router } from 'express'
import { PrismaClient } from '@prisma/client'
import { UserRepository } from '../repositories/user.repository'
import { AuthService } from '../services/auth.service'
import { AuthController } from '../controllers/auth.controller'
import { authenticate } from '../middleware/auth.middleware'
import rateLimit from 'express-rate-limit'

const prisma = new PrismaClient()
const userRepository = new UserRepository(prisma)
const authService = new AuthService(userRepository)
const authController = new AuthController(authService)

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { success: false, message: 'Too many requests, please try again later' },
})

const router = Router()

router.post('/register', authLimiter, authController.register)
router.post('/login', authLimiter, authController.login)
router.post('/refresh', authController.refresh)
router.post('/logout', authController.logout)
router.get('/me', authenticate, authController.me)

export default router
