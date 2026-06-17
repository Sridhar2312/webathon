import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Navbar as BsNavbar, Nav, Container, Button, Badge, Dropdown, Image } from 'react-bootstrap';
import { FaTree, FaSearch, FaRegHeart, FaRegBell, FaUserCircle, FaMoon, FaSun, FaSignOutAlt, FaChartLine, FaShoppingCart } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const Navbar = ({ darkMode, toggleTheme }) => {
    const { user, logout } = useAuth();
    const { cart } = useCart();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <BsNavbar
            expand="lg"
            fixed="top"
            className={`glass-panel py-3 ${darkMode ? 'navbar-dark' : 'navbar-light'}`}
        >
            <Container>
                <BsNavbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2">
                    <FaTree className="text-success fs-3" />
                    <span className="fw-bold fs-4" style={{ letterSpacing: '-0.5px' }}>
                        Campus<span className="text-success">Reuse</span>
                    </span>
                </BsNavbar.Brand>

                <BsNavbar.Toggle aria-controls="basic-navbar-nav" />

                <BsNavbar.Collapse id="basic-navbar-nav">
                    <Nav className="mx-auto align-items-center">
                        <Nav.Link as={NavLink} to="/" className="fw-medium px-3">Home</Nav.Link>
                        <Nav.Link as={NavLink} to="/discover" className="fw-medium px-3">Browse</Nav.Link>
                        <Nav.Link as={NavLink} to="/junior-kits" className="fw-medium px-3">Junior Kits</Nav.Link>

                        {user && user.role === 'admin' && (
                            <Nav.Link as={NavLink} to="/admin" className="fw-bold px-3 text-primary">
                                <FaChartLine className="me-1" /> Admin Panel
                            </Nav.Link>
                        )}

                        {(user?.role === 'senior' || user?.role === 'admin') && (
                            <Nav.Link as={NavLink} to="/list-item" className="fw-medium px-3">Post Listing</Nav.Link>
                        )}
                    </Nav>

                    <div className="d-flex align-items-center gap-3">
                        <Button variant="link" className={darkMode ? 'text-light' : 'text-dark'} aria-label="Search">
                            <FaSearch size={18} />
                        </Button>

                        <div className="vr mx-2"></div>

                        <Button variant="link" className={darkMode ? 'text-warning' : 'text-secondary'} onClick={toggleTheme} aria-label="Toggle theme">
                            {darkMode ? <FaSun size={18} /> : <FaMoon size={18} />}
                        </Button>

                        <Button as={Link} to="/cart" variant="link" className="text-secondary position-relative me-2">
                            <FaShoppingCart size={20} />
                            {cart.length > 0 && (
                                <Badge bg="success" pill className="position-absolute top-0 start-100 translate-middle badge-sm">
                                    {cart.length}
                                </Badge>
                            )}
                        </Button>

                        {user ? (
                            <>
                                <Dropdown align="end">
                                    <Dropdown.Toggle variant="transparent" className="p-0 border-0 after-none">
                                        <Image src={user.avatar} roundedCircle width="36" height="36" className="border border-2" />
                                    </Dropdown.Toggle>

                                    <Dropdown.Menu className="shadow-lg border-0 rounded-4 p-2 mt-2" style={{ minWidth: '200px' }}>
                                        <div className="px-3 py-2 border-bottom mb-2">
                                            <h6 className="fw-bold mb-0 text-truncate">{user.name}</h6>
                                            <small className="text-muted text-capitalize">{user.role}</small>
                                        </div>
                                        <Dropdown.Item as={Link} to="/profile">Dashboard</Dropdown.Item>
                                        <Dropdown.Item as={Link} to="/messages">Messages</Dropdown.Item>
                                        {user.role === 'admin' && <Dropdown.Item as={Link} to="/admin" className="text-primary fw-bold">Admin Stats</Dropdown.Item>}
                                        <Dropdown.Divider />
                                        <Dropdown.Item onClick={handleLogout} className="text-danger"><FaSignOutAlt className="me-2" /> Logout</Dropdown.Item>
                                    </Dropdown.Menu>
                                </Dropdown>
                            </>
                        ) : (
                            <Button as={Link} to="/login" variant="primary" size="sm" className="rounded-pill px-4 fw-bold">
                                Login
                            </Button>
                        )}
                    </div>
                </BsNavbar.Collapse>
            </Container>
        </BsNavbar>
    );
};

export default Navbar;
