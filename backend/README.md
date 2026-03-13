# Backend - Learning Management System

Node.js and Express.js backend for the MERN Learning Management System.

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env` file in the root directory:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/lms-db
   JWT_SECRET=your_jwt_secret_key_change_this_in_production
   JWT_EXPIRE=7d
   NODE_ENV=development
   ```

3. Start the server:
   ```bash
   npm run dev
   ```

The backend server will run on `http://localhost:5000`

## Available Scripts

- `npm start` - Start the server in production mode
- `npm run dev` - Start the server with nodemon (development mode with auto-reload)

## Project Structure

```
backend/
├── models/           # Database models (User, Course, Enrollment)
├── controllers/      # Business logic
├── routes/          # API endpoints
├── middleware/      # Custom middleware (auth, authorization, error handling)
├── config/          # Configuration files (database connection)
├── server.js        # Main server file
├── package.json
└── .env            # Environment variables
```

## API Routes

- `/api/auth` - Authentication endpoints
- `/api/courses` - Course management endpoints
- `/api/users` - User management endpoints
- `/api/enrollment` - Enrollment endpoints

## Authentication Flow

1. User registers with email, password, and role
2. Password is hashed using bcryptjs before storing in database
3. On login, JWT token is generated and sent to client
4. Client stores token in localStorage
5. Token is sent in Authorization header for protected routes
6. Middleware verifies token and attaches user info to request

## Database Models

### User
- name: String
- email: String (unique)
- password: String (hashed)
- role: String (student, instructor, admin)
- profilePicture: String
- bio: String
- timestamps

### Course
- title: String
- description: String
- category: String
- instructor: Reference to User
- price: Number
- lessons: Array of lesson objects
- studentsEnrolled: Number
- rating: Number
- timestamps

### Enrollment
- student: Reference to User
- course: Reference to Course
- progress: Number (0-100)
- completedLessons: Array of lesson IDs
- status: String (active, completed, dropped)
- enrollmentDate: Date
- timestamps

## Error Handling

All API responses follow a standard format:
```json
{
  "success": boolean,
  "message": "string",
  "data": "object or array"
}
```

## Security Notes

- Always update JWT_SECRET in production
- Use environment variables for sensitive data
- Passwords are hashed before storage
- JWT tokens expire after specified period
- Role-based access control is enforced on protected routes

## Dependencies

- express: Web framework
- mongoose: MongoDB object mapping
- bcryptjs: Password hashing
- jsonwebtoken: JWT token generation
- dotenv: Environment variable management
- cors: Cross-Origin Resource Sharing
- multer: File upload handling

## Additional Notes

- The server uses CORS to allow requests from frontend
- MongoDB connection is established on server start
- All errors are caught and handled by error middleware
- Unhandled promise rejections are logged and server exits gracefully
