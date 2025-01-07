import { useState, useEffect, useCallback } from 'react'; // Importar useCallback
import { getCampistas, getCampistasGrupoId,getCampistasId,getByCampistaId } from 'api/campista/campistaApi';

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

const useCampistasByPadre = (padreId) => {
  const [campistas, setCampistas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCampistas = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getCampistasId(padreId);
      setCampistas(data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [padreId]);

  useEffect(() => {
    if (padreId) {
      fetchCampistas();
    }
  }, [padreId, fetchCampistas]);

  return { campistas, loading, error, fetchCampistas };
};
// Nuevo Hook: useCampistaById
const useCampistaById = (campistaId) => {
  const [campista, setCampista] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCampista = useCallback(async () => {
    if (!campistaId) {
      setError("No se proporcionó un ID de campista.");
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const data = await getByCampistaId(campistaId);
      setCampista(data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [campistaId]);

  useEffect(() => {
    fetchCampista();
  }, [fetchCampista]);

  return { campista, loading, error, fetchCampista };
};

export { useFetchCampistasGrupo, useFetchCampistas,useCampistasByPadre,useCampistaById };