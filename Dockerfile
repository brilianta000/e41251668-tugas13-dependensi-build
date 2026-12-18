# Stage 1: Install production dependencies deterministically
FROM node:20.11.1-alpine AS dependencies

WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev

# Stage 2: Minimal production runtime image
FROM node:20.11.1-alpine AS runtime

WORKDIR /app
ENV NODE_ENV=production

COPY --from=dependencies /app/node_modules ./node_modules
COPY package.json ./
COPY index.js ./
COPY src ./src

USER node
EXPOSE 3000
CMD ["node", "index.js"]
