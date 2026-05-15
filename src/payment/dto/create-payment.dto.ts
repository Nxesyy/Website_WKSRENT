import { IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreatePaymentDto {
  @IsInt()
  @IsNotEmpty()
  bookingId: number;

  @IsInt()
  @IsNotEmpty()
  amount: number;

  @IsString()
  @IsNotEmpty()
  paymentProof: string; // URL or File path
}
