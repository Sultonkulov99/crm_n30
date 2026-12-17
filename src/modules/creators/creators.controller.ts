import { Body, Controller, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { CreatorsService } from './creators.service';
import { CreateCreatorDto } from './dto/create.dto';
import { AuthGuard } from 'src/common/guards/auth-guard';
import { Roles } from 'generated/prisma/client';
import { RolesGuard } from 'src/common/decorators/roles';
import { RoleGuard } from 'src/common/guards/role-guard';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@ApiBearerAuth()
@Controller('creators')
export class CreatorsController {
    constructor(private readonly creatorsService: CreatorsService) {}
    
    @ApiOperation({
        summary: `${Roles.superadmin}`    
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Get()
    async getAllCreators() {
        return this.creatorsService.getAllCreators();
    } 

    @ApiOperation({
        summary: `${Roles.superadmin}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin)
    @Post(":centerId")
    async createCreator(
        @Param("centerId", ParseIntPipe) centerId: number,
        @Body() payload: CreateCreatorDto
    ) {
        return this.creatorsService.createCreator(payload, centerId);
    }
}
 