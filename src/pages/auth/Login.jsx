import React, { useState } from 'react';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FaUserGraduate, FaUserTie, FaUserShield } from 'react-icons/fa';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('junior'); // Default role
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        // Mock Login Logic
        const mockUser = {
            name: email.split('@')[0] || 'User',
            email,
            role,
            avatar: `https://ui-avatars.com/api/?name=${email}&background=random`
        };
        login(mockUser);

        if (role === 'admin') {
            navigate('/admin');
        } else {
            navigate('/');
        }
    };

    return (
        <Container className="py-5 d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
            <Card className="border-0 shadow-lg rounded-4 p-4" style={{ maxWidth: '450px', width: '100%' }}>
                <div className="text-center mb-4">
                    <h3 className="fw-bold text-primary">Welcome Back</h3>
                    <p className="text-muted">Login to continue to Campus Reuse</p>
                </div>

                <Form onSubmit={handleLogin}>
                    <Form.Group className="mb-3">
                        <Form.Label>Select Role (For Demo)</Form.Label>
                        <div className="d-flex gap-2 justify-content-center mb-3">
                            <Button
                                variant={role === 'junior' ? 'primary' : 'outline-light'}
                                className={role !== 'junior' ? 'text-dark border-secondary' : ''}
                                onClick={() => setRole('junior')}
                                active={role === 'junior'}
                            >
                                <FaUserGraduate className="me-1" /> Junior
                            </Button>
                            <Button
                                variant={role === 'senior' ? 'primary' : 'outline-light'}
                                className={role !== 'senior' ? 'text-dark border-secondary' : ''}
                                onClick={() => setRole('senior')}
                                active={role === 'senior'}
                            >
                                <FaUserTie className="me-1" /> Senior
                            </Button>
                            <Button
                                variant={role === 'admin' ? 'dark' : 'outline-light'}
                                className={role !== 'admin' ? 'text-dark border-secondary' : ''}
                                onClick={() => setRole('admin')}
                                active={role === 'admin'}
                            >
                                <FaUserShield className="me-1" /> Admin
                            </Button>
                        </div>
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Email Address</Form.Label>
                        <Form.Control
                            type="email"
                            placeholder="Enter email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </Form.Group>

                    <Form.Group className="mb-4">
                        <Form.Label>Password</Form.Label>
                        <Form.Control
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </Form.Group>

                    <Button variant="primary" type="submit" className="w-100 rounded-pill py-2 fw-bold shadow-sm">
                        Login as {role.charAt(0).toUpperCase() + role.slice(1)}
                    </Button>
                </Form>

                <div className="text-center mt-4">
                    <p className="small text-muted">
                        Don't have an account? <Link to="/register" className="fw-bold text-primary text-decoration-none">Register here</Link>
                    </p>
                </div>
            </Card>
        </Container>
    );
};

export default Login;
