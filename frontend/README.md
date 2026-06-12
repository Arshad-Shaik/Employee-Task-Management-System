# Name: Shaik Arshad Wasib
# Date: 12-06-2026
# Task: Employee Task Managemnet System
# At: Maganti IT Solutions
# Test Role: Full Stack Developer (React.js + Vite + Node.js)



# Employee Task Management System

A full-stack Employee Task Management System built using React, Node.js, Express, and Tailwind CSS.

## Features

* User Login
* Dashboard Summary Cards
* Add Task
* Update Task
* Delete Task
* Search Tasks
* Filter Tasks by Status
* Responsive UI
* Task Priority and Status Badges

## Tech Stack

### Frontend

* React
* React Router DOM
* Axios
* Tailwind CSS

### Backend

* Node.js
* Express.js
* CORS
* Nodemon

### Data Storage

* JSON file (`tasks.json`)

---

## Folder Structure

```
employee-task-management
│
├── backend
│   ├── data
│   │   └── tasks.json
│   ├── routes
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   ├── server.js
│   └── package.json
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
```

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

Server runs on:

```text
http://localhost:5000
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Application runs on:

```text
http://localhost:5173
```

---

## API Endpoints

### Login

```
POST /api/login
```

### Get Tasks

```
GET /api/tasks
```

### Add Task

```
POST /api/tasks
```

### Update Task

```
PUT /api/tasks/:id
```

### Delete Task

```
DELETE /api/tasks/:id
```

---

## Test Credentials

Email:

```
admin@test.com
```

Password:

```
Admin@123
```

---

## Author

Developed as an Employee Task Management System assignment using React and Node.js.
