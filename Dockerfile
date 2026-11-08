# Klijentska aplikacija u dva koraka: Node izgradi aplikaciju, a nginx poslužuje gotove datoteke iz dist/.

FROM node:24-alpine AS build
WORKDIR /app
# najprije samo popis paketa, da Docker ponovno upotrijebi instalirane pakete dok se package-lock.json ne promijeni
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Vite adresu poslužitelja upisuje u kod pri izgradnji; preglednik je zove s računala, pa je to localhost
ARG VITE_API_URL=http://localhost:4300
RUN npm run build

FROM nginx:1.29-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
