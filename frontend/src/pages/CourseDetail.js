import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Badge, Alert } from 'react-bootstrap';
import { courseService, enrollmentService } from '../services/authService';
import { AuthContext } from '../context/AuthContext';
import Loading from '../components/Loading';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useContext(AuthContext);
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [enrolling, setEnrolling] = useState(false);
  const [enrolled, setEnrolled] = useState(false);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await courseService.getCourseById(id);
        setCourse(response.data.course);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch course');
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setEnrolling(true);
    try {
      await enrollmentService.enrollCourse(id);
      setEnrolled(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to enroll in course');
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) return <Loading />;

  if (error) {
    return (
      <Container className="mt-5">
        <div className="alert alert-danger">{error}</div>
      </Container>
    );
  }

  return (
    <div className="page-container">
      <Container className="main-content">
        {enrolled && (
          <Alert variant="success" className="mt-4">
            Successfully enrolled in the course! Visit your{' '}
            <Alert.Link href="/dashboard/student">dashboard</Alert.Link> to start learning.
          </Alert>
        )}

        <Row className="mt-5">
          <Col lg={8}>
            <Card className="mb-4">
              <Card.Body>
                <h1>{course?.title}</h1>
                <div className="mb-3">
                  <Badge bg="primary" className="me-2">
                    {course?.category}
                  </Badge>
                  <Badge bg="success">{course?.studentsEnrolled} students enrolled</Badge>
                </div>
                <p className="lead">{course?.description}</p>

                <div className="mb-4">
                  <h4>Course Details</h4>
                  <p>
                    <strong>Instructor:</strong> {course?.instructor?.name}
                  </p>
                  <p>
                    <strong>Price:</strong> ${course?.price}
                  </p>
                  <p>
                    <strong>Lessons:</strong> {course?.lessons?.length || 0}
                  </p>
                </div>

                <h4>Course Outline</h4>
                {course?.lessons && course.lessons.length > 0 ? (
                  <div>
                    {course.lessons.map((lesson, index) => (
                      <Card key={index} className="mb-3">
                        <Card.Body>
                          <h5>{index + 1}. {lesson.title}</h5>
                          <p>{lesson.description}</p>
                          <small className="text-muted">
                            Duration: {lesson.duration} minutes
                          </small>
                        </Card.Body>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <p>No lessons available yet</p>
                )}
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            <Card>
              <Card.Body>
                <h3 className="mb-4">${course?.price}</h3>
                <Button
                  variant="primary"
                  size="lg"
                  className="w-100"
                  onClick={handleEnroll}
                  disabled={enrolling || enrolled}
                >
                  {enrolled ? 'Enrolled' : enrolling ? 'Enrolling...' : 'Enroll Now'}
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default CourseDetail;
