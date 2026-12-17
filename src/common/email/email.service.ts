import { MailerService } from "@nestjs-modules/mailer";
import { Injectable } from "@nestjs/common";

@Injectable()
export class EmailService{
    constructor(private mailerService : MailerService){}

    async sendEmail(email : string, code : number){
        await this.mailerService.sendMail({
            to:email,
            subject:"Tasdiqlash kodi!",
            template:"index",
            context:{
                code
            }
        })
    }
}