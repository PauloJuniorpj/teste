FROM node:20-alpine AS base
WORKDIR /app

# Camada de dependências (usa package-lock para instalação determinística)
FROM base AS deps
COPY package*.json ./
RUN npm ci

# Camada de build Next.js
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Runtime enxuto apenas com artefatos necessários
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY --from=deps /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY package*.json ./

EXPOSE 3000

CMD ["npm", "run", "start"]

