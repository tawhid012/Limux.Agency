# Limux.agency

## Overview

Limux.agency is a modern, high-converting landing page for a global creative studio specializing in web development, UI/UX design, branding, SEO, and digital experiences. The application features a React frontend with smooth animations and a premium dark theme aesthetic, backed by an Express.js API server with PostgreSQL database storage.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom dark theme using CSS variables
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Animations**: Framer Motion for scroll effects and micro-interactions
- **State Management**: TanStack React Query for server state and caching
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript with ES modules
- **API Structure**: RESTful endpoints defined in `shared/routes.ts` with Zod schemas for type-safe request/response validation
- **Build Process**: Vite for frontend, esbuild for server bundling

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` (shared between client and server)
- **Tables**: inquiries, projects, testimonials, subscribers
- **Migrations**: Drizzle Kit with `db:push` command

### Project Structure
```
client/           # React frontend
  src/
    components/   # UI components (custom + shadcn)
    pages/        # Route pages (Home, Admin, 404)
    hooks/        # Custom React hooks
    lib/          # Utilities and query client
server/           # Express backend
  routes.ts       # API route handlers
  storage.ts      # Database operations
  db.ts           # Database connection
shared/           # Shared code between client/server
  schema.ts       # Drizzle table definitions
  routes.ts       # API route definitions with Zod schemas
```

### Key Design Patterns
- **Shared Schema**: Database schemas and API contracts defined once in `shared/` directory, used by both frontend and backend
- **Type-Safe API**: Zod schemas validate inputs/outputs, providing runtime safety and TypeScript inference
- **Component-Based**: Modular React components with shadcn/ui for consistent styling
- **Mobile-First**: Responsive design with Tailwind breakpoints

## External Dependencies

### Database
- PostgreSQL (connection via `DATABASE_URL` environment variable)
- Drizzle ORM for queries and schema management
- connect-pg-simple for session storage (if sessions needed)

### Key NPM Packages
- `@tanstack/react-query`: Data fetching and caching
- `framer-motion`: Animation library
- `react-hook-form` + `@hookform/resolvers`: Form handling with Zod validation
- `drizzle-orm` + `drizzle-zod`: Database ORM with schema-to-Zod conversion
- Full shadcn/ui component set via Radix UI primitives

### Fonts
- Syne (display headings)
- Inter (body text)
- Loaded via Google Fonts in `client/index.html`