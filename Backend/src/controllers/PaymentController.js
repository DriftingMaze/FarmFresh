import Razorpay from 'razorpay';
import crypto from 'crypto';
import Order from '../models/OrderModel.js';
import Product from '../models/ProductModel.js';


export const createRazorpayOrder = async (request, response) => {
    try {
        const razorpay = new Razorpay({
            key_id: process.env.RAZORPAY_KEY_ID,
            key_secret: process.env.RAZORPAY_KEY_SECRET
        });
        const { items } = request.body;

        if (!items || items.length === 0) {
            return response.status(400).json({ message: 'No items in order' });
        }

        let totalAmount = 0;
        for (const item of items) {
            const product = await Product.findById(item.productId);
            if (!product) {
                return response.status(404).json({ message: 'Product not found' });
            }
            if (product.quantity < item.quantity) {
                return response.status(400).json({ message: 'Not enough stock for ' + product.name });
            }
            totalAmount += product.price * item.quantity;
        }

        const amountInPaise = totalAmount * 100;

        const razorpayOrder = await razorpay.orders.create({
            amount: amountInPaise,
            currency: 'INR',
            receipt: 'receipt_' + Date.now()
        });

        response.status(200).json({
            razorpayOrderId: razorpayOrder.id,
            amount: razorpayOrder.amount,
            currency: razorpayOrder.currency,
            keyId: process.env.RAZORPAY_KEY_ID
        });

    } catch (error) {

        response.status(500).json({ message: 'Failed to create payment order' });
    }
};

export const verifyPaymentAndSaveOrder = async (request, response) => {
    try {
        const { razorpayOrderId, razorpayPaymentId, razorpaySignature, items, deliveryAddress } = request.body;

        if (!deliveryAddress || deliveryAddress.trim().length < 5) {
            return response.status(400).json({ message: 'Please enter a valid delivery address' });
        }


        const body = razorpayOrderId + '|' + razorpayPaymentId;
        const expectedSignature = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(body)
            .digest('hex');

        if (expectedSignature !== razorpaySignature) {
            return response.status(400).json({ message: 'Payment verification failed. Invalid signature.' });
        }


        let totalAmount = 0;
        const orderItems = [];

        for (const item of items) {
            const product = await Product.findById(item.productId);

            if (!product) {
                return response.status(404).json({ message: 'Product not found' });
            }

            orderItems.push({
                productId: product._id,
                name: product.name,
                price: product.price,
                quantity: item.quantity,
                unit: product.unit,
                farmerName: product.farmerName,
                farmerId: product.farmerId
            });

            totalAmount += product.price * item.quantity;

            product.quantity -= item.quantity;
            if (product.quantity === 0) {
                product.isAvailable = false;
            }
            await product.save();
        }

        const order = await Order.create({
            customerId: request.userId,
            customerName: request.userName,
            items: orderItems,
            totalAmount,
            deliveryAddress: deliveryAddress.trim(),
            status: 'placed',
            paymentStatus: 'paid',
            razorpayOrderId,
            razorpayPaymentId
        });

        response.status(201).json({ message: 'Payment successful! Order placed.', order });

    } catch (error) {

        response.status(500).json({ message: 'Something went wrong' });
    }
};
