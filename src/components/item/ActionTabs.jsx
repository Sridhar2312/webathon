import React, { useState } from 'react';
import { Card, Nav, Button, Alert } from 'react-bootstrap';
import { FaHeart, FaExchangeAlt, FaGift, FaShoppingCart } from 'react-icons/fa';

const ActionTabs = ({ itemType, price }) => {
    const [activeTab, setActiveTab] = useState(itemType === 'Donate' ? 'donate' : 'buy');

    return (
        <Card className="border-0 shadow-sm rounded-4 overflow-hidden mb-4">
            <Card.Header className="bg-white border-bottom-0 pt-3 px-3">
                <Nav variant="pills" className="nav-fill gap-2" activeKey={activeTab} onSelect={(k) => setActiveTab(k)}>
                    <Nav.Item>
                        <Nav.Link eventKey="buy" disabled={itemType === 'Donate'}>
                            <FaShoppingCart className="me-2" /> Buy
                        </Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link eventKey="exchange" disabled={itemType === 'Donate'}>
                            <FaExchangeAlt className="me-2" /> Swap
                        </Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link eventKey="donate" disabled={itemType !== 'Donate'}>
                            <FaGift className="me-2" /> Donate
                        </Nav.Link>
                    </Nav.Item>
                </Nav>
            </Card.Header>

            <Card.Body className="p-4">
                {activeTab === 'buy' && (
                    <div className="text-center">
                        <h3 className="fw-bold text-primary mb-3">₹{price}</h3>
                        <p className="text-muted small mb-4">Secure payment via UPI. Funds held until you verify the item.</p>
                        <Button variant="primary" size="lg" className="w-100 rounded-pill mb-3">
                            Make Offer
                        </Button>
                        <Button variant="outline-success" className="w-100 rounded-pill">
                            <FaShoppingCart className="me-2" /> Add to Cart
                        </Button>
                    </div>
                )}

                {activeTab === 'exchange' && (
                    <div>
                        <Alert variant="info" className="small">
                            <FaExchangeAlt className="me-2" /> Seller is interested in: <strong>Scientific Calc, Drafter, 1st Year Notes</strong>.
                        </Alert>
                        <p className="small text-muted mb-3">Select items from your inventory to offer a swap.</p>
                        <Button variant="info" className="w-100 rounded-pill text-white">
                            Propose Swap
                        </Button>
                    </div>
                )}

                {activeTab === 'donate' && (
                    <div className="text-center">
                        <div className="text-success mb-3">
                            <FaHeart size={32} />
                        </div>
                        <h5 className="fw-bold">Free for Juniors</h5>
                        <p className="small text-muted mb-4">
                            This senior is donating this item to help a student in need.
                            Please request only if you genuinely need it.
                        </p>
                        <Button variant="success" size="lg" className="w-100 rounded-pill">
                            Request Donation
                        </Button>
                    </div>
                )}
            </Card.Body>
        </Card>
    );
};

export default ActionTabs;
