import { IsNotEmpty, IsNumber, IsString } from "class-validator";


export class CreateSpaceDto {
    @IsNotEmpty()
    @IsString()
    name: string;

    @IsNotEmpty()
    @IsString()
    type: string;

    @IsNotEmpty()
    @IsNumber()
    capacity: number;

    @IsNotEmpty()
    @IsNumber()
    pricePerHour: number;

    @IsNotEmpty()
    @IsNumber()
    ownerId: number;
}
