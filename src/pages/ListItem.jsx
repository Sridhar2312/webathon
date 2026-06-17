import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import MultiStepForm from '../components/listing/MultiStepForm';
import { FaLeaf } from 'react-icons/fa';

const ListItem = () => {
    return (
        <Container className="py-5">
            <Row className="justify-content-center">
                <Col lg={8}>
                    <div className="text-center mb-5">
                        <h1 className="fw-bold mb-3">List an Item</h1>
                        <p className="lead text-muted">
                            Turn your unused items into resources for someone else.
                        </p>
                    </div>

                    <Card className="border-0 shadow-lg rounded-5 overflow-hidden">
                        <div className="bg-primary bg-gradient p-2"></div>
                        <Card.Body className="p-5">
                            <MultiStepForm />
                        </Card.Body>
                    </Card>

                    <div className="text-center mt-4 text-muted small">
                        <FaLeaf className="text-success me-1" />
                        Listing is free and helps build a sustainable campus.
                    </div>
                </Col>
            </Row>
        </Container>
    );
};

export default ListItem;
