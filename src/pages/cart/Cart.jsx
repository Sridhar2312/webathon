import React from 'react';
import { Container, Row, Col, Card, Button, Image } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { FaTrash, FaArrowRight, FaShoppingBag } from 'react-icons/fa';

const Cart = () => {
    const { cart, total, removeFromCart } = useCart();
    const navigate = useNavigate();

    const handleCheckout = () => {
        navigate('/checkout');
    };

    if (cart.length === 0) {
        return (
            <Container className="py-5 text-center" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div className="mb-4">
                    <div className="bg-light rounded-circle d-inline-flex p-4">
                        <FaShoppingBag size={48} className="text-secondary opacity-50" />
                    </div>
                </div>
                <h3 className="fw-bold text-secondary">Your cart is empty</h3>
                <p className="text-muted mb-4">Looks like you haven't added any items yet.</p>
                <div>
                    <Button as={Link} to="/discover" variant="primary" className="rounded-pill px-4">
                        Start Browsing
                    </Button>
                </div>
            </Container>
        );
    }

    return (
        <Container className="py-5">
            <h2 className="fw-bold mb-4">Shopping Cart ({cart.length} items)</h2>

            <Row>
                <Col lg={8}>
                    {cart.map((item) => (
                        <Card key={item.id} className="border-0 shadow-sm rounded-4 mb-3 overflow-hidden">
                            <Card.Body className="p-3">
                                <Row className="align-items-center">
                                    <Col xs={3} sm={2}>
                                        <Image src={item.image} rounded className="object-fit-cover w-100" style={{ height: '80px' }} />
                                    </Col>
                                    <Col xs={9} sm={10}>
                                        <div className="d-flex justify-content-between align-items-start h-100">
                                            <div>
                                                <h6 className="fw-bold mb-1">{item.title}</h6>
                                                <small className="text-muted d-block mb-1">Seller: {item.seller}</small>
                                                <h5 className="fw-bold text-primary mb-0">₹{item.price}</h5>
                                            </div>
                                            <Button
                                                variant="link"
                                                className="text-danger p-0"
                                                onClick={() => removeFromCart(item.id)}
                                            >
                                                <FaTrash />
                                            </Button>
                                        </div>
                                    </Col>
                                </Row>
                            </Card.Body>
                        </Card>
                    ))}
                </Col>

                <Col lg={4}>
                    <Card className="border-0 shadow-sm rounded-4 p-4 sticky-top" style={{ top: '100px' }}>
                        <h5 className="fw-bold mb-4">Order Summary</h5>

                        <div className="d-flex justify-content-between mb-2">
                            <span className="text-muted">Subtotal</span>
                            <span className="fw-medium">₹{total}</span>
                        </div>
                        <div className="d-flex justify-content-between mb-3">
                            <span className="text-muted">Platform Fee (2%)</span>
                            <span className="fw-medium">₹{Math.round(total * 0.02)}</span>
                        </div>

                        <hr className="my-3" />

                        <div className="d-flex justify-content-between mb-4">
                            <span className="fw-bold fs-5">Total</span>
                            <span className="fw-bold fs-5 text-primary">₹{total + Math.round(total * 0.02)}</span>
                        </div>

                        <Button
                            variant="success"
                            size="lg"
                            className="w-100 rounded-pill fw-bold shadow-sm"
                            onClick={handleCheckout}
                        >
                            Proceed to Checkout <FaArrowRight className="ms-2" size={14} />
                        </Button>

                        <div className="mt-3 text-center">
                            <small className="text-muted">
                                <span className="text-success fw-bold">Safe & Secure</span> payments via UPI / Cash
                            </small>
                        </div>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Cart;
