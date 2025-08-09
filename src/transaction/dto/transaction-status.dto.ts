import { IsString, IsNotEmpty } from 'class-validator';

export class TransactionStatusDto {
  @IsString()
  @IsNotEmpty()
  confirmationNumber: string;
}
