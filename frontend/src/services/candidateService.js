import api from './api';

export const getCandidates = () => api.get('/candidates');
export const vote = (candidateId) => 
  api.post(`/vote?candidateId=${candidateId}`);
export const getResults = () => api.get('/candidates/results');

// Admin
export const addCandidate = (data) => api.post('/candidates', data);
export const deleteCandidate = (id) => api.delete(`/candidates/${id}`);