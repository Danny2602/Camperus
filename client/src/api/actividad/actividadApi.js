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
export {getActividadesGrupoId}
