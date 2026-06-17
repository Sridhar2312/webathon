import React, { useState } from 'react';
import { Card } from 'react-bootstrap';
import { motion } from 'framer-motion';

const ItemGallery = ({ images }) => {
    const [mainImage, setMainImage] = useState(images[0]);

    return (
        <div>
            <motion.div
                key={mainImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="mb-3"
            >
                <Card className="border-0 shadow-sm overflow-hidden rounded-4">
                    <div style={{ height: '400px' }}>
                        <img
                            src={mainImage}
                            alt="Main Product"
                            className="w-100 h-100 object-fit-cover"
                        />
                    </div>
                </Card>
            </motion.div>

            <div className="d-flex gap-2 overflow-auto pb-2">
                {images.map((img, idx) => (
                    <div
                        key={idx}
                        onClick={() => setMainImage(img)}
                        className={`rounded-3 overflow-hidden cursor-pointer border ${mainImage === img ? 'border-primary border-2' : 'border-light'}`}
                        style={{ width: '80px', height: '80px', minWidth: '80px' }}
                    >
                        <img src={img} alt={`Thumb ${idx}`} className="w-100 h-100 object-fit-cover" />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ItemGallery;
