import { Controller, Post, Req, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { UsersService } from './users.service';
import { IsLoggedIn } from '../common/guards/auth.guard';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Express, Request } from 'express';
import { mkdirSync } from 'fs';
import { diskStorage } from 'multer';
import { randomUUID } from 'crypto';
import { extname } from 'path';


const uploadPath = './uploads/avatars'

mkdirSync(uploadPath, {recursive: true})

const avatarStorage = diskStorage({
    destination: uploadPath,

    filename: (req, file, callback) => {
        const uniqueName = `${randomUUID()}${extname(file.originalname)}`

        callback(null, uniqueName)
    }
})


@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService){}

    @UseGuards(IsLoggedIn)
    @Post('avatar')
    @UseInterceptors(FileInterceptor('avatar', {
         storage: avatarStorage,
        limits: {
            fileSize: 2 * 1024 * 1024
        },
        fileFilter: (req, file, callback) => {
            if (!file.mimetype.startsWith('image/')) {
                return callback(
                    new Error('Only image files are allowed!'),
                    false
                );
            }

            callback(null, true);
        }
    }))
    async uploadAvatar(@UploadedFile() file: Express.Multer.File, @Req() req: Request ){
        return this.usersService.updateAvatar(req.user!.username, file.filename)
    }
    
}
