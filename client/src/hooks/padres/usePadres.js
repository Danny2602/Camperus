import { useState, useEffect, useCallback } from 'react';
import { getPadreId } from 'api/padre/padreApi';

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

export default usePadre;