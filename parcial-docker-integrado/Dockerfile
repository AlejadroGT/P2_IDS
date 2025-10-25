# Imagen base ligera de Node.js
FROM node:18-alpine

# Crear directorio de trabajo
WORKDIR /app

# Copiar package.json y package-lock.json
COPY package*.json ./

# Instalar dependencias de manera limpia
RUN npm ci --only=production

# Copiar el resto del código
COPY . .

# Exponer el puerto 3000
EXPOSE 3000

# Crear usuario no root para seguridad
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
USER appuser

# Comando para iniciar la aplicación
CMD ["npm", "start"]
