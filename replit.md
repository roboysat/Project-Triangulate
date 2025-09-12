# Project Triangulate - NCB Intelligence Dashboard

## Overview

Project Triangulate is a specialized intelligence analysis platform developed for the Narcotics Control Bureau (NCB) of India. The application simulates a high-stakes government intelligence dashboard designed to analyze communication channels (particularly Telegram) for drug trafficking activities. It features a dark, professional interface that conveys authority and security, with capabilities for real-time channel analysis, entity extraction, and cross-referencing with the NIDAAN database for suspect identification.

The platform follows a three-step user journey: search interface, analysis progress simulation, and comprehensive results dashboard with network visualization capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Query (TanStack Query) for server state management with local component state for UI interactions
- **UI Framework**: Tailwind CSS with shadcn/ui component library for consistent, accessible components
- **Component Structure**: Modular component architecture with separate example components for development/testing

### Design System
- **Theme**: Dark-mode focused professional government interface
- **Color Palette**: Deep navy backgrounds with professional blue accents, designed to convey authority and security
- **Typography**: Inter font family for clean, modern readability
- **Layout**: CSS Grid and Flexbox for responsive three-column dashboard layout
- **Animation**: Progress bars, fade transitions, and interactive network visualizations

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Type Safety**: Full TypeScript implementation across client and server
- **Database ORM**: Drizzle ORM configured for PostgreSQL with schema validation using Zod
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **API Design**: RESTful API structure with /api prefix routing

### Development Environment
- **Build System**: Vite with React plugin for fast development and optimized production builds
- **Code Organization**: Monorepo structure with shared types and schemas between client and server
- **Path Aliases**: Configured TypeScript path mapping for clean imports (@/, @shared/, @assets/)
- **Development Tools**: Runtime error overlays and hot module replacement for development efficiency

### Data Storage
- **Primary Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon Database (serverless PostgreSQL) for scalable cloud deployment
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **In-Memory Storage**: Fallback memory storage implementation for development/testing

### Authentication & Security
- **Session-Based Authentication**: Express sessions with secure cookie configuration
- **Database Security**: Environment-based database connection with credential protection
- **Type Validation**: Zod schemas for runtime type checking and data validation

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Router (Wouter)
- **Build Tools**: Vite, TypeScript, PostCSS with Tailwind CSS
- **State Management**: TanStack React Query for server state management

### UI Component Library
- **Radix UI**: Complete set of accessible headless components including dialogs, dropdowns, tooltips, and form controls
- **shadcn/ui**: Pre-built component library built on Radix UI with Tailwind styling
- **Lucide React**: Icon library for consistent iconography

### Database & Backend
- **Database**: Neon Database (serverless PostgreSQL)
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Session Store**: connect-pg-simple for PostgreSQL session persistence
- **Validation**: Zod for schema validation and type safety

### Development & Deployment
- **Replit Integration**: Vite plugins for Replit development environment
- **Asset Management**: Support for static assets and generated images
- **Error Handling**: Runtime error modal overlay for development

### Specialized Components
- **Date Handling**: date-fns for date manipulation and formatting
- **Form Management**: React Hook Form with Hookform resolvers for form validation
- **Carousel**: Embla Carousel for image/content carousels
- **Command Interface**: cmdk for command palette functionality
- **Utility Libraries**: clsx and class-variance-authority for conditional styling