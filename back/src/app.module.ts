import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './modules/auth/auth.module';
import { MailModule } from './modules/mail/mail.module';
import { join } from 'path';
import * as Joi from 'joi';

@Module({
  imports: [
    ConfigModule.forRoot({
      // En producción (Railway, etc.), ignora el archivo .env y usa las variables del entorno.
      ignoreEnvFile: process.env.NODE_ENV === 'production',
      // Especificamos la ruta al .env. Por defecto, Nest busca en el directorio actual (`back/`),
      // pero nuestro archivo está en la raíz del proyecto. `join` nos ayuda a construir la ruta
      // de forma segura para que funcione en cualquier sistema operativo.
      envFilePath: join(__dirname, '..', '..', '.env'),
      isGlobal: true,
      // Con esto, Nest valida las variables de entorno al iniciar.
      // Si falta alguna o es incorrecta, la app no arrancará.
      validationSchema: Joi.object({
        // O se provee la URL completa, o las partes individuales.
        // Esto hace la validación flexible para desarrollo y producción.
        DATABASE_URL: Joi.string().uri().optional(),
        DB_HOST: Joi.string().when('DATABASE_URL', { is: Joi.exist(), then: Joi.optional(), otherwise: Joi.required() }),
        DB_PORT: Joi.number().when('DATABASE_URL', { is: Joi.exist(), then: Joi.optional(), otherwise: Joi.required() }),
        DB_USERNAME: Joi.string().when('DATABASE_URL', { is: Joi.exist(), then: Joi.optional(), otherwise: Joi.required() }),
        DB_PASSWORD: Joi.string().when('DATABASE_URL', { is: Joi.exist(), then: Joi.optional(), otherwise: Joi.required() }),
        DB_NAME: Joi.string().when('DATABASE_URL', { is: Joi.exist(), then: Joi.optional(), otherwise: Joi.required() }),
        PORT: Joi.number().default(3001),
        JWT_SECRET: Joi.string().required(),
        EMAIL_SENDER: Joi.string().email().required(),
        EMAIL_SENDER_PASS: Joi.string().required(),
      }),
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const databaseUrl = configService.get<string>('DATABASE_URL');
        if (databaseUrl) {
          // Opción para producción/cloud con DATABASE_URL
          return {
            type: 'postgres',
            url: databaseUrl,
            ssl: {
              // La mayoría de las bases de datos en la nube requieren SSL
              rejectUnauthorized: false,
            },
            autoLoadEntities: true,
            synchronize: false, // false en producción
          };
        } else {
          // Opción para desarrollo local con variables individuales
          return {
            type: 'postgres',
            host: configService.get<string>('DB_HOST'),
            port: configService.get<number>('DB_PORT'),
            username: configService.get<string>('DB_USERNAME'),
            password: configService.get<string>('DB_PASSWORD'),
            database: configService.get<string>('DB_NAME'),
            autoLoadEntities: true,
            synchronize: true, // true para desarrollo
          };
        }
      },
    }),
    AuthModule,
    MailModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
