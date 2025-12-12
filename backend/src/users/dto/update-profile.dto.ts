import { IsOptional, IsString, IsIn } from 'class-validator';

export class UpdateProfileDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  bio?: string;

  @IsOptional()
  @IsString()
  homeCity?: string;

  @IsOptional()
  @IsIn(['beginner', 'intermediate', 'advanced', 'expert'])
  skillLevel?: string;

  @IsOptional()
  @IsString()
  preferredPlayTimes?: string;

  @IsOptional()
  @IsString()
  avatar?: string;
}
