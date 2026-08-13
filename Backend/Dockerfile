FROM node:20-alpine

WORKDIR /app

# Install dependencies first (better layer caching)
COPY package*.json ./
RUN npm install --omit=dev

# Copy source
COPY . .

# Uploaded product images are written here at runtime
RUN mkdir -p uploads

EXPOSE 5000

CMD ["node", "src/index.js"]
