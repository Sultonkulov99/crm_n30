import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './core/database/prisma.module';
import { SeederModule } from './core/seed/seeder.module';
import { CentersModule } from './modules/centers/centers.module';
import { BranchesModule } from './modules/branches/branches.module';
import { AuthModule } from './modules/auth/auth.module';
import { CreatorsModule } from './modules/creators/creators.module';
import { RoomsModule } from './modules/rooms/rooms.module';
import { CoursesModule } from './modules/courses/courses.module';
import { StaffModule } from './modules/staff/staff.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { TeachersModule } from './modules/teachers/teachers.module';
import { EmailModule } from './common/email/email.module';
import { RedisModule } from '@nestjs-modules/ioredis';
import { StudentsModule } from './modules/students/students.module';
import { GroupsModule } from './modules/groups/groups.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal:true
    }),
    ServeStaticModule.forRoot({
      rootPath:join(process.cwd(),"src","uploads"),
      serveRoot:"/files"
    }),
    PrismaModule,
    SeederModule,
    AuthModule,
    CentersModule,
    BranchesModule,
    CreatorsModule,
    RoomsModule,
    CoursesModule,
    StaffModule,
    TeachersModule,
    EmailModule,
    RedisModule,
    StudentsModule,
    GroupsModule
  ],
})
export class AppModule {}
