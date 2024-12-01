// src/api/signIn.js

import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/auth/';

export const signIn_service = async (email, password) => {
    try {
        const response = await axios.post(API_URL, {
            email,
            password,
        });
        return response.data; // Devuelve los datos de la respuesta
    } catch (error) {
        throw error; // Lanza el error para manejarlo más adelante
    }
};

