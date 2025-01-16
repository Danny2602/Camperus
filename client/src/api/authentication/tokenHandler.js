import { refreshToken_service } from 'api/authentication/refreshToken';

// Obtener el token de autenticación desde localStorage
export const getAuthToken = () => localStorage.getItem('access_token');
export const getRefreshToken = () => localStorage.getItem('refresh_token');

export const setAuthToken = (token) => localStorage.setItem('access_token', token);

export const handleTokenRefresh = async () => {
    const refreshToken = getRefreshToken();
    if (refreshToken) {
        try {
            const data = await refreshToken_service(refreshToken);
            setAuthToken(data.access);
            return data.access;
        } catch (error) {
            console.error('Error al refrescar el token:', error);
            throw error;
        }
    } else {
        throw new Error('No refresh token available');
    }
};