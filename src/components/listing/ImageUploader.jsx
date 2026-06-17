import React, { useState, useRef } from 'react';
import { Card, Button } from 'react-bootstrap';
import { FaCloudUploadAlt, FaTimes } from 'react-icons/fa';

const ImageUploader = () => {
    const [images, setImages] = useState([]);
    const fileInputRef = useRef(null);

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const files = Array.from(e.dataTransfer.files);
        handleFiles(files);
    };

    const handleFileSelect = (e) => {
        const files = Array.from(e.target.files);
        handleFiles(files);
    };

    const handleFiles = (files) => {
        // Mock URL creation for preview
        const newImages = files.map(file => ({
            url: URL.createObjectURL(file),
            name: file.name
        }));
        setImages([...images, ...newImages]);
    };

    const removeImage = (index) => {
        const newImages = [...images];
        newImages.splice(index, 1);
        setImages(newImages);
    };

    return (
        <div>
            <div
                className="border-2 border-dashed border-primary bg-primary bg-opacity-10 rounded-4 p-5 text-center cursor-pointer mb-4"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current.click()}
            >
                <input
                    type="file"
                    multiple
                    hidden
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                    accept="image/*"
                />
                <div className="mb-3 text-primary">
                    <FaCloudUploadAlt size={48} />
                </div>
                <h5 className="fw-bold">Drag & Drop photos here</h5>
                <p className="text-muted small mb-0">or click to browse from device</p>
            </div>

            {images.length > 0 && (
                <div className="d-flex gap-3 overflow-auto pb-2">
                    {images.map((img, idx) => (
                        <div key={idx} className="position-relative">
                            <div className="rounded-3 overflow-hidden border shadow-sm" style={{ width: '100px', height: '100px' }}>
                                <img src={img.url} alt="Preview" className="w-100 h-100 object-fit-cover" />
                            </div>
                            <Button
                                variant="danger"
                                size="sm"
                                className="position-absolute top-0 end-0 rounded-circle p-0 d-flex align-items-center justify-content-center"
                                style={{ width: '20px', height: '20px', transform: 'translate(30%, -30%)' }}
                                onClick={() => removeImage(idx)}
                            >
                                <FaTimes size={10} />
                            </Button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ImageUploader;
