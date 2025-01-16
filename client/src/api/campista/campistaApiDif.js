import axiosInstance from 'api/authentication/axiosInstance';
import API_BASE_URL from 'api/conf';

const API_URL = API_BASE_URL + 'campistaGroup/'; // Asegúrate de que esta URL sea correcta

const updateCampistaGroup = async (campistaIds, grupoId) => {
    try {
        const response = await axiosInstance.put(`${API_URL}update-group/`, { campista_ids: campistaIds, grupo_id: grupoId }); // Llama al endpoint con método PUT
        return response.data; // Devuelve la respuesta del servidor
    } catch (error) {
        console.error('Error al actualizar el grupo de los campistas:', error);
        throw error.response?.data || 'Error al actualizar el grupo de los campistas'; // Manejo de errores
    }
};

export { updateCampistaGroup };