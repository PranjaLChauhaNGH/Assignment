# Team Task Manager - Specification Document

## 1. Project Overview

**Project Name:** Team Task Manager
**Type:** Full-Stack Web Application
**Core Functionality:** A task management platform where users can create projects, assign tasks to team members, and track progress with role-based access control (Admin/Member).
**Target Users:** Teams and organizations needing collaborative task management

## 2. Tech Stack

### Backend
- **Runtime:** Node.js with Express.js
- **Database:** SQLite with better-sqlite3
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcryptjs
- **Validation:** express-validator
- **Port:** 5000

### Frontend
- **Framework:** React 18 with Vite
- **Routing:** React Router v6
- **HTTP Client:** Axios
- **State Management:** React Context API
- **Port:** 5173

## 3. Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT DEFAULT 'member' CHECK(role IN ('admin', 'member')),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Projects Table
```sql
CREATE TABLE projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT,
  owner_id INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (owner_id) REFERENCES users(id)
);
```

### Project Members Table
```sql
CREATE TABLE project_members (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  project_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL,
  role TEXT DEFAULT 'member' CHECK(role IN ('admin', 'member')),
  joined_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE(project_id, user_id)
);
```

### Tasks Table
```sql
CREATE TABLE tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'todo' CHECK(status IN ('todo', 'in_progress', 'review', 'done')),
  priority TEXT DEFAULT 'medium' CHECK(priority IN ('low', 'medium', 'high', 'urgent')),
  project_id INTEGER NOT NULL,
  assigned_to INTEGER,
  due_date DATE,
  created_by INTEGER NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
  FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (created_by) REFERENCES users(id)
);
```

## 4. API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/users` - List all users
- `GET /api/users/:id` - Get user by ID

### Projects
- `GET /api/projects` - List user's projects
- `POST /api/projects` - Create project
- `GET /api/projects/:id` - Get project details
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `POST /api/projects/:id/members` - Add member to project
- `DELETE /api/projects/:id/members/:userId` - Remove member from project

### Tasks
- `GET /api/projects/:projectId/tasks` - List project tasks
- `POST /api/projects/:projectId/tasks` - Create task
- `GET /api/tasks/:id` - Get task details
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PUT /api/tasks/:id/status` - Update task status

### Dashboard
- `GET /api/dashboard/stats` - Get user dashboard statistics

## 5. UI/UX Specification

### Color Palette
- **Primary:** #1e3a5f (Deep Navy Blue)
- **Secondary:** #3d5a80 (Steel Blue)
- **Accent:** #ee6c4d (Coral Orange)
- **Success:** #4caf50 (Green)
- **Warning:** #ff9800 (Orange)
- **Error:** #f44336 (Red)
- **Background:** #f8f9fa (Light Gray)
- **Card Background:** #ffffff
- **Text Primary:** #2d3436
- **Text Secondary:** #636e72
- **Border:** #dfe6e9

### Typography
- **Font Family:** 'Inter', -apple-system, BlinkMacSystemFont, sans-serif
- **Headings:**
  - H1: 32px, weight 700
  - H2: 24px, weight 600
  - H3: 20px, weight 600
- **Body:** 14px, weight 400
- **Small:** 12px, weight 400

### Layout
- **Sidebar:** Fixed left, 250px width, dark theme (#1e3a5f)
- **Main Content:** Fluid, padding 24px
- **Cards:** Border-radius 8px, box-shadow 0 2px 8px rgba(0,0,0,0.08)
- **Responsive Breakpoints:**
  - Mobile: < 768px (sidebar collapses to hamburger)
  - Tablet: 768px - 1024px
  - Desktop: > 1024px

### Components

#### Navigation Sidebar
- Logo at top
- Nav items: Dashboard, Projects, My Tasks
- User profile at bottom
- Active state: lighter background (#3d5a80)

#### Login/Register Forms
- Centered card layout
- Input fields with icons
- Submit button full width
- Link to alternate form

#### Project Card
- Project name (H3)
- Description (truncated)
- Member avatars (stacked)
- Task count badges
- Due date indicator

#### Task Card
- Status indicator (colored left border)
- Title (bold)
- Priority badge (colored)
- Assignee avatar
- Due date with overdue indicator

#### Dashboard Stats Cards
- Icon + number + label layout
- Color-coded backgrounds
- Hover effect (slight lift)

## 6. Functionality Specification

### Authentication Flow
1. User registers with name, email, password
2. Password hashed with bcrypt (10 rounds)
3. JWT token generated on login (24h expiry)
4. Token stored in localStorage
5. Protected routes check token validity

### Role-Based Access Control
- **Admin:** Can manage all projects, assign roles, delete tasks
- **Member:** Can only access projects they're members of, manage own tasks

### Project Management
- Owner automatically becomes project admin
- Can invite members by email
- Members can view all project tasks
- Only admins can delete project

### Task Management
- Status workflow: Todo → In Progress → Review → Done
- Priority levels: Low, Medium, High, Urgent
- Tasks can be assigned to any project member
- Due dates with overdue highlighting

### Dashboard
- Total tasks assigned to user
- Tasks by status breakdown
- Overdue tasks count
- Recent activity

## 7. Acceptance Criteria

### Authentication
- [ ] User can register with valid email/password
- [ ] User can login and receive JWT token
- [ ] Invalid credentials show error message
- [ ] Protected routes redirect to login

### Projects
- [ ] User can create new project
- [ ] User can view list of projects
- [ ] User can add members to project
- [ ] Admin can delete project

### Tasks
- [ ] User can create task in project
- [ ] User can assign task to member
- [ ] User can change task status
- [ ] User can set priority and due date

### Dashboard
- [ ] Shows task statistics
- [ ] Shows overdue tasks
- [ ] Shows tasks by status
- [ ] Updates in real-time

### Deployment
- [ ] Backend runs on Railway
- [ ] Frontend builds and serves correctly
- [ ] Database persists between restarts
- [ ] All API endpoints functional

## 8. Project Structure

```
/backend
  /src
    /routes
      auth.js
      projects.js
      tasks.js
      users.js
      dashboard.js
    /middleware
      auth.js
    /db
      database.js
    server.js
    package.json

/frontend
  /src
    /components
      Layout.jsx
      Sidebar.jsx
      TaskCard.jsx
      ProjectCard.jsx
    /pages
      Login.jsx
      Register.jsx
      Dashboard.jsx
      Projects.jsx
      ProjectDetail.jsx
    /context
      AuthContext.jsx
    /services
      api.js
    App.jsx
    main.jsx
    index.css
  package.json
  vite.config.js
```
