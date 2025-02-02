import { useState, useEffect, useCallback } from 'react'; // Importar useCallback
import { getCampistas, getCampistasGrupoId,getCampistasId,getByCampistaId } from 'api/campista/campistaApi';

const useFetchCampistas = (initialPage = 1, initialPageSize = 7) => {
  const [campistas, setCampistas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(initialPage);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [cache, setCache] = useState({});
  const [filterModel, setFilterModel] = useState({ items: [] });

  const fetchCampistas = useCallback(async (page, pageSize, filters) => {
    const cacheKey = `${page}-${pageSize}-${JSON.stringify(filters)}`;
    if (cache[cacheKey]) {
      setCampistas(cache[cacheKey].results);
      setTotal(cache[cacheKey].total);
      setTotalPages(cache[cacheKey].total_pages);
      setLoading(false);
    } else {
      setLoading(true);
      try {
        const data = await getCampistas(page, pageSize, filters);
        setCampistas(data.results);
        setTotal(data.total);
        setTotalPages(data.total_pages);
        setCache((prevCache) => ({
          ...prevCache,
          [cacheKey]: data,
        }));
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    }
  }, [cache]);

  useEffect(() => {
    fetchCampistas(page, pageSize, filterModel.items);
  }, [fetchCampistas, page, pageSize, filterModel]);

  const clearCache = () => {
    setCache({});
  };

  return { campistas, loading, error, fetchCampistas, page, setPage, pageSize, setPageSize, total, totalPages, clearCache, filterModel, setFilterModel };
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