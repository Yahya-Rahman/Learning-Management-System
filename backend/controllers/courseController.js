const mongoose = require('mongoose');
const Course = require('../models/Course');
const User = require('../models/User');

const sampleCourses = [
  {
    _id: '1',
    title: 'Intro to Web Development',
    category: 'Web Development',
    description: 'Learn HTML, CSS, and JavaScript to build responsive websites.',
    price: 49.99,
    studentsEnrolled: 120,
    instructor: { name: 'Jane Doe', email: 'jane@lms.com' },
  },
  {
    _id: '2',
    title: 'Data Science Fundamentals',
    category: 'Data Science',
    description: 'Master data analysis and visualization with Python and pandas.',
    price: 69.99,
    studentsEnrolled: 95,
    instructor: { name: 'John Smith', email: 'john@lms.com' },
  },
];

// @route   GET /api/courses
// @desc    Get all courses
// @access  Public
exports.getAllCourses = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      // If MongoDB is unavailable, return sample data so the frontend can still work.
      return res.status(200).json({
        success: true,
        count: sampleCourses.length,
        courses: sampleCourses,
      });
    }

    const courses = await Course.find().populate('instructor', 'name email');

    res.status(200).json({
      success: true,
      count: courses.length,
      courses,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   GET /api/courses/:id
// @desc    Get single course
// @access  Public
exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate('instructor', 'name email bio');

    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    res.status(200).json({
      success: true,
      course,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   POST /api/courses
// @desc    Create new course
// @access  Private (Instructor/Admin)
exports.createCourse = async (req, res) => {
  try {
    const { title, description, category, price } = req.body;

    if (!title || !description || !category || price === undefined) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }

    const course = await Course.create({
      title,
      description,
      category,
      price,
      instructor: req.user.id,
    });

    res.status(201).json({
      success: true,
      course,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   PUT /api/courses/:id
// @desc    Update course
// @access  Private (Instructor/Admin)
exports.updateCourse = async (req, res) => {
  try {
    let course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    // Check if user is instructor or admin
    if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to update this course' });
    }

    course = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      course,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   DELETE /api/courses/:id
// @desc    Delete course
// @access  Private (Instructor/Admin)
exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    // Check if user is instructor or admin
    if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this course' });
    }

    await Course.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Course deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @route   POST /api/courses/:id/lessons
// @desc    Add lesson to course
// @access  Private (Instructor)
exports.addLesson = async (req, res) => {
  try {
    const { title, description, videoUrl, duration, materials } = req.body;

    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    // Check if user is instructor
    if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to add lessons' });
    }

    const lesson = {
      title,
      description,
      videoUrl,
      duration,
      materials: materials || [],
    };

    course.lessons.push(lesson);
    await course.save();

    res.status(201).json({
      success: true,
      course,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
