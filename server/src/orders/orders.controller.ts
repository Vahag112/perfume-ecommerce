import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { IsLoggedIn } from '../common/guards/auth.guard';
import type { Request } from 'express';
import { OrdersDto } from './dto/orders.dto';


@UseGuards(IsLoggedIn)
@Controller('orders')
export class OrdersController {
    constructor(private readonly ordersService: OrdersService){ }

    @Post()
    createOrder(@Req() req: Request, @Body() dto: OrdersDto){
        return this.ordersService.createOrder(req.user!.id, dto)
    }


    @Get()
    getUserOrders(@Req() req: Request){
        return this.ordersService.getUserOrders(req.user!.id)
    }

    @Get(':id')
    getOrderById(@Req() req: Request, @Param('id') id: string){
        return this.ordersService.getOrderById(req.user!.id, id)
    }

   

}
