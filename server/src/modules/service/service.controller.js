import * as serviceService from './service.service.js';
import { catchAsync } from '../../utils/catchAsync.js';

export const getServicesController = catchAsync(async (req, res) => {
  const data = await serviceService.getServices(req.query);
  res.json({ status: 'success', data });
});

export const getServiceController = catchAsync(async (req, res) => {
  const service = await serviceService.getServiceById(req.params.id);
  res.json({ status: 'success', data: { service } });
});

export const createServiceController = catchAsync(async (req, res) => {
  const service = await serviceService.createService(req.user.id, req.body);
  res.status(201).json({ status: 'success', data: { service } });
});

export const updateServiceController = catchAsync(async (req, res) => {
  const service = await serviceService.updateService(req.params.id, req.user.id, req.body);
  res.json({ status: 'success', data: { service } });
});

export const deleteServiceController = catchAsync(async (req, res) => {
  await serviceService.deleteService(req.params.id, req.user.id);
  res.status(204).send();
});

export const setAvailabilityController = catchAsync(async (req, res) => {
  await serviceService.setAvailability(req.params.id, req.user.id, req.body.availability);
  res.json({ status: 'success', message: 'Availability updated' });
});

export const getProviderServicesController = catchAsync(async (req, res) => {
  const services = await serviceService.getProviderServices(req.user.id);
  res.json({ status: 'success', data: { services } });
});
