# Education Content Admin Portal

## Overview
A full-stack admin portal for managing educational content across subjects, 
countries and curriculums. Supports full CRUD operations with filtering.

## Folder Structure
Admin_Portal/
  Backend/
    models/        - MongoDB schema
    Routes/        - API route definitions
    Seed/          - Database seed script
    server.js      - Express server entry point
    package.json
  Frontend/
    src/
      Components/  - React components
      App.jsx      - Root component
      App.css      - Styles
      api.js       - API call functions
    package.json

## Setup

### Prerequisites
- Node.js installed
- MongoDB Atlas account

### Backend
cd Backend
npm install
node server.js

Server runs on http://localhost:5000

### Frontend
cd Frontend
npm install
npm run dev

Frontend runs on http://localhost:5173

## API Endpoints
GET    /api/content          - List all content (filters + pagination)
GET    /api/content/stats    - Dashboard statistics
GET    /api/content/:id      - Get single record
POST   /api/content          - Create new record
PUT    /api/content/:id      - Update record
DELETE /api/content/:id      - Delete single record
DELETE /api/content          - Bulk delete

## Filters Supported
- Subject (Mathematics, Physics, Biology, Computers)
- Country (India, Singapore, China, Japan)
- Status (pending_text, pending_image, final_approval_pending)
- Flagged for review
- Text search

## Tech Stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB Atlas + Mongoose
- Validation: express-validator
