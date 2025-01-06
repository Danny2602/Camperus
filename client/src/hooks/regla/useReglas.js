import { useState, useEffect, useCallback } from "react";
import { getReglas } from "api/regla/reglaApi"; // Importa la función getReglas

const useFetchReglas = () => {
  const [reglas, setReglas] = useState([]); // Estado para almacenar las reglas
  const [loading, setLoading] = useState(true); // Estado para manejar el estado de carga
  const [error, setError] = useState(null); // Estado para manejar errores

  // Función para obtener las reglas
  const fetchReglas = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getReglas(); // Llama a la API para obtener las reglas
      setReglas(data); // Actualiza el estado con las reglas obtenidas
    } catch (error) {
      setError(error); // Maneja el error
    } finally {
      setLoading(false); // Finaliza la carga
    }
  }, []);

  // Efecto para cargar las reglas al montar el componente
  useEffect(() => {
    fetchReglas();
  }, [fetchReglas]);

  // Retorna las reglas, el estado de carga, el error y la función para recargar las reglas
  return { reglas, loading, error, fetchReglas };
};

export {useFetchReglas};