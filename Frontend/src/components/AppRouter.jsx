import { Route, Routes, Navigate } from 'react-router-dom';
import { Home } from '../features/home/Home.jsx';
import { Products } from '../features/products/Products.jsx';
import { Cart } from '../features/cart/Cart.jsx';
import { Orders } from '../features/orders/Orders.jsx';
import { Login } from '../features/auth/Login.jsx';
import { Signup } from '../features/auth/Signup.jsx';
import { FarmerDashboard } from '../features/farmer-dashboard/FarmerDashboard.jsx';

function ProtectedRoute({ children, role }) {
    const user = JSON.parse(localStorage.getItem('user'));
    const token = localStorage.getItem('token');

    if (!token || !user) {
        return <Navigate to="/login" />;
    }

    if (role && user.role !== role) {
        return <Navigate to="/" />;
    }

    return children;
}

export function AppRouter() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            <Route path="/cart" element={
                <ProtectedRoute role="customer"><Cart /></ProtectedRoute>
            } />
            <Route path="/orders" element={
                <ProtectedRoute role="customer"><Orders /></ProtectedRoute>
            } />
            <Route path="/dashboard" element={
                <ProtectedRoute role="farmer"><FarmerDashboard /></ProtectedRoute>
            } />
        </Routes>
    );
}
