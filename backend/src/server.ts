import 'dotenv/config'
import http from 'http'
import { Server as SocketServer } from 'socket.io'
import app from './app'
import { config } from './config'
import { logger } from './utils/logger'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
const httpServer = http.createServer(app)

const io = new SocketServer(httpServer, {
  cors: { origin: config.CORS_ORIGIN, credentials: true },
})

io.on('connection', (socket) => {
  logger.info(`Socket connected: ${socket.id}`)

  socket.on('join-order', (orderId: string) => {
    socket.join(`order:${orderId}`)
  })

  socket.on('join-user', (userId: string) => {
    socket.join(`user:${userId}`)
  })

  socket.on('disconnect', () => {
    logger.info(`Socket disconnected: ${socket.id}`)
  })
})

export { io }

async function start() {
  try {
    await prisma.$connect()
    logger.info('✅ Database connected')

    httpServer.listen(config.PORT, () => {
      logger.info(`🚀 AutoService API running on port ${config.PORT}`)
      logger.info(`📦 Environment: ${config.NODE_ENV}`)
      logger.info(`🌐 CORS Origin: ${config.CORS_ORIGIN}`)
    })
  } catch (error) {
    logger.error('Failed to start server:', error)
    await prisma.$disconnect()
    process.exit(1)
  }
}

process.on('SIGTERM', async () => {
  logger.info('SIGTERM received, shutting down gracefully...')
  await prisma.$disconnect()
  process.exit(0)
})

start()
