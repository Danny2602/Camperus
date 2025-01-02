import { useState } from 'react';
import { updateCampistaGroup } from 'api/campista/campistaApiDif'; 

const useUpdateGroupCampista = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const updateGroupCampista = async (campistaIds, grupoId) => {
        setLoading(true);
        setError(null);
        setSuccess(false);
        try {
            const response = await updateCampistaGroup(campistaIds, grupoId);
            setSuccess(true);
            return response;
        } catch (err) {
            setError(err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return {
        updateGroupCampista,
        loading,
        error,
        success,
    };
};

export { useUpdateGroupCampista };