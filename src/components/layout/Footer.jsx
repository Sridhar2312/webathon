import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaTree, FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';

const Footer = ({ darkMode }) => {
    return (
        <footer className={`py-5 mt-auto ${darkMode ? 'bg-dark text-light border-top border-secondary' : 'bg-white text-dark border-top'}`}>
            <Container>
                <Row className="gy-4">
                    <Col md={4}>
                        <div className="d-flex align-items-center gap-2 mb-3">
                            <FaTree className="text-success fs-3" />
                            <span className="fw-bold fs-4">CampusReuse</span>
                        </div>
                        <p className="text-muted small">
                            Empowering students to share resources, reduce waste, and save money. A sustainable campus starts with us.
                        </p>
                    </Col>
                    <Col md={2}>
                        <h6 className="fw-bold mb-3">Marketplace</h6>
                        <ul className="list-unstyled text-muted small d-flex flex-column gap-2">
                            <li>Buy & Sell</li>
                            <li>Donate</li>
                            <li>Exchange</li>
                            <li>Junior Kits</li>
                        </ul>
                    </Col>
                    <Col md={2}>
                        <h6 className="fw-bold mb-3">Community</h6>
                        <ul className="list-unstyled text-muted small d-flex flex-column gap-2">
                            <li>Success Stories</li>
                            <li>Campus Map</li>
                            <li>Leaderboard</li>
                            <li>Sustainability Blog</li>
                        </ul>
                    </Col>
                    <Col md={4}>
                        <h6 className="fw-bold mb-3">Stay Connected</h6>
                        <div className="d-flex gap-3 mb-3">
                            <FaInstagram size={20} className="text-muted" />
                            <FaTwitter size={20} className="text-muted" />
                            <FaLinkedin size={20} className="text-muted" />
                        </div>
                        <p className="small text-muted">
                            Designed for Campus Reuse Ecosystem © 2026. <br />
                            Made with <span className="text-danger">❤</span> by Students.
                        </p>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};

export default Footer;
