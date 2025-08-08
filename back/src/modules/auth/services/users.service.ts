import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { FindManyOptions, ILike, Repository } from 'typeorm';
import { UpdateUserDto } from '../dto/update-user.dto';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { PaginatedResult } from 'src/common/utils/paginatedResult.util';
import { Utils } from 'src/common/utils/helpers.utils';
import { instanceToPlain } from 'class-transformer';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async findAll(paginationDto: PaginationDto) {
    const { limit = 10, offset = 0, page = 1, search = '' } = paginationDto;

    const calculateOffset =
      offset === 0 && page !== 1 ? page * limit - limit : offset;

    const where: FindManyOptions<User>['where'] = search
      ? [
          { name: ILike(`%${search}%`) },
          { lastName: ILike(`%${search}%`) },
          { secondLastName: ILike(`%${search}%`) },
          { email: ILike(`%${search}%`) },
        ]
      : {};

    const [users, total] = await this.userRepository.findAndCount({
      where,
      take: limit,
      skip: calculateOffset,
      order: { name: 'ASC' },
    });

    const currentPage = page;
    const baseUrl = 'user';
    return new PaginatedResult(users, limit, currentPage, total, baseUrl);
  }

  async me(user: User) {
    delete user.isActive;

    return instanceToPlain(user);
  }

  async findOne(uuid: string) {
    const user = await this.userRepository.findOneBy({ id: uuid });

    if (!user) throw new NotFoundException(`user ${uuid} not found`);

    return user;
  }

  async update(uuid: string, updateAuthDto: UpdateUserDto) {
    try {
      let password = updateAuthDto?.password;

      if (password) password = bcrypt.hashSync(password, 10);
      const user = await this.findOne(uuid);

      Object.assign(user, { ...updateAuthDto, password });

      const updatedUser = await this.userRepository.save(user);
      return instanceToPlain(updatedUser);
    } catch (error) {
      Utils.handleExceptions(error);
    }
  }

  async hardRemove(uuid: string) {
    try {
      const user = await this.findOne(uuid);
      const result = await this.userRepository.delete(uuid);

      if (result.affected === 0) {
        throw new NotFoundException(`User with ID ${uuid} not found.`);
      }
      return {
        message: `Usuario ${user.name} ${user.lastName} ${user.secondLastName} fue borrado permanentemente.`,
      };
    } catch (error) {
      Utils.handleExceptions(error);
    }
  }
}
