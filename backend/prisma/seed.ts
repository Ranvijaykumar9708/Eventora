import { PrismaClient, Role } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcrypt';

const connectionString = process.env.DATABASE_URL || 'postgresql://eventora_user:eventora_password@localhost:5432/eventora_db?schema=public';
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  const password = await bcrypt.hash('password123', 10);

  // Admin
  await prisma.user.upsert({
    where: { email: 'admin@eventora.com' },
    update: {},
    create: { email: 'admin@eventora.com', name: 'Super Admin', password, role: Role.ADMIN },
  });

  // Organizer
  const organizer1 = await prisma.user.upsert({
    where: { email: 'organizer1@eventora.com' },
    update: {},
    create: { email: 'organizer1@eventora.com', name: 'Tech Events Inc', password, role: Role.ORGANIZER },
  });

  // User
  const user1 = await prisma.user.upsert({
    where: { email: 'user1@eventora.com' },
    update: {},
    create: { email: 'user1@eventora.com', name: 'John Doe', password, role: Role.USER },
  });

  // Category
  const cat = await prisma.category.upsert({
    where: { name: 'Technology' },
    update: {},
    create: { name: 'Technology', description: 'Tech events and conferences' },
  });

  // Event
  await prisma.event.create({
    data: {
      title: 'Tech Conference 2026',
      description: 'The biggest tech conference.',
      date: new Date('2026-09-15'),
      time: '09:00',
      venue: 'Convention Center',
      capacity: 500,
      isPublished: true,
      categoryId: cat.id,
      organizerId: organizer1.id,
    },
  });

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
