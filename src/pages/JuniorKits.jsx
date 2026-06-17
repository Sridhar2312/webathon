import React from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaBoxOpen, FaCheckCircle, FaRupeeSign } from 'react-icons/fa';

const MOCK_KITS = [
    {
        id: 1,
        title: "First Year Mechanical Starter Kit",
        image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=1000",
        includes: ["Engineering Mechanics (Hibbeler)", "Workshop Apron", "Drafter & Geometry Set", "Casio fx-991ES"],
        originalPrice: 4500,
        bundlePrice: 2200,
        seller: "Mech Seniors Group"
    },
    {
        id: 2,
        title: "CS/IT Code Warrior Bundle",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1000",
        includes: ["C++ & Java Reference Books", "Blue Light Glasses", "Laptop Stand", "Data Structures Guide"],
        originalPrice: 3800,
        bundlePrice: 1800,
        seller: "CodeClub Seniors"
    },
    {
        id: 3,
        title: "Hostel Survival Kit (Girls)",
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&q=80&w=1000",
        includes: ["Study Lamp", "Extension Board", "Kettle", "Laundry Basket"],
        originalPrice: 2500,
        bundlePrice: 1200,
        seller: "Hostel 3 Seniors"
    }
];

const JuniorKits = () => {
    return (
        <Container className="py-5">
            <div className="text-center mb-5">
                <h1 className="fw-bold"><span className="text-success">Junior</span> Starter Kits</h1>
                <p className="lead text-muted">
                    Curated bundles by seniors to help you survive and thrive in your first year.
                </p>
            </div>

            <Row className="g-4">
                {MOCK_KITS.map((kit, idx) => (
                    <Col lg={4} md={6} key={kit.id}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.2 }}
                            className="h-100"
                        >
                            <Card className="h-100 border-0 shadow-lg overflow-hidden rounded-4 hover-lift">
                                <div className="position-relative" style={{ height: '220px' }}>
                                    <img src={kit.image} alt={kit.title} className="w-100 h-100 object-fit-cover" />
                                    <div className="position-absolute bottom-0 start-0 w-100 p-3 bg-gradient-to-t-black">
                                        <Badge bg="warning" text="dark" className="fw-bold">
                                            Save ₹{kit.originalPrice - kit.bundlePrice}
                                        </Badge>
                                    </div>
                                </div>
                                <Card.Body className="d-flex flex-column p-4">
                                    <Card.Title as="h5" className="fw-bold mb-3">{kit.title}</Card.Title>

                                    <div className="flex-grow-1 mb-4">
                                        <h6 className="small text-muted fw-bold text-uppercase mb-2">Includes:</h6>
                                        <ul className="list-unstyled mb-0">
                                            {kit.includes.map((item, i) => (
                                                <li key={i} className="mb-1 d-flex align-items-center small">
                                                    <FaCheckCircle className="text-success me-2 flex-shrink-0" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="d-flex align-items-end justify-content-between pt-3 border-top">
                                        <div>
                                            <small className="text-muted text-decoration-line-through">₹{kit.originalPrice}</small>
                                            <h3 className="fw-bold text-primary mb-0">₹{kit.bundlePrice}</h3>
                                        </div>
                                        <Button variant="primary" className="rounded-pill px-4">
                                            View Bundle
                                        </Button>
                                    </div>
                                </Card.Body>
                            </Card>
                        </motion.div>
                    </Col>
                ))}
            </Row>

            <div className="mt-5 text-center p-5 bg-light rounded-5">
                <FaBoxOpen size={48} className="text-secondary mb-3" />
                <h3>Want to create a bundle?</h3>
                <p className="text-muted">Group your items to sell faster and help juniors get everything in one go.</p>
                <Button variant="outline-dark" className="rounded-pill px-4">Create a Kit</Button>
            </div>
        </Container>
    );
};

export default JuniorKits;
