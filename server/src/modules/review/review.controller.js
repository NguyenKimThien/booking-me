import * as reviewService from './review.service.js';
import { catchAsync } from '../../utils/catchAsync.js';

export const createReviewController = catchAsync(async (req, res) => {
  const review = await reviewService.createReview(req.user.id, req.body);
  res.status(201).json({ status: 'success', data: { review } });
});

export const getServiceReviewsController = catchAsync(async (req, res) => {
  const data = await reviewService.getServiceReviews(req.params.serviceId, req.query);
  res.json({ status: 'success', data });
});

export const deleteReviewController = catchAsync(async (req, res) => {
  await reviewService.deleteReview(req.params.id, req.user.id, req.user.role);
  res.status(204).send();
});
