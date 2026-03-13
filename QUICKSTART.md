# Quick Start Guide

## Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas cloud)
- Git

## 🚀 Getting Started

### Step 1: Start the Backend Server

```bash
cd backend
npm install
npm run dev
```

The backend will run on **http://localhost:5000**

### Step 2: Start the Frontend Development Server

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

The frontend will open at **http://localhost:3000**

## 📝 Initial Setup

### MongoDB Connection

Make sure MongoDB is running. Update the MongoDB URI in `backend/.env`:

```env
MONGODB_URI=mongodb://localhost:27017/lms-db
```

Or use MongoDB Atlas:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/lms-db
```

### JWT Configuration

Update JWT secret in `backend/.env`:

```env
JWT_SECRET=your_secure_secret_key_here
```

## 🔑 Test Users

After starting the application, you can create test accounts through the registration page or use these credentials:

### Create Test Account
1. Go to http://localhost:3000/register
2. Fill in the form and select a role (student, instructor)
3. Click "Register"

### Admin Access
To create an admin account:
1. Register as a normal user
2. Access MongoDB and update the user's role to "admin"
3. Login with that account

## 📱 Main Features to Test

### As Student
- [ ] Register and login as student
- [ ] Browse available courses
- [ ] View course details
- [ ] Enroll in courses
- [ ] Track progress in Student Dashboard

### As Instructor
- [ ] Register and login as instructor
- [ ] Create new courses
- [ ] Add lessons to courses
- [ ] View student enrollment stats

### As Admin
- [ ] Access admin dashboard
- [ ] View all users
- [ ] View all courses
- [ ] Delete users or courses
- [ ] View analytics and statistics

## 🛠️ Troubleshooting

### Backend won't start
- Check if port 5000 is available: `netstat -an | find ":5000"`
- Verify MongoDB is running
- Check `.env` file configuration

### Frontend won't connect to backend
- Ensure backend is running on port 5000
- Check `backend/.env` and `frontend/.env` files
- Clear browser cache and localStorage

### MongoDB connection issues
- Verify MongoDB is running
- Check connection string in `.env`
- For Atlas, ensure IP whitelist includes your machine

## 📚 API Testing

You can test API endpoints using Postman or curl:

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "student"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get All Courses
```bash
curl -X GET http://localhost:5000/api/courses
```

## 📂 Project Structure

- **backend/**: Node.js Express API server
- **frontend/**: React.js client application
- **README.md**: Main project documentation
- **.gitignore**: Git ignore file

## 🔄 Development Workflow

1. Backend changes auto-reload with nodemon
2. Frontend changes auto-reload with React dev server
3. Use browser DevTools for debugging
4. Check `/backend` paths: models, controllers, routes
5. Check `/frontend/src` paths: pages, components, services

## 📖 Documentation

- [Main README](./README.md) - Project overview
- [Backend README](./backend/README.md) - Backend documentation
- [Frontend README](./frontend/README.md) - Frontend documentation

## 🆘 Need Help?

- Check terminal error messages
- Review `.env` configuration
- Verify all dependencies are installed
- Check MongoDB connection
- Review API responses in browser DevTools

## ✅ Next Steps

1. ✅ Run backend and frontend
2. ✅ Create test accounts
3. ✅ Test all features by role
4. ✅ Review code structure
5. ✅ Customize according to needs

Happy coding! 🎉
