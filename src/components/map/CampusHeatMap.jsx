import React from 'react';
import { Card, Tooltip, OverlayTrigger } from 'react-bootstrap';
import { motion } from 'framer-motion';

const CampusHeatMap = () => {
    // Abstract representation of campus zones
    const zones = [
        { id: 1, name: "Library Complex", items: 45, color: "#10B981", x: 20, y: 30, size: 80 },
        { id: 2, name: "Hostel Block A", items: 120, color: "#F59E0B", x: 60, y: 20, size: 100 },
        { id: 3, name: "Mech Dept", items: 30, color: "#3B82F6", x: 30, y: 70, size: 70 },
        { id: 4, name: "Student Center", items: 85, color: "#EC4899", x: 70, y: 60, size: 90 },
        { id: 5, name: "Main Gate", items: 15, color: "#6366F1", x: 50, y: 50, size: 50 },
    ];

    return (
        <Card className="border-0 shadow-sm rounded-4 overflow-hidden mb-4">
            <Card.Header className="bg-white border-0 pt-4 px-4">
                <h5 className="fw-bold mb-0">Live Activity Map</h5>
                <p className="text-muted small">Real-time listing activity across campus zones</p>
            </Card.Header>
            <div className="position-relative bg-light" style={{ height: '350px' }}>
                {/* Map Grid Background */}
                <div className="position-absolute w-100 h-100" style={{
                    backgroundImage: 'radial-gradient(#CBD5E1 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                    opacity: 0.5
                }}></div>

                {zones.map((zone) => (
                    <OverlayTrigger
                        key={zone.id}
                        placement="top"
                        overlay={
                            <Tooltip id={`tooltip-${zone.id}`}>
                                <strong>{zone.name}</strong><br />
                                {zone.items} Active Listings
                            </Tooltip>
                        }
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            className="position-absolute rounded-circle cursor-pointer d-flex align-items-center justify-content-center text-white fw-bold shadow-sm"
                            style={{
                                left: `${zone.x}%`,
                                top: `${zone.y}%`,
                                width: `${zone.size}px`,
                                height: `${zone.size}px`,
                                backgroundColor: zone.color,
                                opacity: 0.8,
                                transform: 'translate(-50%, -50%)',
                                zIndex: 2
                            }}
                        >
                            {zone.items}
                        </motion.div>
                    </OverlayTrigger>
                ))}

                {/* Simple paths connecting zones */}
                <svg className="position-absolute w-100 h-100" style={{ pointerEvents: 'none', zIndex: 1 }}>
                    <line x1="20%" y1="30%" x2="50%" y2="50%" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="5,5" />
                    <line x1="60%" y1="20%" x2="50%" y2="50%" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="5,5" />
                    <line x1="30%" y1="70%" x2="50%" y2="50%" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="5,5" />
                    <line x1="70%" y1="60%" x2="50%" y2="50%" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="5,5" />
                </svg>
            </div>
        </Card>
    );
};

export default CampusHeatMap;
