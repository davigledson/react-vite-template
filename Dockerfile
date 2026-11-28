# syntax=docker/dockerfile:1.7
# Imagem de produção: build estático e runtime nginx sem privilégios.
#
# VITE_* é embutida no bundle em tempo de build. Trocar a API, a URL de auth ou
# a subpasta exige rebuild, não variável de runtime:
#   docker build \
#     --build-arg VITE_API_URL=https://app.exemplo.com/api/v1 \
#     -t app-front .

FROM node:24-alpine AS builder

WORKDIR /app

ARG VITE_API_URL
ARG VITE_AUTH_URL=/api/v1
ARG VITE_API_TIMEOUT=10000
ARG VITE_BASE_PATH=/

ENV VITE_API_URL=$VITE_API_URL \
    VITE_AUTH_URL=$VITE_AUTH_URL \
    VITE_API_TIMEOUT=$VITE_API_TIMEOUT \
    VITE_BASE_PATH=$VITE_BASE_PATH

# Camada só de dependências: o cache sobrevive a mudanças em src/.
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .
RUN npm run build

FROM nginxinc/nginx-unprivileged:stable-alpine AS runtime

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY docker/security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY --from=builder /app/dist /usr/share/nginx/html

# A imagem unprivileged já roda com usuário sem privilégios e escuta em 8080.
EXPOSE 8080

HEALTHCHECK --interval=10s --timeout=3s --start-period=5s --retries=5 \
    CMD wget -qO- http://127.0.0.1:8080/healthz >/dev/null || exit 1
