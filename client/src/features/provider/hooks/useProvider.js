import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { bookingApi } from '../../../api/booking.api.js';
import { serviceApi } from '../../../api/service.api.js';

export function useProviderBookings(params) {
  return useQuery({
    queryKey: ['provider-bookings', params],
    queryFn: () => bookingApi.getProvider(params).then((r) => r.data.data),
  });
}

export function useCreateService() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: serviceApi.create,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['my-services'] });
      toast.success('Service created!');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to create service'),
  });
}

export function useUpdateService() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => serviceApi.update(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['my-services'] });
      toast.success('Service updated!');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to update service'),
  });
}

export function useDeleteService() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: serviceApi.delete,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['my-services'] });
      toast.success('Service deleted');
    },
  });
}
