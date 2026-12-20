
import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Req,
  UseGuards,
} from '@nestjs/common';

import {
  ApiTags,
  ApiSecurity,
  ApiOperation,
} from '@nestjs/swagger';

import { OrdersService } from './orders.service.js';

import { DemoAuthGuard } from '../auth/demo-auth.guard.js';

import type {
  DemoRequest,
} from '../auth/demo-auth.guard.js';

@ApiTags('Pedidos')
@ApiSecurity('demo-user')
@Controller('orders')
@UseGuards(DemoAuthGuard)
export class OrdersController {
  constructor(
    private readonly ordersService: OrdersService,
  ) { }

  @Get()
  @ApiOperation({
    summary: 'Listar pedidos permitidos ao usuário',
  })
  findAll(@Req() request: DemoRequest,) {
    return this.ordersService.findAll(
      request.demoUser,
    );
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Consultar detalhes de um pedido',
  })
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @Req() request: DemoRequest,
  ) {
    return this.ordersService.findOne(
      id,
      request.demoUser,
    );
  }
}
