import { useState } from 'react';
import { postTrabajador } from 'api/trabajador/trabajadorApi';

const useInsertTrabajador = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [data, setData] = useState(null);

    const insertTrabajador = async (trabajadorData) => {
    setLoading(true);
    setError(null);
    try {
        const response = await postTrabajador(trabajadorData);
        setData(response);
    } catch (err) {
        setError(err);
        throw err;
    } finally {
        setLoading(false);
    }
    };

  return { insertTrabajador, loading, error, data };
};

export {useInsertTrabajador};