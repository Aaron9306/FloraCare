# Overview

This is a full-stack plant care management application built with React and Express. The application helps users track and manage their houseplants, including watering schedules, care tasks, and educational content. It features a modern, responsive interface with real-time plant monitoring, task management, and a comprehensive care guide system.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React SPA**: Built with React 18 using TypeScript and Vite for development
- **UI Framework**: Utilizes shadcn/ui components with Radix UI primitives for consistent, accessible design
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation for type-safe form handling

## Backend Architecture
- **Express Server**: RESTful API server with TypeScript support
- **Development Setup**: Uses tsx for TypeScript execution and Vite middleware integration
- **Storage Layer**: Currently implements in-memory storage with interface abstraction for easy database migration
- **API Design**: RESTful endpoints for plants, tasks, and articles with proper HTTP status codes
- **Error Handling**: Centralized error handling middleware with structured error responses

## Data Storage Solutions
- **Current**: In-memory storage using Maps for development and testing
- **Planned**: PostgreSQL database with Drizzle ORM (configuration already present)
- **Schema**: Well-defined TypeScript interfaces and Zod schemas for data validation
- **Models**: Plants, Tasks, and Articles with proper relationships and constraints

## Authentication and Authorization
- **Current**: No authentication system implemented
- **Session Setup**: Basic session configuration present but not actively used
- **Future Ready**: Architecture supports easy addition of authentication middleware

## External Dependencies
- **Database**: Neon Database (PostgreSQL) configured but not yet implemented
- **ORM**: Drizzle ORM with TypeScript support and automated migrations
- **UI Components**: Extensive Radix UI component library for accessibility
- **Development Tools**: Replit-specific development plugins and error handling
- **Image Assets**: Uses Unsplash for plant images with predefined URLs
- **Build Tools**: Vite for frontend bundling, esbuild for backend production builds

The application follows a clean architecture pattern with clear separation between frontend and backend concerns, making it easy to scale and maintain. The codebase is well-structured with shared types and schemas between client and server, ensuring type safety throughout the application.