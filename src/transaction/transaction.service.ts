import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class TransactionService {
  private transactions = new Map<string, string>(); // In-memory storage for demo

  constructor(private configService: ConfigService) {}

  async sendTransaction(
    destinationAccount: string,
    amount: number,
  ): Promise<{ confirmationNumber: string }> {
    // Generate a mock confirmation number
    const confirmationNumber = this.generateConfirmationNumber();

    // Mock transaction processing - set initial status
    this.transactions.set(confirmationNumber, 'in progress');

    // Simulate some processing time and random status updates
    setTimeout(() => {
      const statuses = ['in progress', 'cancelled', 'delayed'];
      const randomStatus =
        statuses[Math.floor(Math.random() * statuses.length)];
      this.transactions.set(confirmationNumber, randomStatus);
    }, 5000); // Update status after 5 seconds

    return { confirmationNumber };
  }

  async getTransactionStatus(
    confirmationNumber: string,
  ): Promise<{ status: string }> {
    const status = this.transactions.get(confirmationNumber) || 'not_found';
    return { status };
  }

  private generateConfirmationNumber(): string {
    const timestamp = Date.now().toString();
    const random = Math.random().toString(36).substring(2, 8);
    return `TXN${timestamp}${random}`.toUpperCase();
  }

  // Future implementation with external API
  private async callExternalTransactionApi(
    destinationAccount: string,
    amount: number,
  ) {
    const apiUrl = this.configService.get<string>('externalApi.baseUrl');
    // TODO: Implement HTTP client call to external API
    // return this.httpService.post(`${apiUrl}/transactions`, { destinationAccount, amount });
  }
}
