import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import FilterSidebar from '../components/discovery/FilterSidebar';
import SmartSearchBar from '../components/discovery/SmartSearchBar';
import ItemCard from '../components/discovery/ItemCard';

// Mock Data
const MOCK_ITEMS = [
    {
        id: 1,
        title: "Engineering Mechanics - Statics",
        category: "Academic Books",
        price: 350,
        type: "Sell",
        condition: "Good",
        image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=1000",
        seller: { name: "Rahul S.", rating: 4.8, verified: true, avatar: "https://ui-avatars.com/api/?name=Rahul+S" },
        isNew: false
    },
    {
        id: 2,
        title: "Casio Scientific Calculator",
        category: "Electronics",
        price: 450,
        type: "Sell",
        condition: "Fair",
        image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&q=80&w=1000",
        seller: { name: "Priya M.", rating: 4.5, verified: true, avatar: "https://ui-avatars.com/api/?name=Priya+M" },
        isNew: false
    },
    {
        id: 3,
        title: "Workshop Apron (Navy Blue)",
        category: "Lab Equipment",
        price: 0,
        type: "Donate",
        condition: "Good",
        image: "https://images.unsplash.com/photo-1517260739937-6799d2eb9ce0?auto=format&fit=crop&q=80&w=1000",
        seller: { name: "Amit K.", rating: 5.0, verified: true, avatar: "https://ui-avatars.com/api/?name=Amit+K" },
        isNew: false
    },
    {
        id: 4,
        title: "First Year Graphics Kit",
        category: "Stationery",
        price: 200,
        type: "Bundle",
        condition: "Used",
        image: "https://images.unsplash.com/photo-1517971129774-8a2b38fa128e?auto=format&fit=crop&q=80&w=1000",
        seller: { name: "Sneha G.", rating: 4.9, verified: false, avatar: "https://ui-avatars.com/api/?name=Sneha+G" },
        isNew: false
    },
    {
        id: 5,
        title: "Data Structures & Algo Notes",
        category: "Notes",
        price: 50,
        type: "Sell",
        condition: "Good",
        image: "https://images.unsplash.com/photo-1555421689-d68471e189f2?auto=format&fit=crop&q=80&w=1000",
        seller: { name: "Vikram R.", rating: 4.7, verified: true, avatar: "https://ui-avatars.com/api/?name=Vikram+R" },
        isNew: true
    },
    {
        id: 6,
        title: "Study Lamp (Rechargeable)",
        category: "Hostel Essentials",
        price: 300,
        type: "Exchange",
        condition: "Good",
        image: "https://images.unsplash.com/photo-1533090906007-885eb24f2b1c?auto=format&fit=crop&q=80&w=1000",
        seller: { name: "Arjun P.", rating: 4.2, verified: false, avatar: "https://ui-avatars.com/api/?name=Arjun+P" },
        isNew: false
    },
];

const Discover = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const categoryParam = queryParams.get('category');

    const [items, setItems] = useState(MOCK_ITEMS);

    useEffect(() => {
        if (categoryParam) {
            const filtered = MOCK_ITEMS.filter(item =>
                item.category.toLowerCase().includes(categoryParam.toLowerCase()) ||
                (categoryParam === 'Electronics' && item.category === 'Electronics')
            );
            setItems(filtered);
        } else {
            setItems(MOCK_ITEMS);
        }
    }, [categoryParam]);

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariant = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <Container className="py-5">
            <Row>
                {/* Sidebar Filters */}
                <Col lg={3} className="mb-4 mb-lg-0">
                    <FilterSidebar activeCategory={categoryParam} />
                </Col>

                {/* Main Content */}
                <Col lg={9}>
                    <SmartSearchBar />

                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h5 className="fw-bold mb-0">Showing {items.length} items {categoryParam && `in ${categoryParam}`}</h5>
                        <Form.Select className="w-auto border-0 shadow-sm" aria-label="Sort options">
                            <option>Sort by: Newest</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                            <option>Most Trusted Seller</option>
                        </Form.Select>
                    </div>

                    {items.length > 0 ? (
                        <motion.div
                            variants={container}
                            initial="hidden"
                            animate="show"
                        >
                            <Row className="g-4">
                                {items.map((item) => (
                                    <Col md={6} xl={4} key={item.id}>
                                        <motion.div
                                            variants={itemVariant}
                                            className="h-100"
                                        >
                                            <ItemCard item={item} />
                                        </motion.div>
                                    </Col>
                                ))}
                            </Row>
                        </motion.div>
                    ) : (
                        <div className="text-center py-5">
                            <h4 className="text-muted">No items found in this category.</h4>
                            <button className="btn btn-primary mt-3" onClick={() => window.history.back()}>Go Back</button>
                        </div>
                    )}

                    {/* Pagination / Load More */}
                    {items.length > 0 && (
                        <div className="text-center mt-5">
                            <button className="btn btn-outline-primary rounded-pill px-4">Load More Items</button>
                        </div>
                    )}
                </Col>
            </Row>
        </Container>
    );
};

export default Discover;
