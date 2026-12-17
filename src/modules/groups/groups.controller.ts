import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { GroupsService } from './groups.service';
import { CreateGroupDto } from './dto/create.group.dto';
import { AuthGuard } from 'src/common/guards/auth-guard';
import { RoleGuard } from 'src/common/guards/role-guard';
import { RolesGuard } from 'src/common/decorators/roles';
import { Roles } from 'generated/prisma/enums';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@ApiBearerAuth()
@Controller('groups')
export class GroupsController {
    constructor(private readonly groupService : GroupsService){}

    @ApiOperation({
        summary:`${Roles.admin}`
    })
    @UseGuards(AuthGuard,RoleGuard)
    @RolesGuard(Roles.admin)
    @Get("all")
    getAllGroups(@Req() req : Request){
        return this.groupService.getAllGroups(req['user'])
    }

    @ApiOperation({
        summary:`${Roles.admin}`
    })
    @UseGuards(AuthGuard,RoleGuard)
    @RolesGuard(Roles.admin)
    @Post()
    createGroup(
        @Body() payload : CreateGroupDto,
        @Req() req : Request
    ){
        return this.groupService.createGroup(payload,req['user'])
    }
}
