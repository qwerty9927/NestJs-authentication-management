import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export default class UserRepository {
  constructor(
    @InjectRepository(User)
    public userManager: Repository<User>,
  ) {}

  async getUserByUsernameAsync(username: string) {
    return this.userManager.findOneBy({ username });
  }

  async findUserByConditionAsync(...condition: any) {
    return await this.userManager.findOne({
      where: condition,
      relations: {
        userRoles: {
          role: true,
        },
      },
    });
  }
}
