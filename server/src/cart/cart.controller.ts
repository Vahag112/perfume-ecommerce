import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { CartService } from './cart.service';
import { IsLoggedIn } from '../common/guards/auth.guard';
import type { Request } from 'express';
import { UpdateCartDto } from './dto/update-cart.dto';


@UseGuards(IsLoggedIn)
@Controller('cart')
export class CartController {
    constructor(private readonly cartService: CartService) { }

    @Post(':productId')
    async addToCart(@Param('productId') productId: string, @Req() req: Request) {


        return this.cartService.addToCart(req.user!.id, productId)
    }


    @Get()
    async getCartList(@Req() req: Request) {
        return this.cartService.getCartList(req.user!.id)
    }


    @Patch(':productId')
    async updateCart(@Param('productId') productId: string, @Body() dto: UpdateCartDto, @Req() req: Request) {
        return this.cartService.updateCart(req.user!.id, productId, dto.quantity)
    }

    @Delete(':productId')
    deleteFromCart(@Param('productId') productId: string, @Req() req: Request) {
        return this.cartService.deleteFromCart(req.user!.id, productId)
    }

    @Delete()
    deleteAllFromCart(@Req() req: Request) {
        return this.cartService.deleteAllFromCart(req.user!.id)
    }

}
