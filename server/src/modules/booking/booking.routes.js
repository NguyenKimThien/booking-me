import { Router } from 'express';
import { authenticate } from '../../middlewares/authenticate.js';
import { authorize } from '../../middlewares/authorize.js';
import { validate } from '../../middlewares/validate.js';
import { createBookingSchema, updateBookingStatusSchema } from './booking.validation.js';
import {
  createBookingController,
  getMyBookingsController,
  getProviderBookingsController,
  getBookingController,
  updateBookingStatusController,
  getAvailableSlotsController,
} from './booking.controller.js';

const router = Router();

router.get('/slots/:serviceId', getAvailableSlotsController);

router.use(authenticate);

router.post('/', authorize('CUSTOMER'), validate(createBookingSchema), createBookingController);
router.get('/my', getMyBookingsController);
router.get('/provider', authorize('PROVIDER'), getProviderBookingsController);
router.get('/:id', getBookingController);
router.patch('/:id/status', validate(updateBookingStatusSchema), updateBookingStatusController);

export default router;
