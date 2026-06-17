import React, { useState } from 'react';
import { Form, Button, Accordion, Badge } from 'react-bootstrap';
import { FaFilter, FaRedo } from 'react-icons/fa';

const FilterSidebar = () => {
    const [priceRange, setPriceRange] = useState(500);

    return (
        <div className="glass-panel p-4 rounded-4 sticky-top" style={{ top: '90px' }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="fw-bold mb-0"><FaFilter className="me-2 text-primary" /> Filters</h5>
                <Button variant="link" className="text-muted p-0 text-decoration-none small">
                    <FaRedo className="me-1" /> Reset
                </Button>
            </div>

            <Accordion defaultActiveKey={['0', '1', '2']} alwaysOpen flush className="border-0">
                {/* Categories */}
                <Accordion.Item eventKey="0" className="bg-transparent border-0 mb-3">
                    <Accordion.Header className="small fw-bold">Categories</Accordion.Header>
                    <Accordion.Body className="p-0 pt-2">
                        {['Academic Books', 'Notes & Guides', 'Electronics', 'Lab Coats', 'Stationery', 'Hostel Essentials'].map((cat, idx) => (
                            <Form.Check
                                key={idx}
                                type="checkbox"
                                id={`cat-${idx}`}
                                label={cat}
                                className="mb-2"
                            />
                        ))}
                    </Accordion.Body>
                </Accordion.Item>

                {/* Condition */}
                <Accordion.Item eventKey="1" className="bg-transparent border-0 mb-3">
                    <Accordion.Header>Condition</Accordion.Header>
                    <Accordion.Body className="p-0 pt-2">
                        {['New / Unused', 'Good Condition', 'Fair / Usable'].map((cond, idx) => (
                            <Form.Check
                                key={idx}
                                type="checkbox"
                                id={`cond-${idx}`}
                                label={cond}
                                className="mb-2"
                            />
                        ))}
                    </Accordion.Body>
                </Accordion.Item>

                {/* Price Range */}
                <Accordion.Item eventKey="2" className="bg-transparent border-0 mb-3">
                    <Accordion.Header>Price Range</Accordion.Header>
                    <Accordion.Body className="p-0 pt-2">
                        <Form.Label>Max Price: ₹{priceRange}</Form.Label>
                        <Form.Range
                            min={0}
                            max={2000}
                            step={50}
                            value={priceRange}
                            onChange={(e) => setPriceRange(e.target.value)}
                            className="mb-2"
                        />
                        <div className="d-flex justify-content-between small text-muted">
                            <span>₹0</span>
                            <span>₹2000+</span>
                        </div>

                        <div className="mt-3">
                            <Form.Switch
                                id="donation-only"
                                label={<span className="fw-medium text-success">Donation Only (Free)</span>}
                            />
                        </div>
                    </Accordion.Body>
                </Accordion.Item>
            </Accordion>

            <Button variant="primary" className="w-100 rounded-pill mt-3">
                Apply Filters
            </Button>
        </div>
    );
};

export default FilterSidebar;
