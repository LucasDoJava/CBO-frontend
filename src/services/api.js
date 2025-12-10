import axios from 'axios';

// Configure a URL base do seu backend Flask
// Em desenvolvimento, use o proxy configurado ou a URL direta
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const searchCBO = async (query) => {
  try {
    const response = await api.get('/cbo/search', {
      params: { q: query }
    });
    return response.data;
  } catch (error) {
    console.error('Erro na API:', error);
    throw error;
  }
};

export const getCboDetails = async (codigo) => {
  try {
    const response = await api.get(`/cbo/${codigo}`);
    return response.data;
  } catch (error) {
    console.error('Erro na API:', error);
    throw error;
  }
};

export default api;