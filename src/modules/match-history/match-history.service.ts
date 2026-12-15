import { Injectable } from '@nestjs/common';
import { Auth, UserRole } from '../auth/entities/auth.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { MatchHistory } from './entities/match-history.entity';
import { Repository } from 'typeorm';

export interface CurrentUserPayload {
  id: number;
  role: UserRole;
}

@Injectable()
export class MatchHistoryService {
  constructor(
    @InjectRepository(MatchHistory)
    private readonly matchHistory: Repository<MatchHistory>,
    @InjectRepository(Auth)
    private readonly users: Repository<Auth>,
  ) {}

  
}
