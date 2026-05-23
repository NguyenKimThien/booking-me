import { prisma } from '../../prisma/client.js';
import { AppError } from '../../utils/AppError.js';

const serviceInclude = {
  provider: { select: { id: true, name: true, avatar: true } },
  availability: true,
  _count: { select: { reviews: true, bookings: true } },
};

export const getServices = async ({ page = 1, limit = 12, category, search, minPrice, maxPrice }) => {
  const where = {
    isActive: true,
    ...(category && { category }),
    ...(search && { title: { contains: search, mode: 'insensitive' } }),
    ...(minPrice || maxPrice) && {
      price: {
        ...(minPrice && { gte: Number(minPrice) }),
        ...(maxPrice && { lte: Number(maxPrice) }),
      },
    },
  };
  const skip = (Number(page) - 1) * Number(limit);

  const [services, total] = await Promise.all([
    prisma.service.findMany({ where, skip, take: Number(limit), include: serviceInclude, orderBy: { createdAt: 'desc' } }),
    prisma.service.count({ where }),
  ]);
  return { services, total, page: Number(page), pages: Math.ceil(total / Number(limit)) };
};

export const getServiceById = async (id) => {
  const service = await prisma.service.findUnique({
    where: { id },
    include: { ...serviceInclude, reviews: { include: { author: { select: { id: true, name: true, avatar: true } } }, orderBy: { createdAt: 'desc' }, take: 10 } },
  });
  if (!service) throw new AppError('Service not found', 404);
  return service;
};

export const createService = async (providerId, data) => {
  return prisma.service.create({
    data: { ...data, providerId },
    include: serviceInclude,
  });
};

export const updateService = async (id, providerId, data) => {
  const service = await prisma.service.findUnique({ where: { id } });
  if (!service) throw new AppError('Service not found', 404);
  if (service.providerId !== providerId) throw new AppError('Forbidden', 403);

  return prisma.service.update({ where: { id }, data, include: serviceInclude });
};

export const deleteService = async (id, providerId) => {
  const service = await prisma.service.findUnique({ where: { id } });
  if (!service) throw new AppError('Service not found', 404);
  if (service.providerId !== providerId) throw new AppError('Forbidden', 403);

  await prisma.service.delete({ where: { id } });
};

export const setAvailability = async (serviceId, providerId, availability) => {
  const service = await prisma.service.findUnique({ where: { id: serviceId } });
  if (!service) throw new AppError('Service not found', 404);
  if (service.providerId !== providerId) throw new AppError('Forbidden', 403);

  await prisma.availability.deleteMany({ where: { serviceId } });
  return prisma.availability.createMany({ data: availability.map((a) => ({ ...a, serviceId })) });
};

export const getProviderServices = async (providerId) => {
  return prisma.service.findMany({
    where: { providerId },
    include: serviceInclude,
    orderBy: { createdAt: 'desc' },
  });
};
