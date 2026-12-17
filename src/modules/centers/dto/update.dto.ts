import { PartialType } from "@nestjs/swagger";
import { CreateCenterDto } from "./create.dto";

export class UpdateCenterdto extends PartialType(CreateCenterDto){}