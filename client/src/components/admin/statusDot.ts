import type { OrderStatus } from '@/types/admin';

/** Colour dot per order status (StatusBadge, order timeline); always paired with a text label. */
export const statusDot: Record<OrderStatus, string> = {
  PENDING: 'bg-warning',
  CONFIRMED: 'bg-primary',
  PROCESSING: 'bg-primary',
  SHIPPED: 'bg-accent',
  DELIVERED: 'bg-success',
  CANCELLED: 'bg-danger',
};
