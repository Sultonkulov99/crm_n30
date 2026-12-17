import { Body, Controller, Get, Post, Req, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { StudentsService } from './students.service';
import { CreateStudentDto } from './dto/create.student.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation } from '@nestjs/swagger';
import { RolesGuard } from 'src/common/decorators/roles';
import { AuthGuard } from 'src/common/guards/auth-guard';
import { RoleGuard } from 'src/common/guards/role-guard';
import { Gender, Roles } from 'generated/prisma/enums';

@ApiBearerAuth()
@Controller('students')
export class StudentsController {
    constructor(private readonly studentService: StudentsService) { }

    @ApiOperation({
        summary: `${Roles.creator}, ${Roles.admin}` 
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Get()
    getStudents(@Req() req : Request){
        return this.studentService.getStudents(req["user"])
    }

    @ApiOperation({
        summary: `${Roles.creator}, ${Roles.admin}` 
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @ApiConsumes("multipart/form-data")
    @ApiBody({
        schema: {
            type: "object",
            properties: {
                fullname: { type: "string" },
                phone: { type: "string" },
                password: { type: "string" },
                birthdate: { type: "string", format: "date-time" },
                email: { type: "string" },
                gender: { type: "string", enum: Object.values(Gender) },
                groupIds: { type: "array" },
                branch_id: { type: "number" },
                photo: { type: "string", format: "binary" }
            }
        }
    })
    @Post()
    @UseInterceptors(FileInterceptor("photo", {
        storage: diskStorage({
            destination: join(process.cwd(), "src", "uploads"),
            filename: (req, file, cb) => {
                const fileName = Date.now() + extname(file.originalname)
                cb(null, fileName)
            }
        })
    }))
    async createStudent(
        @Body() payload: CreateStudentDto,
        @Req() req : Request,
        @UploadedFile() file: Express.Multer.File
    ) {
        return this.studentService.createStudent(payload, req["user"], file?.filename);
    }
}
