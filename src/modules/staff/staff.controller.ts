import { Body, Controller, Get, Param, ParseIntPipe, Post, Req, UnsupportedMediaTypeException, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { StaffService } from './staff.service';
import { RoleGuard } from 'src/common/guards/role-guard';
import { AuthGuard } from 'src/common/guards/auth-guard';
import { Roles } from 'generated/prisma/enums';
import { RolesGuard } from 'src/common/decorators/roles';
import { CreateStaffDto } from './dto/create.dto';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';

@ApiBearerAuth()
@Controller('staff')
export class StaffController {
    constructor(private readonly staffService: StaffService) { }

    @ApiOperation({
        summary: `${Roles.admin} ${Roles.creator}`
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Get(":branchId")
    async getStaff(
        @Param("branchId", ParseIntPipe) branchId: number,
        @Req() req: Request
    ) {
        return this.staffService.getStaff(branchId, req["user"])
    }

    @ApiOperation({
        summary: `${Roles.admin} ${Roles.creator}`
    })
    @ApiConsumes("multipart/form-data")
    @ApiBody({
        schema: {
            type: "object",
            properties: {
                fullname: { type: "string" },
                role: { type: "string", enum: Object.values(Roles) },
                phone: { type: "string" },
                email: { type: "string" },
                birthdate: { type: "string", format: "date-time" },
                password: { type: "string" },
                branch_id: { type: "number" },
                photo: { type: "string", format: "binary" }
            }
        }
    })
    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.admin, Roles.creator)
    @Post()
    @UseInterceptors(FileInterceptor("photo", {
        storage: diskStorage({
            destination: join(process.cwd(), "src", "uploads"),
            filename: (req, file, cb) => {
                const fileName = Date.now() + extname(file.originalname)
                cb(null, fileName)
            }
        }),
        fileFilter: (req, file, cb) => {
            const allowFileTypes = [".jpg", ".png", ".svg", ".webp", ".jpeg"]

            if (!allowFileTypes.includes(extname(file.originalname))) {
                cb(new UnsupportedMediaTypeException(), false)
            }

            cb(null, true)

        }
    }))
    async createStaff(
        @Body() payload: CreateStaffDto,
        @Req() req: Request,
        @UploadedFile() file?: Express.Multer.File,
    ) {
        console.log("payload", payload)
        return this.staffService.createStaff(payload, req["user"],file?.filename)
    }
}
