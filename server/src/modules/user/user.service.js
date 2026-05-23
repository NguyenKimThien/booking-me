import { prisma } from '../../prisma/client.js';
import { comparePassword, hashPassword } from '../../utils/hash.js';
import { AppError } from '../../utils/AppError.js';

const safeSelect = {
  id: true, email: true, name: true, role: true, avatar: true, phone: true, createdAt: true,
};

export const getProfile = async (userId) => {
  const user = await prisma.user.findUnique({ where: { id: userId }, select: safeSelect });
  if (!user) throw new AppError('User not found', 404);
  return user;
};

export const updateProfile = async (userId, data) => {
  return prisma.user.update({ where: { id: userId }, data, select: safeSelect });
};

export const changePassword = async (userId, { currentPassword, newPassword }) => {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user || !(await comparePassword(currentPassword, user.password))) {
    throw new AppError('Current password is incorrect', 400);
  }
  const hashed = await hashPassword(newPassword);
  await prisma.user.update({ where: { id: userId }, data: { password: hashed } });
};

export const getAllUsers = async ({ page = 1, limit = 20 }) => {
  const skip = (page - 1) * limit;
  const [users, total] = await Promise.all([
    prisma.user.findMany({ skip, take: limit, select: safeSelect, orderBy: { createdAt: 'desc' } }),
    prisma.user.count(),
  ]);
  return { users, total, page, pages: Math.ceil(total / limit) };
};
