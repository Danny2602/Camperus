import { useState, useEffect, useCallback } from 'react';
import { getPadreId,getPadres } from 'api/padre/padreApi';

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


const useFetchPadres = () => {
  const [padres, setPadres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPadres = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getPadres();
      setPadres(data);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPadres();
  }, [fetchPadres]);

  return { padres, loading, error, fetchPadres };
};
export {usePadre,useFetchPadres};
