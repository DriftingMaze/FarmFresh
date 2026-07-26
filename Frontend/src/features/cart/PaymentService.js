import axios from 'axios';

export function createOrder(items) {
    const token = localStorage.getItem('token');
    return axios.post('/payment/create-order', { items }, {
        headers: { Authorization: 'Bearer ' + token }
    });
}

export function verifyPayment(data) {
    const token = localStorage.getItem('token');
    return axios.post('/payment/verify', data, {
        headers: { Authorization: 'Bearer ' + token }
    });
}
