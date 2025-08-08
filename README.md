<p align="center">
  <img src="https://nestjs.com/img/logo-small.svg" width="60" alt="NestJS logo" />
  <img src="https://www.docker.com/wp-content/uploads/2022/03/Moby-logo.png" width="70" alt="Docker logo" />
  <img src="https://upload.wikimedia.org/wikipedia/commons/2/29/Postgresql_elephant.svg" width="60" alt="PostgreSQL logo" />
</p>

<h1 align="center">Template Funcional de NestJS con Docker</h1>

<p align="center">
  ⚡️ Una plantilla robusta para iniciar proyectos con NestJS, TypeORM, PostgreSQL y Docker, con un flujo de trabajo de desarrollo flexible.
</p>

## 📋 Tabla de Contenidos

1.  [**🚀 Cómo Empezar**](#-cómo-empezar)
2.  [**⚙️ Configuración de Entorno**](#️-configuración-de-entorno)
3.  [**💻 Flujos de Desarrollo**](#-flujos-de-desarrollo)
    -   [API Local + DB en Docker (Recomendado para desarrollo)](#api-local--db-en-docker-recomendado-para-desarrollo)
    -   [Todo en Docker (Para pruebas de producción)](#todo-en-docker-para-pruebas-de-producción)
4.  [**🛠️ Comandos Disponibles (Makefile)**](#️-comandos-disponibles-makefile)

---

## 🚀 Cómo Empezar

1.  **Clona o usa esta plantilla.**
2.  **Configura tu entorno**: Crea un archivo `.env` en la raíz del proyecto.
3.  **Instala dependencias**: Navega a la carpeta `back` y ejecuta `yarn` o `npm install`.
4.  **Elige un flujo de desarrollo** y sigue los pasos a continuación.

## ⚙️ Configuración de Entorno

Crea un archivo `.env` en la **raíz del proyecto** (al mismo nivel que `docker-compose.yml`). Este es el único archivo de configuración que necesitas.

```env
# /docker-nestjs/.env

# Variables para la inicialización de Docker y para la aplicación NestJS
DB_PASSWORD=Template-2025
DB_NAME=TemplateDb
DB_PORT=5432
DB_USERNAME=postgres
# Para desarrollo local (API en tu máquina), el host es 'localhost'.
# Docker Compose lo sobrescribirá a 'db' para la comunicación entre contenedores.
DB_HOST=localhost

# Otras variables de la aplicación
PORT=3001
JWT_SECRET=cambia-esta-clave-por-una-tuya
EMAIL_SENDER=tu-email@gmail.com
EMAIL_SENDER_PASS=tu-app-password

# --- Opcional: Para producción o bases de datos en la nube ---
# Si tu proveedor de base de datos te da una URL de conexión, úsala aquí.
# La aplicación dará prioridad a DATABASE_URL si existe, ignorando las variables anteriores.
# DATABASE_URL=postgres://user:password@host:port/dbname
```

## 💻 Flujos de Desarrollo

### API Local + DB en Docker (Recomendado para desarrollo)

1.  Levanta solo la base de datos: `make db-up`
2.  Navega a la carpeta del backend: `cd back`
3.  Inicia la API en modo de desarrollo con Hot Reload: `yarn start:dev`

La API se conectará a la base de datos a través de `localhost:${DB_PORT}`.

### Todo en Docker (Para pruebas de producción)

1.  Levanta todos los servicios (API y DB) en contenedores: `make up`

La API estará disponible en `http://localhost:${PORT}`. Los contenedores se comunican entre sí a través de la red interna de Docker.

## 🛠️ Comandos Disponibles (Makefile)

| Comando       | Descripción                                                    |
| :------------ | :------------------------------------------------------------- |
| `make up`       | Construye y levanta todos los contenedores (API y DB).         |
| `make down`     | Detiene y elimina todos los contenedores.                      |
| `make logs`     | Muestra los logs de los contenedores en tiempo real.           |
| `make clean`    | Realiza una limpieza completa (contenedores, volúmenes, etc.). |
| `make db-up`    | Levanta solo el contenedor de la base de datos.                |
| `make db-down`  | Detiene solo el contenedor de la base de datos.                |

---

Creado con ❤️ por Héctor Balan — listo para ser reutilizado y adaptado a cualquier proyecto NestJS 2025.
  <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-plain.svg" width="60" alt="Docker logo" />
</p>
