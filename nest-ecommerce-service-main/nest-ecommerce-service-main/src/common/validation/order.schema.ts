import { z } from 'zod';

export const uuidSchema = z.string().uuid({
  message: 'Invalid UUID format',
});

export const getOrderByIdSchema = z.object({
  id: uuidSchema,
});

export const createOrderSchema = z.object({
  userId: z.string().uuid('Invalid user ID'),
});

export const updateOrderSchema = z.object({
  orderStatus: z
    .enum(['PENDING', 'PAID', 'SHIPPED', 'COMPLETED', 'CANCELLED'])
    .optional(),
  paymentStatus: z
    .enum(['PENDING', 'CONFIRMED', 'FAILED', 'CANCELLED'])
    .optional(),
});
