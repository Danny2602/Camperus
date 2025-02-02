import axiosInstance from 'api/authentication/axiosInstance';
import API_BASE_URL from 'api/conf';

const API_URL = API_BASE_URL + 'campista/';

const getCampistas = async (page = 1, pageSize = 7, filters = []) => {
    try {
        const response = await axiosInstance.get(API_URL, {
            params: {
                page: page,
                page_size: pageSize,
                filters: JSON.stringify(filters) // Enviar filtros como cadena JSON
            }
        }); // Llama al endpoint con método GET y parámetros de paginación y filtros

        return response.data; // Devuelve la lista de campistas
    } catch (error) {
        console.error('Error al obtener los campistas:', error);
        throw error.response?.data || 'Error al obtener los campistas'; // Manejo de errores
    }
};

const getByCampistaId = async (campistaId) => {
    try {
        const response = await axiosInstance.get(API_URL + `${campistaId}/`); // Llama al endpoint con método GET
        return response.data; // Devuelve la lista de campistas
    } catch (error) {
        console.error('Error al obtener el campista:', error);
        throw error.response?.data || 'Error al obtener el campista'; // Manejo de errores
    }
};

const getCampistasId = async (padreId) => {
    try {
        const response = await axiosInstance.get(API_URL + `padre/${padreId}/`); // Llama al endpoint con método GET
        return response.data; // Devuelve la lista de campistas
    } catch (error) {
        console.error('Error al obtener los campistas:', error);
        throw error.response?.data || 'Error al obtener los campistas'; // Manejo de errores
    }
};

const getCampistasGrupoId = async (grupoId) => {
    try {
        const response = await axiosInstance.get(API_URL + `grupo/${grupoId}/`); // Llama al endpoint con método GET
        return response.data; // Devuelve la lista de campistas
    } catch (error) {
        console.error('Error al obtener los campistas:', error);
        throw error.response?.data || 'Error al obtener los campistas'; // Manejo de errores
    }
};

const postCampista = async (CampistaData) => {
    try {
        const response = await axiosInstance.post(API_URL, CampistaData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        }); // Llama al endpoint con método POST
        return response.data; // Devuelve la respuesta del servidor
    } catch (error) {
        console.error('Error al agregar un campista:', error);
        throw error.response?.data || 'Error al agregar un campista'; // Manejo de errores
    }
};

const updateCampista = async (id, campistaData) => {
    try {
        const response = await axiosInstance.put(`${API_URL}${id}/`, campistaData); // Llama al endpoint con método PUT
        return response.data; // Devuelve la respuesta del servidor
    } catch (error) {
        console.error('Error al actualizar el campista:', error);
        throw error.response?.data || 'Error al actualizar el campista'; // Manejo de errores
    }
};

const deleteCampista = async (id) => {
    try {
        const response = await axiosInstance.delete(`${API_URL}${id}/`); // Llama al endpoint con método DELETE
        return response.data; // Devuelve la respuesta del servidor
    } catch (error) {
        console.error('Error al eliminar el campista:', error);
        throw error.response?.data || 'Error al eliminar el campista'; // Manejo de errores
    }
};

export {
    getCampistas,
    getCampistasId,
    postCampista,
    updateCampista,
    deleteCampista,
    getCampistasGrupoId,
    getByCampistaId,
};