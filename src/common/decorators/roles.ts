import { SetMetadata } from "@nestjs/common";
import { Roles } from "generated/prisma/enums";

export const RolesGuard = (...roles : Roles[]) => SetMetadata("roles",roles)