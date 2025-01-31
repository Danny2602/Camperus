import { useState, useEffect, useCallback } from 'react';
import { getPadreId, getPadres } from 'api/padre/padreApi';

const usePadre = (padreId) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPadre = useCallback(async () => {
    setLoading(true);
    try {
      const result = await getPadreId(padreId);
      setData(result);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [padreId]);

  useEffect(() => {
    if (padreId) {
      fetchPadre();
    }
  }, [padreId, fetchPadre]);

  return { data, loading, error, fetchPadre };
};

const useFetchPadres = (initialPage = 1, initialPageSize = 7) => {
  const [padres, setPadres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(initialPage);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [cache, setCache] = useState({});
  const [filterModel, setFilterModel] = useState({ items: [] });

  const fetchPadres = useCallback(async (page, pageSize, filters) => {
    const cacheKey = `${page}-${pageSize}-${JSON.stringify(filters)}`;
    if (cache[cacheKey]) {
      setPadres(cache[cacheKey].results);
      setTotal(cache[cacheKey].total);
      setTotalPages(cache[cacheKey].total_pages);
      setLoading(false);
    } else {
      setLoading(true);
      try {
        const data = await getPadres(page, pageSize, filters);
        setPadres(data.results);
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
    fetchPadres(page, pageSize, filterModel.items);
  }, [fetchPadres, page, pageSize, filterModel]);

  const clearCache = () => {
    setCache({});
  };

  return { padres, loading, error, fetchPadres, page, setPage, pageSize, setPageSize, total, totalPages, clearCache, filterModel, setFilterModel };
};

export { usePadre, useFetchPadres };
