import { PrismaClient, Booking, BookingStatus, Prisma } from '@prisma/client'
import { PaginationQuery } from '../types'

export class BookingRepository {
  constructor(private prisma: PrismaClient) {}

  async findById(id: string) {
    return this.prisma.booking.findUnique({
      where: { id },
      include: {
        client: { select: { id: true, firstName: true, lastName: true, email: true, phone: true } },
        car: true,
        services: { include: { service: true } },
        repairOrder: true,
      },
    })
  }

  async create(data: Prisma.BookingCreateInput): Promise<Booking> {
    return this.prisma.booking.create({ data })
  }

  async update(id: string, data: Prisma.BookingUpdateInput): Promise<Booking> {
    return this.prisma.booking.update({ where: { id }, data })
  }

  async findByClient(clientId: string, query: PaginationQuery & { status?: BookingStatus }) {
    const { page = 1, limit = 10, status } = query
    const skip = (page - 1) * limit

    const where: Prisma.BookingWhereInput = {
      clientId,
      ...(status && { status }),
    }

    const [bookings, total] = await Promise.all([
      this.prisma.booking.findMany({
        where,
        skip,
        take: limit,
        orderBy: { date: 'desc' },
        include: {
          car: true,
          services: { include: { service: true } },
          repairOrder: { select: { id: true, status: true, orderNumber: true } },
        },
      }),
      this.prisma.booking.count({ where }),
    ])

    return { bookings, total }
  }

  async findMany(query: PaginationQuery & { status?: BookingStatus; date?: string; clientId?: string }) {
    const { page = 1, limit = 20, status, date, clientId, search } = query
    const skip = (page - 1) * limit

    const where: Prisma.BookingWhereInput = {
      ...(status && { status }),
      ...(clientId && { clientId }),
      ...(date && {
        date: {
          gte: new Date(date),
          lt: new Date(new Date(date).setDate(new Date(date).getDate() + 1)),
        },
      }),
      ...(search && {
        OR: [
          { client: { firstName: { contains: search, mode: 'insensitive' } } },
          { client: { lastName: { contains: search, mode: 'insensitive' } } },
          { client: { email: { contains: search, mode: 'insensitive' } } },
          { car: { plateNumber: { contains: search, mode: 'insensitive' } } },
        ],
      }),
    }

    const [bookings, total] = await Promise.all([
      this.prisma.booking.findMany({
        where,
        skip,
        take: limit,
        orderBy: { date: 'desc' },
        include: {
          client: { select: { id: true, firstName: true, lastName: true, email: true, phone: true } },
          car: true,
          services: { include: { service: true } },
          repairOrder: { select: { id: true, status: true, orderNumber: true } },
        },
      }),
      this.prisma.booking.count({ where }),
    ])

    return { bookings, total }
  }

  async getAvailableSlots(date: string): Promise<string[]> {
    const bookings = await this.prisma.booking.findMany({
      where: {
        date: {
          gte: new Date(date),
          lt: new Date(new Date(date).setDate(new Date(date).getDate() + 1)),
        },
        status: { notIn: [BookingStatus.CANCELLED, BookingStatus.NO_SHOW] },
      },
      select: { timeSlot: true },
    })

    const allSlots = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00']
    const bookedSlots = bookings.map(b => b.timeSlot)
    return allSlots.filter(slot => !bookedSlots.includes(slot))
  }
}
