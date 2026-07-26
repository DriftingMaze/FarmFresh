import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export function Home() {
    return (
        <div>

            <div style={{ backgroundColor: '#2d6a4f', color: 'white', padding: '60px 0', textAlign: 'center' }}>
                <Container>
                    <h1 style={{ fontSize: '40px', fontWeight: 'bold' }}>Fresh From The Farm</h1>
                    <p style={{ fontSize: '18px', marginTop: '15px' }}>
                        Connecting local farmers directly with customers. No middlemen. Better prices. Fresher produce.
                    </p>
                    <Link to="/products">
                        <Button variant="light" size="lg" style={{ marginTop: '20px' }}>
                            Browse Products
                        </Button>
                    </Link>
                </Container>
            </div>

            <Container className="mt-5 mb-5">
                <h2 className="text-center page-title">How It Works</h2>
                <Row className="mt-4">
                    <Col md={4} className="mb-3">
                        <Card className="text-center h-100">
                            <Card.Body>
                                <div style={{ fontSize: '40px' }}>🧑‍🌾</div>
                                <Card.Title className="mt-2">Farmers List Products</Card.Title>
                                <Card.Text>
                                    Farmers register and upload their fresh produce with price and quantity.
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={4} className="mb-3">
                        <Card className="text-center h-100">
                            <Card.Body>
                                <div style={{ fontSize: '40px' }}>🛒</div>
                                <Card.Title className="mt-2">Customers Browse & Buy</Card.Title>
                                <Card.Text>
                                    Customers browse available produce and add items to their cart.
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={4} className="mb-3">
                        <Card className="text-center h-100">
                            <Card.Body>
                                <div style={{ fontSize: '40px' }}>🚚</div>
                                <Card.Title className="mt-2">Order & Receive</Card.Title>
                                <Card.Text>
                                    Place your order and get fresh produce delivered to your doorstep.
                                </Card.Text>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>

            <div style={{ backgroundColor: '#d8f3dc', padding: '40px 0' }}>
                <Container>
                    <h2 className="text-center page-title">Why Choose FarmFresh?</h2>
                    <Row className="mt-4">
                        <Col md={4} className="mb-3">
                            <Card className="h-100">
                                <Card.Body>
                                    <Card.Title>🌱 100% Fresh</Card.Title>
                                    <Card.Text>Directly from farm to you — no cold storage, no delays.</Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={4} className="mb-3">
                            <Card className="h-100">
                                <Card.Body>
                                    <Card.Title>💰 Fair Prices</Card.Title>
                                    <Card.Text>Farmers earn more. Customers pay less. Win-win for everyone.</Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={4} className="mb-3">
                            <Card className="h-100">
                                <Card.Body>
                                    <Card.Title>🤝 Support Local</Card.Title>
                                    <Card.Text>Every purchase supports a local farming family in your area.</Card.Text>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </div>

            <div style={{ backgroundColor: '#1b4332', color: 'white', padding: '20px 0', textAlign: 'center' }}>
                <p style={{ margin: 0 }}>© 2026 FarmFresh. All rights reserved.</p>
            </div>
        </div>
    );
}
