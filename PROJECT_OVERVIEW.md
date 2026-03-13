# Project Overview

## Learning Management System (LMS)

This is a full-stack web application built as a Learning Management System (LMS) using the MERN stack (MongoDB, Express.js, React, Node.js). The platform allows users to enroll in courses, manage learning progress, and provides administrative features for instructors and admins.

### Key Features

- **User Authentication & Authorization**: Secure login/registration with role-based access (Student, Instructor, Admin)
- **Course Management**: Create, update, and delete courses with detailed information
- **Enrollment System**: Students can enroll in courses and track progress
- **Dashboard Views**: Separate dashboards for students, instructors, and admins
- **Responsive Design**: Mobile-friendly interface using Bootstrap
- **API-Driven Architecture**: RESTful API for all backend operations

### User Roles

1. **Students**: Can browse courses, enroll, view progress, and access learning materials
2. **Instructors**: Can create and manage their courses, add lessons, and view student enrollments
3. **Admins**: Full system access including user management and system-wide course oversight

### Architecture

- **Frontend**: React.js with React Router for navigation
- **Backend**: Node.js with Express.js framework
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens) for secure sessions
- **Styling**: Bootstrap for responsive UI components