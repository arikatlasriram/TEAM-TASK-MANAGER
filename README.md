<<<<<<< HEAD
<<<<<<< HEAD
# 🚀 Team Task Manager

A full-stack collaborative Task Management Web Application — a simplified Trello/Asana built with React, Node.js, Express, and MongoDB.

![License](https://img.shields.io/badge/license-MIT-blue)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-green)
![React](https://img.shields.io/badge/react-18-blue)

---

## ✨ Features

* **User Authentication** — Signup/Login with JWT tokens and bcrypt password hashing
* **Project Management** — Create projects, add/remove members, role-based access
* **Task Management** — Kanban board with task priorities and due dates
* **Dashboard** — Real-time task statistics and analytics
* **Role-Based Access Control** — Admin and Member permissions

---

## 🛠️ Tech Stack

| Layer      | Technology                      |
| ---------- | ------------------------------- |
| Frontend   | React 18, Vite, Tailwind CSS v3 |
| Backend    | Node.js, Express.js             |
| Database   | MongoDB Atlas (Mongoose ODM)    |
| Auth       | JWT, bcryptjs                   |
| Charts     | Recharts                        |
| Icons      | Lucide React                    |
| Deployment | Railway                         |

---

## 📁 Project Structure

```bash
Team-Task-Manager/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── vite.config.js
│   └── package.json
│
├── package.json
└── README.md
```

---

## ⚙️ Local Setup

### Prerequisites

* Node.js ≥ 18
* MongoDB Atlas account

### Clone Repository

```bash
git clone https://github.com/arikatlasriram/team-task-manager.git
cd team-task-manager
```

### Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
FRONTEND_URL=http://localhost:5173
```

Run backend:

```bash
npm run dev
```

---

### Frontend Setup

```bash
cd frontend
npm install
```

Create `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Run frontend:

```bash
npm run dev
```

---

## 🚂 Railway Deployment

### Backend Variables

```env
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret
FRONTEND_URL=https://your-frontend-url
```

### Frontend Variable

```env
VITE_API_URL=https://your-backend-url/api
```

---

## 🔑 API Endpoints

| Method | Endpoint         | Description     |
| ------ | ---------------- | --------------- |
| POST   | /api/auth/signup | Register user   |
| POST   | /api/auth/login  | Login user      |
| GET    | /api/projects    | Get projects    |
| POST   | /api/tasks       | Create task     |
| GET    | /api/dashboard   | Dashboard stats |

---

## 🔐 Role-Based Access

| Action         | Admin | Member  |
| -------------- | ----- | ------- |
| Create Tasks   | ✅     | ❌       |
| Update Tasks   | ✅     | Limited |
| Add Members    | ✅     | ❌       |
| View Dashboard | ✅     | ✅       |

---

## 📜 License

MIT
=======
# Team-Task-Manager
>>>>>>> 7e356635e0b1fdc52a01bc1c342e27d9667c21f3
=======
# team-task-manager
>>>>>>> 474ad171a93589d1906edf685200b4fbecddd0ff
