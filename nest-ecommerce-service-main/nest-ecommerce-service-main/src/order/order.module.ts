import { Module } from '@nestjs/common';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { AuthModule } from '../auth/auth.module';
import { OrderSchedulerService } from './order-scheduler/order-scheduler.service';

@Module({
  controllers: [OrderController],
  providers: [OrderService, OrderSchedulerService],
  imports: [AuthModule],
})
export class OrderModule {}
