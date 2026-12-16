import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class WishlistService {
    constructor(private readonly prisma: PrismaService) { }

    async getWishList(userId: string) {
        return await this.prisma.wishList.findMany({
            where: {
                userId
            },
            include: {
                product: true
            }
        })
    }


    async addWishList(userId: string, productId: string) {
        await this.prisma.wishList.upsert({
            where: { userId_productId: { userId, productId } },
            update: {},
            create: { userId, productId },
        })

        return { message: 'item added' }
    }

    async deleteWishList(userId: string, productId: string) {
        await this.prisma.wishList.deleteMany({
            where: { userId, productId },
        })

        return { message: 'item deleted' }
    }


}
