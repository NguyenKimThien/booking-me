import api from './axiosInstance.js';

export const serviceApi = {
  getAll: (params) => api.get('/services', { params }),
  getById: (id) => api.get(`/services/${id}`),
  getMy: () => api.get('/services/my'),
  create: (data) => api.post('/services', data),
  update: (id, data) => api.patch(`/services/${id}`, data),
  delete: (id) => api.delete(`/services/${id}`),
  setAvailability: (id, data) => api.put(`/services/${id}/availability`, data),
};
