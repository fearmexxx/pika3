# Auth Profiles Application

A full-stack authentication and profile management system built with NestJS, Next.js, NextAuth, and Prisma.

## Features

### Backend (NestJS)
- User registration with bcrypt password hashing
- JWT-based authentication with access and refresh tokens
- Protected routes with JWT guards
- RESTful API endpoints for auth and user management
- Profile management with customizable fields
- Prisma ORM with SQLite database
- Unit tests with Jest

### Frontend (Next.js)
- NextAuth integration with credentials provider
- Responsive signup and login pages
- Protected profile settings page
- Form validation and error handling
- Profile fields: bio, home city, skill level, preferred play times, avatar
- End-to-end tests with Cypress

## Project Structure

```
.
├── backend/                 # NestJS API
│   ├── prisma/             # Prisma schema and migrations
│   ├── src/
│   │   ├── auth/           # Authentication module
│   │   ├── users/          # Users module
│   │   ├── prisma/         # Prisma service
│   │   └── main.ts
│   └── test/
├── web/                    # Next.js frontend
│   ├── src/
│   │   ├── pages/          # Next.js pages
│   │   ├── styles/         # CSS modules
│   │   ├── lib/            # API client
│   │   └── types/          # TypeScript types
│   └── cypress/            # E2E tests
└── package.json            # Root package.json
```

## Setup

### Prerequisites
- Node.js 20+
- npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up the backend database:
```bash
cd backend
npm run prisma:generate
npm run prisma:migrate
```

3. Create environment files:

Backend `.env`:
```
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-secret-key-change-in-production"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_SECRET="your-refresh-secret-key-change-in-production"
JWT_REFRESH_EXPIRES_IN="7d"
PORT=3001
```

Web `.env.local`:
```
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret-change-in-production
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## Development

Start both backend and frontend:
```bash
npm run dev
```

Or start individually:
```bash
# Backend only (runs on port 3001)
npm run dev:backend

# Frontend only (runs on port 3000)
npm run dev:web
```

## Testing

Run all tests:
```bash
npm test
```

Run backend unit tests:
```bash
cd backend
npm test
```

Run frontend E2E tests (requires both servers running):
```bash
cd web
npm run test:e2e
```

Open Cypress UI:
```bash
cd web
npm run cypress:open
```

## API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login with credentials
- `POST /auth/refresh` - Refresh access token
- `POST /auth/logout` - Logout (requires auth)

### User Profile
- `GET /users/profile` - Get current user profile (requires auth)
- `PATCH /users/profile` - Update user profile (requires auth)

## Profile Fields

Users can customize their profiles with:
- **Name**: Display name
- **Bio**: Personal description
- **Home City**: Location
- **Skill Level**: beginner | intermediate | advanced | expert
- **Preferred Play Times**: When they prefer to play
- **Avatar**: Profile picture URL

## Security Features

- Passwords hashed with bcrypt (10 rounds)
- JWT access tokens (15 minute expiry)
- Refresh tokens (7 day expiry)
- Protected routes with JWT guards
- CORS enabled for frontend
- Input validation with class-validator
- SQL injection prevention via Prisma ORM

## Tech Stack

### Backend
- NestJS - Progressive Node.js framework
- Prisma - Next-generation ORM
- SQLite - Database
- Passport JWT - Authentication strategy
- bcrypt - Password hashing
- class-validator - DTO validation

### Frontend
- Next.js 14 - React framework
- NextAuth - Authentication
- TypeScript - Type safety
- CSS Modules - Scoped styling
- Axios - HTTP client
- Cypress - E2E testing
