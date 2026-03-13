import api from './api';

export const authService = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getProfile: () => api.get('/auth/me'),
};

export const courseService = {
  getAllCourses: () => api.get('/courses'),
  getCourseById: (id) => api.get(`/courses/${id}`),
  createCourse: (courseData) => api.post('/courses', courseData),
  updateCourse: (id, courseData) => api.put(`/courses/${id}`, courseData),
  deleteCourse: (id) => api.delete(`/courses/${id}`),
  addLesson: (courseId, lessonData) => api.post(`/courses/${courseId}/lessons`, lessonData),
};

export const userService = {
  getAllUsers: () => api.get('/users'),
  getUserById: (id) => api.get(`/users/${id}`),
  updateUserProfile: (id, userData) => api.put(`/users/${id}`, userData),
  deleteUser: (id) => api.delete(`/users/${id}`),
};

export const enrollmentService = {
  enrollCourse: (courseId) => api.post('/enrollment', { courseId }),
  getEnrolledCourses: () => api.get('/enrollment/my-courses'),
  updateProgress: (enrollmentId, progressData) =>
    api.put(`/enrollment/${enrollmentId}/progress`, progressData),
  getEnrollmentDetails: (enrollmentId) => api.get(`/enrollment/${enrollmentId}`),
};
