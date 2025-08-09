import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async validateUser(username: string, pass: string): Promise<any> {
    // Mock user validation - replace with real user lookup
    const mockUsers = [
      { id: 1, username: 'admin', password: 'admin123' },
      { id: 2, username: 'user', password: 'user123' },
    ];

    const user = mockUsers.find(
      (u) => u.username === username && u.password === pass,
    );
    if (user) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(user: any) {
    const payload = { username: user.username, sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
