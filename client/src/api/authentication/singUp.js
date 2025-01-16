import axios from 'axios';
import API_BASE_URL from 'api/conf';

const API_URL = `${API_BASE_URL}user/`;  // Asegúrate de que esta URL sea correcta

export const signUp_service = async (userData) => {
    try {
        const response = await axios.post(API_URL, userData, {
            headers: {
                'Content-Type': 'application/json',
                // No incluir encabezados de autorización aquí
            }
        });
        return response.data; // Retorna la respuesta de la API
    } catch (error) {
        throw error.response.data; // Lanza el error si hay uno
    }
};