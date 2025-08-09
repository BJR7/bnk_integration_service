import { IsString, IsNotEmpty } from 'class-validator';

export class AccountInfoDto {
  @IsString()
  @IsNotEmpty()
  accountNumber: string;
}
