import React from 'react';
import { Container, Row, Col, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaLeaf } from 'react-icons/fa';

const Hero = () => {
    return (
        <section className="position-relative overflow-hidden py-5 mb-5">
            {/* Abstract Background Shapes */}
            <div className="position-absolute top-0 start-0 w-100 h-100 z-n1" style={{ background: 'radial-gradient(circle at 10% 20%, rgba(44, 126, 95, 0.1) 0%, rgba(10, 38, 71, 0.05) 90%)' }}></div>
            <div className="position-absolute top-50 end-0 translate-middle-y rounded-circle bg-success opacity-10 blur-3xl" style={{ width: '400px', height: '400px', filter: 'blur(80px)' }}></div>
            <div className="position-absolute bottom-0 start-0 rounded-circle bg-primary opacity-10 blur-3xl" style={{ width: '300px', height: '300px', filter: 'blur(80px)' }}></div>

            <Container className="py-5">
                <Row className="align-items-center gy-5">
                    <Col lg={7}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <Badge bg="success" className="mb-3 px-3 py-2 rounded-pill bg-opacity-10 text-success border border-success">
                                <FaLeaf className="me-2" /> Sustainable Campus Initiative
                            </Badge>

                            <h1 className="display-3 fw-bold mb-4 ls-tight">
                                What you no longer need could shape someone’s <span className="text-gradient">semester</span>.
                            </h1>

                            <p className="lead text-secondary mb-5 pe-lg-5">
                                A student-run marketplace to buy, sell, exchange, or donate academic resources.
                                Save money, reduce waste, and help your juniors succeed.
                            </p>

                            <div className="d-flex flex-wrap gap-3">
                                <Button as={Link} to="/discover" variant="primary" size="lg" className="rounded-pill px-4 py-3 d-flex align-items-center gap-2 shadow-sm">
                                    Browse Items <FaArrowRight size={16} />
                                </Button>
                                <Button as={Link} to="/list-item" variant="outline-dark" size="lg" className="rounded-pill px-4 py-3">
                                    Sell or Donate
                                </Button>
                            </div>

                            <div className="mt-5 d-flex align-items-center gap-4">
                                <div className="d-flex align-items-center">
                                    <div className="d-flex ms-2">
                                        {[1, 2, 3, 4].map((i) => (
                                            <div key={i} className="rounded-circle border border-2 border-white bg-secondary" style={{ width: '32px', height: '32px', marginLeft: '-12px', background: `url(https://ui-avatars.com/api/?name=User+${i}&background=random)` }}></div>
                                        ))}
                                    </div>
                                    <span className="ms-3 text-muted fw-medium small">
                                        Joined by <span className="text-dark fw-bold">1,200+</span> seniors
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    </Col>

                    <Col lg={5} className="position-relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="position-relative z-1"
                        >
                            {/* Main Visual Image Cards - Floating Effect */}
                            <motion.div
                                animate={{ y: [0, -15, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                className="glass-panel p-3 rounded-4 mb-4 shadow-sm"
                                style={{ transform: 'rotate(-3deg)' }}
                            >
                                <div className="d-flex align-items-center gap-3">
                                    <div className="bg-primary bg-opacity-10 p-3 rounded-3 text-primary">
                                        <i className="bi bi-book fs-1"></i> {/* Fallback or use real icon */}
                                        📚
                                    </div>
                                    <div>
                                        <h6 className="mb-1 fw-bold">Engineering Mechanics</h6>
                                        <p className="mb-0 text-success small fw-bold">Sold for ₹250 (Saved ₹600)</p>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 15, 0] }}
                                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                                className="glass-panel p-3 rounded-4 ms-5 shadow-sm"
                                style={{ transform: 'rotate(2deg)' }}
                            >
                                <div className="d-flex align-items-center gap-3">
                                    <div className="bg-warning bg-opacity-10 p-3 rounded-3 text-warning">
                                        🔬
                                    </div>
                                    <div>
                                        <h6 className="mb-1 fw-bold">Lab Coat & Goggles</h6>
                                        <p className="mb-0 text-success small fw-bold">Donated by Senior</p>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};

export default Hero;
