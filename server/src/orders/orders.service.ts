import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { OrdersDto } from './dto/orders.dto';

@Injectable()
export class OrdersService {
    constructor(private readonly prisma: PrismaService) { }

    async createOrder(userId: string, dto: OrdersDto) {
        const cartItems = await this.prisma.cartItem.findMany({
            where: {
                userId
            },
            include: {
                product: true
            }
        })

        if (cartItems.length === 0) {
            throw new BadRequestException('Your cart is empty')
        }

        const totalAmount = cartItems.reduce((total, item) => {
            return total + item.product.price * item.quantity
        }, 0)


        return await this.prisma.$transaction(async (tx) => {

            const order = await tx.order.create({
                data: {
                    userId,
                    totalAmount,

                    customerName: dto.customerName,
                    phone: dto.phone,
                    address: dto.address,
                    city: dto.city,
                    comment: dto.comment,

                    paymentMethod: dto.paymentMethod,

                    orderItems: {
                        create: cartItems.map(item => ({
                            productId: item.productId,
                            productName: item.product.name,
                            productImage: item.product.img,
                            unitPrice: item.product.price,
                            volume: item.product.volume,
                            quantity: item.quantity
                        }))
                    }
                },
                include: {
                    orderItems: true
                }
            });

            await tx.cartItem.deleteMany({
                where: {
                    userId
                }
            });

            return order;
        });


    }



    async getUserOrders(userId: string){
        return this.prisma.order.findMany({
            where: {
                userId
            },
            include: {
                orderItems: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        })
    }

    async getOrderById(userId: string, orderId: string){
        const order = await this.prisma.order.findFirst({
            where: {
                id: orderId,
                userId
            },
            include: {
                orderItems: true
            }
        })

        if(!order){
            throw new NotFoundException('Order not found')
        }

        return order
    }


}
