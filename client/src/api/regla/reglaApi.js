import axiosInstance from 'api/authentication/axiosInstance';
import API_BASE_URL from 'api/conf';

const API_URL = API_BASE_URL + 'regla/';

const getReglas = async () => {
    try {
        const response = await axiosInstance.get(API_URL); // Llama al endpoint con método GET
        return response.data; // Devuelve la lista de reglas
    } catch (error) {
        console.error('Error al obtener las reglas:', error);
        throw error.response?.data || 'Error al obtener las reglas'; // Manejo de errores
    }
};

const postRegla = async (reglaData) => {
    try {
        const response = await axiosInstance.post(API_URL, reglaData); // Llama al endpoint con método POST
        return response.data; // Devuelve la respuesta de la creación
    } catch (error) {
        console.error('Error al crear la regla:', error);
        throw error.response?.data || 'Error al crear la regla'; // Manejo de errores
    }
};

const deleteRegla = async (id) => {
    try {
        const response = await axiosInstance.delete(`${API_URL}${id}/`); // Llama al endpoint con método DELETE
        return response.data; // Devuelve la respuesta del servidor
    } catch (error) {
        console.error('Error al eliminar la regla:', error);
        throw error.response?.data || 'Error al eliminar la regla'; // Manejo de errores
    }
};

const updateRegla = async (id, reglaData) => {
    try {
        const response = await axiosInstance.put(`${API_URL}${id}/`, reglaData); // Llama al endpoint con método PUT
        return response.data; // Devuelve la respuesta de la actualización
    } catch (error) {
        console.error('Error al actualizar la regla:', error);
        throw error.response?.data || 'Error al actualizar la regla'; // Manejo de errores
    }
};

export { postRegla, getReglas, deleteRegla, updateRegla };