import React from 'react';
import { Container, Row, Col, Badge, Breadcrumb, Button } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';
import { FaArrowLeft, FaLeaf, FaShareAlt, FaRegHeart, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import ItemGallery from '../components/item/ItemGallery';
import ActionTabs from '../components/item/ActionTabs';
import SellerCard from '../components/item/SellerCard';

const ItemDetails = () => {
    const { id } = useParams();

    // Mock Data (In real app, fetch based on id)
    const item = {
        title: "Engineering Mechanics - Statics (Hibbeler)",
        price: 350,
        originalPrice: 750,
        category: "Academic Books",
        condition: "Good Condition",
        description: "Used for 1 semester. Very few pencil marks. Includes the CD-ROM. Essential for 1st Year Mechanical & Civil students.",
        images: [
            "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=1000"
        ],
        type: "Sell",
        location: "Library Block, Main Campus",
        posted: "2 days ago",
        ecoImpact: {
            saved: "₹400",
            carbon: "2.5kg",
            trees: "0.5"
        },
        seller: {
            name: "Rahul Sharma",
            department: "Mech Engg",
            year: "3rd Year",
            verified: true,
            trustScore: 92,
            avatar: "https://ui-avatars.com/api/?name=Rahul+S"
        }
    };

    return (
        <Container className="py-4">
            {/* Breadcrumb & Navigation */}
            <div className="d-flex align-items-center justify-content-between mb-4">
                <Button variant="link" as={Link} to="/discover" className="text-decoration-none text-muted p-0 d-flex align-items-center gap-2">
                    <FaArrowLeft /> Back to Browse
                </Button>
                <div className="d-flex gap-2">
                    <Button variant="light" className="rounded-circle shadow-sm" style={{ width: '40px', height: '40px' }}>
                        <FaShareAlt />
                    </Button>
                    <Button variant="light" className="rounded-circle shadow-sm" style={{ width: '40px', height: '40px' }}>
                        <FaRegHeart className="text-danger" />
                    </Button>
                </div>
            </div>

            <Row className="g-5">
                {/* Left Column: Gallery & Impact */}
                <Col lg={7}>
                    <ItemGallery images={item.images} />

                    <div className="mt-5 p-4 bg-success bg-opacity-10 rounded-4 border border-success border-opacity-25">
                        <h5 className="fw-bold text-success mb-3"><FaLeaf className="me-2" /> Sustainability Impact</h5>
                        <Row className="text-center">
                            <Col>
                                <h3 className="fw-bold mb-0">₹{item.ecoImpact.saved}</h3>
                                <small className="text-muted">Money Saved</small>
                            </Col>
                            <Col className="border-start border-success border-opacity-25">
                                <h3 className="fw-bold mb-0">{item.ecoImpact.carbon}</h3>
                                <small className="text-muted">CO₂ Avoided</small>
                            </Col>
                            <Col className="border-start border-success border-opacity-25">
                                <h3 className="fw-bold mb-0">{item.ecoImpact.trees}</h3>
                                <small className="text-muted">Tree Equivalent</small>
                            </Col>
                        </Row>
                    </div>

                    <div className="mt-5">
                        <h4 className="fw-bold mb-3">Description</h4>
                        <p className="text-secondary leading-relaxed">{item.description}</p>

                        <h6 className="fw-bold mt-4 mb-2">Item Details</h6>
                        <Row className="g-3 small text-muted">
                            <Col xs={6}>Category: <span className="text-dark fw-medium">{item.category}</span></Col>
                            <Col xs={6}>Condition: <span className="text-dark fw-medium">{item.condition}</span></Col>
                            <Col xs={6}>Posted: <span className="text-dark fw-medium">{item.posted}</span></Col>
                            <Col xs={6}>Location: <span className="text-dark fw-medium">{item.location}</span></Col>
                        </Row>
                    </div>
                </Col>

                {/* Right Column: Actions & Seller */}
                <Col lg={5}>
                    <h1 className="fw-bold mb-2">{item.title}</h1>
                    <div className="d-flex align-items-center gap-3 mb-4">
                        <Badge bg="light" text="dark" className="border px-3 py-2 rounded-pill"><FaMapMarkerAlt className="me-1 text-danger" />{item.location}</Badge>
                        <div className="text-muted small"><FaClock className="me-1" /> {item.posted}</div>
                    </div>

                    <ActionTabs itemType={item.type} price={item.price} />

                    <div className="mb-4">
                        <h6 className="fw-bold text-muted text-uppercase small ls-wider mb-3">Meet the Seller</h6>
                        <SellerCard seller={item.seller} itemTitle={item.title} />
                    </div>
                </Col>
            </Row>
        </Container>
    );
};

export default ItemDetails;
