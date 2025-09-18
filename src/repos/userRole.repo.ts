import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserRole } from 'src/entities/userRole.entity';
import { Repository } from 'typeorm';

@Injectable()
export default class UserRoleRepository {
  constructor(
    @InjectRepository(UserRole)
    public userRoleManager: Repository<UserRole>,
  ) {}
}
