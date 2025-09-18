import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import AuthController from 'src/controllers/auth.controller';
import { Role } from 'src/entities/role.entity';
import { TokenUsed } from 'src/entities/tokenUsed.entity';
import { User } from 'src/entities/user.entity';
import { UserRole } from 'src/entities/userRole.entity';
import RoleRepository from 'src/repos/role.repo';
import TokenUsedRepository from 'src/repos/tokenUsed.entity';
import UserRepository from 'src/repos/user.repo';
import UserRoleRepository from 'src/repos/userRole.repo';
import AuthService from 'src/services/auth.service';

@Module({
  imports: [TypeOrmModule.forFeature([User, Role, UserRole, TokenUsed])],
  controllers: [AuthController],
  providers: [
    AuthService,
    UserRepository,
    UserRoleRepository,
    RoleRepository,
    TokenUsedRepository,
  ],
})
export class AuthModule {}
