import axios from 'axios';

const instance = axios.create({
    // Pointing to your Backend URL
    baseURL: 'http://localhost:8080',
    withCredentials: true
});

export default instance;