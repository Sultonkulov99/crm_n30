import { Body, Controller, Get, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import { RoomsService } from './rooms.service';
import { CreateRoomDto } from './dto/create.dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { Roles } from 'generated/prisma/enums';
import { AuthGuard } from 'src/common/guards/auth-guard';
import { RoleGuard } from 'src/common/guards/role-guard';
import { RolesGuard } from 'src/common/decorators/roles';

@ApiBearerAuth()
@Controller('rooms')
export class RoomsController {
    constructor(private readonly roomsService: RoomsService) {}

    @ApiOperation({
        summary:`${Roles.admin}, ${Roles.creator}`
    })
    @UseGuards(AuthGuard,RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Get(":branchId")
    getAllRooms(
        @Req() req : Request,
        @Param("branchId", ParseIntPipe) branchId : number
    ) {
        return this.roomsService.getAllRooms(branchId,req["user"]);
    }

    @ApiOperation({
        summary:`${Roles.admin}, ${Roles.creator}`
    })
    @UseGuards(AuthGuard,RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Post(":branchId")
    async createRoom(
        @Req() req : Request,
        @Param("branchId", ParseIntPipe) branchId: number,
        @Body() payload : CreateRoomDto
    ) {
        return this.roomsService.createRoom(payload, branchId,req["user"]);
    }
}
