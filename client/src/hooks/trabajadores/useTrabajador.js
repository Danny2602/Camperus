import { useState, useEffect, useCallback } from "react";
import { getTrabajador, getTrabajadorId } from "api/trabajador/trabajadorApi"; // Importa la función getTrabajador
import { getGrupoByTrabajadorId } from "api/trabajador/TrabajadorApiDif";

const useFetchTrabajador = (initialPage = 1, initialPageSize = 7) => {
  const [trabajadores, setTrabajadores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(initialPage);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [cache, setCache] = useState({});
  const [filterModel, setFilterModel] = useState({ items: [] });

  const fetchTrabajador = useCallback(async (page, pageSize, filters) => {
    const cacheKey = `${page}-${pageSize}-${JSON.stringify(filters)}`;
    if (cache[cacheKey]) {
      setTrabajadores(cache[cacheKey].results);
      setTotal(cache[cacheKey].total);
      setTotalPages(cache[cacheKey].total_pages);
      setLoading(false);
    } else {
      setLoading(true);
      try {
        const data = await getTrabajador(page, pageSize, filters);
        setTrabajadores(data.results);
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
    fetchTrabajador(page, pageSize, filterModel.items);
  }, [fetchTrabajador, page, pageSize, filterModel]);

  const clearCache = () => {
    setCache({});
  };

  return { trabajadores, loading, error, fetchTrabajador, page, setPage, pageSize, setPageSize, total, totalPages, clearCache, filterModel, setFilterModel };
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