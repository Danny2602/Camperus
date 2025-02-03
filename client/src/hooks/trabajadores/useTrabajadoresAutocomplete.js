import { useState, useEffect, useCallback, useRef } from 'react';
import { getTrabajador } from 'api/trabajador/trabajadorApi';

const useFetchTrabajadoresAutocomplete = (initialPage = 1, initialPageSize = 7) => {
  const [trabajadores, setTrabajadores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(initialPage);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [filter, setFilter] = useState('');
  const cache = useRef({});

  const fetchTrabajadores = useCallback(async (page, pageSize, filter) => {
    const cacheKey = `${page}-${pageSize}-${filter}`;
    if (cache.current[cacheKey]) {
      const cachedData = cache.current[cacheKey];
      setTrabajadores((prevTrabajadores) => [...prevTrabajadores, ...cachedData.results]);
      setTotal(cachedData.total);
      setTotalPages(cachedData.total_pages);
      setLoading(false);
    } else {
      setLoading(true);
      try {
        const filters = filter ? [{ field: 'email', operator: 'contains', value: filter }] : [];
        const data = await getTrabajador(page, pageSize, filters);
        cache.current[cacheKey] = data;
        setTrabajadores((prevTrabajadores) => [...prevTrabajadores, ...data.results]);
        setTotal(data.total);
        setTotalPages(data.total_pages);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    fetchTrabajadores(page, pageSize, filter);
  }, [fetchTrabajadores, page, pageSize, filter]);

  const loadMore = () => {
    if (page < totalPages) {
      setPage((prevPage) => prevPage + 1);
    }
  };

  const setFilterAndReset = (newFilter) => {
    setFilter(newFilter);
    setTrabajadores([]);
    setPage(1);
  };

  return { trabajadores, loading, error, loadMore, setFilterAndReset };
};

export { useFetchTrabajadoresAutocomplete };