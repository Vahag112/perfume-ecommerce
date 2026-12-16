import { Controller, Get, Param, Req } from '@nestjs/common';
import { ProductsService } from './products.service';
import type { Request } from 'express';

@Controller('products')
export class ProductsController {
    constructor(private readonly productsService: ProductsService){}

    @Get()
    async getProductsList(@Req() req: Request){
        return await this.productsService.getList(req.user?.id)
    }

    @Get(':id')
    async getProduct(@Param('id') id: string, @Req() req: Request){
        return await this.productsService.getProduct(id, req.user?.id)
    }


   
}
