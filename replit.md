# Uxoral - Creative Agency Website

## Overview

This is a creative agency portfolio website for "Uxoral" - a European Creative Agency focused on commerce and e-commerce solutions. The project is a full-stack TypeScript application with a React frontend and Express backend, designed as a modern, animated single-page marketing website showcasing the agency's services, work portfolio, and testimonials.

This is a pixel-perfect clone of the reference website at https://uxoral.webflow.io/.

## Recent Changes (Feb 2026)

- **Mobile Responsiveness (Feb 4)**: Full mobile-first responsive design across all sections
  - Hero: Responsive image sizing with clamp(), stacked trust indicators, compact mobile layout
  - Header: Compact buttons with smaller padding/text, responsive logo sizing
  - Stats: Grid layout (1-col xs → 2-col sm → 3-col md+), responsive typography
  - Featured Work: Responsive card grid (1-col xs → 2-col sm+), smaller mobile padding
  - Creative Services: Stacked tabs/content on mobile, responsive font sizes
  - Work Process: 2-column grid on mobile, 4-column on large screens
  - Testimonials: Smaller quote text, compact navigation, responsive author info
  - Footer: 2-column grid on mobile for Company/Services, full-width sections
  - Fixed elements (SocialSidebar, ScrollIndicator, Marquee) hidden on mobile (md: breakpoint)
- Rebuilt Hero section with 4-image layout (helmet, chocolate, woman in center, sunglasses), UXORAL background text, and working scroll-based letter-spacing animation using Framer Motion useTransform
- Fixed Stats section slot-machine animation with race condition fix - digits now initialize with target value and animate when in view
- Created Featured Work section with 3 project cards (Oster, Roland, Reddit) with gradient backgrounds
- Built Creative Services section with 5 interactive tabs and AnimatePresence transitions
- Added Work Process section with 4 animated step cards with orange numbered circles
- Implemented Testimonials carousel with navigation controls
- Updated all sections to use explicit colors (#FF531F orange accent, white backgrounds, black text) and Inter font via inline styles
- Fixed Header/SocialSidebar/ScrollIndicator/Marquee components to match reference design

### Design System
- **Primary Accent**: #FF531F (orange)
- **Background**: White (#FFFFFF)
- **Text**: Black for headings, gray-500/400 for muted text
- **Font**: Inter (Google Fonts)
- **Border Radius**: rounded-2xl/3xl for cards and images

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **UI Components**: shadcn/ui component library (New York style variant)
- **Animations**: Framer Motion for scroll-based animations and transitions
- **Build Tool**: Vite with hot module replacement

The frontend follows a component-based architecture with:
- Page components in `client/src/pages/`
- Section components in `client/src/components/sections/` (Hero, Header, Footer, etc.)
- Reusable UI primitives in `client/src/components/ui/` (shadcn/ui components)
- Custom hooks in `client/src/hooks/`
- Utility functions and API client in `client/src/lib/`

### Backend Architecture
- **Framework**: Express 5 on Node.js
- **Language**: TypeScript with tsx for development
- **API Design**: RESTful endpoints prefixed with `/api`
- **Static Serving**: Production builds served from `dist/public`

The server uses a simple modular structure:
- `server/index.ts` - Main entry point with middleware setup
- `server/routes.ts` - API route registration
- `server/storage.ts` - Data access layer with in-memory storage interface
- `server/vite.ts` - Vite dev server integration for development
- `server/static.ts` - Static file serving for production

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Defined in `shared/schema.ts` using Drizzle's schema builder
- **Validation**: Zod schemas generated from Drizzle schemas via drizzle-zod
- **Storage Pattern**: Interface-based storage abstraction (`IStorage`) allowing easy swap between in-memory and database implementations

Current schema includes a basic `users` table with id, username, and password fields. The storage layer currently uses in-memory implementation (`MemStorage`) but is designed to be easily switched to PostgreSQL.

### Build System
- **Development**: Vite dev server with HMR proxied through Express
- **Production Build**: Custom build script using esbuild for server bundling and Vite for client
- **Database Migrations**: Drizzle Kit for schema management (`npm run db:push`)

## External Dependencies

### Database
- **PostgreSQL**: Required for production (configured via `DATABASE_URL` environment variable)
- **Drizzle Kit**: Database migration tooling
- **connect-pg-simple**: PostgreSQL session store (available but not currently used)

### UI/Animation Libraries
- **Radix UI**: Headless UI primitives (used extensively by shadcn/ui)
- **Framer Motion**: Animation library for scroll effects and transitions
- **Embla Carousel**: Carousel component foundation
- **Lucide React**: Icon library

### Styling
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **tailwind-merge**: Utility class deduplication

### Form Handling
- **React Hook Form**: Form state management
- **Zod**: Schema validation
- **@hookform/resolvers**: Zod integration for React Hook Form

### Replit-Specific Integrations
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Development tooling (dev only)
- **@replit/vite-plugin-dev-banner**: Development banner (dev only)

### Fonts
- **Google Fonts**: Inter font family loaded via CDN in `client/index.html`