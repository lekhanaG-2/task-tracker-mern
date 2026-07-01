# Task Tracker MERN

A complete MERN stack task tracker web application for a full-stack developer internship assignment.

## Features
- Create, view, update, and delete tasks
- Mark tasks as Pending, In Progress, or Completed
- Search tasks by title
- Filter tasks by status
- Sort tasks by due date or priority
- Responsive UI with modern styling
- REST API integration with MongoDB

## Tech Stack
- Frontend: React.js + Vite
- Backend: Node.js + Express.js
- Database: MongoDB + Mongoose

## Project Structure
- backend/: Express API, MongoDB connection, task model, and routes
- frontend/: React application with reusable components and CSS

## Setup Instructions

### 1. Install backend dependencies
```bash
cd backend
npm install
```

### 2. Install frontend dependencies
```bash
cd ../frontend
npm install
```

### 3. Start the backend
```bash
cd backend
npm run dev
```

### 4. Start the frontend
```bash
cd frontend
npm run dev
```

The frontend will run at http://localhost:3000 and the backend at http://localhost:5000.

## API Endpoints
- GET /api/tasks
- POST /api/tasks
- PUT /api/tasks/:id
- DELETE /api/tasks/:id

## Deployment
You can deploy the backend to services like Render or Railway and the frontend to Vercel or Netlify. Make sure to set the environment variables for the MongoDB URI and API URL.
