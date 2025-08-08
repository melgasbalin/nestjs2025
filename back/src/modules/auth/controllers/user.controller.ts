import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Query,
} from '@nestjs/common';
import { UserService } from '../services/users.service';
import { Auth } from '../decorators/auth.decorator';
import { validRoles } from '../interfaces/valid-roles.interface';
import { GetUser } from '../decorators/get-user.decorator';
import { User } from '../entities/user.entity';
import { UpdateUserDto } from '../dto/update-user.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @Auth(validRoles.superAdmin, validRoles.admin)
  findAll(@Query() paginationDto: PaginationDto) {
    return this.userService.findAll(paginationDto);
  }

  @Get('me')
  @Auth(
    validRoles.superAdmin,
    validRoles.admin,
    validRoles.manager,
    validRoles.resident,
    validRoles.guest,
    validRoles.guard,
  )
  me(@GetUser() user: User) {
    return this.userService.me(user);
  }

  @Get(':uuid')
  @Auth(validRoles.superAdmin, validRoles.admin)
  findOne(@Param('uuid', ParseUUIDPipe) uuid: string) {
    return this.userService.findOne(uuid);
  }

  @Patch(':uuid')
  @Auth(validRoles.superAdmin, validRoles.admin)
  update(
    @Param('uuid', ParseUUIDPipe) uuid: string,
    @Body() updateAuthDto: UpdateUserDto,
  ) {
    return this.userService.update(uuid, updateAuthDto);
  }

  @Delete('delete/:uuid')
  @Auth(validRoles.superAdmin, validRoles.admin, validRoles.manager)
  hardDelete(@Param('uuid', ParseUUIDPipe) uuid: string) {
    return this.userService.hardRemove(uuid);
  }
}
