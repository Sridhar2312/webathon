import React from 'react';
import { Container, Row, Col, Card, Table, Badge, Button } from 'react-bootstrap';
import { FaChartLine, FaMoneyBillWave, FaUsers, FaBoxOpen } from 'react-icons/fa';

const AdminDashboard = () => {
    // Mock Data
    const stats = [
        { label: "Total Revenue", value: "₹45,200", icon: <FaMoneyBillWave />, color: "success" },
        { label: "Active Listings", value: "128", icon: <FaBoxOpen />, color: "primary" },
        { label: "New Users", value: "45", icon: <FaUsers />, color: "info" },
        { label: "Items Exchanged", value: "67", icon: <FaChartLine />, color: "warning" },
    ];

    const recentTransactions = [
        { id: "#TX123", item: "Engineering Mechanics", seller: "Rahul S", buyer: "Amit K", price: "₹350", status: "Completed", date: "2 mins ago" },
        { id: "#TX124", item: "Lab Coat & Goggles", seller: "Priya M", buyer: "Sneha G", price: "₹200", status: "Pending", date: "15 mins ago" },
        { id: "#TX125", item: "Junior Starter Kit", seller: "Mech Group", buyer: "Rohan D", price: "₹2,200", status: "Completed", date: "1 hour ago" },
        { id: "#TX126", item: "Scientific Calculator", seller: "Vikram R", buyer: "Anjali P", price: "₹450", status: "Cancelled", date: "3 hours ago" },
    ];

    return (
        <Container className="py-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold">Admin Dashboard</h2>
                    <p className="text-muted">Overview of platform performance and sales.</p>
                </div>
                <Button variant="outline-dark">Download Report</Button>
            </div>

            {/* Stats Cards */}
            <Row className="g-4 mb-5">
                {stats.map((stat, idx) => (
                    <Col md={3} key={idx}>
                        <Card className="border-0 shadow-sm rounded-4 h-100 p-3">
                            <div className="d-flex justify-content-between align-items-start mb-3">
                                <div className={`text-${stat.color} bg-${stat.color} bg-opacity-10 p-3 rounded-3 fs-4`}>
                                    {stat.icon}
                                </div>
                                <Badge bg="light" text="dark" className="border">+12%</Badge>
                            </div>
                            <h3 className="fw-bold mb-1">{stat.value}</h3>
                            <p className="text-muted small mb-0">{stat.label}</p>
                        </Card>
                    </Col>
                ))}
            </Row>

            {/* Recent Transactions */}
            <Card className="border-0 shadow-sm rounded-4 overflow-hidden">
                <Card.Header className="bg-white border-0 pt-4 px-4 pb-0">
                    <h5 className="fw-bold">Recent Transactions</h5>
                </Card.Header>
                <Card.Body className="p-0">
                    <Table hover responsive className="mb-0 mt-3 align-middle">
                        <thead className="bg-light text-muted small text-uppercase">
                            <tr>
                                <th className="ps-4">Transaction ID</th>
                                <th>Item</th>
                                <th>Seller</th>
                                <th>Buyer</th>
                                <th>Price</th>
                                <th>Status</th>
                                <th>Time</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentTransactions.map((tx, idx) => (
                                <tr key={idx}>
                                    <td className="ps-4 fw-medium text-primary">{tx.id}</td>
                                    <td className="fw-bold">{tx.item}</td>
                                    <td>{tx.seller}</td>
                                    <td>{tx.buyer}</td>
                                    <td className="fw-bold">{tx.price}</td>
                                    <td>
                                        <Badge
                                            bg={tx.status === 'Completed' ? 'success' : tx.status === 'Pending' ? 'warning' : 'danger'}
                                            className="rounded-pill px-3 fw-normal"
                                        >
                                            {tx.status}
                                        </Badge>
                                    </td>
                                    <td className="text-muted small">{tx.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </Card.Body>
                <Card.Footer className="bg-white border-top-0 text-center py-3">
                    <Button variant="link" className="text-decoration-none fw-bold">View All Transactions</Button>
                </Card.Footer>
            </Card>
        </Container>
    );
};

export default AdminDashboard;
