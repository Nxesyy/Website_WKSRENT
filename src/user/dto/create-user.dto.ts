import { IsEmail, IsNotEmpty, IsString, IsStrongPassword } from "class-validator"
import { Role } from "@prisma/client"

export class CreateUserDto {
    @IsNotEmpty()
    @IsString()
    name!: string
    
    @IsNotEmpty()
    @IsEmail()
    email!: string

    @IsNotEmpty()
    @IsString()
    phone!: string

    @IsNotEmpty()
    @IsStrongPassword()
    password!: string

    @IsNotEmpty()
    @IsString()
    role!: Role
}
