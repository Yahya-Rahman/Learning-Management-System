const express = require('express');
const router = express.Router();
const {
  enrollCourse,
  getEnrolledCourses,
  updateProgress,
  getEnrollmentDetails,
} = require('../controllers/enrollmentController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/authorization');

router.post('/', protect, authorize('student'), enrollCourse);
router.get('/my-courses', protect, authorize('student'), getEnrolledCourses);
router.put('/:id/progress', protect, authorize('student'), updateProgress);
router.get('/:id', protect, getEnrollmentDetails);

module.exports = router;

