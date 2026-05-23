import api from './axiosInstance.js';

export const reviewApi = {
  create: (data) => api.post('/reviews', data),
  getByService: (serviceId, params) => api.get(`/reviews/service/${serviceId}`, { params }),
  delete: (id) => api.delete(`/reviews/${id}`),
};
