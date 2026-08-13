# FarmFresh

A full-stack marketplace connecting farmers directly with customers. Farmers list produce, customers browse and buy, payments are handled via Razorpay.

**Live demo:** http://3.110.166.181

## Tech Stack

- **Frontend:** React (Vite), React Router, Axios, Bootstrap
- **Backend:** Node.js, Express, MongoDB (Mongoose)
- **Auth:** JWT + bcrypt
- **Payments:** Razorpay
- **Deployment:** Docker + Nginx

## Project Structure

```
FarmFresh/
├── Backend/     # Express API (auth, products, orders, payments)
└── Frontend/    # React app (Vite)
```

## Running Locally with Docker

1. Copy the backend env template and fill in real values:
   ```bash
   cp Backend/.env.example Backend/.env
   ```
   You'll need a MongoDB URI (e.g. from [MongoDB Atlas](https://www.mongodb.com/atlas)), a JWT secret, and Razorpay test keys.

2. Build and run:
   ```bash
   docker compose up --build
   ```

3. Open **http://localhost** in your browser.

## Running Locally without Docker

**Backend**
```bash
cd Backend
npm install
cp .env.example .env   # fill in real values
npm run dev
```

**Frontend**
```bash
cd Frontend
npm install
npm run dev
```

## Deployment

This project is Dockerized and deployable to any server that can run Docker Compose (see `docker-compose.yml`). The frontend's Nginx config proxies API requests to the backend container, so no frontend code changes are needed between local and production environments — just set the right values in `Backend/.env` on the server.
