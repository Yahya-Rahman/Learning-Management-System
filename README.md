# Learning Management System - MERN Stack

A complete Full-Stack MERN Learning Management System with Role-Based Access Control, course management, and student enrollment features.

## Project Overview

This is a comprehensive LMS application built using:
- **Frontend**: React.js with Bootstrap
- **Backend**: Node.js with Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT with bcrypt password hashing

## Features

### User Roles
- **Admin**: Manage users, courses, and view analytics
- **Instructor**: Create and manage courses, upload lessons
- **Student**: Browse courses, enroll, and track progress

### Core Features
- User authentication and authorization
- Course management (CRUD operations)
- Course enrollment and progress tracking
- Lesson creation and management
- Role-based access control
- User profile management
- Analytics dashboard for admins

## Project Structure

```
Final Project/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Course.js
│   │   └── Enrollment.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── courseController.js
│   │   ├── userController.js
│   │   └── enrollmentController.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── courses.js
│   │   ├── users.js
│   │   └── enrollment.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── authorization.js
│   │   └── errorHandler.js
│   ├── config/
│   │   └── db.js
│   ├── server.js
│   ├── package.json
│   └── .env
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   ├── Footer.js
    │   │   ├── ProtectedRoute.js
    │   │   ├── Loading.js
    │   │   └── CourseCard.js
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── About.js
    │   │   ├── Courses.js
    │   │   ├── CourseDetail.js
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── StudentDashboard.js
    │   │   ├── InstructorDashboard.js
    │   │   ├── AdminDashboard.js
    │   │   └── Profile.js
    │   ├── services/
    │   │   ├── api.js
    │   │   └── authService.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    ├── public/
    │   └── index.html
    ├── package.json
    └── .env
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course details
- `POST /api/courses` - Create course (Instructor/Admin)
- `PUT /api/courses/:id` - Update course (Instructor/Admin)
- `DELETE /api/courses/:id` - Delete course (Instructor/Admin)
- `POST /api/courses/:id/lessons` - Add lesson (Instructor/Admin)

### Users
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/:id` - Get user profile
- `DELETE /api/users/:id` - Delete user (Admin)
- `PUT /api/users/:id` - Update user profile

### Enrollment
- `POST /api/enrollment` - Enroll in course (Student)
- `GET /api/enrollment/my-courses` - Get enrolled courses (Student)
- `PUT /api/enrollment/:id/progress` - Update progress (Student)
- `GET /api/enrollment/:id` - Get enrollment details

## Installation

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file with:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/lms-db
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRE=7d
   NODE_ENV=development
   ```

4. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file with:
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. Start the development server:
   ```bash
   npm start
   ```

## Database Setup

1. Install MongoDB locally or use MongoDB Atlas
2. Update MongoDB URI in backend `.env` file
3. The database will be automatically created when you first run the server

## Usage

1. Open [http://localhost:3000](http://localhost:3000) in your browser
2. Register as a new user (choose Student or Instructor role)
3. For admin access, manually update user role in MongoDB to "admin"
4. Navigate to the appropriate dashboard based on your role

## Technologies Used

- **Frontend**: React 18, React Router, Axios, Bootstrap 5
- **Backend**: Node.js, Express.js, Mongoose
- **Database**: MongoDB
- **Authentication**: JWT, bcryptjs
- **Development**: Nodemon

## Future Enhancements

- Video hosting integration
- Real-time notifications
- Advanced analytics
- Payment integration
- Certificate generation
- Discussion forums

## License

ISC

## Author

MERN Stack Learning Management System

---

For more information, visit the project repository.
