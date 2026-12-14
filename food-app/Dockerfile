FROM node:22-alpine
WORKDIR /food-app
COPY package*.json ./
RUN npm install
COPY . .
CMD ["npm","start"]
