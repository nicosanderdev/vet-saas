# VetCare Pro

A modern veterinary practice management system built with React, Vite, Tailwind CSS, and Supabase.

## Features

- User authentication (login/register)
- Client management (CRUD operations)
- Pet management for each client
- Responsive dashboard with statistics
- Modern, clean UI with Tailwind CSS

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **API Client**: Axios
- **Backend**: Supabase (Auth + PostgreSQL)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- A Supabase account

### 1. Clone and Install

```bash
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to the SQL Editor and run the schema from `supabase/schema.sql`
3. Copy your project URL and anon key from Settings > API

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Run the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Project Structure

```
src/
├── api/              # Axios instance & API services
│   ├── axios.ts      # Configured Axios instance
│   ├── clients.ts    # Client CRUD operations
│   └── pets.ts       # Pet CRUD operations
├── components/       # Reusable UI components
│   ├── Layout.tsx    # Dashboard layout with sidebar
│   ├── Modal.tsx     # Reusable modal component
│   └── ProtectedRoute.tsx
├── contexts/         # React Context providers
│   └── AuthContext.tsx
├── hooks/            # Custom React hooks
│   ├── useClients.ts
│   └── usePets.ts
├── lib/              # Third-party configurations
│   └── supabase.ts
├── pages/            # Page components
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── Dashboard.tsx
│   ├── Clients.tsx
│   └── ClientDetail.tsx
├── types/            # TypeScript type definitions
│   └── index.ts
├── App.tsx           # Main app with routing
├── main.tsx          # Entry point
└── index.css         # Global styles with Tailwind
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Database Schema

The app uses two main tables:

### Clients
- `id` - UUID primary key
- `user_id` - References the authenticated user
- `name` - Client name (required)
- `email` - Contact email
- `phone` - Contact phone
- `address` - Physical address
- `created_at` - Timestamp

### Pets
- `id` - UUID primary key
- `client_id` - References the client
- `name` - Pet name (required)
- `species` - Type of animal
- `breed` - Specific breed
- `age` - Age in years
- `notes` - Additional notes
- `created_at` - Timestamp

## License

MIT
