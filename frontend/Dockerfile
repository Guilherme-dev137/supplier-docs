
FROM node:24-bookworm-slim

WORKDIR /app

COPY package*.json ./

RUN npm ci --include=dev

COPY . .

ARG NEXT_PUBLIC_API_URL=http://localhost:3001/api

ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "start", "--", "--hostname", "0.0.0.0"]
