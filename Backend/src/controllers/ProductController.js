import Product from '../models/ProductModel.js';

export const getAllProducts = async (request, response) => {
    try {
        const { category, search } = request.query;

        let filter = { isAvailable: true };

        if (category && category !== 'all') {
            filter.category = category;
        }

        if (search) {
            filter.name = { $regex: search, $options: 'i' };
        }

        const products = await Product.find(filter).sort({ createdAt: -1 });
        response.status(200).json(products);

    } catch (error) {
        response.status(500).json({ message: 'Something went wrong' });
    }
};

export const getMyProducts = async (request, response) => {
    try {
        const products = await Product.find({ farmerId: request.userId }).sort({ createdAt: -1 });
        response.status(200).json(products);
    } catch (error) {
        response.status(500).json({ message: 'Something went wrong' });
    }
};

export const addProduct = async (request, response) => {
    try {
        const { name, description, price, quantity, unit, category } = request.body;

        if (!name || !description || !price || !quantity || !unit || !category) {
            return response.status(400).json({ message: 'All fields are required' });
        }

        const image = request.file ? '/uploads/' + request.file.filename : '';

        const product = await Product.create({
            name,
            description,
            price: Number(price),
            quantity: Number(quantity),
            unit,
            category,
            image,
            farmerId: request.userId,
            farmerName: request.userName
        });

        response.status(201).json({ message: 'Product added successfully', product });

    } catch (error) {
        response.status(500).json({ message: 'Something went wrong' });
    }
};

export const updateProduct = async (request, response) => {
    try {
        const product = await Product.findById(request.params.id);

        if (!product) {
            return response.status(404).json({ message: 'Product not found' });
        }

        if (product.farmerId.toString() !== request.userId) {
            return response.status(403).json({ message: 'You can only update your own products' });
        }

        const { name, description, price, quantity, unit, category, isAvailable } = request.body;

        product.name = name || product.name;
        product.description = description || product.description;
        product.price = price ? Number(price) : product.price;
        product.quantity = quantity ? Number(quantity) : product.quantity;
        product.unit = unit || product.unit;
        product.category = category || product.category;
        product.isAvailable = isAvailable !== undefined ? isAvailable : product.isAvailable;

        if (request.file) {
            product.image = '/uploads/' + request.file.filename;
        }

        await product.save();
        response.status(200).json({ message: 'Product updated successfully', product });

    } catch (error) {
        response.status(500).json({ message: 'Something went wrong' });
    }
};

export const deleteProduct = async (request, response) => {
    try {
        const product = await Product.findById(request.params.id);

        if (!product) {
            return response.status(404).json({ message: 'Product not found' });
        }

        if (product.farmerId.toString() !== request.userId) {
            return response.status(403).json({ message: 'You can only delete your own products' });
        }

        await product.deleteOne();
        response.status(200).json({ message: 'Product deleted successfully' });

    } catch (error) {
        response.status(500).json({ message: 'Something went wrong' });
    }
};
