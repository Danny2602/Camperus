import { useState } from "react";
import { deleteRegla } from "api/regla/reglaApi";

const useDeleteRegla = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const deleteExistingRegla = async (id) => {
    setLoading(true);
    try {
      const response = await deleteRegla(id);
      setLoading(false);
      return response;
    } catch (err) {
      setError(err);
      setLoading(false);
      throw err;
    }
  };

  return { deleteExistingRegla, loading, error };
};

export { useDeleteRegla };