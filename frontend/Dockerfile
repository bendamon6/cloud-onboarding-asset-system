# Build Stage
FROM node:20 AS build
WORKDIR /app
COPY package.json .
COPY package-lock.json .
RUN npm install
COPY . .
RUN npm run build

# Serve Stage
FROM nginx:stable
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
