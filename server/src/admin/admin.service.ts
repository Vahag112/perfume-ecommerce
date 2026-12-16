import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
    constructor(private readonly prisma: PrismaService){}

    async dashboard(){
        const [products, users, orders, pendingOrders] = await Promise.all([
            this.prisma.product.count(),
            this.prisma.user.count({
                where: {
                    role: 'USER'
                }
            }),
            this.prisma.order.count(),
            this.prisma.order.count({
                where: {
                    status: 'PENDING'
                }
            })

        ])

        return {    
            products,
            users,
            orders,
            pendingOrders
        }

    }

}
