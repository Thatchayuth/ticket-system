import { Controller, Post, Body, Get, UseGuards, HttpCode, HttpStatus, Query } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators';
import { Public } from './decorators/public.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() loginDto: LoginDto) {
    const result = await this.authService.login(loginDto.email, loginDto.password);
    return {
      success: true,
      data: result,
    };
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async getCurrentUser(@CurrentUser() user: any) {
    return {
      success: true,
      data: {
        id: user.id,
        email: user.email,
        displayName: user.displayName,
        role: user.role,
      },
    };
  }

  @Post('logout')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  async logout() {
    // For JWT, logout is handled client-side by removing the token
    // In production, you might want to implement token blacklisting
    return {
      success: true,
      message: 'Logged out successfully',
    };
  }

  @Public()
  @Post('line-login')
  @HttpCode(HttpStatus.OK)
  async lineLogin(@Body() body: { lineUserId: string; displayName?: string; pictureUrl?: string }) {
    const result = await this.authService.loginWithLine(
      body.lineUserId,
      body.displayName,
      body.pictureUrl
    );
    return {
      success: true,
      data: result,
    };
  }

  @Public()
  @Get('check-line-user')
  async checkLineUser(@Query('lineUserId') lineUserId: string) {
    if (!lineUserId) {
      return { success: false, exists: false };
    }
    const result = await this.authService.loginWithLine(lineUserId);
    return {
      success: true,
      data: result,
    };
  }
}
