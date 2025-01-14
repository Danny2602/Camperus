import { useState, useEffect, useCallback } from "react";
import { getTrabajador, getTrabajadorId } from "api/trabajador/trabajadorApi"; // Importa la función getTrabajador
import { getGrupoByTrabajadorId } from "api/trabajador/TrabajadorApiDif";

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

const useFetchTrabajadorId = (trabajadorId) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTrabajador = useCallback(async () => {
    setLoading(true);
    try {
      const result = await getTrabajadorId(trabajadorId);
      setData(result);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [trabajadorId]);

  useEffect(() => {
    if (trabajadorId) {
      fetchTrabajador();
    }
  }, [trabajadorId, fetchTrabajador]);

  return { data, loading, error, fetchTrabajador };
};

const useFetchTrabajadorGrupoId = (trabajadorId) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTrabajadorGrupo = useCallback(async () => {
    setLoading(true);
    try {
      const result = await getGrupoByTrabajadorId(trabajadorId);
      setData(result);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [trabajadorId]);

  useEffect(() => {
    if (trabajadorId) {
      fetchTrabajadorGrupo();
    }
  }, [trabajadorId, fetchTrabajadorGrupo]);

  return { data, loading, error, fetchTrabajadorGrupo };
};

export { useFetchTrabajador, useFetchTrabajadorId, useFetchTrabajadorGrupoId };