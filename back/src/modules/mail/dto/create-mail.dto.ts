import { IsOptional } from 'class-validator';

export class CreateMailDto {
  @IsOptional()
  //contactGeneral?: ContactNexus;
  @IsOptional()
  //chatItUp?: ChatItUp;
  @IsOptional()
  //stayInTheLoop?: StayInTheLoop;
  type: number;
}
