# Builder
FROM node:26.15.0-alpine AS builder

RUN mkdir /app && apk add --no-cache git

WORKDIR /app

COPY . .

RUN npm ci && npm run build

# Executer
FROM nginx:1.30.9-alpine

COPY --from=builder /app/public /usr/share/nginx/html

EXPOSE 80