import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { CONTACT_INFO } from '../config/contact';

const About = () => {
  return (
    <div className="page-container">
      <Container className="main-content">
        <Row className="mb-5">
          <Col lg={8} className="mx-auto">
            <h1 className="mb-4">About Our Learning Management System</h1>

            <section className="mb-5">
              <h3>Our Mission</h3>
              <p>
                We are committed to democratizing education and making high-quality learning resources
                accessible to everyone, everywhere. Our platform empowers learners to achieve their goals
                through interactive, engaging, and comprehensive online courses.
              </p>
            </section>

            <section className="mb-5">
              <h3>What We Offer</h3>
              <ul>
                <li>Comprehensive courses in Web Development, Data Science, Cloud Computing, and more</li>
                <li>Expert instructors with real-world industry experience</li>
                <li>Interactive learning with hands-on projects and assignments</li>
                <li>Progress tracking and personalized learning paths</li>
                <li>Community support and peer collaboration</li>
                <li>Certificates of completion recognized in the industry</li>
              </ul>
            </section>

            <section className="mb-5">
              <h3>Our Team</h3>
              <p>
                Our platform is built by a passionate team of developers, educators, and learning specialists
                dedicated to transforming online education. We believe that everyone deserves access to
                quality education, and we're committed to making that a reality.
              </p>
            </section>

            <section className="mb-5">
              <h3>Contact Us</h3>
              <p>
                Have questions? We'd love to hear from you!
                <br />
                Email: {CONTACT_INFO.email}
                <br />
                Phone: {CONTACT_INFO.phone}
              </p>
            </section>
          </Col>
        </Row>Failed to fetch courses
      </Container>
    </div>
  );
};

export default About;
