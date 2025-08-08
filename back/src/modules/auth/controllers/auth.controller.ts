import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from '../services/auth.service';
import { CreateUserDto } from '../dto/create-user.dto';
import { validRoles } from '../interfaces/valid-roles.interface';
import { Auth } from '../decorators/auth.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('superUser')
  superUser(@Body() createAuthDto: CreateUserDto) {
    return this.authService.createSA(createAuthDto);
  }

  @Post('register')
  @Auth(validRoles.superAdmin, validRoles.admin)
  create(@Body() createAuthDto: CreateUserDto) {
    return this.authService.create({
      ...createAuthDto,
      isActive: true,
    });
  }
}
