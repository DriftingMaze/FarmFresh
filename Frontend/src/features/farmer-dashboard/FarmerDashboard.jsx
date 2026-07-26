import { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Form, Alert, Modal, Badge, Card } from 'react-bootstrap';
import { fetchMyProducts, createProduct, updateProduct, deleteProduct } from '../products/ProductService.js';
import { fetchFarmerEarnings } from '../orders/OrderService.js';

const UNITS = ['kg', 'g', 'litre', 'piece', 'dozen', 'bunch'];
const CATEGORIES = ['vegetables', 'fruits', 'dairy', 'grains', 'herbs', 'other'];

export function FarmerDashboard() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [earnings, setEarnings] = useState(0);

    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [quantity, setQuantity] = useState('');
    const [unit, setUnit] = useState('kg');
    const [category, setCategory] = useState('vegetables');
    const [isAvailable, setIsAvailable] = useState(true);
    const [image, setImage] = useState(null);
    const [formError, setFormError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const getMyProducts = async () => {
        try {
            const response = await fetchMyProducts();
            setProducts(response.data);
        } catch (error) {
            setError('Failed to load products');
        }
        setLoading(false);
    };

    const getEarnings = async () => {
        try {
            const response = await fetchFarmerEarnings();
            setEarnings(response.data.totalEarnings);
        } catch (error) {
        }
    };

    useEffect(() => {
        getMyProducts();
        getEarnings();
    }, []);

    const resetForm = () => {
        setName('');
        setDescription('');
        setPrice('');
        setQuantity('');
        setUnit('kg');
        setCategory('vegetables');
        setIsAvailable(true);
        setImage(null);
        setFormError('');
        setEditingProduct(null);
    };

    const handleOpenAdd = () => {
        resetForm();
        setShowModal(true);
    };

    const handleOpenEdit = (product) => {
        setEditingProduct(product);
        setName(product.name);
        setDescription(product.description);
        setPrice(product.price);
        setQuantity(product.quantity);
        setUnit(product.unit);
        setCategory(product.category);
        setIsAvailable(product.isAvailable);
        setImage(null);
        setFormError('');
        setShowModal(true);
    };

    const handleClose = () => {
        setShowModal(false);
        resetForm();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormError('');

        if (!name || !description || !price || !quantity || !unit || !category) {
            setFormError('All fields are required');
            return;
        }

        if (description.length < 10) {
            setFormError('Description must be at least 10 characters');
            return;
        }

        setSubmitting(true);
        try {
            const formData = new FormData();
            formData.append('name', name);
            formData.append('description', description);
            formData.append('price', price);
            formData.append('quantity', quantity);
            formData.append('unit', unit);
            formData.append('category', category);
            formData.append('isAvailable', isAvailable);
            if (image) formData.append('image', image);

            if (editingProduct) {
                await updateProduct(editingProduct._id, formData);
                setSuccess('Product updated successfully');
            } else {
                await createProduct(formData);
                setSuccess('Product added successfully');
            }

            handleClose();
            getMyProducts();
        } catch (error) {
            setFormError(error.response?.data?.message || 'Something went wrong');
        }
        setSubmitting(false);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this product?')) return;
        try {
            await deleteProduct(id);
            setSuccess('Product deleted');
            getMyProducts();
        } catch (error) {
            setError('Failed to delete product');
        }
    };

    return (
        <Container className="mt-4 mb-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="page-title mb-0">My Dashboard</h2>
                <Button className="green-btn" onClick={handleOpenAdd}>+ Add Product</Button>
            </div>

            <Card className="mb-4" style={{ borderLeft: '4px solid #2d6a4f' }}>
                <Card.Body>
                    <p className="mb-1" style={{ color: 'gray' }}>Total Earnings</p>
                    <h3 style={{ color: '#2d6a4f' }}>₹{earnings.toFixed(2)}</h3>
                </Card.Body>
            </Card>

            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}

            {loading ? (
                <p>Loading your products...</p>
            ) : products.length === 0 ? (
                <Alert variant="info">You have no products yet. Click "Add Product" to get started.</Alert>
            ) : (
                <Row>
                    {products.map(product => (
                        <Col key={product._id} xs={12} md={6} lg={4} className="mb-3">
                            <Card className="h-100">
                                <Card.Body>
                                    <div className="d-flex justify-content-between align-items-start mb-2">
                                        <Card.Title style={{ fontSize: '16px' }}>{product.name}</Card.Title>
                                        <Badge bg={product.isAvailable ? 'success' : 'danger'}>
                                            {product.isAvailable ? 'Available' : 'Unavailable'}
                                        </Badge>
                                    </div>
                                    <p style={{ color: 'gray', fontSize: '13px' }}>{product.description.substring(0, 60)}...</p>
                                    <p className="mb-1"><strong>Category:</strong> {product.category}</p>
                                    <p className="mb-1"><strong>Price:</strong> ₹{product.price} / {product.unit}</p>
                                    <p className="mb-3"><strong>Stock:</strong> {product.quantity} {product.unit}</p>
                                    <div className="d-flex gap-2">
                                        <Button size="sm" variant="primary" onClick={() => handleOpenEdit(product)}>Edit</Button>
                                        <Button size="sm" variant="danger" onClick={() => handleDelete(product._id)}>Delete</Button>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            )}

            <Modal show={showModal} onHide={handleClose} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>{editingProduct ? 'Edit Product' : 'Add New Product'}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {formError && <Alert variant="danger">{formError}</Alert>}

                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Product Name *</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="e.g. Fresh Tomatoes"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Description *</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                placeholder="Describe your product (min 10 characters)"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Category *</Form.Label>
                            <Form.Select value={category} onChange={(e) => setCategory(e.target.value)}>
                                {CATEGORIES.map(cat => (
                                    <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
                                ))}
                            </Form.Select>
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Price (₹) *</Form.Label>
                            <Form.Control
                                type="number"
                                placeholder="Enter price"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                min="0"
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Quantity *</Form.Label>
                            <div className="d-flex gap-2">
                                <Form.Control
                                    type="number"
                                    placeholder="Enter quantity"
                                    value={quantity}
                                    onChange={(e) => setQuantity(e.target.value)}
                                    min="0"
                                />
                                <Form.Select value={unit} onChange={(e) => setUnit(e.target.value)} style={{ width: '120px' }}>
                                    {UNITS.map(u => (
                                        <option key={u} value={u}>{u}</option>
                                    ))}
                                </Form.Select>
                            </div>
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Product Image</Form.Label>
                            <Form.Control
                                type="file"
                                accept="image/*"
                                onChange={(e) => setImage(e.target.files[0])}
                            />
                        </Form.Group>

                        {editingProduct && (
                            <Form.Group className="mb-3">
                                <Form.Check
                                    type="checkbox"
                                    label="Mark as Available"
                                    checked={isAvailable}
                                    onChange={(e) => setIsAvailable(e.target.checked)}
                                />
                            </Form.Group>
                        )}

                        <div className="d-flex gap-2">
                            <Button type="submit" className="green-btn" disabled={submitting}>
                                {submitting ? 'Saving...' : editingProduct ? 'Update Product' : 'Add Product'}
                            </Button>
                            <Button variant="secondary" onClick={handleClose}>Cancel</Button>
                        </div>
                    </Form>
                </Modal.Body>
            </Modal>
        </Container>
    );
}
