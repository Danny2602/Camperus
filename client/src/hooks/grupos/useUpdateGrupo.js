import { useState } from 'react';
import { updateGrupo } from 'api/grupo/grupoApi';

const useUpdateGrupo = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const updateExistingGrupo = async (id, grupoData) => {
    setLoading(true);
    try {
      const response = await updateGrupo(id, grupoData);
      setLoading(false);
      return response;
    } catch (err) {
      setError(err);
      setLoading(false);
      throw err;
    }
  };

  return { updateExistingGrupo, loading, error };
};

export { useUpdateGrupo };