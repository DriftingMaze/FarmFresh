import { Router } from 'express';
import { getMyOrders, getFarmerEarnings } from '../controllers/OrderController.js';
import { verifyToken, isCustomer, isFarmer } from '../middlewares/VerifyToken.js';

const orderRouter = Router();

orderRouter.get('/my-orders', verifyToken, isCustomer, getMyOrders);
orderRouter.get('/earnings', verifyToken, isFarmer, getFarmerEarnings);

export default orderRouter;
