
FROM node:22-alpine

RUN apk add --no-cache git openssh-client
WORKDIR /src/utils/u_github-webhook

COPY package*.json ./

RUN npm ci --only=production

COPY . .
#CMD ["node", "app.js"]
