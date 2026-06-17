import React from 'react';
import { Form, InputGroup, Button } from 'react-bootstrap';
import { FaSearch, FaMicrophone, FaCamera } from 'react-icons/fa';

const SmartSearchBar = () => {
    return (
        <div className="mb-4 position-relative">
            <InputGroup className="shadow-sm rounded-pill overflow-hidden bg-white border border-light">
                <InputGroup.Text className="bg-white border-0 ps-4">
                    <FaSearch className="text-muted" />
                </InputGroup.Text>
                <Form.Control
                    placeholder="Search for books, lab coats, calculators..."
                    className="border-0 shadow-none py-3"
                    aria-label="Search for items"
                />
                <Button variant="white" className="border-0 text-muted">
                    <FaMicrophone />
                </Button>
                <Button variant="white" className="border-0 text-muted pe-4">
                    <FaCamera />
                </Button>
                <Button variant="primary" className="px-4 fw-bold">
                    Search
                </Button>
            </InputGroup>

            {/* Search Tags */}
            <div className="d-flex gap-2 mt-3 flex-wrap">
                <span className="text-muted small me-2">Trending:</span>
                {['Engineering Graphics', 'Casio fx-991ES', 'Apron', 'First Year Kit'].map((tag, idx) => (
                    <span key={idx} className="badge bg-white text-secondary border fw-normal cursor-pointer hover-bg-light">
                        {tag}
                    </span>
                ))}
            </div>
        </div>
    );
};

export default SmartSearchBar;
