import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { AccountService } from './account.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AccountInfoDto } from './dto/account-info.dto';

@Controller('account')
@UseGuards(JwtAuthGuard)
export class AccountController {
  constructor(private accountService: AccountService) {}

  @Get('information')
  async getAccountInformation(@Query() query: AccountInfoDto) {
    return await this.accountService.getAccountInformation(query.accountNumber);
  }
}
