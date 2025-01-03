import { useState } from 'react';
import { deleteActividad as deleteActividadApi } from 'api/actividad/actividadApi';

const useDeleteActividad = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const deleteActividad = async (id) => {
        setLoading(true);
        setError(null);
        try {
            const response = await deleteActividadApi(id); // Llama a la función importada
            setLoading(false);
            return response;
        } catch (err) {
            setLoading(false);
            setError(err);
            throw err;
        }
    };

    return { deleteActividad, loading, error };
};

export { useDeleteActividad };