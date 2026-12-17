import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateGroupDto } from './dto/create.group.dto';
@Injectable()
export class GroupsService {
    constructor(private prisma: PrismaService) { }

    async getAllGroups(user: { branch_id: number }) {
        let allGroups = await this.prisma.groups.findMany({
            where: {
                branch_id: user.branch_id,
                status: "active"
            }
        })

        return {
            success: true,
            data: allGroups
        }
    }

    async createGroup(payload: CreateGroupDto, user: { branch_id: number, id: number }) {

        const existCourse = await this.prisma.courses.findFirst({
            where: {
                id: payload.course_id,
                branch_id: user.branch_id,
                status: "active"
            }
        })

        if (!existCourse) {
            throw new NotFoundException("Course not found with this id")
        }

        const existGroup = await this.prisma.groups.findFirst({
            where: {
                name: payload.name,
                branch_id: user.branch_id
            }
        })

        if (existGroup) {
            throw new ConflictException("Group name already exist with this branch")
        }
        let current_date = new Date().getTime()
        let start_date = new Date(payload.start_date).getTime()
        if (current_date > start_date) {
            throw new BadRequestException("Invalid start_date")
        }

        let existRoom = await this.prisma.rooms.findFirst({
            where: {
                id: payload.room_id,
                branch_id: user.branch_id
            }
        })

        if (!existRoom) {
            throw new NotFoundException("Room not found with this branch")
        }

        const roomGroups = await this.prisma.groups.findMany({
            where: {
                room_id: payload.room_id,
                branch_id: user.branch_id,
                week_days: {
                    hasSome: payload.week_days
                }
            }
        });

        function getMinutes(time: string) {
            const [hours, minutes] = time.split(":").map(Number);
            return hours * 60 + minutes;
        }

        // Yangi guruh vaqti
        const start = getMinutes(payload.start_time);
        const end = start + (existCourse.duration_hours);

        // Mavjud guruhlarning vaqtini tekshirish
        const conflicts = await Promise.all(
            roomGroups.map(async (group) => {
                const course = await this.prisma.courses.findFirst({
                    where: {
                        id: group.course_id
                    },
                    select: {
                        duration_hours: true
                    }
                });

                if (!course) {
                    throw new NotFoundException("Course not found");
                }

                const existingStart = getMinutes(group.start_time);
                const existingEnd = existingStart + (course.duration_hours);

                // Vaqtlar kesishishini tekshirish
                return start <= existingEnd && end >= existingStart;
            })
        );

        const isRoomBusy = conflicts.some(Boolean);

        if (isRoomBusy) {
            throw new ConflictException("Room is already booked at this time");
        }

        let existBranchTeacherIds = await this.prisma.teachers.findMany({
            where:{
                branch_id:user.branch_id
            },select:{
                id:true
            }
        })
        console.log("existBranchTeacherIds",existBranchTeacherIds)
        payload.teacherIds?.map((teacherId)=>{
            if(!existBranchTeacherIds.find((teacher)=>teacher.id == teacherId)){
                throw new NotFoundException(`Teacher with id ${teacherId} not found in this branch`)
            }
        })

        let existBranchStudentIds = await this.prisma.students.findMany({
            where:{
                branch_id:user.branch_id
            },select:{ 
                id:true
            }
        })
        payload.studentIds?.map((studentId)=>{
            if(!existBranchStudentIds.find((student)=>student.id == studentId)){
                throw new NotFoundException(`Student with id ${studentId} not found in this branch`)
            }
        }) 

        await this.prisma.groups.create({
            data:{
                name:payload.name,
                branch_id:user.branch_id,
                created_by : user.id,
                course_id:payload.course_id,
                room_id : payload.room_id,
                start_time:payload.start_time,
                start_date: new Date(payload.start_date),
                week_days:payload.week_days,
                teachersGroups: {
                    create : payload.teacherIds?.map((teacherId) => ({
                        teacher_id: teacherId,
                        branch_id: user.branch_id
                    }))
                },
                groupStudents:{
                    create : payload.studentIds?.map((studentId) => ({
                        student_id : studentId,
                        branch_id : user.branch_id
                    }))
                }

            }
        })

        return {
            success: true,
            message: "Group created!"
        }
    }
}
