import { Router } from 'express';
import { authenticate } from '../../middlewares/authenticate.js';
import { authorize } from '../../middlewares/authorize.js';
import { validate } from '../../middlewares/validate.js';
import { createReviewSchema } from './review.validation.js';
import {
  createReviewController,
  getServiceReviewsController,
  deleteReviewController,
} from './review.controller.js';

const router = Router();

router.get('/service/:serviceId', getServiceReviewsController);

router.use(authenticate);
router.post('/', authorize('CUSTOMER'), validate(createReviewSchema), createReviewController);
router.delete('/:id', deleteReviewController);

export default router;
