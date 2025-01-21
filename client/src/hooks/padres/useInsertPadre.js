import { useState } from "react";
import { postPadres } from "api/padre/padreApi";

const useInsertPadre = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const insertPadre = async (padreData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await postPadres(padreData);
      setLoading(false);
      return response;
    } catch (err) {
      setLoading(false);
      setError(err);
      throw err;
    }
  };

  return { insertPadre, loading, error };
};

export { useInsertPadre };