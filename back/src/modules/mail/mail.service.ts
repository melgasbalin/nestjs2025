import { Injectable, Logger } from '@nestjs/common';
import { CreateMailDto } from './dto/create-mail.dto';
import * as nodemailer from 'nodemailer';
import * as fs from 'fs-extra';
import * as handlebars from 'handlebars';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private transporter;

  constructor(private readonly configService: ConfigService) {
    // Inyectamos ConfigService y configuramos el transporter en el constructor
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      port: 465,
      secure: true,
      auth: {
        user: this.configService.get<string>('EMAIL_SENDER'),
        pass: this.configService.get<string>('EMAIL_SENDER_PASS'),
      },
    });
  }

  async sendCustomMail({
    file,
    to,
    data,
  }: {
    file: string;
    to: string;
    data: object;
  }) {
    const htmlContent = await this.contactTemplate(file, {
      ...data,
    });
    try {
      const emailSender = this.configService.get<string>('EMAIL_SENDER');
      await this.transporter.sendMail({
        from: `Condor Backend <${emailSender}`,
        to,
        subject: 'Confirmación de cuenta',
        html: htmlContent,
      });
      this.logger.log(`Correo enviado a ${to}`);
    } catch (error) {
      this.logger.error(`Error enviando correo: ${error.message}`, error.stack);
    }
  }

  async enviarCorreo() {
    const emailSender = this.configService.get<string>('EMAIL_SENDER');
    try {
      this.logger.log(`Enviando correo de prueba a: ${emailSender}`);
      await this.transporter.sendMail({
        from: `Servicio de Correo (Template) <${emailSender}>`,
        to: emailSender,
        subject: 'Hola Mundo - Correo de Prueba',
        html: '<h1>¡Hola Mundo!</h1><p>Este es un correo de prueba enviado desde el servicio de mail.</p>',
      });
      this.logger.log(`Correo de prueba enviado exitosamente a ${emailSender}`);
    } catch (error) {
      this.logger.error(
        `Error enviando correo de prueba: ${error.message}`,
        error.stack,
      );
    }
  }
  async create(createMailDto: CreateMailDto) {
    let to = [];

    let data = null;
    let file = '';
    switch (createMailDto.type) {
      case 1:
        file = 'src/email/templates/contacto.html';
        break;
      case 2:
        file = 'src/email/templates/contactoChatItUp.html';
        break;
      case 3:
        file = 'src/email/templates/contactoStayInTheLoop.html';
        break;

      default:
        break;
    }
    const htmlContent = await this.contactTemplate(file, {
      ...data,
    });
    try {
      await this.transporter.sendMail({
        from: 'Nexus Ale-Bella <ligarde.ale.3@gmail.com>', // TODO: No dejar harcodeado el remitente
        to,
        subject: 'Revisar el sitio', // TODO: No dejar harcodeado el asunto
        html: htmlContent,
      });
      this.logger.log(`Correo enviado a ${to}`);
    } catch (error) {
      this.logger.error(`Error enviando correo: ${error.message}`, error.stack);
    }
  }

  //functions
  private async contactTemplate(templatePath: string, variables: object) {
    const templateFile = await fs.readFile(templatePath, 'utf-8');
    const template = handlebars.compile(templateFile);
    return template(variables);
  }
}
