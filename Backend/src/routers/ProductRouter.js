import { Router } from 'express';
import { getAllProducts, getMyProducts, addProduct, updateProduct, deleteProduct } from '../controllers/ProductController.js';
import { verifyToken, isFarmer, attachUserName } from '../middlewares/VerifyToken.js';
import upload from '../middlewares/Upload.js';

const productRouter = Router();

productRouter.get('/', getAllProducts);
productRouter.get('/my-products', verifyToken, isFarmer, getMyProducts);

productRouter.post('/', verifyToken, isFarmer, upload.single('image'), attachUserName, addProduct);
productRouter.put('/:id', verifyToken, isFarmer, upload.single('image'), attachUserName, updateProduct);
productRouter.delete('/:id', verifyToken, isFarmer, deleteProduct);

export default productRouter;
