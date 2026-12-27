# ChatApp – Messaging Web App

A full-stack messaging application built with:

- **Frontend**: React + Vite + Tailwind CSS + React Router
- **Backend**: Node.js + Express + Prisma + Passport.js (Local) + JWT
- **Database**: SQLite (easy to switch to PostgreSQL)

## Features

### Core
- User registration & login (Passport Local + JWT)
- Customizable profile (display name, bio, avatar URL)
- 1-to-1 messaging
- Conversation list with last message preview
- Search users and start chats

### Ready for extra credit
- Data model already supports **group chats**
- `imageUrl` field on messages (image sending)
- `lastSeenAt` for online status indicators

## Project Structure

```
messaging-app/
├── backend/
│   ├── prisma/schema.prisma
│   ├── src/
│   │   ├── config/passport.js
│   │   ├── middleware/auth.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── users.js
│   │   │   └── conversations.js
│   │   └── index.js
│   ├── .env
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/client.js
    │   ├── context/AuthContext.jsx
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Chat.jsx
    │   │   └── Profile.jsx
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

## Setup

### 1. Backend

```bash
cd backend
npm install
npx prisma generate
npx prisma db push
npm run dev
```

Server runs on **http://localhost:3001**

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs on **http://localhost:5173**

## Environment Variables

`backend/.env`:

```
DATABASE_URL="file:./dev.db"
JWT_SECRET="super-secret-jwt-key-change-in-production-please"
PORT=3001
FRONTEND_URL="http://localhost:5173"
```

## API Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Login → returns JWT |
| GET | `/api/auth/me` | Current user |
| GET | `/api/users/search?q=` | Search users |
| PATCH | `/api/users/me` | Update profile |
| GET | `/api/conversations` | List my conversations |
| POST | `/api/conversations/direct` | Start / get DM |
| GET | `/api/conversations/:id/messages` | Get messages |
| POST | `/api/conversations/:id/messages` | Send message |

## Switching to PostgreSQL

1. Change `provider = "postgresql"` in `schema.prisma`
2. Update `DATABASE_URL` in `.env`
3. Run `npx prisma db push`

## Notes

- No real-time (WebSockets) – polling or manual refresh is expected for this assignment.
- JWT is stored in `localStorage` for simplicity.
- CORS is configured for the Vite dev server.

Enjoy building!
