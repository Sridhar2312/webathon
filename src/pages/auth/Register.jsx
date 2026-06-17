import React, { useState } from 'react';
import { Container, Card, Form, Button, Row, Col } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        department: 'Computer Science',
        year: '1st Year',
        role: 'junior'
    });

    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Register Logic
        const newUser = {
            name: formData.name,
            email: formData.email,
            role: formData.role,
            avatar: `https://ui-avatars.com/api/?name=${formData.name}&background=random`
        };
        register(newUser);
        navigate('/');
    };

    return (
        <Container className="py-5 d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
            <Card className="border-0 shadow-lg rounded-4 p-4" style={{ maxWidth: '600px', width: '100%' }}>
                <div className="text-center mb-4">
                    <h3 className="fw-bold text-success">Join the Community</h3>
                    <p className="text-muted">Start your sustainable campus journey</p>
                </div>

                <Form onSubmit={handleSubmit}>
                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Full Name</Form.Label>
                                <Form.Control
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>
                        </Col>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Email</Form.Label>
                                <Form.Control
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Department</Form.Label>
                                <Form.Select name="department" value={formData.department} onChange={handleChange}>
                                    <option>Computer Science</option>
                                    <option>Mechanical</option>
                                    <option>Electrical</option>
                                    <option>Civil</option>
                                </Form.Select>
                            </Form.Group>
                        </Col>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Role</Form.Label>
                                <Form.Select name="role" value={formData.role} onChange={handleChange}>
                                    <option value="junior">Junior (Buyer/Receiver)</option>
                                    <option value="senior">Senior (Seller/Donor)</option>
                                </Form.Select>
                            </Form.Group>
                        </Col>
                    </Row>

                    <Form.Group className="mb-4">
                        <Form.Label>Password</Form.Label>
                        <Form.Control
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </Form.Group>

                    <Button variant="success" type="submit" className="w-100 rounded-pill py-2 fw-bold shadow-sm">
                        Create Account
                    </Button>
                </Form>

                <div className="text-center mt-4">
                    <p className="small text-muted">
                        Already have an account? <Link to="/login" className="fw-bold text-success text-decoration-none">Login</Link>
                    </p>
                </div>
            </Card>
        </Container>
    );
};

export default Register;
