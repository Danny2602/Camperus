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
const getNotificacionesByEmail = async (notificacionesEmail) => {
    try {
        const response = await axiosInstance.get(API_URL + `${notificacionesEmail}/`); // Llama al endpoint con método GET
        return response.data; // Devuelve la lista de campistas
    } catch (error) {
        console.error('Error al obtener el Notificaciones:', error);
        throw error.response?.data || 'Error al obtener el Notificaciones'; // Manejo de errores
    }
};
const getNotificacionesById = async (notificacionesId) => {
    try {
        const response = await axiosInstance.get(API_URL + `enviado/${notificacionesId}/`); // Llama al endpoint con método GET
        return response.data; // Devuelve la lista de campistas
    } catch (error) {
        console.error('Error al obtener el Notificaciones:', error);
        throw error.response?.data || 'Error al obtener el Notificaciones'; // Manejo de errores
    }
};

export { postNotificacion,getNotificacionesByEmail,getNotificacionesById };