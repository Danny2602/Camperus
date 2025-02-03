import { useState, useEffect, useCallback, useRef } from 'react';
import { getPadres } from 'api/padre/padreApi';

const useFetchPadresAutocomplete = (initialPage = 1, initialPageSize = 7) => {
  const [padres, setPadres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(initialPage);
  const [pageSize, setPageSize] = useState(initialPageSize);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [filter, setFilter] = useState('');
  const cache = useRef({});

  const fetchPadres = useCallback(async (page, pageSize, filter) => {
    const cacheKey = `${page}-${pageSize}-${filter}`;
    if (cache.current[cacheKey]) {
      const cachedData = cache.current[cacheKey];
      setPadres((prevPadres) => [...prevPadres, ...cachedData.results]);
      setTotal(cachedData.total);
      setTotalPages(cachedData.total_pages);
      setLoading(false);
    } else {
      setLoading(true);
      try {
        const filters = filter ? [{ field: 'email', operator: 'contains', value: filter }] : [];
        const data = await getPadres(page, pageSize, filters);
        cache.current[cacheKey] = data;
        setPadres((prevPadres) => [...prevPadres, ...data.results]);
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
    fetchPadres(page, pageSize, filter);
  }, [fetchPadres, page, pageSize, filter]);

  const loadMore = () => {
    if (page < totalPages) {
      setPage((prevPage) => prevPage + 1);
    }
  };

  const setFilterAndReset = (newFilter) => {
    setFilter(newFilter);
    setPadres([]);
    setPage(1);
  };

  return { padres, loading, error, loadMore, setFilterAndReset };
};

export { useFetchPadresAutocomplete };