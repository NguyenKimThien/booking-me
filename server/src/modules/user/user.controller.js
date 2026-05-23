import * as userService from './user.service.js';
import { catchAsync } from '../../utils/catchAsync.js';

export const getProfileController = catchAsync(async (req, res) => {
  const user = await userService.getProfile(req.user.id);
  res.json({ status: 'success', data: { user } });
});

export const updateProfileController = catchAsync(async (req, res) => {
  const user = await userService.updateProfile(req.user.id, req.body);
  res.json({ status: 'success', data: { user } });
});

export const changePasswordController = catchAsync(async (req, res) => {
  await userService.changePassword(req.user.id, req.body);
  res.json({ status: 'success', message: 'Password updated successfully' });
});

export const getAllUsersController = catchAsync(async (req, res) => {
  const data = await userService.getAllUsers(req.query);
  res.json({ status: 'success', data });
});
