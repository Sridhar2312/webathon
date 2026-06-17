import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Modal } from 'react-bootstrap';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaMapMarkerAlt, FaCreditCard, FaMoneyBillWave } from 'react-icons/fa';

const Checkout = () => {
    const { cart, total, clearCart } = useCart();
    const navigate = useNavigate();
    const [showSuccess, setShowSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    // Mock calculation including fee
    const finalTotal = total + Math.round(total * 0.02);

    const handlePlaceOrder = (e) => {
        e.preventDefault();
        setLoading(true);

        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            setShowSuccess(true);
            clearCart();
        }, 2000);
    };

    const handleClose = () => {
        setShowSuccess(false);
        navigate('/');
    };

    if (cart.length === 0 && !showSuccess) {
        navigate('/cart');
        return null;
    }

    return (
        <Container className="py-5">
            <h2 className="fw-bold mb-4">Checkout</h2>

            <Row>
                <Col lg={8}>
                    {/* 1. Delivery Details */}
                    <Card className="border-0 shadow-sm rounded-4 mb-4">
                        <Card.Header className="bg-white border-0 pt-4 px-4">
                            <h5 className="fw-bold d-flex align-items-center">
                                <span className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center me-3" style={{ width: '30px', height: '30px', fontSize: '14px' }}>1</span>
                                Meeting / Delivery Point
                            </h5>
                        </Card.Header>
                        <Card.Body className="px-4 pb-4">
                            <Form>
                                <Form.Group className="mb-3">
                                    <Form.Label>Select Campus Location</Form.Label>
                                    <Form.Select>
                                        <option>Main Library Entrance</option>
                                        <option>Student Center (Cafeteria)</option>
                                        <option>Hostel Block A (Lobby)</option>
                                        <option>Department of CS (Foyer)</option>
                                    </Form.Select>
                                </Form.Group>
                                <Form.Group>
                                    <Form.Label>Preferred Time</Form.Label>
                                    <Form.Control type="text" placeholder="e.g. Today 5 PM" />
                                </Form.Group>
                            </Form>
                        </Card.Body>
                    </Card>

                    {/* 2. Payment Method */}
                    <Card className="border-0 shadow-sm rounded-4 mb-4">
                        <Card.Header className="bg-white border-0 pt-4 px-4">
                            <h5 className="fw-bold d-flex align-items-center">
                                <span className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center me-3" style={{ width: '30px', height: '30px', fontSize: '14px' }}>2</span>
                                Payment Method
                            </h5>
                        </Card.Header>
                        <Card.Body className="px-4 pb-4">
                            <Form>
                                <div className="d-flex gap-3">
                                    <label className="border rounded-3 p-3 flex-fill cursor-pointer hover-border-primary">
                                        <Form.Check type="radio" name="payment" label="UPI / QR Code" defaultChecked />
                                        <FaCreditCard className="mt-2 text-primary" size={24} />
                                    </label>
                                    <label className="border rounded-3 p-3 flex-fill cursor-pointer hover-border-primary">
                                        <Form.Check type="radio" name="payment" label="Cash on Delivery" />
                                        <FaMoneyBillWave className="mt-2 text-success" size={24} />
                                    </label>
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>

                <Col lg={4}>
                    <Card className="border-0 shadow-sm rounded-4 p-4">
                        <h5 className="fw-bold mb-4">Order Total</h5>
                        <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted">Items ({cart.length})</span>
                            <span className="fw-medium">₹{total}</span>
                        </div>
                        <div className="d-flex justify-content-between mb-3">
                            <span className="text-muted">Fee</span>
                            <span className="fw-medium">₹{Math.round(total * 0.02)}</span>
                        </div>
                        <hr />
                        <div className="d-flex justify-content-between mb-4">
                            <span className="fw-bold fs-5">Total to Pay</span>
                            <span className="fw-bold fs-5 text-primary">₹{finalTotal}</span>
                        </div>
                        <Button
                            variant="primary"
                            size="lg"
                            className="w-100 rounded-pill fw-bold"
                            onClick={handlePlaceOrder}
                            disabled={loading}
                        >
                            {loading ? 'Processing...' : `Pay ₹${finalTotal}`}
                        </Button>
                    </Card>
                </Col>
            </Row>

            {/* Success Modal */}
            <Modal show={showSuccess} onHide={handleClose} centered backdrop="static" keyboard={false}>
                <Modal.Body className="text-center p-5">
                    <div className="mb-4 text-success">
                        <FaCheckCircle size={80} />
                    </div>
                    <h3 className="fw-bold mb-3">Order Placed Successfully!</h3>
                    <p className="text-muted mb-4">
                        Your order for <strong>{cart.length} items</strong> has been confirmed.
                        Please start a chat with the seller to coordinate the pickup.
                    </p>
                    <div className="d-flex flex-column gap-3">
                        <Button variant="success" className="rounded-pill w-100" onClick={handleClose}>
                            Return to Home
                        </Button>
                        <Button variant="outline-primary" className="rounded-pill w-100" onClick={() => navigate('/messages')}>
                            Chat with Seller
                        </Button>
                    </div>
                </Modal.Body>
            </Modal>
        </Container>
    );
};

export default Checkout;
