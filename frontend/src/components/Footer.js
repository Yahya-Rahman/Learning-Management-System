import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { CONTACT_INFO } from '../config/contact';

const Footer = () => {
  return (
    <footer className="bg-dark text-white mt-5 py-4">
      <Container>
        <Row>
          <Col md={4}>
            <h5>📚 LMS</h5>
            <p>Learning Management System built with MERN Stack</p>
          </Col>
          <Col md={4}>
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <a href="/" className="text-white-50 text-decoration-none">
                  Home
                </a>
              </li>
              <li>
                <a href="/courses" className="text-white-50 text-decoration-none">
                  Courses
                </a>
              </li>
              <li>
                <a href="/about" className="text-white-50 text-decoration-none">
                  About
                </a>
              </li>
            </ul>
          </Col>
          <Col md={4}>
            <h5>Contact</h5>
            <p className="text-white-50">
              Email: {CONTACT_INFO.email}
              <br />
              Phone: {CONTACT_INFO.phone}
            </p>
          </Col>
        </Row>
        <hr />
        <Row>
          <Col className="text-center text-white-50">
            <p>&copy; 2026 Learning Management System. All rights reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
