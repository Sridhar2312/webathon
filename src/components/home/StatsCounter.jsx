import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaRecycle, FaPiggyBank, FaTree } from 'react-icons/fa';

const StatsCounter = () => {
    const stats = [
        {
            id: 1,
            icon: <FaRecycle size={32} className="text-primary" />,
            value: "5,400+",
            label: "Items Reused",
            desc: "Books, electronics & tools given a second life"
        },
        {
            id: 2,
            icon: <FaPiggyBank size={32} className="text-warning" />,
            value: "₹12.5L",
            label: "Money Saved",
            desc: "Collective savings by students this semester"
        },
        {
            id: 3,
            icon: <FaTree size={32} className="text-success" />,
            value: "850 kg",
            label: "Waste Reduced",
            desc: "Textbook paper & plastic waste diverted"
        },
    ];

    return (
        <section className="py-5 bg-white">
            <Container>
                <Row className="g-4">
                    {stats.map((stat, index) => (
                        <Col md={4} key={stat.id}>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                            >
                                <Card className="border-0 h-100 text-center p-4 hover-shadow bg-light bg-opacity-50">
                                    <div className="mb-3 d-inline-flex align-items-center justify-content-center bg-white rounded-circle shadow-sm p-3 mx-auto" style={{ width: '80px', height: '80px' }}>
                                        {stat.icon}
                                    </div>
                                    <h2 className="fw-bold mb-1">{stat.value}</h2>
                                    <h6 className="text-muted fw-bold text-uppercase small ls-wider mb-2">{stat.label}</h6>
                                    <p className="text-secondary small mb-0">{stat.desc}</p>
                                </Card>
                            </motion.div>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    );
};

export default StatsCounter;
