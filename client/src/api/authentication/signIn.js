// src/api/signIn.js

import axios from 'axios';
import API_BASE_URL from 'api/conf';
const API_URL = API_BASE_URL + 'auth/';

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

export const verifyEmail = async (email) => {
    try {
        const response = await axios.post(API_URL, {
            email,
            step: "1"
        });
        return response.data; // Devuelve los datos de la respuesta
    } catch (error) {
        throw error; // Lanza el error para manejarlo más adelante
    }
};

export const verifyPassword = async (user_id, password) => {
    try {
        const response = await axios.post(API_URL, {
            user_id,
            password,
            step: "2"
        });
        return response.data; // Devuelve los datos de la respuesta
    } catch (error) {
        throw error; // Lanza el error para manejarlo más adelante
    }
};
