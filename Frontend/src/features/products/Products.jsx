import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Alert, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { fetchAllProducts } from './ProductService.js';

const CATEGORIES = ['all', 'vegetables', 'fruits', 'dairy', 'grains', 'herbs', 'other'];

const categoryEmoji = {
    vegetables: '🥦', fruits: '🍎', dairy: '🥛',
    grains: '🌾', herbs: '🌿', other: '🛒'
};

export function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('all');
    const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('cart')) || []);

    const user = JSON.parse(localStorage.getItem('user'));

    const getProducts = async () => {
        setLoading(true);
        try {
            const response = await fetchAllProducts(category, search);
            setProducts(response.data);
        } catch (error) {
            setError('Failed to load products');
        }
        setLoading(false);
    };

    useEffect(() => {
        getProducts();
    }, [category]);

    const handleSearch = (e) => {
        e.preventDefault();
        getProducts();
    };

    const addToCart = (product) => {
        const qty = 1;
        const existing = cart.find(item => item._id === product._id);
        let updatedCart;

        if (existing) {
            const newQty = Math.min(existing.cartQty + qty, product.quantity);
            updatedCart = cart.map(item =>
                item._id === product._id ? { ...item, cartQty: newQty } : item
            );
        } else {
            updatedCart = [...cart, { ...product, cartQty: qty }];
        }

        setCart(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
    };


    return (
        <Container className="mt-4 mb-4">
            <h2 className="page-title">All Products</h2>

            <Form onSubmit={handleSearch} className="mb-3">
                <Row>
                    <Col md={6} className="mb-2">
                        <Form.Control
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </Col>
                    <Col md={3} className="mb-2">
                        <Form.Select value={category} onChange={(e) => setCategory(e.target.value)}>
                            {CATEGORIES.map(cat => (
                                <option key={cat} value={cat}>
                                    {cat === 'all' ? 'All Categories' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                                </option>
                            ))}
                        </Form.Select>
                    </Col>
                    <Col md={3} className="mb-2">
                        <Button type="submit" className="green-btn w-100">Search</Button>
                    </Col>
                </Row>
            </Form>

            {error && <Alert variant="danger">{error}</Alert>}

            {loading ? (
                <p>Loading products...</p>
            ) : products.length === 0 ? (
                <Alert variant="info">No products found.</Alert>
            ) : (
                <Row>
                    {products.map(product => (
                        <Col key={product._id} md={4} className="mb-4">
                            <Card className="h-100">
                                {product.image ? (
                                    <Card.Img
                                        variant="top"
                                        src={product.image}
                                        style={{ height: '180px', objectFit: 'cover' }}
                                    />
                                ) : (
                                    <div style={{ height: '180px', backgroundColor: '#d8f3dc', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '50px' }}>
                                        {categoryEmoji[product.category] || '🛒'}
                                    </div>
                                )}
                                <Card.Body>
                                    <Badge bg="success" className="mb-2">{product.category}</Badge>
                                    <Card.Title>{product.name}</Card.Title>
                                    <Card.Text>{product.description}</Card.Text>
                                    <p><strong>Price:</strong> ₹{product.price} / {product.unit}</p>
                                    <p><strong>Available:</strong> {product.quantity} {product.unit}</p>
                                    <p style={{ color: 'gray', fontSize: '14px' }}>Sold by: {product.farmerName}</p>

                                    {user && user.role === 'customer' && (
                                        <div>
                                            <Button
                                                className="green-btn"
                                                onClick={() => addToCart(product)}
                                                disabled={product.quantity === 0}
                                            >
                                                {product.quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
                                            </Button>
                                        </div>
                                    )}

                                    {!user && (
                                        <Link to="/login" className="btn btn-outline-success">
                                            Login to Buy
                                        </Link>
                                    )}
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            )}
        </Container>
    );
}
