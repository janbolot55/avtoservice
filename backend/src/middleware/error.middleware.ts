import { Request, Response, NextFunction } from 'express'
import { ZodError } from 'zod'
import { logger } from '../utils/logger'
import { sendError } from '../utils/response'
import { Prisma } from '@prisma/client'

export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number = 400,
    public code?: string
  ) {
    super(message)
    this.name = 'AppError'
  }
}

export function errorHandler(err: Error, req: Request, res: Response, _next: NextFunction): void {
  logger.error({ message: err.message, stack: err.stack, url: req.url, method: req.method })

  if (err instanceof AppError) {
    sendError(res, err.message, err.statusCode, err.code)
    return
  }

  if (err instanceof ZodError) {
    const messages = err.errors.map(e => `${e.path.join('.')}: ${e.message}`).join(', ')
    sendError(res, `Validation error: ${messages}`, 422, 'VALIDATION_ERROR')
    return
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      sendError(res, 'A record with this data already exists', 409, 'DUPLICATE_ERROR')
      return
    }
    if (err.code === 'P2025') {
      sendError(res, 'Record not found', 404, 'NOT_FOUND')
      return
    }
  }

  if (err instanceof Prisma.PrismaClientValidationError) {
    sendError(res, 'Invalid data provided', 400, 'VALIDATION_ERROR')
    return
  }

  sendError(res, 'Internal server error', 500, 'INTERNAL_ERROR')
}

export function notFoundHandler(req: Request, res: Response): void {
  sendError(res, `Route ${req.method} ${req.path} not found`, 404, 'NOT_FOUND')
}
