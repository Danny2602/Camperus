import axiosInstance from 'api/authentication/axiosInstance';
import API_BASE_URL from 'api/conf';

const API_URL = API_BASE_URL + 'grupo/';

// Función para realizar una solicitud GET
const getGrupos = async () => {
    try {
        const response = await axiosInstance.get(API_URL); // Llama al endpoint con método GET
        return response.data; // Devuelve la lista de grupos
    } catch (error) {
        console.error('Error al obtener los grupos:', error);
        throw error.response?.data || 'Error al obtener los grupos'; // Manejo de errores
    }
};

const getGrupoId = async (id) => {
    try {
        const response = await axiosInstance.get(`${API_URL}${id}/`); // Llama al endpoint con método GET por ID
        return response.data; // Devuelve el grupo
    } catch (error) {
        console.error('Error al obtener el grupo:', error);
        throw error.response?.data || 'Error al obtener el grupo'; // Manejo de errores
    }
};

const postGrupo = async (nombre, descripcion) => {
    try {
        const response = await axiosInstance.post(API_URL, { nombre, descripcion }); // Llama al endpoint con método POST
        return response.data; // Devuelve el grupo creado
    } catch (error) {
        console.error('Error al insertar el grupo:', error);
        throw error.response?.data || 'Error al insertar el grupo'; // Manejo de errores
    }
};

const updateGrupo = async (id, grupoData) => {
    try {
        const response = await axiosInstance.put(`${API_URL}${id}/`, grupoData); // Llama al endpoint con método PUT
        return response.data; // Devuelve la respuesta del servidor
    } catch (error) {
        console.error('Error al actualizar el grupo:', error);
        throw error.response?.data || 'Error al actualizar el grupo'; // Manejo de errores
    }
};

const deleteGrupo = async (id) => {
    try {
        const response = await axiosInstance.delete(`${API_URL}${id}/`); // Llama al endpoint con método DELETE
        return response.data; // Devuelve la respuesta del servidor
    } catch (error) {
        console.error('Error al eliminar el grupo:', error);
        throw error.response?.data || 'Error al eliminar el grupo'; // Manejo de errores
    }
};

export { getGrupos, postGrupo, deleteGrupo, getGrupoId, updateGrupo };