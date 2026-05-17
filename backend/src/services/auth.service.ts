import { Role } from '@prisma/client'
import { AppError } from '../middleware/error.middleware'
import { UserRepository } from '../repositories/user.repository'
import { hashPassword, comparePassword } from '../utils/hash'
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/jwt'
import { z } from 'zod'

const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  phone: z.string().optional(),
  role: z.enum([Role.CLIENT, Role.MASTER]).default(Role.CLIENT),
})

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})

export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>

export class AuthService {
  constructor(private userRepository: UserRepository) {}

  async register(input: RegisterInput) {
    const data = registerSchema.parse(input)

    const existingUser = await this.userRepository.findByEmail(data.email)
    if (existingUser) throw new AppError('Email already registered', 409)

    if (data.phone) {
      const existingPhone = await this.userRepository.findByPhone(data.phone)
      if (existingPhone) throw new AppError('Phone number already registered', 409)
    }

    const passwordHash = await hashPassword(data.password)

    const user = await this.userRepository.create({
      email: data.email,
      passwordHash,
      firstName: data.firstName,
      lastName: data.lastName,
      phone: data.phone,
      role: data.role,
    })

    const accessToken = generateAccessToken({ id: user.id, email: user.email, role: user.role })
    const refreshToken = generateRefreshToken({ id: user.id, email: user.email, role: user.role })

    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + 7)
    await this.userRepository.createRefreshToken(user.id, refreshToken, expiresAt)

    const { passwordHash: _, ...userWithoutPassword } = user
    return { user: userWithoutPassword, accessToken, refreshToken }
  }

  async login(input: LoginInput) {
    const data = loginSchema.parse(input)

    const user = await this.userRepository.findByEmail(data.email)
    if (!user) throw new AppError('Invalid credentials', 401)

    if (!user.isActive) throw new AppError('Account is deactivated. Please contact support.', 403)

    const isValid = await comparePassword(data.password, user.passwordHash)
    if (!isValid) throw new AppError('Invalid credentials', 401)

    const accessToken = generateAccessToken({ id: user.id, email: user.email, role: user.role })
    const refreshToken = generateRefreshToken({ id: user.id, email: user.email, role: user.role })

    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + 7)
    await this.userRepository.createRefreshToken(user.id, refreshToken, expiresAt)

    const { passwordHash: _, ...userWithoutPassword } = user
    return { user: userWithoutPassword, accessToken, refreshToken }
  }

  async refreshTokens(refreshToken: string) {
    const stored = await this.userRepository.findRefreshToken(refreshToken)
    if (!stored) throw new AppError('Invalid refresh token', 401)

    if (stored.expiresAt < new Date()) {
      await this.userRepository.deleteRefreshToken(refreshToken)
      throw new AppError('Refresh token expired', 401)
    }

    try {
      verifyRefreshToken(refreshToken)
    } catch {
      await this.userRepository.deleteRefreshToken(refreshToken)
      throw new AppError('Invalid refresh token', 401)
    }

    const { user } = stored
    await this.userRepository.deleteRefreshToken(refreshToken)

    const newAccessToken = generateAccessToken({ id: user.id, email: user.email, role: user.role })
    const newRefreshToken = generateRefreshToken({ id: user.id, email: user.email, role: user.role })

    const expiresAt = new Date()
    expiresAt.setDate(expiresAt.getDate() + 7)
    await this.userRepository.createRefreshToken(user.id, newRefreshToken, expiresAt)

    return { accessToken: newAccessToken, refreshToken: newRefreshToken }
  }

  async logout(refreshToken: string): Promise<void> {
    await this.userRepository.deleteRefreshToken(refreshToken).catch(() => {})
  }
}
