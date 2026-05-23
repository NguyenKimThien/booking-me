import { useQuery } from '@tanstack/react-query';
import { serviceApi } from '../../../api/service.api.js';

export function useServices(params) {
  return useQuery({
    queryKey: ['services', params],
    queryFn: () => serviceApi.getAll(params).then((r) => r.data.data),
  });
}

export function useServiceDetail(id) {
  return useQuery({
    queryKey: ['service', id],
    queryFn: () => serviceApi.getById(id).then((r) => r.data.data.service),
    enabled: !!id,
  });
}

export function useMyServices() {
  return useQuery({
    queryKey: ['my-services'],
    queryFn: () => serviceApi.getMy().then((r) => r.data.data.services),
  });
}
