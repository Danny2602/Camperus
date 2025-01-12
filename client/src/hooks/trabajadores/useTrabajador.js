import { useState, useEffect, useCallback } from "react";
import { getTrabajador } from "api/trabajador/trabajadorApi"; // Importa la función getTrabajador

const useFetchTrabajador = () => {
  const [trabajadores, setTrabajadores] = useState([]); // Estado para almacenar los trabajadores
  const [loading, setLoading] = useState(true); // Estado para manejar el estado de carga
  const [error, setError] = useState(null); // Estado para manejar errores

  // Función para obtener los trabajadores
  const fetchTrabajador = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getTrabajador(); // Llama a la API para obtener los trabajadores
      setTrabajadores(data); // Actualiza el estado con los trabajadores obtenidos
    } catch (error) {
      setError(error); // Maneja el error
    } finally {
      setLoading(false); // Finaliza la carga
    }
  }, []);

  // Efecto para cargar los trabajadores al montar el componente
  useEffect(() => {
    fetchTrabajador();
  }, [fetchTrabajador]);

  // Retorna los trabajadores, el estado de carga, el error y la función para recargar los trabajadores
  return { trabajadores, loading, error, fetchTrabajador };
};

export { useFetchTrabajador };