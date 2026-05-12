<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Realtime Task & Approval System</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      line-height: 1.6;
      margin: 40px;
      background: #f9f9f9;
      color: #222;
    }
    h1, h2, h3 {
      color: #111;
    }
    code, pre {
      background: #eee;
      padding: 10px;
      display: block;
      border-radius: 6px;
      overflow-x: auto;
    }
    section {
      background: #fff;
      padding: 20px;
      margin-bottom: 20px;
      border-radius: 10px;
      box-shadow: 0 0 5px rgba(0,0,0,0.1);
    }
    ul {
      margin-left: 20px;
    }
  </style>
</head>

<body>

<section>
  <h1>🚀 Realtime Team Task & Approval System</h1>
  <p>
    A full-stack realtime task management system demonstrating frontend, backend, system design,
    authentication, workflow logic, and WebSocket-based realtime updates.
  </p>
</section>

<section>
  <h2>📌 Project Overview</h2>
  <p>
    Employees create tasks and submit them for review, while Managers approve or reject them.
    All updates are reflected instantly using WebSockets.
  </p>
</section>

<section>
  <h2>👥 User Roles</h2>

  <h3>🧑 Employee</h3>
  <ul>
    <li>Create tasks</li>
    <li>Submit tasks for review</li>
    <li>View task status</li>
    <li>View rejection comments</li>
    <li>Receive realtime notifications</li>
  </ul>

  <h3>🧑‍💼 Manager</h3>
  <ul>
    <li>View all tasks</li>
    <li>Approve tasks</li>
    <li>Reject tasks with comments</li>
    <li>See task history</li>
  </ul>
</section>

<section>
  <h2>🔁 Workflow Logic</h2>
  <p><b>Allowed Flow:</b></p>
  <pre>
DRAFT → IN_REVIEW → APPROVED / REJECTED
REJECTED → DRAFT
  </pre>
  <p>Invalid transitions are blocked on the backend.</p>
</section>

<section>
  <h2>⚙️ Tech Stack</h2>

  <h3>Frontend</h3>
  <ul>
    <li>React (TypeScript)</li>
    <li>Axios</li>
    <li>Socket.IO Client</li>
    <li>Tailwind CSS</li>
    <li>date-fns</li>
  </ul>

  <h3>Backend</h3>
  <ul>
    <li>Node.js + Express</li>
    <li>TypeScript</li>
    <li>Prisma ORM</li>
    <li>PostgreSQL / Supabase</li>
    <li>Socket.IO</li>
  </ul>
</section>

<section>
  <h2>📡 Realtime Features</h2>
  <ul>
    <li>Task updates instantly across dashboards</li>
    <li>Approval/rejection reflected in real time</li>
    <li>Notifications auto refresh via socket events</li>
  </ul>
</section>

<section>
  <h2>🔔 Notifications</h2>
  <ul>
    <li>Triggered on approval/rejection</li>
    <li>Stored in database</li>
    <li>Displayed with timestamps</li>
    <li>Can be deleted by user</li>
  </ul>
</section>

<section>
  <h2>📜 Audit Logs</h2>
  <ul>
    <li>Task Created</li>
    <li>Task Submitted</li>
    <li>Task Approved</li>
    <li>Task Rejected</li>
  </ul>
</section>

<section>
  <h2>🧠 Key Features</h2>
  <ul>
    <li>JWT Authentication</li>
    <li>Role-based access control</li>
    <li>Workflow validation</li>
    <li>Realtime WebSocket updates</li>
    <li>Audit logging system</li>
    <li>Notification system</li>
  </ul>
</section>

<section>
  <h2>⚡ Architecture</h2>
  <pre>
Frontend (React)
   ↓
Axios / Socket.IO
   ↓
Backend (Express + Prisma)
   ↓
Database (PostgreSQL / Supabase)

+ WebSocket layer for realtime updates
  </pre>
</section>

<section>
  <h2>⚠️ Assumptions</h2>
  <ul>
    <li>Global socket events used (not per-user rooms)</li>
    <li>Notifications use refetch strategy</li>
    <li>Role validation via JWT middleware</li>
  </ul>
</section>

<section>
  <h2>🚀 Setup Instructions</h2>

  <h3>Backend</h3>
  <pre>
cd backend
npm install
npm run dev
  </pre>

  <h3>Frontend</h3>
  <pre>
cd frontend
npm install
npm run dev
  </pre>

  <h3>.env</h3>
  <pre>
DATABASE_URL=
JWT_SECRET=
PORT=5000
  </pre>
</section>

<section>
  <h2>📌 Summary</h2>
  <p>
    This project demonstrates full-stack workflow design, realtime communication,
    backend validation, and system integration skills.
  </p>
</section>

</body>
</html>