# CYBERCHECK - Guía de Despliegue en Producción (Docker, Nginx & Cloudflare)

## 1. Arquitectura de Despliegue
En entornos de producción, CYBERCHECK se despliega como un clúster contenerizado con:
- **Cloudflare**: Protección DDoS, WAF, terminación SSL/TLS y mitigación perimetral.
- **Nginx Reverse Proxy**: Balanceador de carga local y gestor de cabeceras de seguridad.
- **CYBERCHECK App Container**: Contenedor multi-stage optimizado de Next.js.
- **PostgreSQL 16**: Base de datos relacional para almacenamiento persistente multi-tenant.
- **Redis 7**: Gestor de caché y colas asíncronas de escaneo.

---

## 2. Archivo Dockerfile Multi-Stage

El archivo `Dockerfile` en la raíz compila la aplicación Next.js en un runtime mínimo y sin permisos de root:

```dockerfile
# Dockerfile
FROM node:22-alpine AS base
WORKDIR /app
RUN apk add --no-cache libc6-compat

# Dependencias
FROM base AS deps
COPY package*.json ./
COPY prisma ./prisma/
RUN npm ci

# Builder
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npx prisma generate
RUN npm run build

# Runner
FROM base AS runner
ENV NODE_ENV=production
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 cybercheck

COPY --from=builder /app/public ./public
COPY --from=builder --chown=cybercheck:nodejs /app/.next/standalone ./
COPY --from=builder --chown=cybercheck:nodejs /app/.next/static ./.next/static
COPY --from=builder /app/prisma ./prisma

USER cybercheck
EXPOSE 3000
ENV PORT=3000
CMD ["node", "server.js"]
```

---

## 3. Despliegue con Docker Compose

```bash
# 1. Configurar variables de entorno
cp .env.example .env

# 2. Levantar los servicios
docker-compose up -d --build

# 3. Aplicar migraciones y seed inicial
docker-compose exec app npx prisma db push
docker-compose exec app node prisma/seed.js
```

---

## 4. Configuración de Nginx Perimetral
```nginx
server {
    listen 80;
    server_name app.cybercheck.io;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name app.cybercheck.io;

    ssl_certificate /etc/ssl/cybercheck.crt;
    ssl_certificate_key /etc/ssl/cybercheck.key;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    # Security headers
    add_header Strict-Transport-Security "max-age=63072000; includeSubDomains; preload" always;
    add_header X-Frame-Options "DENY" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```
