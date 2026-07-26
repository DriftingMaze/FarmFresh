import { Router } from 'express';
import { createRazorpayOrder, verifyPaymentAndSaveOrder } from '../controllers/PaymentController.js';
import { verifyToken, isCustomer, attachUserName } from '../middlewares/VerifyToken.js';

const paymentRouter = Router();

paymentRouter.post('/create-order', verifyToken, isCustomer, createRazorpayOrder);

paymentRouter.post('/verify', verifyToken, isCustomer, attachUserName, verifyPaymentAndSaveOrder);

export default paymentRouter;
