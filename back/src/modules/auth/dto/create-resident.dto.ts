import {
  IsArray,
  IsBoolean,
  IsEmail,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateUserResidentDto {
  @IsString()
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  @MaxLength(20)
  @IsOptional()
  @Matches(/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+{}[\]:;<>,.?/~`]).{8,}$/, {
    message:
      'La contraseña debe tener al menos una mayúscula, un número, un símbolo y mínimo 8 caracteres.',
  })
  password?: string;
  @IsOptional()
  @IsString()
  name?: string;
  @IsOptional()
  @IsArray()
  roles?: string[];
  @IsString()
  @IsOptional()
  lastName?: string;
  @IsString()
  @IsOptional()
  secondLastName?: string;

  @IsUUID()
  @IsString()
  departmentId: string;

  @IsUUID()
  @IsString()
  condominiumId: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
