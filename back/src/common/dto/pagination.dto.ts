import { ApiProperty } from '@nestjs/swagger';
import {
  IsInt,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Min,
} from 'class-validator';

export class PaginationDto {
  @IsOptional()
  @IsInt()
  @IsPositive()
  @IsNumber()
  @Min(1)
  @ApiProperty({
    default: 10,
    description: 'How may you want by page?',
    required: false,
  })
  limit?: number;
  @IsOptional()
  @IsNumber()
  @ApiProperty({
    default: 0,
    description: 'Skip products by offset, default 0 for page 1',
    required: false,
  })
  offset?: number;
  @IsOptional()
  @IsNumber()
  @ApiProperty({
    default: 1,
    description: 'Defaul init page is 1?',
    required: false,
  })
  page?: number;
  @IsOptional()
  @IsString()
  @ApiProperty({
    default: '',
    description: 'You can search by name, branch, provider...',
    required: false,
  })
  search?: string;
}
