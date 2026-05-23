import * as bookingService from './booking.service.js';
import { catchAsync } from '../../utils/catchAsync.js';

export const createBookingController = catchAsync(async (req, res) => {
  const booking = await bookingService.createBooking(req.user.id, req.body);
  res.status(201).json({ status: 'success', data: { booking } });
});

export const getMyBookingsController = catchAsync(async (req, res) => {
  const data = await bookingService.getMyBookings(req.user.id, req.query);
  res.json({ status: 'success', data });
});

export const getProviderBookingsController = catchAsync(async (req, res) => {
  const data = await bookingService.getProviderBookings(req.user.id, req.query);
  res.json({ status: 'success', data });
});

export const getBookingController = catchAsync(async (req, res) => {
  const booking = await bookingService.getBookingById(req.params.id, req.user.id, req.user.role);
  res.json({ status: 'success', data: { booking } });
});

export const updateBookingStatusController = catchAsync(async (req, res) => {
  const booking = await bookingService.updateBookingStatus(req.params.id, req.user.id, req.user.role, req.body.status);
  res.json({ status: 'success', data: { booking } });
});

export const getAvailableSlotsController = catchAsync(async (req, res) => {
  const slots = await bookingService.getAvailableSlots(req.params.serviceId, req.query.date);
  res.json({ status: 'success', data: { slots } });
});
