import { prisma } from '@/config/database.config';
import { hashPassword } from '@/utils/crypto.utils';

export async function seedDatabase() {
  try {
    const exists = await prisma.user.findUnique({ where: { email: 'admin@example.com' } });
    if (!exists) {
      await prisma.user.create({
        data: {
          username: 'admin',
          email: 'admin@example.com',
          passwordHash: await hashPassword('Admin@123'),
          role: 'ADMIN',
        },
      });
      console.log('Admin user seeded');
    }
  } catch (error) {
    const err = error as Error;
    if (err.message.includes("doesn't exist") || err.message.includes('does not exist')) {
      console.log('⚠️  Tables not found. Run: npm run setup');
    } else {
      throw error;
    }
  }
}
