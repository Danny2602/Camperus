import { useState } from "react";
import { postRegla } from "api/regla/reglaApi"; // Importa la función postRegla

const useInsertRegla = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const insertRegla = async (reglaData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await postRegla(reglaData); // Utiliza la función postRegla para hacer la petición
      setData(response);
      setLoading(false);
      return response;
    } catch (err) {
      setLoading(false);
      setError(err);
      throw err;
    }
  };

  return { insertRegla, loading, error, data };
};

export { useInsertRegla };