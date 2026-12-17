import { Injectable, Logger, OnModuleInit } from "@nestjs/common";
import { PrismaService } from "../database/prisma.service";
import argon from "argon2";

@Injectable()
export class UserSeeder implements OnModuleInit {
    constructor(private prisma: PrismaService) { }

    async onModuleInit() {

        const existSuperAdmin = await this.prisma.staff.findFirst({
            where: {
                phone: "+998975661099"
            }
        })

        if (existSuperAdmin) {
            Logger.log("✅ Superadmin alread exist")
        } else {
            await this.prisma.staff.create({
                data: {
                    fullname: "Abduxoshum sultonqulov",
                    phone: "+998975661099",
                    email: "sultonqulov99@gmail.com",
                    password: await argon.hash("Benazir99!"),
                    role: "superadmin",
                    birthdate: new Date("199-10-10"),
                    branch_id: null
                }
            })

            Logger.log("✅ Superadmin created")
        }


    }
}