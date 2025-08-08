import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateUserDto } from '../dto/create-user.dto';
import { User } from '../entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Utils } from 'src/common/utils/helpers.utils';
import * as bcrypt from 'bcrypt';
import { UserLoginDto } from '../dto/user-login.dto';
import { JwtPayload } from '../interfaces/jwt-payload.interface';
import { JwtService } from '@nestjs/jwt';
import { instanceToPlain } from 'class-transformer';

import { validRoles } from '../interfaces/valid-roles.interface';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    //imported services
    private readonly jwtService: JwtService,
  ) {}

  async createSA(createAuthDto: CreateUserDto) {
    try {
      const { password, ...userData } = createAuthDto;
      const user = this.userRepository.create({
        ...userData,
        password: bcrypt.hashSync(password, 10),
        isActive: true,
        roles: [validRoles.superAdmin],
      });

      const savedUser = await this.userRepository.save(user);

      return instanceToPlain(savedUser);
    } catch (e) {
      Utils.handleExceptions(e);
    }
  }
  async create(createAuthDto: CreateUserDto) {
    try {
      const { password } = createAuthDto;
      const user = this.userRepository.create({
        ...createAuthDto,
        password: bcrypt.hashSync(password, 10),
      });

      const savedUser = await this.userRepository.save(user);

      return instanceToPlain(savedUser);
    } catch (e) {
      Utils.handleExceptions(e);
    }
  }

  async login(UserLoginDto: UserLoginDto) {
    const { email, password } = UserLoginDto;
    const user = await this.userRepository.findOne({
      where: { email },
      select: {
        email: true,
        roles: true,
        id: true,
        password: true,
      },
    });

    if (!user)
      throw new UnauthorizedException('Credentials are not valid (email)');

    if (!bcrypt.compareSync(password, user.password))
      throw new UnauthorizedException('Credentials are not valid (password)');

    return {
      token: this.getJwtToken({
        roles: user.roles,
        id: user.id,
      }),
    };
  }

  //my functions
  private getJwtToken(payload: JwtPayload) {
    const token = this.jwtService.sign(payload);
    return token;
  }

  private getJwtTokenConfirmAccount(payload: JwtPayload) {
    const token = this.jwtService.sign(payload, { expiresIn: '5d' });
    return token;
  }
}
