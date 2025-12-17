import { prisma } from '@/config/database.config';
import { comparePassword } from '@/utils/crypto.utils';
import { generateToken } from '@/lib/jwt';
import { AppError } from '@/lib/errors';

export class AuthService {
  static async login(email: string, password: string) {
    const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
    if (!user) throw new AppError('Invalid credentials', 401);

    const valid = await comparePassword(password, user.passwordHash);
    if (!valid) throw new AppError('Invalid credentials', 401);

    const token = generateToken(user.id, user.email);
    return { token };
  }
}
