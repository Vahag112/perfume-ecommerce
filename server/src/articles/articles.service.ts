import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ArticlesService {
    constructor(private readonly prisma: PrismaService){}

    async getList(){
        return await this.prisma.article.findMany()
    }
}
