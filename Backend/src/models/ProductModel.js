import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    unit: {
        type: String,
        enum: ['kg', 'g', 'litre', 'piece', 'dozen', 'bunch'],
        required: true
    },
    category: {
        type: String,
        enum: ['vegetables', 'fruits', 'dairy', 'grains', 'herbs', 'other'],
        required: true
    },
    image: {
        type: String,
        default: ''
    },
    farmerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    farmerName: {
        type: String,
        required: true
    },
    isAvailable: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);

export default Product;
