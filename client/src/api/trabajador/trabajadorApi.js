import axiosInstance from 'api/authentication/axiosInstance';
import API_BASE_URL from 'api/conf';


const API_URL = API_BASE_URL + 'trabajador/';

const getTrabajador = async (page = 1, pageSize = 7, filters = []) => {
    try {
        const response = await axiosInstance.get(API_URL, {
            params: {
                page: page,
                page_size: pageSize,
                filters: JSON.stringify(filters) // Enviar filtros como cadena JSON
            }
        }); // Llama al endpoint con método GET y parámetros de paginación y filtros

        return response.data; // Devuelve la lista de trabajadores
    } catch (error) {
        console.error('Error al obtener los trabajadores:', error);
        throw error.response?.data || 'Error al obtener los trabajadores'; // Manejo de errores
    }
};

const getTrabajadorId = async (trabajadorId) => {
    try {
        const response = await axiosInstance.get(API_URL + `${trabajadorId}/`); // Llama al endpoint con método GET
        return response.data; // Devuelve la lista de campistas
    } catch (error) {
        console.error('Error al obtener el trabajador:', error);
        throw error.response?.data || 'Error al obtener el trabajador'; // Manejo de errores
    }
};

const postTrabajador = async (trabajadorData) => {
    try {
        const response = await axiosInstance.post(API_URL, trabajadorData); // Llama al endpoint con método POST
        return response.data; // Devuelve la respuesta de la creación
    } catch (error) {
        console.error('Error al crear el trabajador:', error);
        throw error.response?.data || 'Error al crear el trabajador'; // Manejo de errores
    }
};

const updateTrabajador = async (id, trabajadorData) => {
    try {
        const response = await axiosInstance.put(`${API_URL}${id}/`, trabajadorData); // Llama al endpoint con método PUT
        return response.data; // Devuelve la respuesta de la actualización
    } catch (error) {
        console.error('Error al actualizar el trabajador:', error);
        throw error.response?.data || 'Error al actualizar el trabajador'; // Manejo de errores
    }
};

const deleteTrabajador = async (id) => {
    try {
        const response = await axiosInstance.delete(`${API_URL}${id}/`); // Llama al endpoint con método DELETE
        return response.data; // Devuelve la respuesta de la eliminación
    } catch (error) {
        console.error('Error al eliminar el trabajador:', error);
        throw error.response?.data || 'Error al eliminar el trabajador'; // Manejo de errores
    }
};

export { postTrabajador, getTrabajador, deleteTrabajador, updateTrabajador, getTrabajadorId };