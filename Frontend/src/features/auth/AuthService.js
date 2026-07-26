import axios from 'axios';

export function signupUser(data) {
    return axios.post('/auth/signup', data);
}

export function loginUser(data) {
    return axios.post('/auth/login', data);
}
