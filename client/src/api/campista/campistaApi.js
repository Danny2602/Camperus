import axios from 'axios';
import API_BASE_URL from 'api/conf';
const API_URL = API_BASE_URL + 'campista/'; // Asegúrate de que esta URL sea correcta


// Función para realizar una solicitud GET
export const getCampistas = async () => {
    try {
        const response = await axios.get(API_URL); // Llama al endpoint con método GET
        return response.data; // Devuelve la lista de campistas
    } catch (error) {
        console.error('Error al obtener los campistas:', error);
        throw error.response?.data || 'Error al obtener los campistas'; // Manejo de errores
    }
};

// Función para realizar una solicitud POST
export const postCampista = async (CampistaData) => {
    try {
        const response = await axios.post(API_URL, CampistaData); // Llama al endpoint con método POST
        return response.data; // Devuelve la respuesta del servidor
    } catch (error) {
        console.error('Error al agregar un campista:', error);
        throw error.response?.data || 'Error al agregar un campista'; // Manejo de errores
    }
};
