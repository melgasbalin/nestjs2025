import { registerAs } from '@nestjs/config';

export default registerAs('database', () => {
  // Cuando la app corre en Docker, el host es el nombre del servicio 'db'.
  // Cuando corres la app localmente, el host es 'localhost'.
  // La variable de entorno DB_HOST nos permite controlar esto.
  const host = process.env.DB_HOST || 'localhost';

  return {
    type: 'postgres',
    host: host,
    port: parseInt(process.env.DB_PORT, 10) || 5432,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  };
});
