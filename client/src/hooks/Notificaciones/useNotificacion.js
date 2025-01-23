import { useState, useEffect, useCallback } from "react";
import { getNotificacionesByEmail, getNotificacionesById } from "api/Notificacion/notificacionApi"; // Importa la función getNotificacionesByEmail

const useFetchNotificaciones = (email) => {
  const [notificaciones, setNotificaciones] = useState([]); // Estado para almacenar las notificaciones
  const [loading, setLoading] = useState(true); // Estado para manejar el estado de carga
  const [error, setError] = useState(null); // Estado para manejar errores

  // Función para obtener las notificaciones por email
  const fetchNotificaciones = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getNotificacionesByEmail(email); // Llama a la API para obtener las notificaciones
      setNotificaciones(data); // Actualiza el estado con las notificaciones obtenidas
    } catch (error) {
      setError(error); // Maneja el error
    } finally {
      setLoading(false); // Finaliza la carga
    }
  }, [email]);

  // Efecto para cargar las notificaciones al montar el componente
  useEffect(() => {
    if (email) {
      fetchNotificaciones();
    }
  }, [email, fetchNotificaciones]);

  // Retorna las notificaciones, el estado de carga, el error y la función para recargar las notificaciones
  return { notificaciones, loading, error, fetchNotificaciones };
};

const useFetchNotificacionesId = (id) => {
  const [notificaciones, setNotificaciones] = useState([]); // Estado para almacenar las notificaciones
  const [loading, setLoading] = useState(true); // Estado para manejar el estado de carga
  const [error, setError] = useState(null); // Estado para manejar errores

  // Función para obtener las notificaciones por email
  const fetchNotificacionesId = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getNotificacionesById(id); // Llama a la API para obtener las notificaciones
      setNotificaciones(data); // Actualiza el estado con las notificaciones obtenidas
    } catch (error) {
      setError(error); // Maneja el error
    } finally {
      setLoading(false); // Finaliza la carga
    }
  }, [id]);

  // Efecto para cargar las notificaciones al montar el componente
  useEffect(() => {
    if (id) {
      fetchNotificacionesId();
    }
  }, [id, fetchNotificacionesId]);

  // Retorna las notificaciones, el estado de carga, el error y la función para recargar las notificaciones
  return { notificaciones, loading, error, fetchNotificacionesId };
};

export { useFetchNotificaciones, useFetchNotificacionesId };