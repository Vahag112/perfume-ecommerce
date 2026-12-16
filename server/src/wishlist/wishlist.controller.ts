import { Controller, Delete, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { WishlistService } from './wishlist.service';
import { AuthService } from '../auth/auth.service';
import { IsLoggedIn } from '../common/guards/auth.guard';
import type { Request } from 'express';


@UseGuards(IsLoggedIn)
@Controller('wishlist')
export class WishlistController {
    constructor(private readonly wishListService: WishlistService){}



    @Get()
    async wishList(@Req() req: Request){
        return await this.wishListService.getWishList(req.user!.id)
    }


    @Post(':id')
    async addToWishList(@Req() req: Request, @Param('id') id: string){
        return await this.wishListService.addWishList(req.user!.id, id)
    }

    @Delete(':id')
    async deleteFromWishList(@Req() req: Request, @Param('id') id: string){
        return await this.wishListService.deleteWishList(req.user!.id, id)
    }
    


}
