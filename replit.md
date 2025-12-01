# Anxious Attachment Healing Kit Landing Page

## Overview

This is a modern React-based landing page application for selling a digital product bundle called "Anxious Attachment Healing Kit". The application is built using a full-stack TypeScript setup with Express.js backend and React frontend, designed to create a high-converting, mobile-optimized sales page.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design system
- **State Management**: TanStack Query for server state, React hooks for local state
- **Routing**: Wouter for lightweight client-side routing

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Session Management**: PostgreSQL-based session storage

### Design System
- **Component Library**: Custom components using shadcn/ui architecture
- **Theme System**: CSS variables with light/dark mode support
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Icons**: Lucide React icon library

## Key Components

### Landing Page Features
- **Hero Section**: Product introduction with compelling copy
- **Product Bundle Display**: Showcases 6 digital products included
- **Social Proof**: Testimonials and trust indicators
- **Pricing**: Clear $29 price point with urgency elements
- **FAQ Section**: Addresses common customer concerns
- **Mobile Optimization**: Responsive design with sticky CTA button

### Marketing Integrations
- **Facebook Pixel**: Tracking and conversion optimization (ID: 1366072144465471)
- **External CTA**: Redirects to Gumroad purchase page
- **Analytics**: Built-in event tracking for purchase actions

### Technical Components
- **Countdown Timer**: Creates urgency for purchase decisions
- **Sticky CTA Button**: Mobile-optimized floating purchase button
- **Performance Optimized**: Lazy loading and optimized assets

## Data Flow

### User Journey
1. User lands on homepage (/)
2. Scrolls through product information and benefits
3. Views FAQ section for additional information
4. Clicks CTA button triggering Facebook Pixel event
5. Redirects to external Gumroad purchase page

### Analytics Flow
1. Page view tracked on initial load
2. Purchase intent tracked on CTA click
3. Facebook Pixel fires conversion events
4. External purchase completion on Gumroad

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Router (Wouter)
- **Build Tools**: Vite, TypeScript, PostCSS, Autoprefixer
- **UI Framework**: Tailwind CSS, Radix UI primitives, Lucide icons

### Database & Backend
- **Database**: Neon Database (PostgreSQL), Drizzle ORM, Drizzle Kit
- **Backend**: Express.js, connect-pg-simple for sessions
- **Validation**: Zod for schema validation

### Marketing & Analytics
- **Facebook Pixel**: Embedded tracking code
- **External Sales**: Gumroad integration for payment processing
- **Email Support**: breakfreekits@gmail.com for customer support

### Development Tools
- **Replit Integration**: Vite plugins for Replit environment
- **Code Quality**: ESBuild for production builds
- **Type Safety**: Full TypeScript coverage

## Deployment Strategy

### Development Environment
- **Local Development**: `npm run dev` starts development server with hot reload
- **Database Migrations**: `npm run db:push` for schema updates
- **Type Checking**: `npm run check` for TypeScript validation

### Production Build
- **Frontend Build**: Vite builds optimized static assets to `dist/public`
- **Backend Build**: ESBuild bundles server code to `dist/index.js`
- **Deployment**: Single Node.js process serving both frontend and API

### Environment Configuration
- **Database URL**: Required environment variable for PostgreSQL connection
- **Session Storage**: PostgreSQL-based session management
- **Static Assets**: Served from Express in production

### Performance Considerations
- **Mobile-First**: Optimized for mobile device performance
- **Fast Loading**: Target page load time under 3 seconds
- **SEO Optimized**: Proper meta tags and social sharing tags
- **Accessibility**: WCAG 2.1 AA compliance standards

The application follows a monorepo structure with shared TypeScript schemas, enabling type safety across frontend and backend while maintaining a clean separation of concerns.