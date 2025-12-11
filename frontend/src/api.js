import axios from 'axios';
import { API_BASE_URL } from './config';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Traffic API calls
export const getTrafficFlow = async () => {
  try {
    const response = await api.get('/traffic/flow');
    return response.data;
  } catch (error) {
    console.error('Error fetching traffic flow:', error);
    throw error;
  }
};

export const getTrafficIncidents = async () => {
  try {
    const response = await api.get('/traffic/incidents');
    return response.data;
  } catch (error) {
    console.error('Error fetching traffic incidents:', error);
    throw error;
  }
};

export const getTrafficStats = async () => {
  try {
    const response = await api.get('/traffic/stats');
    return response.data;
  } catch (error) {
    console.error('Error fetching traffic stats:', error);
    throw error;
  }
};

// Prediction API call
export const predictCongestion = async (road, vehicles) => {
  try {
    const response = await api.post('/predict', {
      road,
      vehicles: parseInt(vehicles),
    });
    return response.data;
  } catch (error) {
    console.error('Error predicting congestion:', error);
    throw error;
  }
};

export const getModelInfo = async () => {
  try {
    const response = await api.get('/model-info');
    return response.data;
  } catch (error) {
    console.error('Error fetching model info:', error);
    throw error;
  }
};

export default api;