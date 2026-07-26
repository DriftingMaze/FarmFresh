import Order from '../models/OrderModel.js';
import Product from '../models/ProductModel.js';

export const getMyOrders = async (request, response) => {
    try {
        const orders = await Order.find({ customerId: request.userId }).sort({ createdAt: -1 });
        response.status(200).json(orders);
    } catch (error) {
        response.status(500).json({ message: 'Something went wrong' });
    }
};

export const getFarmerEarnings = async (request, response) => {
    try {
        const orders = await Order.find();

        let totalEarnings = 0;

        for (const order of orders) {
            for (const item of order.items) {
                if (item.farmerId && item.farmerId.toString() === request.userId) {
                    totalEarnings += item.price * item.quantity;
                }
            }
        }

        response.status(200).json({ totalEarnings });

    } catch (error) {
        response.status(500).json({ message: 'Something went wrong' });
    }
};
