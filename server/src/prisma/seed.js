import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('password123', 12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@bookme.com' },
    update: {},
    create: { email: 'admin@bookme.com', password: passwordHash, name: 'Admin', role: 'ADMIN' },
  });

  const provider = await prisma.user.upsert({
    where: { email: 'provider@bookme.com' },
    update: {},
    create: { email: 'provider@bookme.com', password: passwordHash, name: 'Jane Provider', role: 'PROVIDER' },
  });

  const customer = await prisma.user.upsert({
    where: { email: 'customer@bookme.com' },
    update: {},
    create: { email: 'customer@bookme.com', password: passwordHash, name: 'John Customer', role: 'CUSTOMER' },
  });

  const service = await prisma.service.upsert({
    where: { id: 'seed-service-1' },
    update: {},
    create: {
      id: 'seed-service-1',
      title: 'Haircut & Styling',
      description: 'Professional haircut and styling service.',
      price: 35,
      duration: 60,
      category: 'Beauty',
      images: [],
      providerId: provider.id,
      availability: {
        create: [
          { dayOfWeek: 1, startTime: '09:00', endTime: '17:00' },
          { dayOfWeek: 2, startTime: '09:00', endTime: '17:00' },
          { dayOfWeek: 3, startTime: '09:00', endTime: '17:00' },
          { dayOfWeek: 4, startTime: '09:00', endTime: '17:00' },
          { dayOfWeek: 5, startTime: '09:00', endTime: '17:00' },
        ],
      },
    },
  });

  console.log('Seeded:', { admin: admin.email, provider: provider.email, customer: customer.email, service: service.title });
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
