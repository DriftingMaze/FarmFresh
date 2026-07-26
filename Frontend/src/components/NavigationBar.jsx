import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';

export function NavigationBar() {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem('user'));

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <Navbar bg="success" variant="dark" expand="lg">
            <Container>
                <Navbar.Brand as={Link} to="/">🌿 FarmFresh</Navbar.Brand>
                <Navbar.Toggle aria-controls="navbar-nav" />
                <Navbar.Collapse id="navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link as={Link} to="/">Home</Nav.Link>
                        <Nav.Link as={Link} to="/products">Products</Nav.Link>

                        {user && user.role === 'customer' && (
                            <>
                                <Nav.Link as={Link} to="/cart">Cart</Nav.Link>
                                <Nav.Link as={Link} to="/orders">My Orders</Nav.Link>
                            </>
                        )}

                        {user && user.role === 'farmer' && (
                            <Nav.Link as={Link} to="/dashboard">My Dashboard</Nav.Link>
                        )}
                    </Nav>

                    <Nav>
                        {user ? (
                            <>
                                <Navbar.Text className="me-3">Hi, {user.name}</Navbar.Text>
                                <Button variant="outline-light" size="sm" onClick={handleLogout}>Logout</Button>
                            </>
                        ) : (
                            <>
                                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                                <Nav.Link as={Link} to="/signup">Sign Up</Nav.Link>
                            </>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}
