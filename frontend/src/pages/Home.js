import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="page-container">
      {/* Hero Section */}
      <div className="hero">
        <Container>
          <Row className="align-items-center" style={{ minHeight: '400px' }}>
            <Col lg={8} className="mx-auto text-center">
              <h1 className="mb-4" style={{ fontSize: '3rem', fontWeight: 'bold' }}>
                Welcome to Learning Management System
              </h1>
              <p className="mb-4" style={{ fontSize: '1.2rem' }}>
                Learn new skills from industry experts. Grow your career with our comprehensive courses.
              </p>
              <Link to="/courses">
                <Button size="lg" variant="light" className="me-3">
                  Explore Courses
                </Button>
              </Link>
              <Link to="/register">
                <Button size="lg" variant="outline-light">
                  Get Started
                </Button>
              </Link>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Features Section */}
      <Container className="main-content">
        <Row className="mb-5">
          <h2 className="text-center mb-5">Why Choose Our Platform?</h2>
          <Col md={4} className="mb-4">
            <div className="text-center">
              <h4>🎓 Expert Instructors</h4>
              <p>Learn from industry professionals with years of experience.</p>
            </div>
          </Col>
          <Col md={4} className="mb-4">
            <div className="text-center">
              <h4>📊 Track Progress</h4>
              <p>Monitor your learning journey with detailed progress tracking.</p>
            </div>
          </Col>
          <Col md={4} className="mb-4">
            <div className="text-center">
              <h4>🏆 Certificates</h4>
              <p>Earn recognized certificates upon course completion.</p>
            </div>
          </Col>
        </Row>

        <Row className="mb-5">
          <Col md={4} className="mb-4">
            <div className="text-center">
              <h4>🎯 Career Support</h4>
              <p>Get guidance and resources to advance your career.</p>
            </div>
          </Col>
          <Col md={4} className="mb-4">
            <div className="text-center">
              <h4>💻 Interactive Learning</h4>
              <p>Engage with interactive lessons and hands-on projects.</p>
            </div>
          </Col>
          <Col md={4} className="mb-4">
            <div className="text-center">
              <h4>🌍 Community</h4>
              <p>Connect with fellow learners and collaborate on projects.</p>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Home;
