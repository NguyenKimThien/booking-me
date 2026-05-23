import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { reviewApi } from '../../../api/review.api.js';

export function useReviews(serviceId, params) {
  return useQuery({
    queryKey: ['reviews', serviceId, params],
    queryFn: () => reviewApi.getByService(serviceId, params).then((r) => r.data.data),
    enabled: !!serviceId,
  });
}

export function useCreateReview() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: reviewApi.create,
    onSuccess: (_, vars) => {
      qc.invalidateQueries({ queryKey: ['reviews', vars.serviceId] });
      qc.invalidateQueries({ queryKey: ['service', vars.serviceId] });
      toast.success('Review submitted!');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to submit review'),
  });
}
