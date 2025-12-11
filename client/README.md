# TODO App - Frontend

A modern React-based frontend for a TODO application with Tailwind CSS styling.

## Tech Stack

- **Framework**: React.js (v18+)
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **HTTP Client**: Fetch API
- **Environment**: Node.js

## Prerequisites

- Node.js (v18+)
- npm or yarn
- Backend API running on `http://localhost:5000`

## Installation

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file (copy from `.env.example`):
```bash
VITE_API_URL=http://localhost:5000/api
```

## Configuration

### Environment Variables

Create a `.env.local` file in the client directory:

```env
VITE_API_URL=http://localhost:5000/api
```

For production:
```env
VITE_API_URL=https://your-api.com/api
```

## Running the Application

### Development Mode
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Performance Optimizations

1. **Component Memoization**: Optimized re-renders
2. **API Caching**: Fetches all TODOs on mount
3. **Efficient State Updates**: Immutable state patterns
4. **CSS-in-JS**: Tailwind for minimal bundle size

### Adding New Features

1. Create new component in `src/components/`
2. Add API method in `src/services/api.js` if needed
3. Update `App.jsx` to integrate new feature
4. Style with Tailwind CSS classes

### Code Style

- Use functional components with React Hooks
- Props drilling for simple state (no Redux)
- Consistent naming conventions (camelCase)
- Comments for complex logic
- Error handling in async functions

### Building for Production

```bash
npm run build
npm run preview
```

Output is in `dist/` directory. Deploy to:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service

## Environment Setup

### Development

```bash
VITE_API_URL=http://localhost:5000/api
```

### Production

```bash
VITE_API_URL=https://api.production.com/api
```

## Assumptions & Limitation

- API Contract: Frontend expects specific REST endpoints for all CRUD operations.
- Backend Handles Logic: All business logic (validation, pagination, filtering) is server-side.
- Limited Search & Sort: Can filter by status only; no text search or multi-criteria sorting.
- Basic Error Handling: Shows generic error messages without details.
- No User-Specific Data: All users see the same todo list (no auth).
- No Optimistic UI: UI waits for server response before updating.
- Low Performance: Needs caching and query optimizations.
