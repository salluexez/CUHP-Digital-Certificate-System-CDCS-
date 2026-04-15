# CUHP Digital Certificate System (CDCS)

Full-stack certificate generation and verification system for CUHP.

## Stack

- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express
- Database: MongoDB
- Storage: Supabase

## Setup

1. Copy `.env.example` values into `server/.env` and `client/.env`.
2. Install dependencies with `npm install`.
3. Seed the first admin with `npm run seed --workspace server`.
4. Start both apps with `npm run dev`.

## Key Routes

- Frontend: `http://localhost:5173`
- API: `http://localhost:5000/api`
- Public verification: `http://localhost:5173/verify`
