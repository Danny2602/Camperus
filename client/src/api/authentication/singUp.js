import axios from 'axios';
import API_BASE_URL from 'api/conf';
const API_URL = API_BASE_URL + 'padre/'; // Asegúrate de que esta URL sea correcta

export const signUp_service = async (padreData) => {
    try {
        const response = await axios.post(API_URL, padreData);
        return response.data; // Retorna la respuesta de la API
    } catch (error) {
        throw error.response.data; // Lanza el error si hay uno
    }
};
