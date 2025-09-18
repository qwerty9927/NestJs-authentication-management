import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import LoginRequest from 'src/dtos/auth/loginRequest';
import RegisterRequest from 'src/dtos/auth/registerRequest';
import { AuthGuard } from 'src/guards/auth.guard';
import { RolesGuard } from 'src/guards/role.guard';
import AuthService from 'src/services/auth.service';

@Controller('api/auth')
export default class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  @HttpCode(200)
  async loginAsync(
    @Res({ passthrough: true }) res: Response,
    @Body() request: LoginRequest,
  ) {
    const result = await this.authService.loginAsync(request);

    return result;
  }

  @Post('register')
  async registerAsync(@Body() request: RegisterRequest) {
    return await this.authService.registerAsync(request);
  }

  @Post('refresh')
  @HttpCode(200)
  async refreshTokenAsync(@Req() req: Request) {
    const header = req.headers['x-refresh-token'];
    const token = Array.isArray(header) ? header[0] : header;
    if (!token) {
      throw new BadRequestException('Token is missing!');
    }

    const result = await this.authService.refreshTokenAsync(token);

    return result;
  }

  @Post('logout')
  @HttpCode(200)
  @UseGuards(AuthGuard)
  async logoutAsync(@Req() req: Request) {
    const token = req.headers['authorization']?.split('Bearer ')[1];
    if (!token) {
      throw new BadRequestException('Token is missing!');
    }

    return await this.authService.logoutAsync(req.user, token);
  }

  @Get(':id')
  @HttpCode(200)
  @UseGuards(AuthGuard, new RolesGuard(['admin']))
  async getProfileAsync(@Param('id') id: number) {
    return await this.authService.getProfileByIdAsync(id);
  }
}
