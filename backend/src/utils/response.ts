import { Response } from 'express'
import { ApiResponse } from '../types'

export function sendSuccess<T>(
  res: Response,
  data: T,
  message?: string,
  statusCode = 200,
  meta?: ApiResponse['meta']
): Response {
  const response: ApiResponse<T> = { success: true, message, data }
  if (meta) response.meta = meta
  return res.status(statusCode).json(response)
}

export function sendError(res: Response, message: string, statusCode = 400, error?: string): Response {
  const response: ApiResponse = { success: false, message, error }
  return res.status(statusCode).json(response)
}

export function sendPaginated<T>(
  res: Response,
  data: T[],
  total: number,
  page: number,
  limit: number,
  message?: string
): Response {
  const totalPages = Math.ceil(total / limit)
  return sendSuccess(res, data, message, 200, { page, limit, total, totalPages })
}
