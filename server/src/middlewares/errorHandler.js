import { AppError } from '../utils/AppError.js';

export const errorHandler = (err, req, res, next) => {
  let { statusCode = 500, message, isOperational } = err;

  // Prisma unique constraint
  if (err.code === 'P2002') {
    statusCode = 409;
    message = `${err.meta?.target?.join(', ')} already exists`;
    isOperational = true;
  }

  // Prisma record not found
  if (err.code === 'P2025') {
    statusCode = 404;
    message = 'Record not found';
    isOperational = true;
  }

  if (process.env.NODE_ENV === 'development') {
    console.error(err);
  }

  res.status(statusCode).json({
    status: 'error',
    message: isOperational ? message : 'Something went wrong',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};
