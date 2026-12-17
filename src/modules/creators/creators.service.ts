import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateCreatorDto } from './dto/create.dto';
import argon from "argon2"

@Injectable()
export class CreatorsService {
    constructor(private prisma: PrismaService) {}

    async getAllCreators() {
        const creators = await this.prisma.creators.findMany({
            select: {
                id: true,
                fullname: true,
                phone: true,
                center:{
                    select:{
                        id:true,
                        name:true
                    }
                },
                created_at: true
            },
            orderBy:{
                created_at: "desc"
            }
        });

        return {
            success: true,
            data: creators
        };
    }

    async createCreator(payload: CreateCreatorDto,centerId: number) {
        const hashedPassword = await argon.hash(payload.password);

        await this.prisma.creators.create({
            data:{
                fullname: payload.fullname,
                password: hashedPassword,
                phone: payload.phone,
                center_id: centerId,
            }
        });

        return {
            success: true,
            message: 'Creator created!',
        };
    }
}
