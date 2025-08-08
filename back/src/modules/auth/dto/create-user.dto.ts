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

export class CreateUserDto {
  @IsString()
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  @MaxLength(20)
  @Matches(/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+{}[\]:;<>,.?/~`]).{8,}$/, {
    message:
      'La contraseña debe tener al menos una mayúscula, un número, un símbolo y mínimo 8 caracteres.',
  })
  @IsOptional()
  password?: string;
  @IsOptional()
  @IsArray()
  roles?: string[];
  @IsOptional()
  @IsString()
  name?: string;
  @IsString()
  @IsOptional()
  lastName?: string;
  @IsString()
  @IsOptional()
  secondLastName?: string;

  @IsString()
  @IsOptional()
  createdById?: string;

  @IsUUID('4', { each: true })
  @IsOptional()
  managedCondominiums?: string[];
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsString()
  urlActivate?: string;
}
