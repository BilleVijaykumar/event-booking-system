# Event Management System (Updated Frontend)

## What changed
This package includes an upgraded frontend (Next.js + Tailwind) with:
- Navbar, Signup, Login, Home (events list), Admin dashboard
- Role-based routing: only admin can access /admin
- Event cards show images (image URL field)
- Admin can create/edit/delete events via modal

Backend is a minimal FastAPI app with PostgreSQL (docker-compose included).

## Quick start (Docker for backend + DB)
1. Make sure Docker & Docker Compose are installed.
2. In project root run:
   docker-compose up --build
3. Backend will be at: http://localhost:8000
   - Swagger UI: http://localhost:8000/docs

## Frontend
1. Open a new terminal and go to frontend:
   cd frontend
2. Install dependencies:
   npm install
3. Start dev server:
   npm run dev
4. Open: http://localhost:3000

## Notes
- To create an admin: go to /signup and choose role 'admin'
- The frontend decodes the JWT payload to detect user role and name (no secret needed)
- Image handling uses remote image URLs (paste an image link)

Enjoy! If you'd like, I can:
- Wire real image uploads (local or S3)
- Add deployment configs (Vercel + Railway)
- Improve styling further
