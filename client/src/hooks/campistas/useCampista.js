import { useState, useEffect, useCallback } from 'react'; // Importar useCallback
import { getCampistas, getCampistasGrupoId } from 'api/campista/campistaApi';

const useFetchCampistas = () => {
  const [campistas, setCampistas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCampistas = async () => {
    try {
      const data = await getCampistas();
      setCampistas(data);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCampistas();
  }, []);

  return { campistas, loading, error, fetchCampistas };
};

const useFetchCampistasGrupo = (grupoId) => {
  const [campistas, setCampistas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCampistasByGrupoId = useCallback(async (id) => {
    setLoading(true);
    try {
      const data = await getCampistasGrupoId(id);
      setCampistas(data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (grupoId) {
      fetchCampistasByGrupoId(grupoId);
    }
  }, [grupoId, fetchCampistasByGrupoId]);

  return { campistas, loading, error, fetchCampistasByGrupoId };
};

export { useFetchCampistasGrupo, useFetchCampistas };