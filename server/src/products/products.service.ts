import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Product } from '../../generated/prisma/client';

 type ProductWithWishlist = Product & { isWishlisted: boolean }


@Injectable()
export class ProductsService {
    constructor(private readonly prisma: PrismaService) { }

    async getList(userId?: string) {
        const products = await this.prisma.product.findMany()

        const wished = userId
            ? await this.prisma.wishList.findMany({
                where: { userId },
                select: { productId: true },
            })
            : []

        const wishedIds = new Set(wished.map((w) => w.productId))

        return products.map((product) => ({
            ...product,
            isWishlisted: wishedIds.has(product.id),
        }))
    }

    async getProduct(id: string, userId?: string): Promise<ProductWithWishlist> {
        const product = await this.prisma.product.findUnique({ where: { id } })

        if (!product) throw new NotFoundException()

        const wished = userId
            ? await this.prisma.wishList.findUnique({
                where: { userId_productId: { userId, productId: id } },
                select: { id: true },
            })
            : null

        return { ...product, isWishlisted: !!wished }
    }


}
