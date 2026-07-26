import jwt from 'jsonwebtoken';
import User from '../models/UserModel.js';

export function verifyToken(request, response, next) {
    const authHeader = request.get('Authorization');

    if (authHeader) {
        const token = authHeader.split(' ')[1];

        jwt.verify(token, process.env.JWT_SECRET, (error, payload) => {
            if (error) {
                response.status(401).json({ message: 'Unauthorized. Token is invalid' });
            } else {
                request.userId = payload.userId;
                request.userRole = payload.role;
                next();
            }
        });
    } else {
        response.status(401).json({ message: 'Unauthorized. Token is missing' });
    }
}

export function isFarmer(request, response, next) {
    if (request.userRole === 'farmer') {
        next();
    } else {
        response.status(403).json({ message: 'Access denied. Farmers only' });
    }
}

export function isCustomer(request, response, next) {
    if (request.userRole === 'customer') {
        next();
    } else {
        response.status(403).json({ message: 'Access denied. Customers only' });
    }
}

export async function attachUserName(request, response, next) {
    const user = await User.findById(request.userId);
    if (user) request.userName = user.name;
    next();
}
