import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/UserModel.js';

export const signup = async (request, response) => {
    try {
        const { name, email, password, role, phone } = request.body;

        if (!name || !email || !password || !role) {
            return response.status(400).json({ message: 'All fields are required' });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return response.status(400).json({ message: 'Please enter a valid email address' });
        }

        if (!/^[0-9]+$/.test(phone)) {
            return response.status(400).json({ message: 'Phone number should contain only digits' });
        }
        
        if (phone.length !== 10) {
            return response.status(400).json({ message: 'Phone number must be exactly 10 digits' });
        }

        if (password.length < 6) {
            return response.status(400).json({ message: 'Password must be at least 6 characters' });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return response.status(400).json({ message: 'Email already registered' });
        }

        const encryptedPassword = bcrypt.hashSync(password, 10);

        const user = await User.create({
            name,
            email,
            password: encryptedPassword,
            role,
            phone: phone || ''
        });

        const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET);

        response.status(201).json({
            message: 'Account created successfully',
            token,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                phone: user.phone
            }
        });

    } catch (error) {
        response.status(500).json({ message: 'Something went wrong' });
    }
};

export const login = async (request, response) => {
    try {
        const { email, password } = request.body;

        if (!email || !password) {
            return response.status(400).json({ message: 'Email and password are required' });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return response.status(400).json({ message: 'Invalid email or password' });
        }

        const isMatch = bcrypt.compareSync(password, user.password);
        if (!isMatch) {
            return response.status(400).json({ message: 'Invalid email or password' });
        }

        const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET);

        response.status(200).json({
            message: 'Login successful',
            token,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                phone: user.phone
            }
        });

    } catch (error) {
        response.status(500).json({ message: 'Something went wrong' });
    }
};
