# Usar una imagen oficial de Node.js ligera y actualizada
FROM node:20-alpine

# Establecer el directorio de trabajo dentro del contenedor
WORKDIR /usr/src/app

# Copiar los archivos de configuración
COPY package*.json ./
COPY tsconfig.json ./

# Instalar las dependencias
RUN npm install

# Copiar todo el código fuente de la carpeta src
COPY src ./src

# Compilar el código TypeScript a JavaScript (esto creará la carpeta dist/)
RUN npx tsc

# Ejecutar el archivo principal compilado
CMD ["node", "src/index.js"]