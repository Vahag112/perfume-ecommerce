import { BadRequestException, Body, Controller, Get, HttpCode, Post, Req, Res, UnauthorizedException, UseGuards } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { AuthService } from './auth.service';
import argon2 from 'argon2'
import { RegisterDto } from './dto/register.dto';
import { User } from '../types/users.types';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { compareTokenHash, hashToken } from '../utility';
import type { CookieOptions, Request, Response } from 'express';
import { IsGuest, IsLoggedIn } from '../common/guards/auth.guard';


const cookieOpts: CookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax'
}

@Controller('auth')
export class AuthController {
    constructor(private readonly usersService: UsersService, private readonly authService: AuthService, private readonly jwtService: JwtService) { }


    @UseGuards(IsGuest)
    @Post('register')
    async register(@Body() body: RegisterDto) {

        if (body.password !== body.password2) {
            throw new BadRequestException('Wrong repeat')
        }

        const hash = await argon2.hash(body.password)

        const user: User = {
            username: body.username,
            password: hash
        }

        await this.usersService.addUser(user)


        return {
            message: 'User added!'
        }

    }

    @UseGuards(IsGuest)
    @Post('login')
    @HttpCode(200)
    async login(@Body() body: LoginDto, @Res({ passthrough: true }) res: Response) {
        const user = await this.usersService.getUser(body.username)

        if (!user) {
            throw new BadRequestException('Wrong username or password')
        }

        const isValid = await argon2.verify(user.password, body.password)

        if (!isValid) {
            throw new BadRequestException('Wrong username or password')
        }

        const payload = {
            name: user.username,
            id: user.id
        }

        const accessToken = await this.jwtService.signAsync(payload, { secret: process.env.ASECRET, expiresIn: '15m' })
        const refreshToken = await this.jwtService.signAsync(payload, { secret: process.env.RSECRET, expiresIn: '3d' })

        await this.usersService.setRefreshTokenHash(user.username, hashToken(refreshToken))

        res.cookie('accessToken', accessToken, { ...cookieOpts, maxAge: 1000 * 60 * 15 })
        res.cookie('refreshToken', refreshToken, { ...cookieOpts, maxAge: 1000 * 60 * 60 * 24 * 3 })


        return {
            username: user.username,
            id: user.id,
            avatar: user.avatar,
            role: user.role
        }


    }


    @Post('refresh')
    @HttpCode(200)
    async refresh(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
        const token = req.cookies?.refreshToken

        if (!token) {
            throw new UnauthorizedException('token not found')
        }

        let decoded

        try {
            decoded = await this.jwtService.verifyAsync(token, { secret: process.env.RSECRET })
        } catch (error) {
            throw new UnauthorizedException('Invalid token')
        }

        const user = await this.usersService.getUser(decoded.name)

        if (!user || !user.refreshTokenHash || !compareTokenHash(token, user.refreshTokenHash)) {
            if (user) return this.usersService.setRefreshTokenHash(user.username, null)
            throw new UnauthorizedException('Refresh token revoked')
        }

        const payload = {
            name: user.username,
            id: user.id
        }


        const newAccessToken = await this.jwtService.signAsync(payload, { secret: process.env.ASECRET, expiresIn: '15m' })
        const newRefreshToken = await this.jwtService.signAsync(payload, { secret: process.env.RSECRET, expiresIn: '3d' })

        await this.usersService.setRefreshTokenHash(user.username, hashToken(newRefreshToken))

        res.cookie('accessToken', newAccessToken, { ...cookieOpts, maxAge: 1000 * 60 * 15 })
        res.cookie('refreshToken', newRefreshToken, { ...cookieOpts, maxAge: 1000 * 60 * 60 * 24 * 3 })


        return {
            message: 'token refreshed'
        }

    }


    @UseGuards(IsLoggedIn)
    @Post('logout')
    @HttpCode(200)
    async logout(@Req() req:Request , @Res({passthrough: true}) res: Response){
        
        const token = req.cookies?.refreshToken 

        if(token){
            try {
                const decoded = await this.jwtService.verifyAsync(token, {secret: process.env.RSECRET})
                const user = await this.usersService.getUser(decoded.name)
                if(user){
                    await this.usersService.setRefreshTokenHash(user.username, null)
                }
            } catch {
                ;
            }
        }

        res.clearCookie('accessToken', {...cookieOpts})
        res.clearCookie('refreshToken', {...cookieOpts})


        return{
            message: 'logged out'
        }
    }

    @UseGuards(IsLoggedIn)
    @Get('me')
    async me(@Req() req: Request){
        return {
            username: req.user?.username,
            id: req.user?.id,
            avatar: req.user?.avatar,
            role: req.user?.role
        }
    }

}


