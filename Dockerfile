FROM node:20-bookworm-slim
WORKDIR /app
COPY package.json package-lock.json ./
COPY client/package.json client/
COPY server/package.json server/
COPY rules/package.json rules/
RUN npm ci
COPY . .
RUN npm run build -w client
ENV PORT=8080
EXPOSE 8080
CMD ["npm", "run", "start", "-w", "server"]
