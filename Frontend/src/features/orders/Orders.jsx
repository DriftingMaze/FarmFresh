import { useState, useEffect } from 'react';
import { Container, Table, Alert, Badge } from 'react-bootstrap';

import { fetchMyOrders } from './OrderService.js';

export function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const getOrders = async () => {
        try {
            const response = await fetchMyOrders();
            setOrders(response.data);
        } catch (error) {
            setError('Failed to load orders');
        }
        setLoading(false);
    };

    useEffect(() => {
        getOrders();
    }, []);

    const getStatusColor = (status) => {
        if (status === 'placed') return 'warning';
        if (status === 'confirmed') return 'primary';
        if (status === 'delivered') return 'success';
        if (status === 'cancelled') return 'danger';
        return 'secondary';
    };

    return (
        <Container className="mt-4 mb-4">
            <h2 className="page-title">My Orders</h2>

            {error && <Alert variant="danger">{error}</Alert>}

            {loading ? (
                <p>Loading orders...</p>
            ) : orders.length === 0 ? (
                <Alert variant="info">
                    You have no orders yet. 
                </Alert>
            ) : (
                orders.map(order => (
                    <div key={order._id} className="mb-4" style={{ border: '1px solid #dee2e6', borderRadius: '8px', overflow: 'hidden' }}>
                        <div style={{ backgroundColor: '#f8f9fa', padding: '12px 16px', borderBottom: '1px solid #dee2e6' }}>
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <strong>Order #{order._id.slice(-8).toUpperCase()}</strong>
                                    <span style={{ color: 'gray', fontSize: '14px', marginLeft: '10px' }}>
                                        {new Date(order.createdAt).toLocaleDateString('en-IN')}
                                    </span>
                                </div>
                                <div>
                                    <Badge bg={getStatusColor(order.status)} className="me-2">{order.status}</Badge>
                                    <Badge bg="success">{order.paymentStatus}</Badge>
                                </div>
                            </div>
                        </div>

                        <div style={{ padding: '12px 16px' }}>
                            <Table size="sm" className="mb-2">
                                <thead>
                                    <tr>
                                        <th>Item</th>
                                        <th>Qty</th>
                                        <th>Price</th>
                                        <th>Farmer</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {order.items.map((item, i) => (
                                        <tr key={i}>
                                            <td>{item.name}</td>
                                            <td>{item.quantity} {item.unit}</td>
                                            <td>₹{(item.price * item.quantity).toFixed(2)}</td>
                                            <td>{item.farmerName}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>

                            <p style={{ fontSize: '14px', color: 'gray' }}>📍 {order.deliveryAddress}</p>
                            <p><strong>Total: ₹{order.totalAmount.toFixed(2)}</strong></p>
                        </div>
                    </div>
                ))
            )}
        </Container>
    );
}
