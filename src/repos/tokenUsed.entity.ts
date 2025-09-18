import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TokenUsed } from 'src/entities/tokenUsed.entity';
import { Repository } from 'typeorm';

@Injectable()
export default class TokenUsedRepository {
  constructor(
    @InjectRepository(TokenUsed)
    public tokenUsedManager: Repository<TokenUsed>,
  ) {}
}
