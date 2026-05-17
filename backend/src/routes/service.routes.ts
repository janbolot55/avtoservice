import { Router, Request, Response, NextFunction } from 'express'
import { PrismaClient, ServiceCategory } from '@prisma/client'
import { authenticate, authorize } from '../middleware/auth.middleware'
import { sendSuccess, sendPaginated } from '../utils/response'
import { z } from 'zod'

const prisma = new PrismaClient()
const router = Router()

const serviceSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  description: z.string().optional(),
  category: z.nativeEnum(ServiceCategory),
  price: z.number().positive(),
  duration: z.number().int().positive(),
  image: z.string().optional(),
  isActive: z.boolean().optional(),
  isPopular: z.boolean().optional(),
})

router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { category, page = 1, limit = 50, search, isPopular } = req.query
    const skip = (Number(page) - 1) * Number(limit)
    const where: Record<string, unknown> = {
      isActive: true,
      ...(category && { category: category as ServiceCategory }),
      ...(isPopular === 'true' && { isPopular: true }),
      ...(search && { OR: [
        { name: { contains: search as string, mode: 'insensitive' } },
        { description: { contains: search as string, mode: 'insensitive' } },
      ]}),
    }
    const [services, total] = await Promise.all([
      prisma.service.findMany({ where, skip, take: Number(limit), orderBy: [{ isPopular: 'desc' }, { sortOrder: 'asc' }] }),
      prisma.service.count({ where }),
    ])
    sendPaginated(res, services, total, Number(page), Number(limit))
  } catch (err) { next(err) }
})

router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const service = await prisma.service.findUnique({ where: { id: req.params.id } })
    if (!service) { res.status(404).json({ success: false, message: 'Service not found' }); return }
    sendSuccess(res, service)
  } catch (err) { next(err) }
})

router.post('/', authenticate, authorize('ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = serviceSchema.parse(req.body)
    const service = await prisma.service.create({ data: { ...data, price: data.price.toString() } })
    sendSuccess(res, service, 'Service created', 201)
  } catch (err) { next(err) }
})

router.put('/:id', authenticate, authorize('ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = serviceSchema.partial().parse(req.body)
    const service = await prisma.service.update({
      where: { id: req.params.id },
      data: { ...data, ...(data.price && { price: data.price.toString() }) },
    })
    sendSuccess(res, service, 'Service updated')
  } catch (err) { next(err) }
})

router.delete('/:id', authenticate, authorize('ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    await prisma.service.update({ where: { id: req.params.id }, data: { isActive: false } })
    sendSuccess(res, null, 'Service deleted')
  } catch (err) { next(err) }
})

export default router
