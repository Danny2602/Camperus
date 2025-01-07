import axios from 'axios';
import API_BASE_URL from 'api/conf';
const API_URL = API_BASE_URL + 'campista/'; 

// Función para realizar una solicitud GET
const getCampistas = async () => {
    try {
        const response = await axios.get(API_URL); // Llama al endpoint con método GET
        return response.data; // Devuelve la lista de campistas
    } catch (error) {
        console.error('Error al obtener los campistas:', error);
        throw error.response?.data || 'Error al obtener los campistas'; // Manejo de errores
    }
};
const getByCampistaId = async (campistaId) => {
    try {
        const response = await axios.get(API_URL + `${campistaId}/`); // Llama al endpoint con método GET
        return response.data; // Devuelve la lista de campistas
    } catch (error) {
        console.error('Error al obtener el campistas:', error);
        throw error.response?.data || 'Error al obtener los campistas'; // Manejo de errores
    }
};
// Función para realizar una solicitud GET
const getCampistasId = async (padreId) => {
    try {
        const response = await axios.get(API_URL + `padre/${padreId}/`); // Llama al endpoint con método GET
        return response.data; // Devuelve la lista de campistas
    } catch (error) {
        console.error('Error al obtener los campistas:', error);
        throw error.response?.data || 'Error al obtener los campistas'; // Manejo de errores
    }
};
const getCampistasGrupoId = async (grupoId) => {
    try {
        const response = await axios.get(API_URL + `grupo/${grupoId}/`); // Llama al endpoint con método GET
        return response.data; // Devuelve la lista de campistas
    } catch (error) {
        console.error('Error al obtener los campistas:', error);
        throw error.response?.data || 'Error al obtener los campistas'; // Manejo de errores
    }
};
// Función para realizar una solicitud POST
const postCampista = async (CampistaData) => {
    try {
        const response = await axios.post(API_URL, CampistaData, {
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
// Función para realizar una solicitud PUT
const updateCampista = async (id, campistaData) => {
    try {
        const response = await axios.put(`${API_URL}${id}/`, campistaData); // Llama al endpoint con método PUT
        return response.data; // Devuelve la respuesta del servidor
    } catch (error) {
        console.error('Error al actualizar el campista:', error);
        throw error.response?.data || 'Error al actualizar el campista'; // Manejo de errores
    }
};

// Función para realizar una solicitud PUT para actualizar el grupo de varios campistas

// Función para realizar una solicitud DELETE
const deleteCampista = async (id) => {
    try {
        const response = await axios.delete(`${API_URL}${id}/`); // Llama al endpoint con método DELETE
        return response.data; // Devuelve la respuesta del servidor
    } catch (error) {
        console.error('Error al eliminar el campista:', error);
        throw error.response?.data || 'Error al eliminar el campista'; // Manejo de errores
    }
};

// Exportamos las funciones para usarlas en otros componentes
export {
    getCampistas,
    getCampistasId,
    postCampista,
    updateCampista,
    deleteCampista,
    getCampistasGrupoId,
    getByCampistaId,
};