import { Router } from 'express';
import { authenticate } from '../../middlewares/authenticate.js';
import { authorize } from '../../middlewares/authorize.js';
import { validate } from '../../middlewares/validate.js';
import { createServiceSchema, updateServiceSchema, availabilitySchema } from './service.validation.js';
import {
  getServicesController,
  getServiceController,
  createServiceController,
  updateServiceController,
  deleteServiceController,
  setAvailabilityController,
  getProviderServicesController,
} from './service.controller.js';

const router = Router();

router.get('/', getServicesController);
router.get('/my', authenticate, authorize('PROVIDER'), getProviderServicesController);
router.get('/:id', getServiceController);

router.use(authenticate, authorize('PROVIDER', 'ADMIN'));
router.post('/', validate(createServiceSchema), createServiceController);
router.patch('/:id', validate(updateServiceSchema), updateServiceController);
router.delete('/:id', deleteServiceController);
router.put('/:id/availability', validate(availabilitySchema), setAvailabilityController);

export default router;
