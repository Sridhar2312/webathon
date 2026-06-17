import React from 'react';
import { Card, Button, ProgressBar } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FaUserCheck, FaCommentDots, FaShieldAlt } from 'react-icons/fa';

const SellerCard = ({ seller, itemTitle }) => {
    const navigate = useNavigate();

    const handleChatClick = () => {
        navigate('/messages', {
            state: {
                seller: seller,
                itemTitle: itemTitle
            }
        });
    };

    return (
        <Card className="border-0 shadow-sm rounded-4 p-3 bg-light">
            <div className="d-flex align-items-center gap-3 mb-3">
                <img
                    src={seller.avatar}
                    alt={seller.name}
                    className="rounded-circle border border-2 border-white shadow-sm"
                    width="56"
                    height="56"
                />
                <div>
                    <h6 className="fw-bold mb-0 d-flex align-items-center gap-1">
                        {seller.name}
                        {seller.verified && <FaUserCheck className="text-primary small" title="Verified ID" />}
                    </h6>
                    <div className="text-muted small">{seller.department} • {seller.year}</div>
                </div>
            </div>

            <div className="mb-3">
                <div className="d-flex justify-content-between small fw-bold mb-1">
                    <span>Trust Score</span>
                    <span className="text-success">{seller.trustScore}%</span>
                </div>
                <ProgressBar variant="success" now={seller.trustScore} style={{ height: '6px' }} className="rounded-pill" />
            </div>

            <div className="d-grid gap-2">
                <Button
                    variant="white"
                    className="border shadow-sm rounded-pill d-flex align-items-center justify-content-center gap-2"
                    onClick={handleChatClick}
                >
                    <FaCommentDots className="text-primary" /> Chat with Senior
                </Button>
            </div>

            <div className="mt-3 pt-3 border-top text-center small">
                <div className="text-muted d-flex align-items-center justify-content-center gap-1">
                    <FaShieldAlt /> Meets on Campus Only
                </div>
            </div>
        </Card>
    );
};

export default SellerCard;
