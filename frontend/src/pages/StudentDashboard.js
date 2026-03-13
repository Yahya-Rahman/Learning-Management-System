import React, { useState, useEffect, useContext } from 'react';
import { Container, Row, Col, Card, Button, Table, Form, Modal, Alert } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';
import { courseService, enrollmentService } from '../services/authService';
import Loading from '../components/Loading';

const StudentDashboard = () => {
  const { user } = useContext(AuthContext);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showProgressModal, setShowProgressModal] = useState(false);
  const [selectedEnrollment, setSelectedEnrollment] = useState(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const fetchEnrollments = async () => {
    try {
      const response = await enrollmentService.getEnrolledCourses();
      setEnrollments(response.data.enrollments);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch enrollments');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProgress = async () => {
    try {
      await enrollmentService.updateProgress(selectedEnrollment._id, { progress });
      setShowProgressModal(false);
      fetchEnrollments();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update progress');
    }
  };

  const handleSelectEnrollment = (enrollment) => {
    setSelectedEnrollment(enrollment);
    setProgress(enrollment.progress);
    setShowProgressModal(true);
  };

  if (loading) return <Loading />;

  return (
    <Container className="py-5">
      <Row className="mb-4">
        <Col>
          <h2>Welcome, {user?.name}!</h2>
          <p>Here you can manage your enrolled courses and track your progress.</p>
        </Col>
      </Row>

      {error && <Alert variant="danger">{error}</Alert>}

      <Row className="mb-4">
        <Col md={3}>
          <Card text="white" bg="primary">
            <Card.Body>
              <h5>Courses Enrolled</h5>
              <h2>{enrollments.length}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card text="white" bg="success">
            <Card.Body>
              <h5>Completed</h5>
              <h2>{enrollments.filter((e) => e.status === 'completed').length}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card text="white" bg="info">
            <Card.Body>
              <h5>In Progress</h5>
              <h2>{enrollments.filter((e) => e.status === 'active').length}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card text="white" bg="warning">
            <Card.Body>
              <h5>Avg Progress</h5>
              <h2>
                {enrollments.length > 0
                  ? Math.round(
                      enrollments.reduce((sum, e) => sum + e.progress, 0) / enrollments.length
                    )
                  : 0}
                %
              </h2>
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
              {enrollments.length > 0 ? (
                <Table striped bordered hover responsive>
                  <thead>
                    <tr>
                      <th>Course Title</th>
                      <th>Category</th>
                      <th>Progress</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enrollments.map((enrollment) => (
                      <tr key={enrollment._id}>
                        <td>{enrollment.course?.title}</td>
                        <td>{enrollment.course?.category}</td>
                        <td>
                          <div className="progress">
                            <div
                              className="progress-bar"
                              style={{ width: `${enrollment.progress}%` }}
                            >
                              {enrollment.progress}%
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className={`badge bg-${enrollment.status === 'completed' ? 'success' : enrollment.status === 'active' ? 'primary' : 'secondary'}`}>
                            {enrollment.status}
                          </span>
                        </td>
                        <td>
                          <Button
                            size="sm"
                            variant="primary"
                            onClick={() => handleSelectEnrollment(enrollment)}
                          >
                            Update Progress
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <p>You haven't enrolled in any courses yet. <a href="/courses">Browse courses</a> to get started!</p>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Modal show={showProgressModal} onHide={() => setShowProgressModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Update Progress</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>Progress (%)</Form.Label>
            <Form.Range
              min="0"
              max="100"
              value={progress}
              onChange={(e) => setProgress(parseInt(e.target.value))}
            />
            <p className="mt-2 text-center">
              <strong>{progress}%</strong>
            </p>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowProgressModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleUpdateProgress}>
            Update
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default StudentDashboard;
