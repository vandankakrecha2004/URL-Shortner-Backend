# URL Shortener Service

A production-oriented URL shortening service built as a backend engineering take-home assignment.

## Features

### Authentication

- User Signup
- User Login
- JWT Access Token Authentication
- Refresh Token Support
- Password Hashing using bcrypt

### URL Management

- Create Short URLs
- Custom Alias Support
- Expiry Date Support
- Update Existing URLs
- Soft Delete URLs
- Paginated URL Listing

### Redirect Service

- Fast redirects using Redis cache
- Click tracking
- 410 Gone support for expired/deleted URLs

### Analytics

- Time-series click statistics
- Top referrers
- Click event storage
- User-Agent and Referrer tracking

### Security

- Ownership validation
- JWT Authentication
- Input validation
- Rate limiting using Redis

### Infrastructure

- Docker Compose setup
- MongoDB
- Redis
- Health Check Endpoint

---

# Tech Stack

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- Redis
- JWT
- Zod

## Frontend

- Angular 20
- Bootstrap 5

## Infrastructure

- Docker
- Docker Compose

---

# Project Structure

## Backend

```text
backend/
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── repositories/
│   ├── routes/
│   ├── services/
│   ├── validators/
│   ├── jobs/
│   └── server.js
│
├── Dockerfile
├── docker-compose.yml
├── .env.example
└── package.json
```

## Frontend

```text
frontend/
│
├── src/app/
│   ├── guards/
│   ├── interceptors/
│   ├── pages/
│   │   ├── login/
│   │   ├── signup/
│   │   ├── dashboard/
│   │   └── stats/
│   │
│   └── services/
│
└── angular.json
```

---

# Environment Variables

Create a `.env` file in backend root.

Example:

```env
PORT=5000

MONGO_URI=mongodb://mongo:27017/url-shortener

REDIS_HOST=redis
REDIS_PORT=6379

JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret

ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_EXPIRY=7d

BASE_URL=http://localhost:5000

REDIRECT_CACHE_TTL=3600
```

---

# Running Locally

## Backend

```bash
cd backend
docker compose up --build
```

Backend runs on:

```text
http://localhost:5000
```

---

## Frontend

```bash
cd frontend

npm install

ng serve
```

Frontend runs on:

```text
http://localhost:4200
```

---

# API Endpoints

## Authentication

| Method | Endpoint      |
| ------ | ------------- |
| POST   | /auth/signup  |
| POST   | /auth/login   |
| POST   | /auth/refresh |
| POST   | /auth/logout  |

---

## URLs

| Method | Endpoint  |
| ------ | --------- |
| POST   | /urls     |
| GET    | /urls     |
| PATCH  | /urls/:id |
| DELETE | /urls/:id |
| GET    | /:code    |

---

## Analytics

| Method | Endpoint            |
| ------ | ------------------- |
| GET    | /urls/:id/stats     |
| GET    | /urls/:id/referrers |

---

## Health

| Method | Endpoint |
| ------ | -------- |
| GET    | /health  |

---

# Rate Limits

| Endpoint   | Limit                   |
| ---------- | ----------------------- |
| GET /:code | 100 requests/minute/IP  |
| POST /urls | 20 requests/minute/user |

---

# Docker

Start all services:

```bash
docker compose up --build
```

Services started:

- Backend API
- MongoDB
- Redis

---

# Frontend Features

- Signup
- Login
- Dashboard
- Create URL
- View URLs
- Delete URLs
- Analytics Page
- Logout Support
- Route Guards

---

# Deployment

## Backend

Recommended:

- Render

## Frontend

Recommended:

- Vercel

---

# Author

Created as a backend engineering take-home assignment.
