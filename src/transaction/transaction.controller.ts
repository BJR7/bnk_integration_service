import { Controller, Post, Get, Body, Query, UseGuards } from '@nestjs/common';
import { TransactionService } from './transaction.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { SendTransactionDto } from './dto/send-transaction.dto';
import { TransactionStatusDto } from './dto/transaction-status.dto';

@Controller('transaction')
@UseGuards(JwtAuthGuard)
export class TransactionController {
  constructor(private transactionService: TransactionService) {}

  @Post('send')
  async sendTransaction(@Body() sendTransactionDto: SendTransactionDto) {
    return await this.transactionService.sendTransaction(
      sendTransactionDto.destinationAccount,
      sendTransactionDto.amount,
    );
  }

  @Get('status')
  async getTransactionStatus(@Query() query: TransactionStatusDto) {
    return await this.transactionService.getTransactionStatus(
      query.confirmationNumber,
    );
  }
}
