# School Management System API

A RESTful backend API designed to manage school operations, including user accounts, student records, assignments, and assignment submissions.

Built with Node.js, Express.js, MySQL, and Knex.js, this project implements JWT-based authentication and role-based access control to provide different permissions for administrators, teachers, and students.

## Project Overview

The School Management System API provides backend functionality for managing interactions between school administrators, teachers, and students.

It allows administrators to manage teacher accounts, teachers to manage students and academic assignments, and students to access assignments and submit their work.

The application follows a structured backend architecture with separate controllers, models, routes, and middleware.

## Technologies Used

- Node.js - JavaScript runtime environment.
- Express.js - Backend web framework.
- MySQL - Relational database management system.
- Knex.js - SQL query builder and database migration management.
- JSON Web Token (JWT) - User authentication.
- bcrypt - Password hashing.
- Postman - API testing.

## User Roles and Permissions

### 1. Administrator
- Manage teacher accounts.
- Access system resources.
- View and manage school records.

### 2. Teacher
- Manage student records.
- Create assignments.
- Update and delete assignments.
- View student submissions.
- Grade submitted assignments.

### 3. Student
- Access personal profile.
- View available assignments.
- Submit assignments.
- View personal submissions and grades.

## Core Features

### Authentication and Authorization
- User login and authentication using JWT.
- Role-based access control.
- Protected API routes.
- Password hashing.
- Restricted access based on user roles.

### User Management
- Teacher account management.
- Student record management.
- User profile access.
- Role-based permissions.

### Assignment Management
- Assignment creation.
- Assignment retrieval.
- Assignment updates and deletion.
- Teacher-based assignment ownership.

### Submission Management
- Student assignment submissions.
- Retrieval of personal submissions.
- Teacher access to assignment submissions.
- Assignment grading.

### Backend Architecture
- MVC-inspired project structure.
- Reusable authentication middleware.
- Centralized error handling.
- Request logging middleware.
- Database migrations.

## API Routes

The API is organised into three main route groups:

| Route | Description |
|---|---|
| `/api/users` | User management, authentication and profiles |
| `/api/assignments` | Assignment management |
| `/api/submissions` | Student submissions and grading |

Access to individual endpoints depends on the authenticated user's role and permissions.

## Project Structure

```text
school-management-system/
│
├── config/
│   └── database.js
│
├── controllers/
│   ├── assignmentController.js
│   ├── submissionController.js
│   └── userController.js
│
├── middleware/
│   ├── authMiddleware.js
│   ├── errorHandlingMiddleware.js
│   └── loggerMiddleware.js
│
├── migrations/
│   ├── create_users_table
│   ├── create_assignments_table
│   └── create_submissions_table
│
├── models/
│   ├── assignmentModel.js
│   ├── submissionModel.js
│   └── userModel.js
│
├── routes/
│   ├── assignmentRoute.js
│   ├── submissionRoute.js
│   └── userRoute.js
│
├── .gitignore
├── knexfile.js
├── package.json
└── server.js
```

## Installation and Setup

### Prerequisites

- Node.js
- MySQL
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/goodnessops/school-management-system-api.git
```

### 2. Navigate into the project

```bash
cd school-management-system-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root directory and configure your database connection and authentication settings.

Required variables:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=school_system
JWT_SECRET=your_secret_key
```

Use your own database credentials and a secure JWT secret.

### 5. Create the database

Create a MySQL database named:

```sql
CREATE DATABASE school_system;
```

### 6. Run database migrations

```bash
npx knex migrate:latest
```

### 7. Start the server

```bash
node server.js
```

The server runs on port 5000 by default.

## Testing

The API endpoints can be tested using Postman.

Testing covers authentication, role-based permissions, user management, assignment creation, student submissions, and assignment grading.

## What This Project Demonstrates

This project demonstrates practical backend development concepts, including:

- REST API development.
- Database design and management.
- JWT authentication.
- Role-based authorization.
- CRUD operations.
- Relational database integration.
- Middleware implementation.
- Error handling.
- API testing.

## Author

**Goodness Ufot**

Backend Developer | Node.js | Express.js | MySQL | REST APIs

GitHub: https://github.com/goodnessops
