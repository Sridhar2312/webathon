import React from 'react';
import { Card, Badge, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaHeart, FaLeaf, FaShoppingCart, FaCheck } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useCart } from '../../context/CartContext';

const ItemCard = ({ item }) => {
    const { addToCart, cart } = useCart();
    const isInCart = cart.some(cartItem => cartItem.id === item.id);

    const handleAddToCart = (e) => {
        e.preventDefault();
        addToCart(item);
    };

    return (
        <motion.div
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
            className="h-100"
        >
            <Card className="h-100 border-0 shadow-sm overflow-hidden rounded-4 glass-panel position-relative">
                <div className="position-relative">
                    <Card.Img variant="top" src={item.image} className="object-fit-cover" style={{ height: '220px' }} />

                    <Button
                        variant="white"
                        className="position-absolute top-0 end-0 m-3 rounded-circle p-2 shadow-sm lh-1"
                    >
                        <FaHeart className="text-secondary hover-text-danger transition-colors" />
                    </Button>

                    {item.ecoImpact && (
                        <Badge bg="success" className="position-absolute bottom-0 start-0 m-3 d-flex align-items-center gap-1">
                            <FaLeaf size={10} /> Eco-Friendly
                        </Badge>
                    )}
                </div>

                <Card.Body className="d-flex flex-column p-3">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                        <h6 className="fw-bold mb-0 text-truncate" style={{ maxWidth: '70%' }}>{item.title}</h6>
                        <h6 className="fw-bold text-primary mb-0">₹{item.price}</h6>
                    </div>

                    <div className="d-flex align-items-center gap-2 mb-3">
                        <img
                            src={item.seller?.avatar || 'https://ui-avatars.com/api/?name=Seller'}
                            alt={item.seller?.name || 'Seller'}
                            className="rounded-circle"
                            width="24"
                            height="24"
                        />
                        <small className="text-muted text-truncate">{item.seller?.name || 'Unknown Seller'}</small>
                        <Badge bg="light" text="dark" className="ms-auto border fw-normal">{item.condition}</Badge>
                    </div>

                    <div className="mt-auto d-flex gap-2">
                        <Button
                            as={Link}
                            to={`/item/${item.id}`}
                            variant="outline-primary"
                            size="sm"
                            className="flex-grow-1 rounded-pill"
                        >
                            View Details
                        </Button>
                        <Button
                            variant={isInCart ? "success" : "primary"}
                            size="sm"
                            className="rounded-circle p-2 lh-1"
                            onClick={handleAddToCart}
                            disabled={isInCart}
                        >
                            {isInCart ? <FaCheck /> : <FaShoppingCart />}
                        </Button>
                    </div>
                </Card.Body>
            </Card>
        </motion.div>
    );
};

export default ItemCard;
