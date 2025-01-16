import axios from 'axios';
import API_BASE_URL from 'api/conf';
const API_URL = API_BASE_URL + 'token/refresh/';  // Asegúrate de que la URL es correcta

export const refreshToken_service = async (refreshToken) => {
    try {
        const response = await axios.post(API_URL, {
            refresh: refreshToken,
        });
        return response.data; // Devuelve los nuevos tokens
    } catch (error) {
        throw error; // Lanza el error para manejarlo más adelante
    }
};