import { useState } from "react";
import { postNotificacion } from "api/Notificacion/notificacionApi";

const useInsertNotificaciones = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const insertNewNotificacion = async (notificacionData) => {
    setLoading(true);
    try {
      const response = await postNotificacion(notificacionData);
      setLoading(false);
      return response;
    } catch (err) {
      setError(err);
      setLoading(false);
      throw err;
    }
  };

  return { insertNewNotificacion, loading, error };
};

export { useInsertNotificaciones };