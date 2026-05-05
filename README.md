# Team Task Manager

A full-stack task management application with role-based access control (Admin/Member), project management, and task tracking.

## Features

- **Authentication**: Secure signup/login with JWT tokens
- **Project Management**: Create projects, add team members with roles (Admin/Member)
- **Task Management**: Create, assign, and track tasks with status workflow (Todo → In Progress → Review → Done)
- **Priority Levels**: Low, Medium, High, Urgent
- **Dashboard**: View task statistics, overdue tasks, and recent activity
- **Role-Based Access Control**: Admins can manage projects and members; Members can manage their assigned tasks

## Tech Stack

### Backend
- Node.js + Express.js
- SQLite (better-sqlite3)
- JWT Authentication
- bcryptjs for password hashing
- express-validator

### Frontend
- React 18 + Vite
- React Router v6
- Axios
- Context API for state management

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

1. Clone the repository
```bash
git clone <repo-url>
cd Assignment
```

2. Install backend dependencies
```bash
cd backend
npm install
```

3. Install frontend dependencies
```bash
cd ../frontend
npm install
```

### Development

1. Start the backend server (from backend directory)
```bash
cd backend
npm start
```
Server runs on http://localhost:5000

2. Start the frontend (from frontend directory)
```bash
cd frontend
npm run dev
```
App runs on http://localhost:5173

### Production Build

1. Build frontend
```bash
cd frontend
npm run build
```

2. Run in production mode (from backend directory)
```bash
cd backend
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Projects
- `GET /api/projects` - List user's projects
- `POST /api/projects` - Create project
- `GET /api/projects/:id` - Get project details
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `POST /api/projects/:id/members` - Add member
- `DELETE /api/projects/:id/members/:userId` - Remove member

### Tasks
- `GET /api/tasks/project/:projectId` - List project tasks
- `POST /api/tasks/project/:projectId` - Create task
- `GET /api/tasks/:id` - Get task details
- `PUT /api/tasks/:id` - Update task
- `PUT /api/tasks/:id/status` - Update task status
- `DELETE /api/tasks/:id` - Delete task

### Dashboard
- `GET /api/dashboard/stats` - Get user dashboard statistics

## Deployment

This app is configured for deployment on Railway.

### Railway Deployment

1. Create a new Railway project
2. Connect your GitHub repository
3. Set the following environment variables:
   - `PORT` - Server port (default: 5000)
   - `JWT_SECRET` - Secret key for JWT tokens
   - `NODE_ENV` - Set to "production" for production builds

4. Railway will automatically install dependencies and build the app.

## Demo

The app includes:
- User registration and login
- Project creation and management
- Task creation with priorities and due dates
- Task status workflow
- Dashboard with statistics
- Team member management

## License

MIT
