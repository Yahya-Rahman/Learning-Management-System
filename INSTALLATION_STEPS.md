# Installation Steps

## Prerequisites

Before running this project, ensure you have the following installed:

- **Node.js** (version 14 or higher) - Download from [nodejs.org](https://nodejs.org/)
- **MongoDB** (version 4.4 or higher) - Download from [mongodb.com](https://www.mongodb.com/)
- **Git** (optional, for cloning the repository)

## Installation

### 1. Clone or Download the Project

If using Git:
```bash
git clone <repository-url>
cd "Final Project"
```

Or download the ZIP file and extract it to your desired location.

### 2. Install Backend Dependencies

Open a terminal/command prompt and navigate to the backend directory:

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

Open another terminal/command prompt and navigate to the frontend directory:

```bash
cd frontend
npm install
```

### 4. Environment Configuration

#### Backend Configuration
- Copy the `.env.example` file in the `backend` directory to `.env`
- Update the following variables in `backend/.env`:
  ```
  PORT=5000
  MONGODB_URI=mongodb://localhost:27017/lms-db
  JWT_SECRET=your_jwt_secret_key_change_this_in_production
  JWT_EXPIRE=7d
  NODE_ENV=development
  ```

#### Frontend Configuration
- Copy the `.env.example` file in the `frontend` directory to `.env` (if it exists)
- The default API URL should point to `http://localhost:5000/api`

### 5. Start MongoDB

Ensure MongoDB is running on your system:

**Windows (if installed as a service):**
```bash
net start MongoDB
```

**Or run MongoDB manually:**
```bash
mongod --dbpath "C:\path\to\your\data\db"
```

### 6. Start the Application

#### Start Backend Server
In the backend directory:
```bash
npm run dev
```
This will start the server on `http://localhost:5000`

#### Start Frontend Development Server
In the frontend directory:
```bash
npm start
```
This will start the React app on `http://localhost:3000`

### 7. Access the Application

Open your web browser and navigate to:
- **Frontend**: `http://localhost:3000`
- **Backend API**: `http://localhost:5000/api/health` (for health check)

## Troubleshooting

### Common Issues

1. **Port already in use**: If ports 3000 or 5000 are busy, kill the processes:
   ```bash
   # Windows
   netstat -ano | findstr :3000
   taskkill /PID <PID> /F
   ```

2. **MongoDB connection failed**: Ensure MongoDB is running and the connection string in `.env` is correct.

3. **Dependencies not installing**: Clear npm cache and try again:
   ```bash
   npm cache clean --force
   npm install
   ```

### Development Mode

- Backend uses `nodemon` for auto-restart on file changes
- Frontend uses `react-scripts` for hot reloading

### Production Build

To create a production build of the frontend:
```bash
cd frontend
npm run build
```

The built files will be in the `frontend/build` directory.