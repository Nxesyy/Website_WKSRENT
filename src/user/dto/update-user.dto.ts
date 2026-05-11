import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import {IsOptional, IsString, IsStrongPassword } from 'class-validator';
import { Role } from '@prisma/client';

export class UpdateUserDto extends PartialType(CreateUserDto) { 
    @IsOptional()
    @IsString()
    name!: string
    
    @IsOptional()
    @IsString()
    email!: string

   
    @IsOptional()
    @IsString()
    phone!: string

   
    @IsOptional()
    @IsStrongPassword()
    password!:string

    @IsOptional()
    @IsString()
    role!: Role
}