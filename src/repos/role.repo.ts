import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Role } from 'src/entities/role.entity';
import { Repository } from 'typeorm';

@Injectable()
export default class RoleRepository {
  constructor(
    @InjectRepository(Role)
    public roleManager: Repository<Role>,
  ) {}
}
