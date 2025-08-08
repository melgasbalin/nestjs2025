# ===== Etapa de Build (Builder) =====
# Usamos una imagen completa de Node para tener todas las herramientas de build
FROM node:22-alpine AS builder

# Establecemos el directorio de trabajo dentro del contenedor
WORKDIR /usr/src/app

# Copiamos los archivos de dependencias primero para aprovechar el cache de Docker
COPY package.json yarn.lock ./

# Instalamos TODAS las dependencias (incluyendo las de desarrollo para compilar)
RUN yarn install

# Copiamos el resto del código fuente de la aplicación
COPY . .

# Compilamos la aplicación para producción
RUN yarn build

# ===== Etapa de Producción (Production) =====
# Empezamos desde una imagen limpia y ligera de Node
FROM node:22-alpine

WORKDIR /usr/src/app

COPY package.json yarn.lock ./
# Instalamos SOLO las dependencias de producción
RUN yarn install --production

# Copiamos los artefactos compilados desde la etapa de 'builder'
COPY --from=builder /usr/src/app/dist ./dist

# El comando para iniciar la aplicación
CMD [ "node", "dist/main" ]
