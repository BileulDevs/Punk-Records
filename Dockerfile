# Build: Nuxt bundles the server and its dependencies into .output (no node_modules at runtime).
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
# No install scripts: postinstall (nuxt prepare, prisma generate) needs the sources, run below.
RUN npm ci --ignore-scripts
COPY . .
RUN npx prisma generate && npm run build

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=3000
COPY --from=build /app/.output ./.output
USER node
EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]
