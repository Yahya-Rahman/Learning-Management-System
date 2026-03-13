# Frontend - Learning Management System

React.js frontend for the MERN Learning Management System.

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env` file in the root directory:
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The frontend will open in your browser at `http://localhost:3000`

## Available Scripts

- `npm start` - Run the application in development mode
- `npm build` - Build the application for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App (irreversible)

## Project Structure

```
frontend/src/
├── components/        # Reusable components
│   ├── Navbar.js
│   ├── Footer.js
│   ├── ProtectedRoute.js
│   ├── Loading.js
│   └── CourseCard.js
├── pages/            # Page components
│   ├── Home.js
│   ├── About.js
│   ├── Courses.js
│   ├── CourseDetail.js
│   ├── Login.js
│   ├── Register.js
│   ├── StudentDashboard.js
│   ├── InstructorDashboard.js
│   ├── AdminDashboard.js
│   └── Profile.js
├── services/         # API service calls
│   ├── api.js        # Axios instance with interceptors
│   └── authService.js # API service methods
├── context/          # React Context
│   └── AuthContext.js # Authentication context
├── App.js           # Main app component with routing
├── index.js         # Entry point
└── index.css        # Global styles
```

## Authentication Flow

1. **Login/Register**: User credentials are sent to backend
2. **Token Storage**: JWT token is stored in localStorage
3. **API Requests**: Token is automatically attached to all requests via axios interceptor
4. **Protected Routes**: ProtectedRoute component checks authentication and role
5. **Logout**: Token is removed from localStorage

## Components

### Navbar
- Navigation links
- User menu when authenticated
- Logout button

### Footer
- Site information
- Quick links
- Contact information

### ProtectedRoute
- Wraps components that need authentication
- Checks user role if required
- Redirects to login if not authenticated

### CourseCard
- Displays course list
- Card component with course details
- Link to course detail page

## Pages

### Public Pages
- **Home**: Landing page with hero section and features
- **About**: Information about the platform
- **Courses**: List of all available courses
- **CourseDetail**: Detailed course information with lessons
- **Login**: User login form
- **Register**: User registration form

### Protected Pages
- **StudentDashboard**: Show enrolled courses and progress
- **InstructorDashboard**: Create and manage courses
- **AdminDashboard**: Manage users and view analytics
- **Profile**: User profile and settings

## Styling

- Bootstrap 5 for responsive design
- Custom CSS in `index.css`
- Utility classes for common styles

## API Integration

All API calls are handled through the `authService` module:

```javascript
import { courseService, authService, enrollmentService } from '../services/authService';

// Example usage
const courses = await courseService.getAllCourses();
const loginResult = await authService.login(email, password);
```

## State Management

- **Authentication State**: Managed in AuthContext
- **Component State**: useState hook for local state
- **Global State**: Context API for auth state

## Environment Variables

```
REACT_APP_API_URL=http://localhost:5000/api
```

## Dependencies

- react: UI library
- react-dom: DOM rendering
- react-router-dom: Client-side routing
- axios: HTTP client
- bootstrap: CSS framework
- react-bootstrap: Bootstrap components for React

## Development Tips

1. **Debug**: Use React Developer Tools browser extension
2. **Network Requests**: Use browser DevTools Network tab
3. **localStorage**: DevTools Application -> localStorage for debugging auth
4. **Hot Reload**: Changes are automatically reloaded during development

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## Common Issues

### CORS Error
- Ensure backend is running on correct port
- Check backend CORS configuration
- Update API URL in .env if needed

### API Connection Failed
- Verify backend server is running
- Check REACT_APP_API_URL in .env
- Check network tab in DevTools

### Authentication Issues
- Clear localStorage and try again
- Check JWT token in localStorage
- Verify backend JWT_SECRET matches

## Future Enhancements

- Dark mode
- Internationalization (i18n)
- Advanced search and filtering
- User preferences storage
- Offline mode support
- Progressive Web App (PWA)
