FROM node:18

WORKDIR /app

# First off install dependencies
COPY package.json package-lock.json* ./
RUN npm install

# Then copy the rest of the backend code
COPY . .

EXPOSE 5000

CMD ["npm", "start"]