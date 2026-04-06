import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Incidents
export const getIncidents = (params) => api.get('/incidents', { params });
export const getIncident = (id) => api.get(`/incidents/${id}`);
export const createIncident = (data) => api.post('/incidents', data);
export const updateIncident = (id, data) => api.patch(`/incidents/${id}`, data);

// Logs
export const uploadLog = (incidentId, file) => {
  const formData = new FormData();
  formData.append('incidentId', incidentId);
  formData.append('file', file);
  return api.post('/logs/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

// Analysis
export const analyzeIncident = (id) => api.post(`/analyze/${id}`);
export const recommendFix = (id) => api.post(`/recommend-fix/${id}`);
export const generateScript = (id) => api.post(`/generate-script/${id}`);
export const findSimilar = (id) => api.get(`/similar/${id}`);

// Chat
export const sendChat = (message, incidentId) =>
  api.post('/chat', { message, incidentId });

// Feedback
export const submitFeedback = (data) => api.post('/feedback', data);

// Stats
export const getStats = () => api.get('/stats');

export default api;
