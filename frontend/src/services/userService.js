import api from './api';

export const getAllUsers = () => api.get('/user/all');
export const deleteUser = (id) => api.delete(`/user/delete/${id}`);