import api from './api';

export const login = (email, password) => api.post('/user/login', { email, password });
export const register = (userData) => api.post('/user/register', userData);