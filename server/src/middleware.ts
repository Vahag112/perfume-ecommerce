import { Injectable, NestMiddleware } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import type { NextFunction, Request, Response } from "express";
import { UsersService } from "./users/users.service";

@Injectable()
export class LoadCurrentUser implements NestMiddleware{
    constructor(private readonly jwtService: JwtService, private readonly usersService: UsersService){}

    async use(req: Request, res: Response, next: NextFunction) {
        const token = req.cookies?.accessToken 

        if(token){
            try {
                const decoded = await this.jwtService.verifyAsync(token, {secret: process.env.ASECRET})
                const user = await this.usersService.getUser(decoded.name)

                if(user){
                    req.user = {
                        username: user.username,
                        id: user.id,
                        avatar: user.avatar,
                        role: user.role
                    }
                }
            } catch (error) {
                ;
            }
        }

        next()
    }
}