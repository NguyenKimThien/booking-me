import * as authService from './auth.service.js';
import { catchAsync } from '../../utils/catchAsync.js';

export const registerController = catchAsync(async (req, res) => {
  const data = await authService.register(req.body);
  res.status(201).json({ status: 'success', data });
});

export const loginController = catchAsync(async (req, res) => {
  const data = await authService.login(req.body);
  res.json({ status: 'success', data });
});

export const refreshController = catchAsync(async (req, res) => {
  const data = await authService.refresh(req.body.refreshToken);
  res.json({ status: 'success', data });
});

export const logoutController = catchAsync(async (req, res) => {
  await authService.logout(req.user.id);
  res.json({ status: 'success', message: 'Logged out successfully' });
});

export const getMeController = catchAsync(async (req, res) => {
  res.json({ status: 'success', data: { user: req.user } });
});
