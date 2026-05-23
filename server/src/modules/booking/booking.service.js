import { prisma } from '../../prisma/client.js';
import { AppError } from '../../utils/AppError.js';
import { addMinutes, format } from 'date-fns';

const bookingInclude = {
  service: { select: { id: true, title: true, price: true, duration: true } },
  customer: { select: { id: true, name: true, email: true, avatar: true } },
};

export const createBooking = async (customerId, { serviceId, date, startTime, notes }) => {
  const service = await prisma.service.findUnique({ where: { id: serviceId } });
  if (!service || !service.isActive) throw new AppError('Service not found or unavailable', 404);

  const startDateTime = new Date(`${date}T${startTime}`);
  const endDateTime = addMinutes(startDateTime, service.duration);
  const endTime = format(endDateTime, 'HH:mm');

  const conflict = await prisma.booking.findFirst({
    where: {
      serviceId,
      date: new Date(date),
      status: { in: ['PENDING', 'CONFIRMED'] },
      startTime,
    },
  });
  if (conflict) throw new AppError('This time slot is already booked', 409);

  return prisma.booking.create({
    data: {
      customerId,
      serviceId,
      date: new Date(date),
      startTime,
      endTime,
      totalPrice: service.price,
      notes,
    },
    include: bookingInclude,
  });
};

export const getMyBookings = async (customerId, { page = 1, limit = 10, status }) => {
  const where = { customerId, ...(status && { status }) };
  const skip = (Number(page) - 1) * Number(limit);
  const [bookings, total] = await Promise.all([
    prisma.booking.findMany({ where, skip, take: Number(limit), include: bookingInclude, orderBy: { date: 'desc' } }),
    prisma.booking.count({ where }),
  ]);
  return { bookings, total, page: Number(page), pages: Math.ceil(total / Number(limit)) };
};

export const getProviderBookings = async (providerId, { page = 1, limit = 10, status }) => {
  const where = {
    service: { providerId },
    ...(status && { status }),
  };
  const skip = (Number(page) - 1) * Number(limit);
  const [bookings, total] = await Promise.all([
    prisma.booking.findMany({ where, skip, take: Number(limit), include: bookingInclude, orderBy: { date: 'desc' } }),
    prisma.booking.count({ where }),
  ]);
  return { bookings, total, page: Number(page), pages: Math.ceil(total / Number(limit)) };
};

export const getBookingById = async (id, userId, role) => {
  const booking = await prisma.booking.findUnique({ where: { id }, include: bookingInclude });
  if (!booking) throw new AppError('Booking not found', 404);

  const isOwner = booking.customerId === userId;
  const isProvider = booking.service.providerId === userId;
  if (!isOwner && !isProvider && role !== 'ADMIN') throw new AppError('Forbidden', 403);

  return booking;
};

export const updateBookingStatus = async (id, userId, role, status) => {
  const booking = await prisma.booking.findUnique({
    where: { id },
    include: { service: { select: { providerId: true } } },
  });
  if (!booking) throw new AppError('Booking not found', 404);

  const isProvider = booking.service.providerId === userId;
  const isCustomer = booking.customerId === userId;

  if (status === 'CANCELLED' && !isCustomer && !isProvider && role !== 'ADMIN') {
    throw new AppError('Forbidden', 403);
  }
  if (['CONFIRMED', 'COMPLETED'].includes(status) && !isProvider && role !== 'ADMIN') {
    throw new AppError('Only the provider can confirm or complete bookings', 403);
  }

  return prisma.booking.update({ where: { id }, data: { status }, include: bookingInclude });
};

export const getAvailableSlots = async (serviceId, date) => {
  const service = await prisma.service.findUnique({
    where: { id: serviceId },
    include: { availability: true },
  });
  if (!service) throw new AppError('Service not found', 404);

  const dayOfWeek = new Date(date).getDay();
  const avail = service.availability.find((a) => a.dayOfWeek === dayOfWeek);
  if (!avail) return [];

  const bookedSlots = await prisma.booking.findMany({
    where: { serviceId, date: new Date(date), status: { in: ['PENDING', 'CONFIRMED'] } },
    select: { startTime: true },
  });
  const booked = new Set(bookedSlots.map((b) => b.startTime));

  const slots = [];
  let current = new Date(`${date}T${avail.startTime}`);
  const end = new Date(`${date}T${avail.endTime}`);

  while (current < end) {
    const timeStr = format(current, 'HH:mm');
    slots.push({ time: timeStr, available: !booked.has(timeStr) });
    current = addMinutes(current, service.duration);
  }

  return slots;
};
