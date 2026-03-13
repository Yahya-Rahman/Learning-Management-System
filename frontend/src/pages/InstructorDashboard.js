import React, { useState, useEffect, useContext } from 'react';
import { Container, Row, Col, Card, Button, Table, Form, Modal, Alert } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';
import { courseService } from '../services/authService';
import Loading from '../components/Loading';

const InstructorDashboard = () => {
  const { user } = useContext(AuthContext);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [showLessonModal, setShowLessonModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Web Development',
    price: '',
  });
  const [lessonData, setLessonData] = useState({
    title: '',
    description: '',
    videoUrl: '',
    duration: '',
  });

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await courseService.getAllCourses();
      const instructorCourses = response.data.courses.filter(
        (course) => course.instructor._id === user?.id
      );
      setCourses(instructorCourses);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch courses');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCourse = async () => {
    try {
      await courseService.createCourse(formData);
      setShowCourseModal(false);
      setFormData({ title: '', description: '', category: 'Web Development', price: '' });
      fetchCourses();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create course');
    }
  };

  const handleAddLesson = async () => {
    try {
      await courseService.addLesson(selectedCourse._id, lessonData);
      setShowLessonModal(false);
      setLessonData({ title: '', description: '', videoUrl: '', duration: '' });
      fetchCourses();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add lesson');
    }
  };

  const handleDeleteCourse = async (courseId) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      try {
        await courseService.deleteCourse(courseId);
        fetchCourses();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete course');
      }
    }
  };

  if (loading) return <Loading />;

  return (
    <Container className="py-5">
      <Row className="mb-4">
        <Col>
          <h2>Welcome, {user?.name}!</h2>
          <p>Manage your courses and create new content.</p>
        </Col>
        <Col md={3} className="text-end">
          <Button variant="success" onClick={() => setShowCourseModal(true)}>
            + Create Course
          </Button>
        </Col>
      </Row>

      {error && <Alert variant="danger">{error}</Alert>}

      <Row className="mb-4">
        <Col md={4}>
          <Card text="white" bg="primary">
            <Card.Body>
              <h5>Courses Created</h5>
              <h2>{courses.length}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card text="white" bg="info">
            <Card.Body>
              <h5>Total Students</h5>
              <h2>{courses.reduce((sum, c) => sum + c.studentsEnrolled, 0)}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card text="white" bg="success">
            <Card.Body>
              <h5>Total Lessons</h5>
              <h2>{courses.reduce((sum, c) => sum + (c.lessons?.length || 0), 0)}</h2>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card>
            <Card.Header>
              <Card.Title className="mb-0">My Courses</Card.Title>
            </Card.Header>
            <Card.Body>
              {courses.length > 0 ? (
                <Table striped bordered hover responsive>
                  <thead>
                    <tr>
                      <th>Course Title</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Students</th>
                      <th>Lessons</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map((course) => (
                      <tr key={course._id}>
                        <td>{course.title}</td>
                        <td>{course.category}</td>
                        <td>${course.price}</td>
                        <td>{course.studentsEnrolled}</td>
                        <td>{course.lessons?.length || 0}</td>
                        <td>
                          <Button
                            size="sm"
                            variant="info"
                            className="me-2"
                            onClick={() => {
                              setSelectedCourse(course);
                              setShowLessonModal(true);
                            }}
                          >
                            Add Lesson
                          </Button>
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={() => handleDeleteCourse(course._id)}
                          >
                            Delete
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <p>No courses created yet. Click "Create Course" to get started!</p>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Create Course Modal */}
      <Modal show={showCourseModal} onHide={() => setShowCourseModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Create New Course</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Course Title</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter course title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Enter course description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                <option>Web Development</option>
                <option>Mobile Development</option>
                <option>Data Science</option>
                <option>Machine Learning</option>
                <option>Cloud Computing</option>
                <option>Other</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Price</Form.Label>
              <Form.Control
                type="number"
                placeholder="Enter price"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowCourseModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleCreateCourse}>
            Create Course
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Add Lesson Modal */}
      <Modal show={showLessonModal} onHide={() => setShowLessonModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Add Lesson to {selectedCourse?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Lesson Title</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter lesson title"
                value={lessonData.title}
                onChange={(e) => setLessonData({ ...lessonData, title: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                placeholder="Enter lesson description"
                value={lessonData.description}
                onChange={(e) => setLessonData({ ...lessonData, description: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Video URL</Form.Label>
              <Form.Control
                type="url"
                placeholder="Enter video URL"
                value={lessonData.videoUrl}
                onChange={(e) => setLessonData({ ...lessonData, videoUrl: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Duration (minutes)</Form.Label>
              <Form.Control
                type="number"
                placeholder="Enter duration"
                value={lessonData.duration}
                onChange={(e) => setLessonData({ ...lessonData, duration: e.target.value })}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowLessonModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleAddLesson}>
            Add Lesson
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default InstructorDashboard;
