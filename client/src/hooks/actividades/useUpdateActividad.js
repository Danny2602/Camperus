import { useState } from 'react';
import { updateActividad as updateActividadApi } from 'api/actividad/actividadApi';

const useUpdateActividad = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const updateActividad = async (id, actividadData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await updateActividadApi(id, actividadData); // Llama a la función importada
            setLoading(false);
            return response;
        } catch (err) {
            setLoading(false);
            setError(err);
            throw err;
        }
    };

    return { updateActividad, loading, error };
};

export { useUpdateActividad };