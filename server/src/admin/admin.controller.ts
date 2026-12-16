import { Controller, Get, UseGuards } from '@nestjs/common';
import { IsLoggedIn } from '../common/guards/auth.guard';
import { AdminGuard } from './guards/admin.guard';
import { AdminService } from './admin.service';


@UseGuards(IsLoggedIn, AdminGuard)
@Controller('admin')
export class AdminController {
    constructor(private readonly adminService: AdminService){}

    @Get('dashboard')
    async dashboard(){
        return await this.adminService.dashboard()
    }

}
