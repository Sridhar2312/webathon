import React from 'react';
import { Container, Card, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaBook, FaCalculator, FaDraftingCompass, FaTshirt, FaLightbulb } from 'react-icons/fa';

const CategoryScroll = () => {
    const categories = [
        { id: 1, name: 'Academic Books', icon: <FaBook />, count: '450+ items', color: 'primary' },
        { id: 2, name: 'Electronics', icon: <FaCalculator />, count: '120+ items', color: 'primary' },
        { id: 3, name: 'Lab Equipment', icon: <FaDraftingCompass />, count: '80+ items', color: 'primary' },
        { id: 4, name: 'College Wear', icon: <FaTshirt />, count: '200+ items', color: 'primary' },
        { id: 5, name: 'Hostel Essentials', icon: <FaLightbulb />, count: '300+ items', color: 'primary' },
    ];

    return (
        <section className="py-5">
            <Container>
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h2 className="fw-bold mb-1">Browse by Category</h2>
                        <p className="text-muted">Find exactly what you need for your course</p>
                    </div>
                    <Link to="/discover" className="btn btn-link text-decoration-none fw-bold">View All &rarr;</Link>
                </div>

                <Row className="g-4 flex-nowrap overflow-auto pb-4" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                    {categories.map((cat, index) => (
                        <Col key={cat.id} xs={9} sm={6} md={4} lg={3} style={{ minWidth: '260px' }}>
                            <Link to={`/discover?category=${cat.name}`} className="text-decoration-none">
                                <motion.div
                                    whileHover={{ y: -5 }}
                                    className="h-100"
                                >
                                    <Card className="border-0 shadow-sm h-100 p-3 text-center">
                                        <div className={`bg-${cat.color} bg-opacity-10 text-${cat.color} rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center`} style={{ width: '64px', height: '64px', fontSize: '24px' }}>
                                            {cat.icon}
                                        </div>
                                        <h5 className="fw-bold text-dark mb-1">{cat.name}</h5>
                                        <p className="text-muted small mb-0">{cat.count}</p>
                                    </Card>
                                </motion.div>
                            </Link>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
};

export default CategoryScroll;
