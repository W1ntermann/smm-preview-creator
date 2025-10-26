# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

SMM Preview Creator is a web application for creating social media preview images with AI-powered text generation. It's built as a monorepo with separate Next.js frontend and NestJS backend applications.

## Development Commands

### Initial Setup
```bash
# Install dependencies
npm install

# Copy environment files and configure them
cp apps/frontend/.env.example apps/frontend/.env
cp apps/backend/.env.example apps/backend/.env

# Start Docker containers (PostgreSQL + Redis)
npm run docker:up

# Generate Prisma client and run migrations
npm run prisma:generate
npm run prisma:migrate
```

### Running the Application
```bash
# Run both frontend and backend concurrently
npm run dev

# Run frontend only (Next.js dev server on http://localhost:3000)
npm run dev:frontend

# Run backend only (NestJS on http://localhost:3001)
npm run dev:backend
```

### Database Management
```bash
# Generate Prisma client (run after schema changes)
npm run prisma:generate

# Create and apply database migration
npm run prisma:migrate

# Open Prisma Studio (visual database editor)
npm run prisma:studio --workspace=apps/backend
```

### Testing & Quality
```bash
# Run linting across all workspaces
npm run lint

# Run tests across all workspaces
npm run test

# Backend-specific test commands
npm run test:watch --workspace=apps/backend
npm run test:cov --workspace=apps/backend
npm run test:e2e --workspace=apps/backend

# Format backend code
npm run format --workspace=apps/backend
```

### Building for Production
```bash
# Build both frontend and backend
npm run build

# Build frontend only
npm run build:frontend

# Build backend only
npm run build:backend
```

### Docker Management
```bash
# Start PostgreSQL and Redis containers
npm run docker:up

# Stop containers
npm run docker:down
```

## Architecture

### Monorepo Structure
- **apps/frontend**: Next.js 14+ with App Router, TypeScript, Tailwind CSS
- **apps/backend**: NestJS API with TypeScript
- **packages/shared-types**: Shared TypeScript types between frontend and backend

### Backend Architecture (NestJS)

The backend is organized into feature modules:

- **auth**: JWT-based authentication with Passport.js
  - Tokens expire in 15 minutes
  - Uses JwtStrategy for protected routes
- **users**: User management and profiles
- **projects**: Project CRUD operations
- **templates**: Template management with JSON canvas data storage
- **media**: Media file handling via Cloudinary
- **exports**: Export queue processing with BullMQ and Redis
- **ai**: OpenAI integration for text generation
- **billing**: Stripe subscription management
- **prisma**: Global database client (PrismaService extends PrismaClient)

All modules use dependency injection through NestJS. The PrismaModule is global and provides database access to all other modules.

### Frontend Architecture (Next.js)

- Uses Next.js 14+ App Router (not Pages Router)
- Canvas editing powered by Fabric.js and Konva/react-konva
- Cloudinary React SDK for media handling
- Tailwind CSS v4 for styling

### Database Schema (Prisma)

Key entities and their relationships:
- **User**: Has one Subscription, many Projects, Templates, Media, Exports
- **Subscription**: Linked to Stripe, tracks plan (FREE/PRO/TEAM) and status
- **Project**: Contains multiple Templates
- **Template**: Stores canvas data as JSON, can be associated with Media and Exports
- **Media**: Cloudinary-hosted files with metadata
- **Export**: Async job for rendering templates (PNG/JPG/WEBP/MP4)

Template `data` field stores canvas state as JSON (layers, text, images, etc.)

### Key Technologies

**Backend Stack:**
- NestJS with global ValidationPipe (whitelist, transform, forbidNonWhitelisted)
- Prisma ORM with PostgreSQL
- BullMQ + Redis for background jobs
- JWT authentication (15min expiry)
- CORS enabled for frontend origin

**Frontend Stack:**
- Next.js 14+ (React 19)
- Fabric.js v6 or Konva v10 for canvas manipulation
- Cloudinary for image uploads and transformations

**External Services:**
- Cloudinary: Media storage and transformations
- OpenAI: AI-powered content generation
- Stripe: Payment processing and subscriptions

### API Structure

All backend routes are prefixed with `/api`. The backend runs on port 3001 by default.

Main endpoints:
- `/api/auth/*`: Authentication (register, login, refresh)
- `/api/users/me`: Current user profile
- `/api/projects/*`: Project management
- `/api/templates/*`: Template CRUD
- `/api/media/*`: Media upload and metadata
- `/api/exports/*`: Export job creation and status
- `/api/ai/generate-text`: AI text generation
- `/api/billing/*`: Stripe checkout and webhooks

### Environment Variables

**Backend** (`apps/backend/.env`):
- `DATABASE_URL`: PostgreSQL connection string
- `JWT_SECRET`: JWT signing key
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
- `OPENAI_API_KEY`: OpenAI API key
- `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`
- `REDIS_HOST`, `REDIS_PORT`: Redis connection for BullMQ
- `FRONTEND_URL`: CORS origin (default: http://localhost:3000)

**Frontend** (`apps/frontend/.env`):
- `NEXT_PUBLIC_API_URL`: Backend API URL
- `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`: Cloudinary cloud name
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`: Stripe public key

## Workflow Notes

- Template data is stored as JSON in the database (canvas state, layers, text, etc.)
- Export jobs are processed asynchronously using BullMQ queues backed by Redis
- Media uploads go through Cloudinary; backend stores metadata and public URLs
- Authentication uses JWT with short-lived access tokens (15 minutes)
- Subscription tiers: FREE, PRO, TEAM (managed via Stripe)
- All API requests are validated using class-validator DTOs with NestJS ValidationPipe
