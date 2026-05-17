import { PrismaClient, Role, ServiceCategory } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  const adminHash = await bcrypt.hash('Admin123!', 12)
  const masterHash = await bcrypt.hash('Master123!', 12)
  const clientHash = await bcrypt.hash('Client123!', 12)

  const admin = await prisma.user.upsert({
    where: { email: 'admin@autoservice.com' },
    update: {},
    create: {
      email: 'admin@autoservice.com',
      passwordHash: adminHash,
      firstName: 'Александр',
      lastName: 'Петров',
      role: Role.ADMIN,
      isVerified: true,
      phone: '+7 900 000 0001',
    },
  })

  const master = await prisma.user.upsert({
    where: { email: 'master@autoservice.com' },
    update: {},
    create: {
      email: 'master@autoservice.com',
      passwordHash: masterHash,
      firstName: 'Сергей',
      lastName: 'Иванов',
      role: Role.MASTER,
      isVerified: true,
      phone: '+7 900 000 0002',
    },
  })

  await prisma.masterProfile.upsert({
    where: { userId: master.id },
    update: {},
    create: {
      userId: master.id,
      specialties: ['Двигатель', 'Ходовая', 'Электрика'],
      experience: 8,
      rating: 4.9,
      bio: 'Сертифицированный мастер с 8-летним опытом работы с автомобилями европейских и японских марок.',
    },
  })

  await prisma.user.upsert({
    where: { email: 'client@autoservice.com' },
    update: {},
    create: {
      email: 'client@autoservice.com',
      passwordHash: clientHash,
      firstName: 'Дмитрий',
      lastName: 'Соколов',
      role: Role.CLIENT,
      isVerified: true,
      phone: '+7 900 000 0003',
    },
  })

  const services = [
    { name: 'Диагностика двигателя', slug: 'engine-diagnostics', category: ServiceCategory.DIAGNOSTICS, price: '2500', duration: 60, isPopular: true },
    { name: 'Замена масла и фильтров', slug: 'oil-change', category: ServiceCategory.MAINTENANCE, price: '1800', duration: 45, isPopular: true },
    { name: 'Ремонт тормозной системы', slug: 'brake-repair', category: ServiceCategory.BRAKES, price: '5500', duration: 120, isPopular: true },
    { name: 'Замена ремня ГРМ', slug: 'timing-belt', category: ServiceCategory.ENGINE, price: '8000', duration: 180, isPopular: false },
    { name: 'Компьютерная диагностика', slug: 'computer-diagnostics', category: ServiceCategory.DIAGNOSTICS, price: '1500', duration: 30, isPopular: true },
    { name: 'Ремонт подвески', slug: 'suspension-repair', category: ServiceCategory.SUSPENSION, price: '7000', duration: 180, isPopular: false },
    { name: 'Кузовной ремонт', slug: 'body-repair', category: ServiceCategory.BODYWORK, price: '15000', duration: 480, isPopular: false },
    { name: 'Шиномонтаж', slug: 'tire-service', category: ServiceCategory.TIRES, price: '2000', duration: 60, isPopular: true },
    { name: 'Замена топливного насоса', slug: 'fuel-pump', category: ServiceCategory.FUEL_SYSTEM, price: '6000', duration: 150, isPopular: false },
    { name: 'Ремонт кондиционера', slug: 'ac-repair', category: ServiceCategory.AC, price: '4500', duration: 120, isPopular: false },
    { name: 'Ремонт электрики', slug: 'electrical-repair', category: ServiceCategory.ELECTRICAL, price: '3500', duration: 90, isPopular: false },
    { name: 'Замена выхлопной системы', slug: 'exhaust-repair', category: ServiceCategory.EXHAUST, price: '9000', duration: 180, isPopular: false },
  ]

  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: {},
      create: service,
    })
  }

  console.log('✅ Database seeded successfully!')
  console.log('\n📋 Test accounts:')
  console.log('  Admin:  admin@autoservice.com / Admin123!')
  console.log('  Master: master@autoservice.com / Master123!')
  console.log('  Client: client@autoservice.com / Client123!')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
