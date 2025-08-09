import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AccountService {
  constructor(private configService: ConfigService) {}

  async getAccountInformation(
    accountNumber: string,
  ): Promise<{ name: string; status: string }> {
    // Mock data - replace with external API call
    const mockAccounts = {
      '1234567890': { name: 'John Doe', status: 'active' },
      '0987654321': { name: 'Jane Smith', status: 'inactive' },
      '1111111111': { name: 'Bob Johnson', status: 'suspended' },
    };

    const account = mockAccounts[accountNumber];
    if (account) {
      return account;
    }

    // Default response for unknown accounts
    return { name: 'Unknown Account', status: 'not_found' };
  }

  // Future implementation with external API
  private async callExternalApi(accountNumber: string) {
    const apiUrl = this.configService.get<string>('externalApi.baseUrl');
    // TODO: Implement HTTP client call to external API
    // return this.httpService.get(`${apiUrl}/accounts/${accountNumber}`);
  }
}
