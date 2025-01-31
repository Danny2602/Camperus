import axiosInstance from 'api/authentication/axiosInstance';
import API_BASE_URL from 'api/conf';

const API_URL = API_BASE_URL + 'padre/';

const verifyPassword = async (user_id, password) => {
    try {
        const response = await axiosInstance.post(`${API_URL}verify-password/`, { user_id, password });
        return response.data; // Devuelve los datos de la respuesta
    } catch (error) {
        throw error.response?.data || 'Error al verificar la contraseña'; // Manejo de errores
    }
};
const updatePassword = async (user_id, new_password) => {
    try {
        const response = await axiosInstance.put(`${API_URL}verify-password/${user_id}/`, { new_password });
        return response.data;
    } catch (error) {
        throw error.response?.data || 'Error al actualizar la contraseña';
    }
};

const getPadres = async (page = 1, pageSize = 7, filters = []) => {
    try {
        const response = await axiosInstance.get(API_URL, {
            params: {
                page: page,
                page_size: pageSize,
                filters: JSON.stringify(filters) // Enviar filtros como cadena JSON
            }
        }); // Llama al endpoint con método GET y parámetros de paginación y filtros

        return response.data; // Devuelve la lista de padres
    } catch (error) {
        throw error.response?.data || 'Error al obtener los padres'; // Manejo de errores
    }
};

const getPadreId = async (padreId) => {
    try {
        const response = await axiosInstance.get(API_URL + `${padreId}/`); // Llama al endpoint con método GET
        return response.data; // Devuelve el padre
    } catch (error) {
        console.error('Error al obtener el padre:', error);
        throw error.response?.data || 'Error al obtener el padre'; // Manejo de errores
    }
};

// Función para realizar una solicitud POST
const postPadres = async (PadreData) => {
    try {
        const response = await axiosInstance.post(API_URL, PadreData); // Llama al endpoint con método POST
        return response.data; // Devuelve la respuesta del servidor
    } catch (error) {
        console.error('Error al agregar un padre:', error);
        throw error.response?.data || 'Error al agregar un padre'; // Manejo de errores
    }
};

const updatePadre = async (id, PadreData) => {
    try {
        const response = await axiosInstance.put(`${API_URL}${id}/`, PadreData); // Llama al endpoint con método PUT
        return response.data; // Devuelve la respuesta del servidor
    } catch (error) {
        throw error.response.data; // Manejo de errores
    }
};

// Función para realizar una solicitud DELETE
const deletePadre = async (id) => {
    try {
        const response = await axiosInstance.delete(`${API_URL}${id}/`); // Llama al endpoint con método DELETE
        return response.data; // Devuelve la respuesta del servidor
    } catch (error) {
        console.error('Error al eliminar el padre:', error);
        throw error.response?.data || 'Error al eliminar el padre'; // Manejo de errores
    }
};

export { getPadres, postPadres, updatePadre, deletePadre, getPadreId, verifyPassword,updatePassword};