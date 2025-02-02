import { useState } from 'react';
import { deleteTrabajador } from 'api/trabajador/trabajadorApi';

const useDeleteTrabajador = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const removeTrabajador = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const response = await deleteTrabajador(id);
      setData(response);
    } catch (err) {
      setError(err.response?.data || 'Error al eliminar el trabajador'); // Asegúrate de propagar el error correctamente
      throw err; // Lanza el error para que pueda ser manejado por el llamador
    } finally {
      setLoading(false);
    }
  };

  return { removeTrabajador, loading, error, data };
};

export { useDeleteTrabajador };