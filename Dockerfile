FROM node:20.11.1-alpine AS dependencies

WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev

FROM node:20.11.1-alpine AS runtime

WORKDIR /app
ENV NODE_ENV=production
COPY --from=dependencies /app/node_modules ./node_modules
COPY index.js ./
COPY src ./src

EXPOSE 3000
CMD ["node", "index.js"]
