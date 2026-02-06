# RB Fitness Gym & Nutrition — Full-Stack Website (React + Express + MongoDB)

This repository is a ZIP-ready monorepo:
- `/client` — React (Vite) + Tailwind + Framer Motion
- `/server` — Node.js + Express + MongoDB (Mongoose) + JWT Admin + Lead capture

## 1) Requirements
- Node.js 18+
- MongoDB running locally (or Atlas)

## 2) Setup (Server)
```bash
cd server
cp .env.example .env
npm install
npm run seed
npm run dev
```
Server: `http://localhost:8080`

## 3) Setup (Client)
```bash
cd client
cp .env.example .env
npm install
npm run dev
```
Client: `http://localhost:5173`

Set `VITE_API_BASE` in `client/.env` to `http://localhost:8080`.

## 4) Admin Dashboard
- URL: `http://localhost:5173/admin/login`
- Default credentials (from seed script):
  - Email: `admin@rbfitness.local`
  - Password: `admin123`

## 5) Assets (Logo & Photos)
Placed here:
- `client/src/assets/logo.webp` (logo)
- `client/src/assets/team.webp` (team photo)
- `client/src/assets/listing.jpg` (business listing screenshot)

To replace:
1. Keep same filenames, overwrite the files.
2. Don’t change import paths unless you update the code references.

## 6) Google Maps Embed
- Contact page uses a placeholder embed query.
- In Admin → Settings, paste your real Google Maps embed URL into `mapEmbedUrl` (server stores it).
If you want the public pages to load settings dynamically, add a small fetch on the client and use those values (currently public pages use constants for speed).

## 7) Deployment Notes
### Client
- Deploy to Netlify/Vercel:
  - Build command: `npm run build`
  - Output: `dist`
  - Env: `VITE_API_BASE=https://your-api-domain`

### Server
- Deploy to Render/Railway:
  - Set env variables from `server/.env.example`
  - Ensure MongoDB URI is accessible
  - Start command: `npm start`

## 8) What’s implemented
✅ Public pages: Home, About, Programs, Schedule, Pricing, Nutrition, Gallery, Testimonials, Contact  
✅ Sticky CTA (Call/WhatsApp)  
✅ Lead form → stored in DB → visible in Admin  
✅ Admin: Login, Leads, Programs, Pricing, Hours, Gallery, Testimonials, FAQs, Settings  
✅ Seed script creates admin + defaults

If you want: public pages to read from DB (programs/pricing/hours/settings), I can extend the client to load those via public read-only endpoints.
