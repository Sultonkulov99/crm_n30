import { Body, Controller, Get, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create.dto';
import { AuthGuard } from 'src/common/guards/auth-guard';
import { RoleGuard } from 'src/common/guards/role-guard';
import { RolesGuard } from 'src/common/decorators/roles';
import { Roles } from 'generated/prisma/enums';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

@ApiBearerAuth()
@Controller('courses')
export class CoursesController {
    constructor(private readonly courseService : CoursesService){}

    @ApiOperation({
        summary : `${Roles.admin},${Roles.creator}`
    }) 
    @UseGuards(AuthGuard,RoleGuard)
    @RolesGuard(Roles.admin,Roles.creator)
    @Get(":branchId")
    async getCourses(
        @Param("branchId",ParseIntPipe) branchId : number,
        @Req() req : Request
    ){
        return this.courseService.getCourses(branchId,req["user"])
    }

    @ApiOperation({
        summary : `${Roles.admin} and ${Roles.creator}`
    }) 
    @UseGuards(AuthGuard,RoleGuard)
    @RolesGuard(Roles.admin,Roles.creator)
    @Post()
    async createCourse(
        @Body() payload :CreateCourseDto,
        @Req() req : Request
    ){
        return this.courseService.createCourse(payload,req["user"])
    }
}
