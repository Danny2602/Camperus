import axios from 'axios';
import API_BASE_URL from 'api/conf';
const API_URL = API_BASE_URL + 'actividad/';

const getActividadesGrupoId = async (grupoId) => {
    try {
        const response = await axios.get(API_URL + `grupo/${grupoId}/`); // Llama al endpoint con método GET
        return response.data; // Devuelve la lista de campistas
    } catch (error) {
        console.error('Error al obtener los campistas:', error);
        throw error.response?.data || 'Error al obtener los campistas'; // Manejo de errores
    }
};
const postActividad = async (actividadData) => {
    try {
        const response = await axios.post(API_URL, actividadData); // Llama al endpoint con método POST
        return response.data; // Devuelve la respuesta de la creación
    } catch (error) {
        console.error('Error al crear la actividad:', error);
        throw error.response?.data || 'Error al crear la actividad'; // Manejo de errores
    }
};
const updateActividad = async (id, actividadData) => {
    try {
        const response = await axios.put(`${API_URL}${id}/`, actividadData); // Llama al endpoint con método PUT
        return response.data; // Devuelve la respuesta de la actualización
    } catch (error) {
        console.error('Error al actualizar la actividad:', error);
        throw error.response?.data || 'Error al actualizar la actividad'; // Manejo de errores
    }
};
const deleteActividad = async (id) => {
    try {
        const response = await axios.delete(`${API_URL}${id}/`); // Llama al endpoint con método DELETE
        return response.data; // Devuelve la respuesta de la eliminación
    } catch (error) {
        console.error('Error al eliminar la actividad:', error);
        throw error.response?.data || 'Error al eliminar la actividad'; // Manejo de errores
    }
};

export {getActividadesGrupoId,postActividad,updateActividad,deleteActividad}
