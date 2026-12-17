import { ConflictException, ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateStaffDto } from './dto/create.dto';
import * as argon from 'argon2'

@Injectable()
export class StaffService {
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

    async getStaff(branchId: number, user: { branch_id: number, center_id: number }) {

        await this.checkBranch(user, branchId)

        const staff = await this.prisma.staff.findMany({
            where: {
                branch_id: branchId
            },
            select: {
                id: true,
                fullname: true,
                role: true,
                phone: true,
                email: true,
                photo: true,
                birthdate: true,
                branch_id: true,
                created_at: true
            }
        })
        return {
            success: true,
            data: staff
        }
    }

    async createStaff(payload: CreateStaffDto ,user: { branch_id: number, center_id: number }, fileName?: string) {

        await this.checkBranch(user, payload.branch_id)
        
        const existStaff = await this.prisma.staff.findFirst({
            where: {
                phone: payload.phone,
                branch_id: payload.branch_id
            }
        })

        if (existStaff) {
            throw new ConflictException("Staff already exists in this branch")
        }

        const hashPassword = await argon.hash(payload.password)
        await this.prisma.staff.create({
            data: {
                ...payload,
                photo:fileName,
                birthdate: new Date(payload.birthdate),
                password: hashPassword
            }
        })

        return {
            success: true,
            message: "Staff created successfully"
        }
    }
}
