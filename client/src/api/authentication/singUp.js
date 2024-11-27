import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/padre/'; // Asegúrate de que esta URL sea correcta

export const signUp_service = async (padreData) => {
    try {
        const response = await axios.post(API_URL, padreData);
        return response.data; // Retorna la respuesta de la API
    } catch (error) {
        throw error.response.data; // Lanza el error si hay uno
    }
};
