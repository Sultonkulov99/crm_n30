import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateRoomDto } from './dto/create.dto';

@Injectable()
export class RoomsService {
    constructor(private prisma: PrismaService) { }

    async getAllRooms(branchId: number, user: { branch_id: number, center_id: number }) {
        if (user.branch_id && user.branch_id !== branchId) {
            throw new ForbiddenException("You are not authorized to create room in this branch")
        } else {
            const existBranch = await this.prisma.branches.findFirst({
                where: {
                    center_id: user.center_id,
                    id: branchId
                }
            })

            if (!existBranch) {
                throw new ForbiddenException("You are not authorized to create room in this branch")
            }
        }

        const existBranch = await this.prisma.branches.findFirst({
            where:{
                id : branchId
            }
        })

        if(!existBranch){
            throw new NotFoundException("Branch not found with this id")
        }
        let rooms = await this.prisma.rooms.findMany({
            where: {
                branch_id: branchId
            },
            select: {
                id: true,
                name: true,
                capacity: true,
                created_at: true
            }
        })


        return {
            success: true,
            data: rooms
        }
    }

    async createRoom(payload: CreateRoomDto, branchId: number, user: { branch_id: number, center_id: number }) {

        if (user.branch_id && user.branch_id !== branchId) {
            throw new ForbiddenException("You are not authorized to create room in this branch")
        } else {
            const existBranch = await this.prisma.branches.findFirst({
                where: {
                    center_id: user.center_id,
                    id: branchId
                }
            })

            if (!existBranch) {
                throw new ForbiddenException("You are not authorized to create room in this branch")
            }
        }

        const existRoom = await this.prisma.rooms.findFirst({
            where: {
                branch_id: branchId,
                name: payload.name
            }
        })

        if (existRoom) {
            throw new ConflictException("Room already exist with this name")
        }

        await this.prisma.rooms.create({
            data: {
                ...payload,
                branch_id: branchId
            }
        })

        return {
            success: true,
            message: "Room created!"
        }
    }
}

