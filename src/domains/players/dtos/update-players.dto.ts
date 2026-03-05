import { IsString } from "class-validator";

export class UpdatePlayerDTO {
    @IsString()
    readonly name?: string;
}