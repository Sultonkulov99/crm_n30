import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateBranchDto } from './dto/create.dto';

@Injectable()
export class BranchesService {
    constructor(private prisma: PrismaService) { }

    async getAllBranches(user : {center_id : number}) {
        const branches = await this.prisma.branches.findMany({
            where:{
                center_id: user.center_id
            },
            select:{
                id:true,
                name:true,
                phone:true,
                address:true,
                created_at:true
            }
        })

        return {
            success:true,
            data: branches
        }
    }

    async createBranch(payload: CreateBranchDto, user : {center_id : number}) {

        let existBranch = await this.prisma.branches.findFirst({
            where:{
                phone:payload.phone
            }
        })

        if(existBranch){
            throw new ConflictException("Branch already exist with this phone")
        }

        await this.prisma.branches.create({
            data: {
                ...payload,
                center_id: user.center_id
            }
        })

        return {
            success: true,
            message: "Branch created!"
        }   
    }
}
