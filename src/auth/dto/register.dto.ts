import { IsEmail, IsNotEmpty, IsString, IsStrongPassword } from "class-validator"

export class RegisterDto {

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
}