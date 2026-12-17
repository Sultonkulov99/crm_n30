import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { BranchesService } from './branches.service';
import { CreateBranchDto } from './dto/create.dto';
import type { Request } from "express"
import { AuthGuard } from 'src/common/guards/auth-guard';
import { RoleGuard } from 'src/common/guards/role-guard';
import { RolesGuard } from 'src/common/decorators/roles';
import { Roles } from 'generated/prisma/enums';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@ApiBearerAuth()
@Controller('branches')
export class BranchesController {
    constructor(private readonly branchesService: BranchesService) {}

    @ApiOperation({
        summary: `${Roles.creator}`
    }) 
    @UseGuards(AuthGuard,RoleGuard)
    @RolesGuard(Roles.creator)
    @Get()
    async getAllBranches(@Req() req : Request) {
        return this.branchesService.getAllBranches(req["user"]);
    }

    @ApiOperation({
        summary: `${Roles.creator}`
    }) 
    @UseGuards(AuthGuard,RoleGuard)
    @RolesGuard(Roles.creator)
    @Post()
    async createBranch(
        @Req() req : Request,
        @Body() payload: CreateBranchDto
    ) {
        return this.branchesService.createBranch(payload,req["user"]);
    }
}
