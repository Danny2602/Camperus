import axiosInstance from 'api/authentication/axiosInstance';
import API_BASE_URL from 'api/conf';


const API_URL = API_BASE_URL + 'notificacion/';
const postNotificacion = async (NotificacionData) => {
    try {
        const response = await axiosInstance.post(API_URL, NotificacionData); // Llama al endpoint con método POST
        return response.data; // Devuelve la respuesta del servidor
    } catch (error) {
        console.error('Error al enviar una Notificacion:', error);
        throw error.response?.data || 'Error al enviar'; // Manejo de errores
    }
};
const getNotificacionesByEmail = async (notificacionesEmail, date = null) => {
    try {
        const response = await axiosInstance.get(API_URL + `${notificacionesEmail}/`, {
            params: {
                date: date || 'None'
            }
        }); // Llama al endpoint con método GET
        return response.data; // Devuelve la lista de notificaciones
    } catch (error) {
        console.error('Error al obtener las notificaciones:', error);
        throw error.response?.data || 'Error al obtener las notificaciones'; // Manejo de errores
    }
};
const getNotificacionesById = async (notificacionesId, date = null) => {
    try {
        const response = await axiosInstance.get(API_URL + `enviado/${notificacionesId}/`, {
            params: {
                date: date || 'None' 
            }
        }); // Llama al endpoint con método GET
        return response.data; // Devuelve la lista de notificaciones
    } catch (error) {
        console.error('Error al obtener las notificaciones:', error);
        throw error.response?.data || 'Error al obtener las notificaciones'; // Manejo de errores
    }
};

export { postNotificacion,getNotificacionesByEmail,getNotificacionesById };