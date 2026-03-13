import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Table, Alert, Modal, Form } from 'react-bootstrap';
import { userService, courseService } from '../services/authService';
import Loading from '../components/Loading';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('users');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const usersRes = await userService.getAllUsers();
      const coursesRes = await courseService.getAllCourses();
      setUsers(usersRes.data.users);
      setCourses(coursesRes.data.courses);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async () => {
    try {
      await userService.deleteUser(selectedUserId);
      setShowDeleteModal(false);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete user');
    }
  };

  const handleDeleteCourse = async (courseId) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      try {
        await courseService.deleteCourse(courseId);
        fetchData();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete course');
      }
    }
  };

  if (loading) return <Loading />;

  const stats = {
    totalUsers: users.length,
    students: users.filter((u) => u.role === 'student').length,
    instructors: users.filter((u) => u.role === 'instructor').length,
    admins: users.filter((u) => u.role === 'admin').length,
    totalCourses: courses.length,
    totalEnrollments: courses.reduce((sum, c) => sum + c.studentsEnrolled, 0),
  };

  return (
    <Container className="py-5">
      <Row className="mb-4">
        <Col>
          <h2>Admin Dashboard</h2>
          <p>Manage users, courses, and view analytics</p>
        </Col>
      </Row>

      {error && <Alert variant="danger">{error}</Alert>}

      {/* Stats Cards */}
      <Row className="mb-5">
        <Col md={3}>
          <Card text="white" bg="primary">
            <Card.Body>
              <h5>Total Users</h5>
              <h2>{stats.totalUsers}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card text="white" bg="success">
            <Card.Body>
              <h5>Total Courses</h5>
              <h2>{stats.totalCourses}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card text="white" bg="info">
            <Card.Body>
              <h5>Total Enrollments</h5>
              <h2>{stats.totalEnrollments}</h2>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card text="white" bg="warning">
            <Card.Body>
              <h5>Instructors</h5>
              <h2>{stats.instructors}</h2>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Tabs */}
      <Row className="mb-3">
        <Col>
          <div className="btn-group" role="group">
            <Button
              variant={activeTab === 'users' ? 'primary' : 'outline-primary'}
              onClick={() => setActiveTab('users')}
            >
              Manage Users
            </Button>
            <Button
              variant={activeTab === 'courses' ? 'primary' : 'outline-primary'}
              onClick={() => setActiveTab('courses')}
            >
              Manage Courses
            </Button>
            <Button
              variant={activeTab === 'analytics' ? 'primary' : 'outline-primary'}
              onClick={() => setActiveTab('analytics')}
            >
              Analytics
            </Button>
          </div>
        </Col>
      </Row>

      {/* Users Tab */}
      {activeTab === 'users' && (
        <Row>
          <Col>
            <Card>
              <Card.Header>
                <Card.Title className="mb-0">All Users</Card.Title>
              </Card.Header>
              <Card.Body>
                <Table striped bordered hover responsive>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Created</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user._id}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>
                          <span
                            className={`badge bg-${
                              user.role === 'admin'
                                ? 'danger'
                                : user.role === 'instructor'
                                ? 'warning'
                                : 'info'
                            }`}
                          >
                            {user.role}
                          </span>
                        </td>
                        <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                        <td>
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={() => {
                              setSelectedUserId(user._id);
                              setShowDeleteModal(true);
                            }}
                          >
                            Delete
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}

      {/* Courses Tab */}
      {activeTab === 'courses' && (
        <Row>
          <Col>
            <Card>
              <Card.Header>
                <Card.Title className="mb-0">All Courses</Card.Title>
              </Card.Header>
              <Card.Body>
                <Table striped bordered hover responsive>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Instructor</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Students</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map((course) => (
                      <tr key={course._id}>
                        <td>{course.title}</td>
                        <td>{course.instructor?.name}</td>
                        <td>{course.category}</td>
                        <td>${course.price}</td>
                        <td>{course.studentsEnrolled}</td>
                        <td>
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
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <Row>
          <Col lg={6}>
            <Card>
              <Card.Header>
                <Card.Title className="mb-0">User Distribution</Card.Title>
              </Card.Header>
              <Card.Body>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-2">
                    <span>Students</span>
                    <span className="badge bg-info">{stats.students}</span>
                  </div>
                  <div className="progress">
                    <div
                      className="progress-bar bg-info"
                      style={{
                        width: `${(stats.students / stats.totalUsers) * 100 || 0}%`,
                      }}
                    ></div>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-2">
                    <span>Instructors</span>
                    <span className="badge bg-warning">{stats.instructors}</span>
                  </div>
                  <div className="progress">
                    <div
                      className="progress-bar bg-warning"
                      style={{
                        width: `${(stats.instructors / stats.totalUsers) * 100 || 0}%`,
                      }}
                    ></div>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col lg={6}>
            <Card>
              <Card.Header>
                <Card.Title className="mb-0">Course Statistics</Card.Title>
              </Card.Header>
              <Card.Body>
                <p>
                  <strong>Average Students per Course:</strong>{' '}
                  {(stats.totalEnrollments / (stats.totalCourses || 1)).toFixed(2)}
                </p>
                <p>
                  <strong>Total Lessons:</strong>{' '}
                  {courses.reduce((sum, c) => sum + (c.lessons?.length || 0), 0)}
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}

      {/* Delete User Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Delete User</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete this user? This action cannot be undone.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDeleteUser}>
            Delete User
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default AdminDashboard;
