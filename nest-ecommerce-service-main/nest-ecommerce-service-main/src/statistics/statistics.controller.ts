import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { StatisticsService } from './statistics.service';
import { ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '../auth/auth.guard';

@ApiTags('Categories')
@Controller('statistics')
@UseGuards(AuthGuard)
export class StatisticsController {
  constructor(private readonly statisticsService: StatisticsService) {}

  @Get()
  async getAllStatistics() {
    return this.statisticsService.getDashboardStatistics();
  }

  @Get('monthly-sales')
  async getMonthlySales(@Query('year') year: string) {
    return this.statisticsService.getMonthlySales(year);
  }

  @Get('top-selling-products')
  async getTopSellingProducts(
    @Query('year') year: string,
    @Query('topCount') topCount: number,
    @Query('month') month: number,
  ) {
    return this.statisticsService.getTopSellingProducts(year, topCount, month);
  }

  @Get('top-categories')
  async getTopCategories(
    @Query('year') year: string,
    @Query('topCount') topCount: number,
    @Query('month') month: number,
  ) {
    return this.statisticsService.getTopCategories(year, topCount, month);
  }

  @Get('top-payment-methods')
  async getTopPaymentMethods(
    @Query('year') year: string,
    @Query('topCount') topCount: number,
    @Query('month') month: number,
  ) {
    return this.statisticsService.getTopPaymentMethods(year, topCount, month);
  }
}
