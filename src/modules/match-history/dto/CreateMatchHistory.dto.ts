import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class CreateMatchHistoryDto {
  @ApiPropertyOptional({
    example: 1,
    description:
      'شناسه کاربر هدف (اختیاری؛ در صورت عدم ارسال، کاربر جاری در نظر گرفته می‌شود)',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  userId?: number;

  @ApiPropertyOptional({
    example: 'match-001',
    maxLength: 50,
    description: 'شناسه یکتای مچ یا سشن بازی',
  })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  match_id?: string;

  @ApiProperty({
    example: 15,
    minimum: 0,
    description: 'تعداد کیل‌ها در مسابقه',
  })
  @Type(() => Number)
  @IsInt()
  @Min(0)
  kills: number;

  @ApiProperty({
    example: 4,
    minimum: 0,
    description: 'تعداد مرگ‌ها در مسابقه',
  })
  @Type(() => Number)
  @IsInt()
  @Min(0)
  deaths: number;

  @ApiProperty({
    example: 250,
    minimum: 0,
    description: 'میزان XP کسب‌شده در مسابقه',
  })
  @Type(() => Number)
  @IsInt()
  @Min(0)
  xp_earned: number;
}
