# Ejercicio 2 – Persistencia con PostgreSQL

## Crear volumen

```powershell
docker volume create db_data

# Para verificar
docker volume ls

# Ejecutar contenedor PostgreSQL
docker run -d `
--name parcial-postgres `
-e POSTGRES_USER=admin `
-e POSTGRES_PASSWORD=12345 `
-e POSTGRES_DB=parcial_db `
-v db_data:/var/lib/postgresql/data `
-p 5432:5432 `
postgres:15

#Verificar que el contenedor corre 
docker ps

#Conectar a PostgreSQL y crear tabla
docker exec -it parcial-postgres psql -U admin -d parcial_db

#Dentro de psql
-- Crear tabla estudiantes
CREATE TABLE estudiantes (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50),
    apellido VARCHAR(50),
    codigo_estudiantil VARCHAR(20)
);

-- Insertar registros de prueba
INSERT INTO estudiantes (nombre, apellido, codigo_estudiantil) VALUES
('Alejandro', 'GT', 'GT22-I04-001'),
('Diego', 'García', 'GT22-I04-002');

-- Verificar los datos
SELECT * FROM estudiantes;

#Reiniciar contenedor y verificar persistencia
docker stop parcial-postgres
docker rm parcial-postgres

#Levantarlo nuevamente con el mismo comando de el paso anterior
docker run -d `
--name parcial-postgres `
-e POSTGRES_USER=admin `
-e POSTGRES_PASSWORD=12345 `
-e POSTGRES_DB=parcial_db `
-v db_data:/var/lib/postgresql/data `
-p 5432:5432 `
postgres:15

#Conectar a psql y verificar los datos
docker exec -it parcial-postgres psql -U admin -d parcial_db
SELECT * FROM estudiantes;

#**Los datos seguian alli apesar de haber borrado la bs eso demostro la persistencia**