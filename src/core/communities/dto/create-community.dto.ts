import { IsIn, IsNotEmpty, IsString, MaxLength } from 'class-validator';
import type { CommunityType } from '../community.type';

export class CreateCommunityDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  name!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  description!: string;

  @IsString()
  @IsIn(['public', 'private'])
  type!: CommunityType;
}
