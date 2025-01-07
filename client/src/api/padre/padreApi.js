import axios from 'axios';
import API_BASE_URL from 'api/conf';
const API_URL = API_BASE_URL + 'padre/';
// Función para realizar una solicitud GET
const getPadres = async () => {
    try {
        const response = await axios.get(API_URL); // Llama al endpoint con método GET
        return response.data; // Devuelve la lista de campistas
    } catch (error) {
        console.error('Error al obtener los campistas:', error);
        throw error.response?.data || 'Error al obtener los campistas'; // Manejo de errores
    }
};

const getPadreId = async (padreId) => {
    try {
        const response = await axios.get(API_URL + `${padreId}/`); // Llama al endpoint con método GET
        return response.data; // Devuelve la lista de campistas
    } catch (error) {
        console.error('Error al obtener los padres:', error);
        throw error.response?.data || 'Error al obtener los padres'; // Manejo de errores
    }
};
// Función para realizar una solicitud POST
const postPadres = async (PadreData) => {
    try {
        const response = await axios.post(API_URL, PadreData); // Llama al endpoint con método POST
        return response.data; // Devuelve la respuesta del servidor
    } catch (error) {
        console.error('Error al agregar un Padre:', error);
        throw error.response?.data || 'Error al agregar un padre'; // Manejo de errores
    }
};
const updatePadre = async (id, PadreData) => {
    try {
        const response = await axios.put(`${API_URL}${id}/`, PadreData); // Llama al endpoint con método PUT
        return response.data; // Devuelve la respuesta del servidor
    } catch (error) {
        console.error('Error al actualizar el campista:', error);
        throw error.response?.data || 'Error al actualizar el campista'; // Manejo de errores
    }
};
// Función para realizar una solicitud DELETE
const deletePadre = async (id) => {
    try {
        const response = await axios.delete(`${API_URL}${id}/`); // Llama al endpoint con método DELETE
        return response.data; // Devuelve la respuesta del servidor
    } catch (error) {
        console.error('Error al eliminar el Padre:', error);
        throw error.response?.data || 'Error al eliminar el Padre'; // Manejo de errores
    }
};


export { getPadres, postPadres, updatePadre, deletePadre,getPadreId }
