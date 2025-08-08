import { Module, forwardRef } from '@nestjs/common';
import { AuthService } from './services/auth.service';
import { AuthController } from './controllers/auth.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtStrategy } from './strategy/jwt.strategy';
import { UserService } from './services/users.service';
import { UserController } from './controllers/user.controller';
import { MailModule } from '../mail/mail.module';

@Module({
  controllers: [AuthController, UserController],
  providers: [AuthService, JwtStrategy, UserService],
  imports: [
    ConfigModule,
    TypeOrmModule.forFeature([User]),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        return {
          secret: configService.get('JWT_SECRET'),
          signOptions: { expiresIn: '24h' },
        };
      },
    }),
    MailModule,
  ],
  exports: [TypeOrmModule, JwtStrategy, PassportModule, JwtModule, UserService],
})
export class AuthModule {}
