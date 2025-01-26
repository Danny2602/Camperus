import { useState } from 'react';
import { verifyPassword, updatePassword } from 'api/trabajador/TrabajadorApiDif';

export const useVerifyPassword = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [data, setData] = useState(null);

    const verify = async (user_id, password) => {
        setLoading(true);
        setError(null);
        try {
            const response = await verifyPassword(user_id, password);
            setData(response);
        } catch (err) {
            setError(err);
            throw err; 
        } finally {
            setLoading(false);
        }
    };

    return { verify, data, error, loading };
};

export const useUpdatePassword = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [data, setData] = useState(null);

    const update = async (user_id, new_password) => {
        setLoading(true);
        setError(null);
        try {
            const response = await updatePassword(user_id, new_password);
            setData(response);
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    return { update, data, error, loading };
};