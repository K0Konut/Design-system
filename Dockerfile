# Node construit le site, Nginx ne sert que les fichiers statiques (docs/07-architecture-technique.md § 5)
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && node scripts/csp.ts > nginx.conf

FROM nginx:1.29-alpine
LABEL org.opencontainers.image.source=https://github.com/K0Konut/Design-system
COPY --from=build /app/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
