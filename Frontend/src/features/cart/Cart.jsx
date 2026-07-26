import { useState } from 'react';
import { Container, Row, Col, Button, Form, Alert, Card } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import { createOrder, verifyPayment } from './PaymentService.js';

export function Cart() {
    const navigate = useNavigate();

    const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('cart')) || []);
    const [deliveryAddress, setDeliveryAddress] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const updateQty = (id, qty) => {
        if (qty < 1) {
            removeItem(id);
            return;
        }
        const updated = cart.map(item => {
            if (item._id === id) {
                const capped = Math.min(qty, item.quantity);
                return { ...item, cartQty: capped };
            }
            return item;
        });
        setCart(updated);
        localStorage.setItem('cart', JSON.stringify(updated));
    };

    const removeItem = (id) => {
        const updated = cart.filter(item => item._id !== id);
        setCart(updated);
        localStorage.setItem('cart', JSON.stringify(updated));
    };

    const getTotal = () => {
        return cart.reduce((sum, item) => sum + item.price * item.cartQty, 0);
    };

    const handlePayment = async () => {
        setError('');

        if (cart.length === 0) {
            setError('Your cart is empty');
            return;
        }

        if (!deliveryAddress || deliveryAddress.trim().length < 5) {
            setError('Please enter a valid delivery address');
            return;
        }

        setLoading(true);

        try {
            const items = cart.map(item => ({
                productId: item._id,
                quantity: item.cartQty
            }));

            const response = await createOrder(items);
            const { razorpayOrderId, amount, currency, keyId } = response.data;

            const options = {
                key: keyId,
                amount: amount,
                currency: currency,
                name: 'FarmFresh',
                description: 'Fresh produce payment',
                order_id: razorpayOrderId,

                handler: async function (paymentResult) {
                    try {
                        await verifyPayment({
                            razorpayOrderId: paymentResult.razorpay_order_id,
                            razorpayPaymentId: paymentResult.razorpay_payment_id,
                            razorpaySignature: paymentResult.razorpay_signature,
                            items,
                            deliveryAddress
                        });
                        localStorage.removeItem('cart');
                        navigate('/orders');
                    } catch (error) {
                        setError('Payment was successful but order could not be saved. Please contact support.');
                    }
                },

                modal: {
                    ondismiss: function () {
                        setError('Payment was cancelled');
                        setLoading(false);
                    }
                },

                prefill: {
                    name: JSON.parse(localStorage.getItem('user'))?.name || '',
                    email: JSON.parse(localStorage.getItem('user'))?.email || ''
                },

                theme: { color: '#2d6a4f' }
            };

            const razorpay = new window.Razorpay(options);
            razorpay.open();

        } catch (error) {
            setError(error.response?.data?.message || 'Failed to initiate payment');
            setLoading(false);
        }
    };

    if (cart.length === 0) {
        return (
            <Container className="mt-4">
                <Alert variant="info">
                    Your cart is empty. 
                </Alert>
            </Container>
        );
    }

    return (
        <Container className="mt-4 mb-4">
            <h2 className="page-title">Your Cart</h2>

            {error && <Alert variant="danger">{error}</Alert>}

            {cart.map(item => (
                <Card key={item._id} className="mb-3">
                    <Card.Body>
                        <Row className="align-items-center">
                            <Col xs={12} md={4} className="mb-2">
                                <strong>{item.name}</strong>
                                <br />
                                <small style={{ color: 'gray' }}>by {item.farmerName}</small>
                                <br />
                                <small>₹{item.price} / {item.unit}</small>
                            </Col>

                            <Col xs={12} md={4} className="mb-2">
                                <div className="d-flex align-items-center gap-2">
                                    <Button
                                        size="sm"
                                        variant="outline-secondary"
                                        onClick={() => updateQty(item._id, item.cartQty - 1)}
                                        style={{ width: '36px', height: '36px' }}
                                    >-</Button>
                                    <span style={{ minWidth: '30px', textAlign: 'center', fontSize: '16px' }}>{item.cartQty}</span>
                                    <Button
                                        size="sm"
                                        variant="outline-secondary"
                                        onClick={() => updateQty(item._id, item.cartQty + 1)}
                                        disabled={item.cartQty >= item.quantity}
                                        style={{ width: '36px', height: '36px' }}
                                    >+</Button>
                                </div>
                                <small style={{ color: 'gray' }}>Max: {item.quantity} {item.unit}</small>
                            </Col>

                            <Col xs={6} md={2} className="mb-2">
                                <strong>₹{(item.price * item.cartQty).toFixed(2)}</strong>
                            </Col>

                            <Col xs={6} md={2} className="mb-2 text-end text-md-start">
                                <Button size="sm" variant="danger" onClick={() => removeItem(item._id)}>Remove</Button>
                            </Col>
                        </Row>
                    </Card.Body>
                </Card>
            ))}

            <Card className="mt-3">
                <Card.Body>
                    <h5>Order Summary</h5>
                    <p><strong>Total Amount: ₹{getTotal().toFixed(2)}</strong></p>

                    <Form.Group className="mb-3">
                        <Form.Label><strong>Delivery Address *</strong></Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={3}
                            placeholder="Enter your full delivery address..."
                            value={deliveryAddress}
                            onChange={(e) => setDeliveryAddress(e.target.value)}
                        />
                    </Form.Group>

                    <Button className="green-btn" style={{ minWidth: '180px', width: 'auto' }} onClick={handlePayment} disabled={loading}>
                        {loading ? 'Processing...' : `Pay ₹${getTotal().toFixed(2)}`}
                    </Button>
                </Card.Body>
            </Card>
        </Container>
    );
}
