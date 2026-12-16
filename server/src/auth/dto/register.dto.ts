import { IsNotEmpty, IsString } from "class-validator";

export class RegisterDto {
    @IsString()
    @IsNotEmpty({message: 'Fill the field'})
    username!: string

    @IsString()
    @IsNotEmpty({message: 'Fill the field'})
    password!: string

    @IsString()
    @IsNotEmpty({message: 'Fill the field'})
    password2!: string
}