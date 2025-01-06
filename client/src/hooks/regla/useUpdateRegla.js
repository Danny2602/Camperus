import { useState } from 'react';
import { updateRegla as updateReglaUse } from 'api/regla/reglaApi';

const useUpdateRegla = () => {
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

const updateRegla = async (id, reglaData) => {
    setLoading(true);
    try {
        const response = await updateReglaUse(id, reglaData);
        setLoading(false);
        return response;
    } catch (err) {
        setError(err);
        setLoading(false);
        throw err;
    }
    };

    return { updateRegla, loading, error };
};

export { useUpdateRegla };