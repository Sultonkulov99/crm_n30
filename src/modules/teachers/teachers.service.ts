import { ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateTeacherDto } from './dto/create.teacher.dto';
import argon from "argon2"

@Injectable()
export class TeachersService {
    constructor(private prisma: PrismaService) { }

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

    async getAllTeachers(user:{branch_id : number, center_id : number}) {
        await this.checkBranch(user,user.branch_id)
        let teachers = await this.prisma.teachers.findMany({
            select: {
                id: true,
                fullname: true,
                phone: true,
                email: true,
                photo: true,
                gender: true,
                birthdate: true,
                created_at: true
            },
            orderBy: {
                created_at: "desc"
            }
        })

        return {
            success: true,
            data: teachers
        }


    }

    async createTeacher(payload: CreateTeacherDto, user: { id: number, branch_id: number, center_id: number }, fileName?: string) {

        await this.checkBranch(user, payload.branch_id)
        const hashPassword = await argon.hash(payload.password)
        await this.prisma.teachers.create({
            data: {
                fullname: payload.fullname,
                phone: payload.phone,
                password: hashPassword,
                email: payload.email,
                birthdate: new Date(payload.birthdate),
                gender: payload.gender,
                photo: fileName,
                teachersGroups: {
                    create: payload.groupIds?.map((groupId) => ({
                        group_id: groupId,
                        branch_id: payload.branch_id
                    }))
                },
                branch_id: payload.branch_id,
                created_by: user.id
            }
        })

        return {
            success: true,
            mesaage: "Teacher created"
        }
    }
}
