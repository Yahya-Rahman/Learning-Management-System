import React from 'react';
import { Spinner, Container, Row, Col } from 'react-bootstrap';

const Loading = () => {
  return (
    <Container>
      <Row className="justify-content-center mt-5">
        <Col md={6} className="text-center">
          <Spinner animation="border" role="status" variant="primary">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
          <p className="mt-3">Loading...</p>
        </Col>
      </Row>
    </Container>
  );
};

export default Loading;
