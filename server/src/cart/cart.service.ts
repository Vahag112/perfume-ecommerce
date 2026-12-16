import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '../../generated/prisma/client';

@Injectable()
export class CartService {
    constructor(private readonly prisma: PrismaService) { }

    async addToCart(userId: string, productId: string) {

        const product = await this.prisma.product.findUnique({
            where: {
                id: productId
            }
        })

        if (!product) {
            throw new NotFoundException('Product not found!')
        }

        return await this.prisma.cartItem.upsert({
            where: {
                userId_productId: {
                    userId,
                    productId
                }
            },
            create: {
                userId,
                productId,
                quantity: 1
            },
            update: {
                quantity: {
                    increment: 1
                }
            }
        })
    }


    async getCartList(userId: string) {
        return this.prisma.cartItem.findMany({
            where: {
                userId
            },
            include: {
                product: true
            }
        })
    }

    async updateCart(userId: string, productId: string, quantity: number) {

        try {
            return this.prisma.cartItem.update({
                where: {
                    userId_productId: {
                        userId,
                        productId
                    }
                },
                data: {
                    quantity
                }
            })

        } catch (error) {
            if (
                error instanceof Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2025'
            ) {
                throw new NotFoundException('Cart item not found!');
            }

            throw error;
        }
    }


    async deleteFromCart(userId:string, productId:string){
        return this.prisma.cartItem.delete({
            where: {
                userId_productId: {
                    userId,
                    productId
                }
            }
        })
    }

    async deleteAllFromCart(userId: string){
        return this.prisma.cartItem.deleteMany({
            where: {
                userId
            }
        })
    }

}

