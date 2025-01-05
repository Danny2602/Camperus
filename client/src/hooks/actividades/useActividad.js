import { useState, useEffect, useCallback } from 'react'; // Importar useCallback
import {  getActividadesGrupoId } from 'api/actividad/actividadApi';

const useFetchActividadesGrupo = (grupoId) => {
    const [actividades, setActividades] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
  
    const fetchActividadesByGrupoId = useCallback(async (id) => {
      setLoading(true);
      try {
        const data = await getActividadesGrupoId(id);
        setActividades(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }, []);
  
    useEffect(() => {
      if (grupoId) {
        fetchActividadesByGrupoId(grupoId);
      }
    }, [grupoId, fetchActividadesByGrupoId]);
  
    return { actividades, loading, error, fetchActividadesByGrupoId };
  };

export {useFetchActividadesGrupo};