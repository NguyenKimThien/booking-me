import { format, formatDistanceToNow, parseISO } from 'date-fns';

export const formatDate = (date, fmt = 'MMM d, yyyy') =>
  format(typeof date === 'string' ? parseISO(date) : date, fmt);

export const formatDateTime = (date) =>
  format(typeof date === 'string' ? parseISO(date) : date, 'MMM d, yyyy HH:mm');

export const timeAgo = (date) =>
  formatDistanceToNow(typeof date === 'string' ? parseISO(date) : date, { addSuffix: true });
