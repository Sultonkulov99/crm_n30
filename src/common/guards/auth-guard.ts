import { BadRequestException, CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private jwtService: JwtService) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {

        let req = context.switchToHttp().getRequest()

        let token = req.headers.authorization
        if (!token) {
            throw new UnauthorizedException()
        }

        token = req.headers.authorization.split(" ")[1]
        try {
            let user = this.jwtService.verify(token, { secret: process.env.JWT_SECRET })

            req.user = user

            return true
        } catch (error: any) {
            if (error.name === "TokenExpiredError") {
                throw new UnauthorizedException("Token expired")
            }
            throw new BadRequestException(error.message)
        }
    }
}