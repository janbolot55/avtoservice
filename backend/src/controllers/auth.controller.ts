import { Request, Response, NextFunction } from 'express'
import { AuthService } from '../services/auth.service'
import { sendSuccess, sendError } from '../utils/response'
import { AuthRequest } from '../types'

export class AuthController {
  constructor(private authService: AuthService) {}

  register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await this.authService.register(req.body)
      sendSuccess(res, result, 'Registration successful', 201)
    } catch (err) {
      next(err)
    }
  }

  login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await this.authService.login(req.body)
      sendSuccess(res, result, 'Login successful')
    } catch (err) {
      next(err)
    }
  }

  refresh = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { refreshToken } = req.body
      if (!refreshToken) {
        sendError(res, 'Refresh token required', 400)
        return
      }
      const result = await this.authService.refreshTokens(refreshToken)
      sendSuccess(res, result, 'Tokens refreshed')
    } catch (err) {
      next(err)
    }
  }

  logout = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { refreshToken } = req.body
      if (refreshToken) await this.authService.logout(refreshToken)
      sendSuccess(res, null, 'Logged out successfully')
    } catch (err) {
      next(err)
    }
  }

  me = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      sendSuccess(res, req.user, 'User profile retrieved')
    } catch (err) {
      next(err)
    }
  }
}
