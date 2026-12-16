import { CanActivate, ExecutionContext, ForbiddenException, UnauthorizedException } from "@nestjs/common";
import { Request } from "express";

export class IsLoggedIn implements CanActivate{
    canActivate(context: ExecutionContext): boolean{
        const req = context.switchToHttp().getRequest() as Request

        if(!req.user){
            throw new UnauthorizedException()
        }
        return true
    }
}

export class IsGuest implements CanActivate{
    canActivate(context: ExecutionContext): boolean {
        const req = context.switchToHttp().getRequest() as Request

        if(req.user){
            throw new ForbiddenException()
        }
        return true
    }
}
