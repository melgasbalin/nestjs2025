# Define los objetivos que no producen archivos para evitar conflictos con archivos del mismo nombre.
.PHONY: help up down logs clean db-up db-down

# Levanta TODOS los contenedores (api, db) en modo detached y reconstruye si es necesario.
up:
	@echo "Levantando todos los servicios (API y DB)..."
	docker-compose up --build -d

# Detiene y elimina TODOS los contenedores.
down:
	@echo "Deteniendo todos los servicios..."
	docker-compose down

# Muestra los logs de los contenedores en tiempo real.
logs:
	@echo "Mostrando logs..."
	docker-compose logs -f api db

# Limpieza completa: detiene y elimina contenedores, redes y volúmenes huérfanos.
clean:
	@echo "Limpiando entorno Docker (contenedores, redes y volúmenes)..."
	docker-compose down -v --remove-orphans

# Levanta SOLO el contenedor de la base de datos.
db-up:
	@echo "Levantando solo la base de datos..."
	docker-compose up -d db

# Detiene SOLO el contenedor de la base de datos.
db-down:
	@echo "Deteniendo solo la base de datos..."
	docker-compose stop db

# Ayuda: Muestra los comandos disponibles.
help:
	@echo "Comandos de Make disponibles:"
	@echo "  up         -> Levanta todos los servicios (API y DB)."
	@echo "  down       -> Detiene todos los servicios."
	@echo "  logs       -> Muestra los logs de todos los servicios."
	@echo "  clean      -> Limpieza completa del entorno Docker."
	@echo "  db-up      -> Levanta solo la base de datos (para desarrollo local)."
	@echo "  db-down    -> Detiene solo la base de datos."

# Establece el comando por defecto para que sea 'help' si no se especifica ninguno.
.DEFAULT_GOAL := help
