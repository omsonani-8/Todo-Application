# MERN Todo Application with Authentication

A simple full-stack todo application built with MongoDB, Express, React (Vite), and Node.js.

## Features
- **User Authentication**: Secure register/login with JWT and bcrypt password hashing.
- **Task Management**: CRUD operations for tasks (Title, Description, Status).
- **Security**: Protected routes for tasks (only accessible to logged-in users).
- **Architecture**: Layered backend structure (Controller, Service, Repository).
- **Premium UI**: Modern dark-themed glassmorphism design with responsive layout.

## Tech Stack
- **Backend**: Node.js, Express, MongoDB, Mongoose, JWT.
- **Frontend**: React (Vite), Axios, React Router, Lucide Icons, Glassmorphism CSS.

## Prerequisites
- Node.js installed
- MongoDB installed and running (default: `mongodb://localhost:27017/todo-mern`)

## Setup Instructions

### 1. Backend Setup
```bash
cd backend
npm install
# Create a .env file based on .env.example
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## Environment Variables
Create a `.env` file in the `backend` directory:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/todo-mern
JWT_SECRET=your_jwt_secret_key
```
