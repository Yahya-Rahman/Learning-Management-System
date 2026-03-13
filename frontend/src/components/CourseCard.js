import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { courseService } from '../services/authService';
import Loading from './Loading';
import { Link } from 'react-router-dom';

const CourseCard = ({ course }) => {
  return (
    <Card className="course-card h-100">
      <Card.Body>
        <Card.Title>{course.title}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">{course.category}</Card.Subtitle>
        <Card.Text>{course.description.substring(0, 100)}...</Card.Text>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <Badge bg="primary">${course.price}</Badge>
          <Badge bg="success">{course.studentsEnrolled} students</Badge>
        </div>
        <Link to={`/course/${course._id}`} className="btn btn-primary btn-sm">
          View Details
        </Link>
      </Card.Body>
    </Card>
  );
};

const CourseList = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await courseService.getAllCourses();
        setCourses(response.data.courses);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch courses');
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) return <Loading />;

  if (error) {
    return (
      <Container className="mt-5">
        <div className="alert alert-danger">{error}</div>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <h2 className="mb-4">Available Courses</h2>
      <Row>
        {courses.map((course) => (
          <Col md={6} lg={4} key={course._id}>
            <CourseCard course={course} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default CourseList;
