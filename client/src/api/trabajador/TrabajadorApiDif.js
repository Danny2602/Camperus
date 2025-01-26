import axiosInstance from 'api/authentication/axiosInstance';
import API_BASE_URL from 'api/conf';
const API_URL = API_BASE_URL + 'trabajador/';

const getGrupoByTrabajadorId = async (trabajadorId) => {
    try {
        const response = await axiosInstance.get(API_URL + `grupos/${trabajadorId}/`); // Llama al endpoint con método GET
        return response.data; // Devuelve la lista de campistas
    } catch (error) {
        console.error('Error al obtener los grupos: ', error);
        throw error.response?.data || 'Error al obtener los grupos'; // Manejo de errores
    }
};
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

export { getGrupoByTrabajadorId,verifyPassword,updatePassword };