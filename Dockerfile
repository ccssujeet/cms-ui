# FROM node:18-alpine

# WORKDIR /app

# COPY package*.json ./

# RUN npm install --legacy-peer-deps

# COPY . .

# RUN npm install -g pm2

# EXPOSE 8008

# RUN npm run build

# CMD ["npm","run","startpm2"]

# STAGE 1: Install dependencies
FROM node:20-slim AS deps
WORKDIR /app
COPY package.json package-lock.json* ./
# legacy-peer-deps prevents issues with older react packages in CMS
RUN npm ci --legacy-peer-deps

# STAGE 2: Build the app
FROM node:20-slim AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# No ENV required during build time
RUN npm run build

# STAGE 3: Production Runtime
FROM node:20-slim AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=8008

COPY --from=builder /app/next.config.js ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/server.js ./server.js

EXPOSE 8008

CMD ["npm", "run", "start"]