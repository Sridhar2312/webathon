import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaHeart } from 'react-icons/fa';

const SustainabilityAwareness = () => {
    return (
        <section className="py-5 bg-light my-5">
            <Container>
                <div className="bg-primary rounded-4 p-5 text-white position-relative overflow-hidden">
                    {/* Background decoration */}
                    <div className="position-absolute top-0 end-0 opacity-10" style={{ transform: 'translate(20%, -20%)' }}>
                        <FaHeart size={400} />
                    </div>

                    <Row className="position-relative z-1 align-items-center">
                        <Col lg={8}>
                            <h2 className="display-5 fw-bold mb-3">Make an Impact. Donate.</h2>
                            <p className="lead mb-4 opacity-75">
                                Got old notes or books gathering dust? Turn them into a scholarship
                                for a junior's success. Donating promotes circular economy and helps
                                students in need.
                            </p>
                            <Button variant="light" size="lg" className="rounded-pill px-4 text-primary fw-bold">
                                Start Donating
                            </Button>
                        </Col>
                    </Row>
                </div>
            </Container>
        </section>
    );
};

export default SustainabilityAwareness;
