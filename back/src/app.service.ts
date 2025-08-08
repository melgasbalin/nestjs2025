import { Injectable } from '@nestjs/common';
import { readFileSync } from 'fs';
import { join } from 'path';

@Injectable()
export class AppService {
  getHello(): any {
    // Lee el package.json para obtener la versión dinámicamente.
    // Esto funciona tanto en desarrollo local como dentro del contenedor de Docker.
    const packageJsonPath = join(process.cwd(), 'package.json');
    const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf8'));

    return {
      name: 'NestJS Template API',
      status: 'Ready and running!',
      version: packageJson.version || 'N/A',
      documentation: '/doc',
      message:
        'Welcome! The API is alive. Check the documentation for available endpoints.',
    };
  }
}
