FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN --mount=type=cache,target=/root/.npm npm ci
COPY . .
ARG GIT_COMMIT=unknown
ARG BUILT_AT=
ENV NEXT_PUBLIC_API_URL=/api NEXT_TELEMETRY_DISABLED=1 GIT_COMMIT=$GIT_COMMIT BUILT_AT=$BUILT_AT
RUN --mount=type=cache,target=/app/.next/cache npm run build
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3000 NEXT_TELEMETRY_DISABLED=1
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
COPY --from=build /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]