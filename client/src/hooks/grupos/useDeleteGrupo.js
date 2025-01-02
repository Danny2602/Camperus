import { useState } from "react";
import { deleteGrupo } from "api/grupo/grupoApi";

const useDeleteGrupo = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const deleteExistingGrupo = async (id) => {
    setLoading(true);
    try {
      const response = await deleteGrupo(id);
      setLoading(false);
      return response;
    } catch (err) {
      setError(err);
      setLoading(false);
      throw err;
    }
  };

  return { deleteExistingGrupo, loading, error };
};

export {useDeleteGrupo};