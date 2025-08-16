# RRV Invisible Grills - Website

## Overview

This is a modern, luxury website for RRV Invisible Grills, a premium installation company specializing in invisible safety grills for balconies, windows, and open spaces. The website is built as a full-stack React application with a professional design featuring a white/light gray color scheme with deep blue (#0B3D91) and golden (#C9A646) accents.

The application showcases the company's services through an interactive website with smooth animations, before/after comparisons, image galleries, testimonials, and contact forms. It emphasizes safety without compromising aesthetic appeal, targeting discerning homeowners who value both protection and beauty.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight, declarative routing
- **UI Components**: Radix UI primitives with shadcn/ui design system for consistent, accessible components
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation schemas
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Development**: tsx for TypeScript execution in development
- **Production Build**: esbuild for fast, optimized server bundling

### Component Structure
- **Layout Components**: Navbar with scroll effects, Footer with social links
- **Interactive Components**: Before/After slider, Gallery filter, Testimonial carousel
- **UI Components**: Comprehensive component library including buttons, forms, dialogs, and navigation
- **Utility Components**: WhatsApp floating button, Callback popup, Toast notifications

### Data Layer
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema**: User management schema with Drizzle-Zod integration for validation
- **Storage Interface**: Abstract storage interface with in-memory implementation for development

### Styling Architecture
- **Design System**: Custom CSS variables for consistent theming
- **Typography**: Poppins font family with multiple weights
- **Color Palette**: Brand-specific colors (blue: #0B3D91, gold: #C9A646)
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Animations**: Custom CSS classes for fade-in effects and hover interactions

### Development Environment
- **Hot Reload**: Vite dev server with HMR
- **Error Handling**: Runtime error overlay for development
- **Replit Integration**: Cartographer plugin and development banner support

## External Dependencies

### Database & ORM
- **PostgreSQL**: Primary database (configured via DATABASE_URL)
- **Drizzle ORM**: Type-safe database access with automatic migrations
- **Neon Database**: Serverless PostgreSQL connection driver

### UI & Styling
- **Radix UI**: Comprehensive primitive component library for accessibility
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing
- **shadcn/ui**: Pre-built component system based on Radix UI
- **Lucide React**: Icon library for consistent iconography

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Static type checking and enhanced development experience
- **React Hook Form**: Form handling with validation
- **Zod**: Schema validation library
- **TanStack Query**: Server state management and caching

### Production Services
- **WhatsApp Integration**: Direct messaging capability for customer inquiries
- **Google Fonts**: Poppins font family hosting
- **Replit Platform**: Development environment and deployment platform