import { IsEmail, IsNotEmpty } from "class-validator";

export class authAdmin {
    @IsNotEmpty()
    @IsEmail()
    email!: string;

    @IsNotEmpty()
    password!: string;
}
