import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateCourseDto } from './dto/create.dto';

@Injectable()
export class CoursesService {
    constructor(private prisma: PrismaService) { }

    private async checkBranchs(user: { branch_id: number, center_id: number }, branchIds: number[]) {
        if (user.branch_id) {
            const existCenter = await this.prisma.branches.findFirst({
                where: {
                    id: user.branch_id
                },
                select: {
                    center_id: true
                }
            })

            const allBranches = await this.prisma.branches.findMany({
                where: {
                    center_id: existCenter?.center_id
                },
                select: {
                    id: true
                }
            })

            for (let branchId of branchIds) {
                if (!allBranches.some(b => b.id === branchId)) {
                    throw new BadRequestException(`You can't add course to this branchId=${branchId}`)
                }
            }

        } else {
            const allBranches = await this.prisma.branches.findMany({
                where: {
                    center_id: user.center_id
                },
                select: {
                    id: true
                }
            })

            for (let branchId of branchIds) {
                if (!allBranches.some(b => b.id === branchId)) {
                    throw new BadRequestException(`You can't add course to this branchId=${branchId}`)
                }
            }
        }
    }
    private async checkBranch(user: { branch_id: number, center_id: number }, branchId: number) {
        if (user.center_id) {
            const existBranch = await this.prisma.branches.findFirst({
                where: {
                    center_id: user.center_id,
                    id: branchId
                }
            })

            if (!existBranch) {
                throw new ForbiddenException("You can't add staff to this branch")
            }
        } else {
            if (branchId != user.branch_id) {
                throw new ForbiddenException("You can't add staff to this branch")
            }
        }
    }

    async getCourses(branchId: number, user: { branch_id: number, center_id: number }) {
        const existBranch = await this.prisma.branches.findFirst({
            where: {
                id: branchId
            }
        })

        if (!existBranch) {
            throw new NotFoundException("Branch not found with this id")
        }

        await this.checkBranch(user, branchId)

        const courses = await this.prisma.courses.findMany({
            where: {
                branch_id: branchId
            },
            select: {
                id: true,
                name: true,
                duration_hours: true,
                duration_month: true,
                price: true,
                description: true,
                created_at: true
            },
            orderBy: {
                created_at: "desc"
            }
        })

        return {
            success: true,
            data: courses
        }
    }

    async createCourse(payload: CreateCourseDto, user: { branch_id: number, center_id: number }) {

        await this.checkBranchs(user, payload.branchIds)

        const existCourse = await this.prisma.courses.findFirst({
            where: {
                name: payload.name,
                branch_id: {
                    in: payload.branchIds
                }
            }
        })

        if (existCourse) {
            throw new BadRequestException("Course with this name already exists")
        }

        for (let branchId of payload.branchIds) {
            await this.prisma.courses.create({
                data: {
                    name: payload.name,
                    duration_hours: payload.duration_hours,
                    duration_month: payload.duration_month,
                    description: payload.description,
                    price: payload.price,
                    branch_id: branchId
                }
            })
        }

        return {
            success: true,
            message: "Course created successfully"
        }
    }
}
