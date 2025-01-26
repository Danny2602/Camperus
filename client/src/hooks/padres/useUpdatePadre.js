import { useState } from "react";
import { updatePadre } from "api/padre/padreApi";

const useUpdatePadre = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const updatePadreData = async (id, padreData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await updatePadre(id, padreData);
      setLoading(false);
      return response;
    } catch (err) {
      setLoading(false);
      setError(err.response?.data || 'Error al actualizar el padre');
      throw err;
    }
  };

  return { updatePadreData, loading, error };
};

export { useUpdatePadre };