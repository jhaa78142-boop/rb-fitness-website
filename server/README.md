# RB Fitness Server

## Quick start
1. Copy `.env.example` to `.env` and set `MONGODB_URI` and `JWT_SECRET`.
2. Install deps:
   ```bash
   npm install
   ```
3. Seed database (creates admin user + defaults):
   ```bash
   npm run seed
   ```
4. Start server:
   ```bash
   npm run dev
   ```
Server runs on `http://localhost:8080`.

## Default Admin Credentials (seeded)
- Email: `admin@rbfitness.local`
- Password: `admin123`

Change after first login by editing the admin record in MongoDB (or implement a change-password screen).
