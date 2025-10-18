import axios from 'axios';

// Creamos una instancia de Axios con la configuración base
const apiClient = axios.create({
  baseURL: 'http://localhost:3001', // La URL de nuestro backend
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;