import axios from 'axios';

export function fetchMyOrders() {
    const token = localStorage.getItem('token');
    return axios.get('/orders/my-orders', {
        headers: { Authorization: 'Bearer ' + token }
    });
}

export function fetchFarmerEarnings() {
    const token = localStorage.getItem('token');
    return axios.get('/orders/earnings', {
        headers: { Authorization: 'Bearer ' + token }
    });
}
