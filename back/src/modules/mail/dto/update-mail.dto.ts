import { PartialType } from '@nestjs/mapped-types';
import { CreateMailDto } from './create-mail.dto';
import { IsUUID } from 'class-validator';

export class UpdateMailDto extends PartialType(CreateMailDto) {
  @IsUUID()
  id: string;
}
