import { prisma } from '../../prisma/client.js';
import { AppError } from '../../utils/AppError.js';

export const createReview = async (authorId, { bookingId, serviceId, rating, comment }) => {
  const booking = await prisma.booking.findUnique({ where: { id: bookingId } });
  if (!booking) throw new AppError('Booking not found', 404);
  if (booking.customerId !== authorId) throw new AppError('Forbidden', 403);
  if (booking.status !== 'COMPLETED') throw new AppError('Can only review completed bookings', 400);
  if (booking.review) throw new AppError('Already reviewed this booking', 409);

  return prisma.review.create({
    data: { authorId, bookingId, serviceId, rating, comment },
    include: { author: { select: { id: true, name: true, avatar: true } } },
  });
};

export const getServiceReviews = async (serviceId, { page = 1, limit = 10 }) => {
  const where = { serviceId };
  const skip = (Number(page) - 1) * Number(limit);
  const [reviews, total] = await Promise.all([
    prisma.review.findMany({
      where,
      skip,
      take: Number(limit),
      include: { author: { select: { id: true, name: true, avatar: true } } },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.review.count({ where }),
  ]);

  const avg = await prisma.review.aggregate({ where, _avg: { rating: true } });

  return {
    reviews,
    total,
    averageRating: avg._avg.rating ?? 0,
    page: Number(page),
    pages: Math.ceil(total / Number(limit)),
  };
};

export const deleteReview = async (id, userId, role) => {
  const review = await prisma.review.findUnique({ where: { id } });
  if (!review) throw new AppError('Review not found', 404);
  if (review.authorId !== userId && role !== 'ADMIN') throw new AppError('Forbidden', 403);
  await prisma.review.delete({ where: { id } });
};
