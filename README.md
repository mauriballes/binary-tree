# Binary Tree Project with Typescript & ES6

Este es un proyecto sobre arboles binarios con las funcionales mas sencillas que tiene
estos. Se creo con la funcionalidad de aprender Typescript, ES6 y Webpack.

## Stack

- Node.js 26.15.1 (LTS)
- TypeScript 7 (solo para verificar tipos) y Babel 8 (`@babel/preset-env` y `@babel/preset-typescript`) para compilar
- Webpack 5, webpack-cli 8 y webpack-dev-server 6
- vis-network 10 para dibujar el arbol y SweetAlert 2.1 para las alertas
- Bootstrap 5.3 y jQuery 4.1 (desde CDN), Pace 1.3 como preloader
- Express 5 para servir la app de forma opcional

## Funcionamiento

### Live

Si quieres puedes ver el funcionamiento de app ingresando en esta [url](https://tree.mauriballes.com)
(tambien disponible en [binary-tree.pages.dev](https://binary-tree.pages.dev)).

### Requisitos

Necesitas Node.js 26.15.1 (LTS) y `npm`. La version esta fijada en `.nvmrc`, `.node-version`
y en `engines` del `package.json`. Si usas `nvm`, dentro de la carpeta del proyecto ejecuta:

`nvm install && nvm use`

### Local

Una vez hayas clonado el repositorio, dentro de la carpeta del proyecto debes
instalar las dependencias exactas del `package-lock.json` con:

`npm ci`

Para hacer correr el proyecto en modo developer se debe ejecutar el siguiente comando:

`npm run dev`

El cual levanta `webpack serve` (por defecto en `http://localhost:8080`) con hot reload y
te abrira el navegador para que puedas visualizar el proyecto.

### Build

`npm run build` primero verifica los tipos con `tsc` (sin generar archivos) y luego
genera `public/bundle.min.js` con Webpack en modo produccion. Si hay errores de tipos
el build falla.

### Production

La app se despliega en Cloudflare Pages automaticamente con cada push a `main`:
Cloudflare ejecuta `npm run build` y publica la carpeta `public` usando la version de Node
de `.nvmrc` / `.node-version`.

Tambien puedes desplegarla por tu cuenta ejecutando `npm ci && npm run build` para compilar
los archivos y luego puedes usar el script `npm start` para inicializar la app o tambien
puedes usar `node index.js` (Express 5, puerto `3000` o la variable `PORT`). De manera
opcional estan incluidos los archivos `nginx.conf` y `ecosystem.config.js` para correr la
app utilizando Nginx y PM2.

### Docker

El `Dockerfile` compila la app con `node:26.15.1-alpine` (`npm ci && npm run build`) y la
sirve como archivos estaticos con `nginx:1.30.9-alpine` en el puerto `80`:

```
docker build -t mauriballes/binary-tree .
docker run --rm -p 8080:80 mauriballes/binary-tree
```

### Kubernetes

`deploy.yaml` crea un Deployment, un Service y un Ingress (`networking.k8s.io/v1`, requiere
Kubernetes 1.19 o superior) en el namespace `dev`, usando un Ingress Controller `nginx` y
cert-manager (`letsencrypt-prod`) para TLS:

`kubectl apply -f deploy.yaml`

El manifiesto usa la imagen `mauriballes/binary-tree:1.1`, que es anterior a esta
actualizacion; para desplegar la version actual construye y publica una nueva imagen y
actualiza el tag en `deploy.yaml`.

## Licencia

```
MIT License

Copyright (c) 2018 Mauricio Ballesteros Valladares

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
