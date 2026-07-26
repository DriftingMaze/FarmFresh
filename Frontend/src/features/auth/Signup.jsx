import { useState } from 'react';
import { Container, Form, Button, Alert, Card } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { signupUser } from './AuthService.js';

export function Signup() {
    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState('customer');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSignup = async (e) => {
        e.preventDefault();
        setError('');

        if (!name || !email || !password || !confirmPassword || !phone) {
            setError('Please fill in all required fields');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError('Please enter a valid email address');
            return;
        }

        if (!/^[0-9]+$/.test(phone)) {
            setError('Phone number should contain only digits');
            return;
        }

        if (phone.length !== 10) {
            setError('Phone number must be exactly 10 digits');
            return;
        }
        
        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        try {
            const response = await signupUser({ name, email, phone, password, role });
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));

            if (response.data.user.role === 'farmer') {
                navigate('/dashboard');
            } else {
                navigate('/products');
            }
        } catch (error) {
            setError(error.response?.data?.message || 'Signup failed');
        }
        setLoading(false);
    };

    return (
        <Container className="mt-4 mb-4" style={{ maxWidth: '500px' }}>
            <Card>
                <Card.Body className="p-4">
                    <h3 className="text-center page-title">🌿 Create Account</h3>

                    {error && <Alert variant="danger">{error}</Alert>}

                    <div className="d-flex gap-2 mb-3">
                        <Button
                            variant={role === 'customer' ? 'success' : 'outline-success'}
                            className="w-50"
                            onClick={() => setRole('customer')}
                        >
                            🛒 Customer
                        </Button>
                        <Button
                            variant={role === 'farmer' ? 'success' : 'outline-success'}
                            className="w-50"
                            onClick={() => setRole('farmer')}
                        >
                            🧑‍🌾 Farmer
                        </Button>
                    </div>

                    <Form onSubmit={handleSignup}>
                        <Form.Group className="mb-3">
                            <Form.Label>Full Name *</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Enter your name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Email Address *</Form.Label>
                            <Form.Control
                                type="email"
                                placeholder="Enter email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Phone Number *</Form.Label>
                            <Form.Control
                                type="tel"
                                placeholder="Enter 10 digit phone number"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Password *</Form.Label>
                            <Form.Control
                                type="password"
                                placeholder="Min 6 characters"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Confirm Password *</Form.Label>
                            <Form.Control
                                type="password"
                                placeholder="Repeat your password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                        </Form.Group>

                        <Button type="submit" className="w-100 green-btn" disabled={loading}>
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </Button>
                    </Form>

                    <p className="text-center mt-3">
                        Already have an account? <Link to="/login">Login here</Link>
                    </p>
                </Card.Body>
            </Card>
        </Container>
    );
}
