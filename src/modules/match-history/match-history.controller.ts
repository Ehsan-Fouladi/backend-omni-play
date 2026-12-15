import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { MatchHistoryService } from './match-history.service';

@Controller('match-history')
export class MatchHistoryController {
  constructor(private readonly matchHistoryService: MatchHistoryService) {}
}
