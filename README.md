## Overview

This project is a complete TODO management application with a modern frontend and RESTful API backend. Users can create, read, update, and delete TODO items with real-time updates and pagination support.

## Tech Stack

### Frontend
- React.js - UI library
- Vite - Build tool and dev server
- CSS - Custom styling with responsive design
- Fetch API - HTTP client

### Backend
- Node.js - Runtime environment
- Express.js - Web framework
- MongoDB - NoSQL database
- Mongoose - ODM (Object Data Modeling)

## Quick Start

### Prerequisites
- Node.js (v18+)
- npm or yarn
- MongoDB (local or Atlas)

### Backend Setup

```bash
cd server
npm install

# Create .env file
cat > .env << EOF
PORT=5007
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/todoapp
EOF

# Start backend
npm start
```

The backend will run on http://localhost:5007

### Frontend Setup

```bash
cd client
npm install

# Create .env file
cat > .env << EOF
VITE_API_URL=http://localhost:5007/api
EOF

# Start frontend development server
npm run dev
```

Access the app at http://localhost:5173

## API Documentation

### Base URL
```
http://localhost:5007/api
```


## Configuration

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5007/api
```

### Backend (.env)
```env
PORT=5007
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/todoapp
```

### MongoDB Connection

Local MongoDB:
```
mongodb://localhost:27017/todoapp
```

## Build and Deployment

### Frontend Build
```bash
cd client
npm run build
```

Output: `client/dist/`
# todo-app
