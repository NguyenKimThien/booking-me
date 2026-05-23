import api from './axiosInstance.js';

export const bookingApi = {
  create: (data) => api.post('/bookings', data),
  getMy: (params) => api.get('/bookings/my', { params }),
  getProvider: (params) => api.get('/bookings/provider', { params }),
  getById: (id) => api.get(`/bookings/${id}`),
  updateStatus: (id, status) => api.patch(`/bookings/${id}/status`, { status }),
  getSlots: (serviceId, date) => api.get(`/bookings/slots/${serviceId}`, { params: { date } }),
};
