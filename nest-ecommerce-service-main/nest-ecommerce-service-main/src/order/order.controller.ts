import {
  Controller,
  Get,
  Post,
  Put,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { OrderService } from './order.service';
import { ApiBody, ApiExtraModels, ApiTags } from '@nestjs/swagger';
import { CreateOrderDto } from '../common/dto/order.dto';
import { PaginationMetaDto } from '../common/dto/pagination-meta.dto';
import { PaymentMethod } from '../common/enum/payment-method.enum';
import { PaginationMetaOrderDto } from '../common/dto/pagination-meta-order.dto';
import { OrderQueryDto } from '../common/dto/order-query.dto';
import { AuthGuard } from '../auth/auth.guard';
import { JwtPayload } from '../common/dto/interface/jwt-payload.interface';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorators';
import { RoleUser } from '../common/enum/role-user.enum';
import { RolesGuard } from '../auth/roles.guard';

@ApiTags('Orders')
@ApiExtraModels(PaginationMetaDto)
@Controller('orders')
@UseGuards(AuthGuard)
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Get('user')
  async getAllOrdersByUserId(
    @CurrentUser() user: JwtPayload,
    @Query() query: OrderQueryDto,
  ) {
    return this.orderService.getAllOrdersByUserId(user.sub, query);
  }

  @Get('items/:id')
  async getItemsOrderById(
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
  ) {
    return this.orderService.getItemsOrderById(user, id);
  }

  @Get(':id')
  async getOrderById(@CurrentUser() user: JwtPayload, @Param('id') id: string) {
    return this.orderService.getOrderById(user, id);
  }

  @Get()
  async getAllOrders(@Query() query: PaginationMetaOrderDto) {
    return this.orderService.getAllOrders(query);
  }

  @Post()
  @ApiBody({ type: CreateOrderDto })
  async createOrder(
    @CurrentUser() user: JwtPayload,
    @Body()
    body: {
      paymentMethod: PaymentMethod;
      note?: string;
      items?: {
        productId: string;
        quantity: number;
      }[];
    },
  ) {
    return this.orderService.createOrder(user.sub, body);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RoleUser.ADMIN)
  @Post('by-admin')
  async createOrderByAdmin(
    @CurrentUser() user: JwtPayload,
    @Body()
    body: {
      items: {
        productId: string;
        quantity: number;
      }[];
      amountPaid: number;
    },
  ) {
    return this.orderService.createOrderByAdmin(user.sub, body);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RoleUser.ADMIN)
  @Put('pre-shipping-check/:id')
  async preShippingCheckOrder(
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
  ) {
    return this.orderService.preShippingCheckOrder(user.sub, id);
  }

  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RoleUser.ADMIN)
  @Put('mark-as-done/:id')
  async markAsDoneOrder(
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
  ) {
    return this.orderService.markAsDoneOrder(user.sub, id);
  }

  @Put(':id')
  async updatePaymentMethod(
    @CurrentUser() user: JwtPayload,
    @Param('id') id: string,
    @Body() body: { paymentMethod: PaymentMethod },
  ) {
    return this.orderService.updatePaymentMethod(user.sub, id, body);
  }
}
