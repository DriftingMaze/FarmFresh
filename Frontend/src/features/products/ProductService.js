import axios from 'axios';

export function fetchAllProducts(category, search) {
    return axios.get('/products', { params: { category, search } });
}

export function fetchMyProducts() {
    const token = localStorage.getItem('token');
    return axios.get('/products/my-products', {
        headers: { Authorization: 'Bearer ' + token }
    });
}

export function createProduct(formData) {
    const token = localStorage.getItem('token');
    return axios.post('/products', formData, {
        headers: { Authorization: 'Bearer ' + token }
    });
}

export function updateProduct(id, formData) {
    const token = localStorage.getItem('token');
    return axios.put('/products/' + id, formData, {
        headers: { Authorization: 'Bearer ' + token }
    });
}

export function deleteProduct(id) {
    const token = localStorage.getItem('token');
    return axios.delete('/products/' + id, {
        headers: { Authorization: 'Bearer ' + token }
    });
}
