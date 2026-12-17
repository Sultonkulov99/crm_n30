import { Body, Controller, Get, Post, Req, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation } from '@nestjs/swagger';
import { TeachersService } from './teachers.service';
import { CreateTeacherDto } from './dto/create.teacher.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { Gender, Roles } from 'generated/prisma/enums';
import { AuthGuard } from 'src/common/guards/auth-guard';
import { RoleGuard } from 'src/common/guards/role-guard';
import { RolesGuard } from 'src/common/decorators/roles';

@ApiBearerAuth()
@Controller('teachers')
export class TeachersController {
    constructor(private readonly teacherService : TeachersService){}

    @ApiOperation({
        summary:`${Roles.creator}`
    })
    @UseGuards(AuthGuard,RoleGuard)
    @RolesGuard(Roles.admin,Roles.creator)
    @Get()
    getAllteachers(@Req() req : Request){
        return this.teacherService.getAllTeachers(req["user"])
    }

    @ApiOperation({
        summary:`${Roles.creator}, ${Roles.admin}`
    })
    @UseGuards(AuthGuard,RoleGuard)
    @RolesGuard(Roles.admin,Roles.creator)
    @ApiConsumes("multipart/form-data")
    @ApiBody({
        schema:{
            type:"object",
            properties:{
                fullname:{type:"string"},
                phone:{type:"string"},
                password:{type:"string"},
                birthdate: { type: "string", format: "date-time" },
                email:{type:"string"},
                gender:{type:"string",enum:Object.values(Gender)},
                groupIds : {type:"array"},
                branch_id: { type: "number" },
                photo:{type:"string",format:"binary"}
            }
        }
    })
    @Post()
    @UseInterceptors(FileInterceptor("photo",{
        storage: diskStorage({
            destination:join(process.cwd(),"src","uploads"),
            filename:(req,file,cb)=>{
                const fileName = Date.now() + extname(file.originalname)
                cb(null,fileName)
            }
        })
    }))
    createTeacher(
        @Body() payload : CreateTeacherDto,
        @Req() req : Request,
        @UploadedFile() file? : Express.Multer.File
    ){
        return this.teacherService.createTeacher(payload,req['user'],file?.filename)
    }
}
