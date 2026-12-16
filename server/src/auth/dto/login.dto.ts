import { IsNotEmpty, IsString } from "class-validator";

export class LoginDto {
    @IsString()
    @IsNotEmpty({message: 'Fill the field'})
    username!: string

    @IsString()
    @IsNotEmpty({message: 'Fill the field'})
    password!: string
}