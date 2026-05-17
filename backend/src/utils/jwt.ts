import jwt from 'jsonwebtoken'
import { config } from '../config'
import { JwtPayload } from '../types'
import { Role } from '@prisma/client'

export function generateAccessToken(payload: { id: string; email: string; role: Role }): string {
  return jwt.sign(
    { sub: payload.id, email: payload.email, role: payload.role },
    config.JWT_SECRET,
    { expiresIn: config.JWT_EXPIRES_IN as jwt.SignOptions['expiresIn'] }
  )
}

export function generateRefreshToken(payload: { id: string; email: string; role: Role }): string {
  return jwt.sign(
    { sub: payload.id, email: payload.email, role: payload.role },
    config.JWT_REFRESH_SECRET,
    { expiresIn: config.JWT_REFRESH_EXPIRES_IN as jwt.SignOptions['expiresIn'] }
  )
}

export function verifyAccessToken(token: string): JwtPayload {
  return jwt.verify(token, config.JWT_SECRET) as JwtPayload
}

export function verifyRefreshToken(token: string): JwtPayload {
  return jwt.verify(token, config.JWT_REFRESH_SECRET) as JwtPayload
}

export function decodeToken(token: string): JwtPayload | null {
  try {
    return jwt.decode(token) as JwtPayload
  } catch {
    return null
  }
}
