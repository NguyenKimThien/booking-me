import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { bookingApi } from '../../../api/booking.api.js';

export function useAvailableSlots(serviceId, date) {
  return useQuery({
    queryKey: ['slots', serviceId, date],
    queryFn: () => bookingApi.getSlots(serviceId, date).then((r) => r.data.data.slots),
    enabled: !!serviceId && !!date,
  });
}

export function useCreateBooking() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: bookingApi.create,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['my-bookings'] });
      toast.success('Booking created successfully!');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Booking failed'),
  });
}

export function useMyBookings(params) {
  return useQuery({
    queryKey: ['my-bookings', params],
    queryFn: () => bookingApi.getMy(params).then((r) => r.data.data),
  });
}

export function useUpdateBookingStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }) => bookingApi.updateStatus(id, status),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['my-bookings'] });
      qc.invalidateQueries({ queryKey: ['provider-bookings'] });
      toast.success('Booking updated');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Update failed'),
  });
}
