import { useState } from 'react';
import { postActividad } from 'api/actividad/actividadApi';

const useInsertActividad = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const insertActividad = async (actividadData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await postActividad(actividadData);
            setLoading(false);
            return response;
        } catch (err) {
            setLoading(false);
            setError(err);
            throw err;
        }
    };

    return { insertActividad, loading, error };
};

export { useInsertActividad };