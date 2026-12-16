import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { User } from '../types/users.types';
import { join } from 'path';
import { existsSync, unlinkSync } from 'fs';

@Injectable()
export class UsersService {
    constructor(private readonly prisma: PrismaService){}

    async getUser(username: string){
        return await this.prisma.user.findUnique({
            where: {
                username
            }
        })
    }


    async addUser(user: User){
        return await this.prisma.user.create({
            data: user
        })
    }


    async setRefreshTokenHash(username: string, hash: string | null){
        await this.prisma.user.update({
            where: {
                username
            },
            data: {
                refreshTokenHash: hash
            }
        })

        
    }


    async updateAvatar(username: string, filename: string){

        const user = await this.prisma.user.findFirst({
            where: {username}
        })

        if(!user){
            throw new NotFoundException('User not found')
        }

        const oldAvatar = user.avatar

        const updatedUser = await this.prisma.user.update({
            where: {username},
            data: {
                avatar: filename
            },
            select: {
                username: true,
                id: true,
                avatar: true
            }
        })

        if(oldAvatar){
            const oldAvatarPath = join(
                process.cwd(),
                'uploads',
                'avatars',
                oldAvatar
            )

            if(existsSync(oldAvatarPath)){
                unlinkSync(oldAvatarPath)
            }
        }
        
        return updatedUser
    }


    async deleteAvatar(username:string){
        return await this.prisma.user.update({
            where: {
                username
            },
            data: {
                avatar: null
            },
            select: {
                username: true,
                id: true,
                avatar: true
            }
        })
    }

}
