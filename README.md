🚀 Realtime Team Task & Approval System

A full-stack realtime task management system built to demonstrate frontend, backend, system design, authentication, workflow logic, and WebSocket-based realtime updates.

This project supports two roles: Employee and Manager, with a complete task lifecycle workflow and realtime notifications.

📌 Project Overview

This application allows teams to manage tasks through a structured approval system:

Employees create tasks and submit them for review
Managers review, approve, or reject tasks with comments
All updates are reflected in realtime using WebSockets
Full audit trail is maintained for all task state changes

The focus of this project is architecture, business logic, realtime integration, and clean full-stack implementation.

👥 User Roles
🧑 Employee
Create tasks
Edit task details (if in DRAFT state)
Submit tasks for review (DRAFT → IN_REVIEW)
View task status updates
View rejection comments
Receive realtime notifications
🧑‍💼 Manager
View all submitted tasks
Approve tasks (IN_REVIEW → APPROVED)
Reject tasks with comments (IN_REVIEW → REJECTED)
Review full task history
Receive realtime updates
🔁 Task Workflow Logic

Strict backend-enforced workflow:

DRAFT → IN_REVIEW → APPROVED
DRAFT → IN_REVIEW → REJECTED
REJECTED → DRAFT

✔ Invalid transitions are blocked at backend level
✔ Ensures workflow integrity and business rule enforcement

⚙️ Tech Stack
Frontend
React.js (TypeScript)
Axios
Socket.IO Client
Tailwind CSS
date-fns (for timestamps)
Backend
Node.js
Express.js
TypeScript
Prisma ORM
PostgreSQL / Supabase
Socket.IO
Realtime Communication
WebSockets (Socket.IO)
Global event broadcasting for task updates & notifications
📡 Realtime Features

The system uses WebSockets to ensure instant updates:

Task creation updates dashboard instantly
Task submission updates both employee & manager dashboards
Approval/rejection updates all connected clients
Notifications update in realtime (optional refresh fallback implemented)

Events used:

taskCreated
taskSubmitted
taskApproved
taskRejected
🔔 Notifications System
Notifications stored in database
Triggered on:
Task approval
Task rejection
Employee dashboard shows:
Message
Timestamp (“2 minutes ago”, “just now”, etc.)
Notifications can be deleted by user (UI supported)
📜 Audit Logging

Every task action is tracked:

Task Created
Task Submitted
Task Approved
Task Rejected

Stored in auditLog table with:

taskId
fromStatus
toStatus
action
comment (if any)
changedById
🧠 Key Features Implemented
Backend
JWT Authentication
Role-based access control (Employee / Manager)
Strict workflow validation
Prisma ORM integration
Audit logging system
Notification system
WebSocket event broadcasting
Frontend
Separate dashboards for Employee & Manager
Task creation & submission flow
Approve/Reject actions
Rejection comments displayed on task cards
Realtime UI updates
Notification panel with delete option
Relative timestamps (“5 minutes ago”)
⚡ Realtime Architecture
Client connects via Socket.IO on login
Server emits events after DB updates
Clients listen and refresh data automatically
Employee + Manager dashboards stay in sync
🧪 API Endpoints
Auth
POST /api/auth/register
POST /api/auth/login
Tasks
GET /api/tasks
POST /api/tasks
POST /api/tasks/:id/submit
POST /api/tasks/:id/approve
POST /api/tasks/:id/reject
Notifications
GET /api/notifications
DELETE /api/notifications/:id
🏗️ Architecture Overview

Frontend (React)
⬇
Axios / Socket.IO
⬇
Backend (Express + Prisma)
⬇
PostgreSQL / Supabase

Parallel layer:

Socket.IO server broadcasts realtime events to all connected clients
⚠️ Assumptions & Trade-offs
Global socket events used instead of per-user rooms (simplified realtime)
Notifications broadcast + refetch strategy instead of granular push updates
Role validation handled via JWT middleware
Basic UI focus instead of advanced design system
Supabase/Postgres used as primary DB
🚀 Setup Instructions
Backend
cd backend
npm install
npm run dev
Frontend
cd frontend
npm install
npm run dev
Environment Variables

Backend .env:

DATABASE_URL=
JWT_SECRET=
PORT=5000
📌 What This Project Demonstrates
Full-stack architecture design
Real-world workflow system implementation
Realtime communication using WebSockets
Role-based access control
Backend validation of business rules
Clean frontend state management
Debugging and system integration skills
📎 Repository

((https://github.com/Megharaj7777/Assignment-IGEN))