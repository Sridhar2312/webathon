import React from 'react';
import { Container, Row, Col, Card, Badge, Button, Tabs, Tab } from 'react-bootstrap';
import ImpactStats from '../components/dashboard/ImpactStats';
import CampusHeatMap from '../components/map/CampusHeatMap';
import ItemCard from '../components/discovery/ItemCard';
import { FaMedal, FaEdit, FaTrash } from 'react-icons/fa';

const Dashboard = () => {
    return (
        <Container className="py-5">
            <Row>
                <Col lg={4}>
                    {/* User Profile Summary */}
                    <Card className="border-0 shadow-sm rounded-4 mb-4 text-center p-4">
                        <div className="position-relative mx-auto mb-3" style={{ width: '100px' }}>
                            <img src="https://ui-avatars.com/api/?name=User+Name" className="rounded-circle" width="100" height="100" alt="Profile" />
                            <span className="position-absolute bottom-0 end-0 bg-success border border-white rounded-circle p-2">
                                <FaMedal className="text-white" size={12} />
                            </span>
                        </div>
                        <h4 className="fw-bold mb-1">Ritika Singh</h4>
                        <p className="text-muted mb-3">Computer Science • 3rd Year</p>
                        <div className="d-flex text-center justify-content-center gap-4 mb-3">
                            <div>
                                <h5 className="fw-bold mb-0">15</h5>
                                <small className="text-muted">Listings</small>
                            </div>
                            <div>
                                <h5 className="fw-bold mb-0">4.9</h5>
                                <small className="text-muted">Rating</small>
                            </div>
                        </div>
                        <Button variant="outline-primary" size="sm" className="rounded-pill px-4">Edit Profile</Button>
                    </Card>

                    <ImpactStats />
                </Col>

                <Col lg={8}>
                    <CampusHeatMap />

                    <Card className="border-0 shadow-sm rounded-4 p-4">
                        <h5 className="fw-bold mb-4">My Activity</h5>
                        <Tabs defaultActiveKey="active" className="mb-4">
                            <Tab eventKey="active" title="Active Listings">
                                <Row className="g-3">
                                    {[1, 2].map((i) => (
                                        <Col md={6} key={i}>
                                            <Card className="border h-100 rounded-3 overflow-hidden">
                                                <div className="d-flex">
                                                    <div style={{ width: '100px', height: '100px' }}>
                                                        <img src={`https://source.unsplash.com/random/200x200?book&sig=${i}`} className="w-100 h-100 object-fit-cover" alt="Item" />
                                                    </div>
                                                    <div className="p-3 flex-grow-1">
                                                        <h6 className="fw-bold mb-1">Engineering Mathematics</h6>
                                                        <div className="d-flex justify-content-between align-items-center mt-2">
                                                            <Badge bg="success">Active</Badge>
                                                            <div>
                                                                <Button variant="link" className="p-1 text-secondary"><FaEdit /></Button>
                                                                <Button variant="link" className="p-1 text-danger"><FaTrash /></Button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Card>
                                        </Col>
                                    ))}
                                </Row>
                            </Tab>
                            <Tab eventKey="sold" title="Sold / Donated">
                                <p className="text-muted text-center py-4">No items sold yet.</p>
                            </Tab>
                            <Tab eventKey="wishlist" title="Wishlist">
                                <p className="text-muted text-center py-4">Your wishlist is empty.</p>
                            </Tab>
                        </Tabs>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Dashboard;
