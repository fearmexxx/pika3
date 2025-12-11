# Pickleball Hub

A full-stack application for managing pickleball sessions, venues, and communities.

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + Tailwind CSS
- **Backend**: NestJS + Fastify
- **Database**: PostgreSQL + Prisma
- **Monorepo**: Turborepo
- **Package Manager**: pnpm

## Getting Started

### Prerequisites

- Node.js >= 18
- pnpm >= 8
- Docker and Docker Compose

### Installation

1. Clone the repository
2. Copy `.env.example` to `.env` and fill in the values
3. Install dependencies:

```bash
pnpm install
```

4. Start the PostgreSQL database:

```bash
docker-compose up -d
```

5. Run database migrations:

```bash
pnpm db:migrate
```

6. Start the development servers:

```bash
pnpm dev
```

The frontend will be available at http://localhost:3000
The backend API will be available at http://localhost:3001

### Available Scripts

- `pnpm dev` - Start all apps in development mode
- `pnpm build` - Build all apps
- `pnpm lint` - Lint all apps
- `pnpm test` - Run tests for all apps
- `pnpm db:generate` - Generate Prisma client
- `pnpm db:migrate` - Run database migrations
- `pnpm db:studio` - Open Prisma Studio

## Project Structure

```
.
├── apps
│   ├── web          # Next.js frontend
│   └── api          # NestJS backend
├── packages
│   ├── ui           # Shared UI components (shadcn)
│   ├── database     # Prisma schema and client
│   ├── typescript-config # Shared TypeScript configs
│   └── eslint-config # Shared ESLint configs
```

## Health Checks

- Frontend: http://localhost:3000/api/health
- Backend: http://localhost:3001/health
