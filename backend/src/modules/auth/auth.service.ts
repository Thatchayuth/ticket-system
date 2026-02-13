import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';

export interface JwtPayload {
  sub: number;
  email: string;
  role: string;
}

export interface LoginResponse {
  accessToken: string;
  user: {
    id: number;
    email: string;
    displayName: string;
    role: string;
  };
}

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.usersService.findByEmail(email);
    
    if (!user || !user.password) {
      return null;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    
    if (!isPasswordValid) {
      return null;
    }

    const { password: _, ...result } = user;
    return result;
  }

  async login(email: string, password: string): Promise<LoginResponse> {
    const user = await this.validateUser(email, password);

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    if (!user.isActive) {
      throw new UnauthorizedException('User account is disabled');
    }

    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    return {
      accessToken: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        displayName: user.displayName,
        role: user.role,
      },
    };
  }

  async loginWithLine(lineUserId: string, displayName?: string, pictureUrl?: string): Promise<LoginResponse> {
    // Find or create user with lineUserId
    let user = await this.usersService.findByLineUserId(lineUserId);

    if (!user) {
      // Create new user for LINE login
      user = await this.usersService.createOrUpdateLineUser(
        lineUserId,
        displayName || 'LINE User'
      );
    }

    if (!user.isActive) {
      throw new UnauthorizedException('User account is disabled');
    }

    const payload: JwtPayload = {
      sub: user.id,
      email: user.email || '',
      role: user.role,
    };

    return {
      accessToken: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email || '',
        displayName: user.displayName,
        role: user.role,
      },
    };
  }

  async validateJwtPayload(payload: JwtPayload) {
    try {
      const user = await this.usersService.findOne(payload.sub);
      
      if (!user || !user.isActive) {
        throw new UnauthorizedException();
      }

      return user;
    } catch (error) {
      throw new UnauthorizedException();
    }
  }
}
