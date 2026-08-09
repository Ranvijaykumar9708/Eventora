# Eventora 🎟️

Eventora is a modern, full-stack event management and ticketing platform. It provides a robust backend, a sleek admin dashboard, and a premium mobile application for users to discover and register for events.

## 🌟 Features

- **Mobile App (Flutter)**: Premium UI/UX, user authentication, event discovery, dynamic event details, and ticket registration.
- **Admin Panel (Next.js)**: Dashboard statistics, event management (creation, listing), and real-time pop-up notifications using WebSockets.
- **Backend API (NestJS)**: RESTful architecture, secure JWT Authentication (RBAC), PostgreSQL integration via Prisma, Redis caching, and Socket.io Gateway.
- **Infrastructure**: Fully containerized local environment using Docker Compose (Postgres 15 + Redis 7).

---

## 🏗️ Tech Stack

### Frontend / Mobile
- **App**: [Flutter](https://flutter.dev) & Dart (State Management via Riverpod, Routing via GoRouter)
- **Admin Web**: [Next.js](https://nextjs.org) (App Router), React, Vanilla CSS Modules, Lucide React, Socket.io-client, Sonner (Toasts)

### Backend
- **Framework**: [NestJS](https://nestjs.com) & TypeScript
- **Database**: PostgreSQL
- **ORM**: [Prisma](https://www.prisma.io) (v7 Adapter with `pg`)
- **Caching**: Redis
- **Real-Time**: Socket.io

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- Flutter SDK (v3.22+)
- Docker & Docker Compose (for database setup)

### 1. Database Setup
Start the local PostgreSQL and Redis containers:
```bash
docker compose up -d
```

### 2. Backend Setup
Navigate to the `backend` directory, install dependencies, run migrations, and seed the database:
```bash
cd backend
npm install
npx prisma db push
npm run db:seed
```
Start the backend server (runs on `http://localhost:3000`):
```bash
npm run start:dev
```

### 3. Admin Panel Setup
Navigate to the `admin` directory and install dependencies:
```bash
cd admin
npm install
```
Start the Next.js development server (runs on `http://localhost:3001`):
```bash
npm run dev
```

### 4. Flutter App Setup
Navigate to the `app` directory and install dependencies:
```bash
cd app
flutter pub get
```
Run the app on your preferred emulator or device:
```bash
flutter run
```

---

## 📁 Project Structure

The repository is structured as a monorepo:
- `/backend`: The core NestJS API server.
- `/admin`: The Next.js dashboard for administrators.
- `/app`: The Flutter mobile application for end-users.
- `docker-compose.yml`: Infrastructure configuration for Postgres and Redis.

---

## 👨‍💻 Contributing
This project is built as a complete portfolio piece. Feel free to extend it by adding payment gateways (Stripe/Razorpay), QR code ticketing, or AWS S3 image uploads.
# Eventora
