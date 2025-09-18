import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import * as crypto from 'crypto';
import LoginRequest from 'src/dtos/auth/loginRequest';
import RegisterRequest from 'src/dtos/auth/registerRequest';
import UserRepository from 'src/repos/user.repo';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';
import {
  HashingConfig,
  JwtConfig,
} from 'src/interfaces/configuration.interface';
import { JwtService } from '@nestjs/jwt';
import RoleRepository from 'src/repos/role.repo';
import { UserRole } from 'src/entities/userRole.entity';
import UserRoleRepository from 'src/repos/userRole.repo';
import TokenUsedRepository from 'src/repos/tokenUsed.entity';

@Injectable()
export default class AuthService {
  hashingConfig: HashingConfig | undefined;
  jwtConfig: JwtConfig | undefined;

  constructor(
    private userRepository: UserRepository,
    private roleRepository: RoleRepository,
    private userRoleRepository: UserRoleRepository,
    private tokenUsedRepository: TokenUsedRepository,
    private configService: ConfigService,
    private jwtService: JwtService,
  ) {
    this.hashingConfig = configService.get<HashingConfig>('hashing');
    this.jwtConfig = configService.get<JwtConfig>('jwt');
  }

  async loginAsync(request: LoginRequest) {
    const foundUser = await this.userRepository.findUserByConditionAsync({
      username: request.username,
    });

    if (!foundUser) {
      throw new UnauthorizedException('User is not found!');
    }

    if (!(await bcrypt.compare(request.password, foundUser.password))) {
      throw new UnauthorizedException('Password incorrect!');
    }

    const payload = {
      id: foundUser.id,
      username: foundUser.username,
      roles: foundUser.userRoles.map((ur) => ur.role.name),
    };

    const accessToken = await this.jwtService.signAsync(payload, {
      expiresIn: this.jwtConfig?.accessExpiresIn,
    });

    const refreshToken = await this.jwtService.signAsync(payload, {
      expiresIn: this.jwtConfig?.refreshExpiresIn,
    });

    return { accessToken, refreshToken };
  }

  async registerAsync(request: RegisterRequest) {
    const foundUser = await this.userRepository.getUserByUsernameAsync(
      request.username,
    );

    if (foundUser) {
      throw new BadRequestException('User has been existed');
    }
    const salt = this.hashingConfig?.salt || 0;
    const hashString = await bcrypt.hash(request.password, salt);

    const foundRole = await this.roleRepository.roleManager.findOneBy({
      name: 'user',
    });

    if (foundRole) {
      const userRole = new UserRole();
      userRole.roleId = foundRole.id;

      await this.userRepository.userManager.save({
        ...request,
        password: hashString,
        userRoles: [userRole],
      });
    } else {
      throw new BadRequestException('Create user failed');
    }

    return true;
  }

  async refreshTokenAsync(token: string) {
    try {
      const extraction = await this.jwtService.verifyAsync(token, {
        secret: this.jwtConfig?.secret,
      });

      if (!extraction) {
        throw new BadRequestException('Invalid refresh token');
      }

      const { iat, exp, ...payload } = extraction;

      const newAccessToken = await this.jwtService.signAsync(payload, {
        expiresIn: this.jwtConfig?.accessExpiresIn,
      });

      const newRefreshToken = await this.jwtService.signAsync(payload, {
        expiresIn: this.jwtConfig?.refreshExpiresIn,
      });

      const hashString = crypto.createHash('md5').update(token).digest('hex');

      await this.tokenUsedRepository.tokenUsedManager.save({
        token: hashString,
        userId: payload.id,
      });

      return {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
      };
    } catch (err) {
      throw new BadRequestException('Token invalid or expired');
    }
  }

  async logoutAsync(user: UserPayload | undefined, token: string) {
    const foundUser = await this.userRepository.userManager.findOneBy({
      username: user?.username,
    });

    if (!foundUser) {
      throw new BadRequestException('Logout failed!');
    }

    const hashString = crypto.createHash('md5').update(token).digest('hex');

    await this.tokenUsedRepository.tokenUsedManager.save({
      token: hashString,
      userId: foundUser.id,
    });

    return true;
  }

  async getProfileByIdAsync(id: number) {
    const result = await this.userRepository.userManager.findOneBy({ id });
    if (!result) {
      throw new NotFoundException('User is not found!');
    }

    return {
      id: result?.id,
      name: result?.name,
    };
  }
}
