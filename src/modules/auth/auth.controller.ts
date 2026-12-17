import { Body, Controller, Patch, Post, Put } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { ForgetPasswordDto, SendOtpDto } from './dto/forget.password.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService : AuthService){}

    @Post("login")
    async login(@Body() payload : LoginDto){
        return this.authService.login(payload)
    }

    @Post("login/creator")
    async loginCreator(@Body() payload : LoginDto){
        return this.authService.loginCreator(payload)
    }

    @Post("send/otp")
    async sendOtp(@Body() payload : SendOtpDto){
        return this.authService.sendOtp(payload)
    }

    @Patch("forget/password")
    passwordChange(@Body() payload : ForgetPasswordDto){
        return this.authService.passwordChange(payload)
    }


}
