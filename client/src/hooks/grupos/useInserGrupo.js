import { useState } from "react";
import { postGrupo } from "api/grupo/grupoApi";

const useInsertGrupo = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const insertNewGrupo = async (nombre, descripcion) => {
    setLoading(true);
    try {
      const response = await postGrupo(nombre, descripcion);
      setLoading(false);
      return response;
    } catch (err) {
      setError(err);
      setLoading(false);
      throw err;
    }
  };

  return { insertNewGrupo, loading, error };
};

export {useInsertGrupo};