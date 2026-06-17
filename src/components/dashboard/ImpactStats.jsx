import React from 'react';
import { Card, Row, Col, ProgressBar } from 'react-bootstrap';
import { FaTrophy, FaTree, FaRecycle, FaHandHoldingHeart } from 'react-icons/fa';

const ImpactStats = () => {
    return (
        <Card className="border-0 shadow-sm rounded-4 mb-4 bg-primary text-white overflow-hidden position-relative">
            <div className="position-absolute top-0 end-0 opacity-10 p-4">
                <FaTrophy size={150} />
            </div>

            <Card.Body className="p-4 position-relative z-1">
                <h4 className="fw-bold mb-4">Your Sustainability Impact</h4>

                <Row className="text-center g-4 mb-4">
                    <Col xs={4}>
                        <div className="bg-white bg-opacity-25 rounded-3 p-3 backdrop-blur">
                            <h2 className="fw-bold mb-0">12</h2>
                            <small className="text-white-50">Items Reused</small>
                        </div>
                    </Col>
                    <Col xs={4}>
                        <div className="bg-white bg-opacity-25 rounded-3 p-3 backdrop-blur">
                            <h2 className="fw-bold mb-0">₹4.5k</h2>
                            <small className="text-white-50">Money Saved</small>
                        </div>
                    </Col>
                    <Col xs={4}>
                        <div className="bg-white bg-opacity-25 rounded-3 p-3 backdrop-blur">
                            <h2 className="fw-bold mb-0">5kg</h2>
                            <small className="text-white-50">Waste Prevented</small>
                        </div>
                    </Col>
                </Row>

                <h6 className="fw-bold mb-2">Level 4: <span className="text-warning">Eco Warrior</span></h6>
                <ProgressBar variant="warning" now={75} className="mb-2 bg-white bg-opacity-25" style={{ height: '8px' }} />
                <small className="text-white-50">250 points to reach 'Campus Legend'</small>
            </Card.Body>
        </Card>
    );
};

export default ImpactStats;
