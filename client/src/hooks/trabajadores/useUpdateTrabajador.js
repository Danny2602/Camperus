import { useState } from 'react';
import { updateTrabajador as updateTrabajadorApi } from 'api/trabajador/trabajadorApi';

const useUpdateTrabajador = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const updateTrabajador = async (id, trabajadorData) => {
    setLoading(true);
    try {
        const response = await updateTrabajadorApi(id, trabajadorData);
        setLoading(false);
        return response;
    } catch (err) {
        setError(err);
        setLoading(false);
        throw err;
    }
};

  return { updateTrabajador, loading, error };
};

export { useUpdateTrabajador };