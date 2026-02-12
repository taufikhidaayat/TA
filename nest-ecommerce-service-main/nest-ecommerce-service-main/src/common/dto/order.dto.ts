import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { OrderStatus } from '../enum/order-status.enum';
import { PaymentStatus } from '@prisma/client';
import { PaymentMethod } from '../enum/payment-method.enum';

export class OrderItemInput {
  @ApiProperty({
    example: 'product-uuid',
    description: 'ID of the product to order',
  })
  productId: string;

  @ApiProperty({
    example: 2,
    description: 'Quantity of the product to order',
  })
  quantity: number;
}

export class CreateOrderDto {
  @ApiProperty({
    example: 'user-uuid',
    description: 'The ID of the user placing the order',
  })
  userId: string;

  @ApiProperty({
    example: 'BANK_TRANSFER',
    description: 'The payment method used for the order',
    enum: PaymentMethod,
  })
  paymentMethod: PaymentMethod;

  @ApiPropertyOptional({
    example: 'Please deliver after 5 PM',
    description: 'Optional note for the order',
  })
  note?: string;

  @ApiPropertyOptional({
    type: [OrderItemInput],
    description: 'Optional list of products to order directly (for Buy Now)',
    example: [
      {
        productId: 'product-uuid',
        quantity: 1,
      },
    ],
  })
  items?: OrderItemInput[];
}

export class UpdateOrderDto {
  @ApiProperty({
    example: 'PAID',
    description: 'The updated status of the order',
    required: false,
  })
  orderStatus?: OrderStatus;

  @ApiProperty({
    example: 'CONFIRMED',
    description: 'The updated payment status',
    required: false,
  })
  paymentStatus?: PaymentStatus;

  @ApiProperty({
    example: 'QRIS',
    description: 'The updated payment method',
    required: false,
  })
  paymentMethod?: PaymentMethod;
}
