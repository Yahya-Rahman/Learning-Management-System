const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');

// @route   POST /api/enroll
// @desc    Enroll student in course
// @access  Private (Student)
exports.enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.body;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    // Check if already enrolled
    let enrollment = await Enrollment.findOne({
      student: req.user.id,
      course: courseId,
    });

    if (enrollment) {
      return res.status(400).json({ success: false, message: 'Already enrolled in this course' });
    }

    // Create enrollment
    enrollment = await Enrollment.create({
      student: req.user.id,
      course: courseId,
    });

    // Update course enrolled count
    course.studentsEnrolled += 1;
    await course.save();

    const populatedEnrollment = await enrollment.populate('course').populate('student', 'name email');

    res.status(201).json({
      success: true,
      enrollment: populatedEnrollment,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   GET /api/my-courses
// @desc    Get enrolled courses for student
// @access  Private (Student)
exports.getEnrolledCourses = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user.id })
      .populate('course')
      .populate('student', 'name email');

    res.status(200).json({
      success: true,
      count: enrollments.length,
      enrollments,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   PUT /api/enrollment/:id/progress
// @desc    Update enrollment progress
// @access  Private (Student)
exports.updateProgress = async (req, res) => {
  try {
    const { progress, completedLessons } = req.body;

    let enrollment = await Enrollment.findById(req.params.id);

    if (!enrollment) {
      return res.status(404).json({ success: false, message: 'Enrollment not found' });
    }

    // Check authorization
    if (enrollment.student.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this enrollment' });
    }

    if (progress !== undefined) {
      enrollment.progress = Math.min(progress, 100);
    }

    if (completedLessons) {
      enrollment.completedLessons = completedLessons;
    }

    if (enrollment.progress === 100) {
      enrollment.status = 'completed';
    }

    await enrollment.save();

    res.status(200).json({
      success: true,
      enrollment,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   GET /api/enrollment/:id
// @desc    Get enrollment details
// @access  Private
exports.getEnrollmentDetails = async (req, res) => {
  try {
    const enrollment = await Enrollment.findById(req.params.id)
      .populate('course')
      .populate('student', 'name email');

    if (!enrollment) {
      return res.status(404).json({ success: false, message: 'Enrollment not found' });
    }

    res.status(200).json({
      success: true,
      enrollment,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
