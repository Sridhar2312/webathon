import React, { useState } from 'react';
import { Form, Button, Row, Col, ProgressBar } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import ImageUploader from './ImageUploader';

const MultiStepForm = () => {
    const [step, setStep] = useState(1);
    const totalSteps = 3;

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    return (
        <div>
            {/* Progress Bar */}
            <div className="mb-5 position-relative">
                <ProgressBar now={(step / totalSteps) * 100} className="mb-2" style={{ height: '6px' }} variant="primary" />
                <div className="d-flex justify-content-between small text-muted fw-bold">
                    <span>Category & Details</span>
                    <span>Photos & Condition</span>
                    <span>Pricing & Impact</span>
                </div>
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={step}
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -20, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    {step === 1 && (
                        <>
                            <h4 className="fw-bold mb-4">What are you listing?</h4>
                            <Form>
                                <Form.Group className="mb-3">
                                    <Form.Label>Item Title</Form.Label>
                                    <Form.Control type="text" placeholder="e.g. Engineering Mechanics - Statics" size="lg" />
                                </Form.Group>

                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Category</Form.Label>
                                            <Form.Select size="lg">
                                                <option>Select Category</option>
                                                <option>Academic Books</option>
                                                <option>Lab Equipment</option>
                                                <option>Electronics</option>
                                            </Form.Select>
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Department (Optional)</Form.Label>
                                            <Form.Select size="lg">
                                                <option>Common for All</option>
                                                <option>Mechanical</option>
                                                <option>Computer Science</option>
                                            </Form.Select>
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Form.Group className="mb-3">
                                    <Form.Label>Description & Usage</Form.Label>
                                    <Form.Control as="textarea" rows={4} placeholder="Mention edition, authors, or any highlight..." />
                                    <Form.Text className="text-muted">
                                        Tip: Detailed descriptions sell 3x faster!
                                    </Form.Text>
                                </Form.Group>
                            </Form>
                        </>
                    )}

                    {step === 2 && (
                        <>
                            <h4 className="fw-bold mb-4">Add Photos & Condition</h4>
                            <ImageUploader />

                            <Form.Group className="mt-4 mb-3">
                                <Form.Label>Condition</Form.Label>
                                <div className="d-flex gap-3">
                                    {['New', 'Used - Good', 'Used - Fair'].map((opt) => (
                                        <Form.Check
                                            key={opt}
                                            inline
                                            type="radio"
                                            label={opt}
                                            name="condition"
                                            id={opt}
                                            className="border px-3 py-2 rounded-pill"
                                        />
                                    ))}
                                </div>
                            </Form.Group>
                        </>
                    )}

                    {step === 3 && (
                        <>
                            <h4 className="fw-bold mb-4">Set Price & Impact</h4>
                            <Form.Group className="mb-4">
                                <Form.Label>Listing Type</Form.Label>
                                <div className="d-flex gap-3">
                                    <Button variant="outline-primary" className="rounded-pill px-4 active">Sell</Button>
                                    <Button variant="outline-success" className="rounded-pill px-4">Donate</Button>
                                    <Button variant="outline-info" className="rounded-pill px-4">Exchange</Button>
                                </div>
                            </Form.Group>

                            <Row className="mb-4">
                                <Col md={6}>
                                    <Form.Group>
                                        <Form.Label>Your Price (₹)</Form.Label>
                                        <Form.Control type="number" size="lg" placeholder="0" />
                                    </Form.Group>
                                </Col>
                                <Col md={6}>
                                    <Form.Group>
                                        <Form.Label className="text-muted">Original Price (₹)</Form.Label>
                                        <Form.Control type="number" size="lg" placeholder="0" />
                                    </Form.Group>
                                </Col>
                            </Row>

                            <div className="bg-success bg-opacity-10 p-3 rounded-3 border border-success border-opacity-25 mb-3">
                                <div className="d-flex justify-content-between align-items-center">
                                    <span className="fw-bold text-success">Estimated Eco Impact</span>
                                    <span className="badge bg-success">High</span>
                                </div>
                                <p className="small text-muted mb-0 mt-2">
                                    By reusing this item, you're saving approx <strong>2.5kg CO₂</strong> and preventing waste.
                                </p>
                            </div>
                        </>
                    )}
                </motion.div>
            </AnimatePresence>

            <div className="d-flex justify-content-between mt-5 pt-3 border-top">
                {step > 1 ? (
                    <Button variant="outline-secondary" onClick={prevStep} size="lg" className="rounded-pill px-4">
                        Back
                    </Button>
                ) : (
                    <div></div> // Spacer
                )}

                {step < totalSteps ? (
                    <Button variant="primary" onClick={nextStep} size="lg" className="rounded-pill px-4">
                        Next Step
                    </Button>
                ) : (
                    <Button as={Link} to="/item/1" variant="success" size="lg" className="rounded-pill px-4">
                        Publish Listing
                    </Button>
                )}
            </div>
        </div>
    );
};

export default MultiStepForm;
