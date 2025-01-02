import { useState, useEffect, useCallback } from 'react';
import { getGrupos,getGrupoId } from 'api/grupo/grupoApi';

const useFetchGrupos = () => {
  const [grupos, setGrupos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchGrupos = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getGrupos();
      setGrupos(data);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGrupos();
  }, [fetchGrupos]);

  return { grupos, loading, error, fetchGrupos };
};

const useFetchGrupoId = (id) => {
  const [grupo, setGrupo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchGrupoById = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getGrupoId(id);
      setGrupo(data);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (id) {
      fetchGrupoById();
    }
  }, [id, fetchGrupoById]);

  return { grupo, loading, error, fetchGrupoById };
};
export { useFetchGrupos, useFetchGrupoId };