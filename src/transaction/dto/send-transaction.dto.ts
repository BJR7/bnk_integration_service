import { IsString, IsNotEmpty, IsNumber, Min } from 'class-validator';

export class SendTransactionDto {
  @IsString()
  @IsNotEmpty()
  destinationAccount: string;

  @IsNumber()
  @Min(0.01)
  amount: number;
}
