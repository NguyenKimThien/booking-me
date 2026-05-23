import { Router } from 'express';
import { authenticate } from '../../middlewares/authenticate.js';
import { authorize } from '../../middlewares/authorize.js';
import { validate } from '../../middlewares/validate.js';
import { updateProfileSchema, changePasswordSchema } from './user.validation.js';
import {
  getProfileController,
  updateProfileController,
  changePasswordController,
  getAllUsersController,
} from './user.controller.js';

const router = Router();

router.use(authenticate);

router.get('/profile', getProfileController);
router.patch('/profile', validate(updateProfileSchema), updateProfileController);
router.patch('/change-password', validate(changePasswordSchema), changePasswordController);
router.get('/', authorize('ADMIN'), getAllUsersController);

export default router;
