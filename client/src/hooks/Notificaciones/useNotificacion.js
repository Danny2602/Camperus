import { useState, useEffect, useCallback } from "react";
import { getNotificacionesByEmail, getNotificacionesById } from "api/Notificacion/notificacionApi"; // Importa la función getNotificacionesByEmail

const useFetchNotificaciones = (email, date = null) => {
  const [notificaciones, setNotificaciones] = useState([]); // Estado para almacenar las notificaciones
  const [loading, setLoading] = useState(true); // Estado para manejar el estado de carga
  const [error, setError] = useState(null); // Estado para manejar errores
  const [cache, setCache] = useState({}); // Estado para manejar el caché

  // Función para obtener las notificaciones por email
  const fetchNotificaciones = useCallback(async () => {
    setLoading(true);
    const cacheKey = `${email}-${date || 'None'}`;
    if (cache[cacheKey]) {
      setNotificaciones(cache[cacheKey]);
      setLoading(false);
    } else {
      try {
        const data = await getNotificacionesByEmail(email, date); // Llama a la API para obtener las notificaciones
        setNotificaciones(data); // Actualiza el estado con las notificaciones obtenidas
        setCache((prevCache) => ({
          ...prevCache,
          [cacheKey]: data,
        }));
      } catch (error) {
        setError(error); // Maneja el error
      } finally {
        setLoading(false); // Finaliza la carga
      }
    }
  }, [email, date, cache]);

  // Efecto para cargar las notificaciones al montar el componente
  useEffect(() => {
    if (email) {
      fetchNotificaciones();
    }
  }, [email, date, fetchNotificaciones]);

  // Función para borrar el caché
  const clearCache = useCallback(() => {
    setCache({});
  }, []);

  // Retorna las notificaciones, el estado de carga, el error, la función para recargar las notificaciones y la función para borrar el caché
  return { notificaciones, loading, error, fetchNotificaciones, clearCache };
};
const useFetchNotificacionesId = (id, date = null) => {
  const [notificaciones, setNotificaciones] = useState([]); // Estado para almacenar las notificaciones
  const [loading, setLoading] = useState(true); // Estado para manejar el estado de carga
  const [error, setError] = useState(null); // Estado para manejar errores
  const [cache, setCache] = useState({}); // Estado para manejar el caché

  // Función para obtener las notificaciones por ID
  const fetchNotificacionesId = useCallback(async () => {
    setLoading(true);
    const cacheKey = `${id}-${date || 'None'}`;
    if (cache[cacheKey]) {
      setNotificaciones(cache[cacheKey]);
      setLoading(false);
    } else {
      try {
        const data = await getNotificacionesById(id, date); // Llama a la API para obtener las notificaciones
        setNotificaciones(data); // Actualiza el estado con las notificaciones obtenidas
        setCache((prevCache) => ({
          ...prevCache,
          [cacheKey]: data,
        }));
      } catch (error) {
        setError(error); // Maneja el error
      } finally {
        setLoading(false); // Finaliza la carga
      }
    }
  }, [id, date, cache]);

  // Efecto para cargar las notificaciones al montar el componente
  useEffect(() => {
    if (id) {
      fetchNotificacionesId();
    }
  }, [id, date, fetchNotificacionesId]);

  // Función para borrar el caché
  const clearCache = useCallback(() => {
    setCache({});
  }, []);

  // Retorna las notificaciones, el estado de carga, el error, la función para recargar las notificaciones y la función para borrar el caché
  return { notificaciones, loading, error, fetchNotificacionesId, clearCache };
};

export { useFetchNotificaciones, useFetchNotificacionesId };