FROM node:18 as build

WORKDIR /app
COPY . .

RUN npm install
RUN npm run build

# Serve build with nginx
FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html

# Remove default Nginx config and use custom one (if needed)
# COPY nginx.conf /etc/nginx/nginx.conf

