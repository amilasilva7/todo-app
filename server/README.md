# TODO App - Backend

A RESTful API backend for a TODO application built with Express.js and MongoDB.

## Tech Stack

- Framework: Express.js
- Database: MongoDB
- ODM: Mongoose
- Runtime: Node.js

## Prerequisites

- Node.js (v18+)
- MongoDB (local)
- npm or yarn

## Installation

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the server directory:
```bash
PORT=5007
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/todoapp
```

## Configuration

### Environment Variables

- PORT: Port number for the server (default: 5007)
- MONGODB_URI: MongoDB connection string
  - Local: mongodb://localhost:27017/todoapp
  - Atlas: mongodb+srv://username:password@cluster.mongodb.net/todoapp?retryWrites=true&w=majority
- NODE_ENV: development or production

## MongoDB Setup

### Option 1: Docker

Run MongoDB in Docker:
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

## Running the Server

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on http://localhost:5007

### Health Check
```bash
curl http://localhost:5007/health
```
### Base URL
```
http://localhost:5007/api
```

## Assumptions & Limitations

- No Authentication: No user authentication or multi-user support
- No Offline Support: Requires active connection to backend
- Basic Validation: Client-side validation only
- Fixed API URL: API URL must be configured before build
- No Search/Filter: Cannot filter TODOs by status or text
- No Sorting Options: Always sorted by creation date
