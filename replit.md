# MetricsPro - Business Intelligence Dashboard

## Overview

MetricsPro is a business intelligence dashboard application for visualizing and tracking key performance indicators (KPIs). The application provides a modern, responsive interface for monitoring business metrics with interactive charts, trend analysis, and report management. Built with a React frontend and Express backend, it uses PostgreSQL for data persistence and includes Replit Auth for user authentication.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack React Query for server state
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens (CSS variables for theming)
- **Charts**: Recharts for data visualization (LineChart, AreaChart)
- **Animations**: Framer Motion for page transitions and interactions
- **Build Tool**: Vite

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (compiled with tsx for development, esbuild for production)
- **API Design**: RESTful endpoints with Zod schema validation
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Session Management**: express-session with connect-pg-simple for PostgreSQL session storage

### Data Storage
- **Database**: PostgreSQL
- **Schema Management**: Drizzle Kit for migrations
- **Key Tables**:
  - `users` - User accounts (required for Replit Auth)
  - `sessions` - Session storage (required for Replit Auth)
  - `kpis` - Key performance indicator definitions
  - `analytics` - Historical data points for each KPI

### Authentication
- **Provider**: Replit Auth (OpenID Connect)
- **Session Storage**: PostgreSQL via connect-pg-simple
- **Implementation**: Passport.js with OIDC strategy
- **Protected Routes**: Uses `isAuthenticated` middleware for API protection

### API Structure
The API follows a typed contract pattern defined in `shared/routes.ts`:
- `GET /api/kpis` - List all KPIs
- `GET /api/kpis/:id/analytics` - Get historical analytics data for a specific KPI
- `GET /api/auth/user` - Get current authenticated user

### Project Structure
```
├── client/src/          # React frontend
│   ├── components/      # UI components (Shadcn + custom)
│   ├── hooks/           # React hooks (use-kpis, use-auth)
│   ├── pages/           # Page components (Dashboard, Analytics, Reports, Settings)
│   └── lib/             # Utilities (queryClient, utils)
├── server/              # Express backend
│   ├── replit_integrations/auth/  # Replit Auth implementation
│   ├── routes.ts        # API route handlers
│   └── storage.ts       # Database operations
├── shared/              # Shared types and schemas
│   ├── schema.ts        # Drizzle database schema
│   └── routes.ts        # API contract definitions
└── migrations/          # Database migrations (Drizzle Kit)
```

## External Dependencies

### Database
- **PostgreSQL**: Primary data store, configured via `DATABASE_URL` environment variable
- **Drizzle ORM**: Database queries and schema management

### Authentication
- **Replit Auth**: OAuth/OIDC provider for user authentication
- **Required Environment Variables**:
  - `ISSUER_URL` (defaults to https://replit.com/oidc)
  - `REPL_ID` - Automatically provided by Replit
  - `SESSION_SECRET` - For session encryption
  - `DATABASE_URL` - PostgreSQL connection string

### Frontend Libraries
- **Radix UI**: Accessible, unstyled component primitives
- **Recharts**: Composable charting library
- **Framer Motion**: Animation library
- **date-fns**: Date formatting utilities

### Development Tools
- **Vite**: Frontend build and dev server with HMR
- **esbuild**: Production server bundling
- **Tailwind CSS**: Utility-first styling