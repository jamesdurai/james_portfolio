import { useCallback, useEffect, useState } from 'react';
import { fetchProjects } from '../services/api';

/**
 * Custom hook that fetches projects from the Express/MongoDB API
 * with category filtering, loading skeleton state, and abort safety.
 */
export function useProjects(initialCategory = 'all') {
  const [category, setCategory] = useState(initialCategory);
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadToken, setReloadToken] = useState(0);

  const refetch = useCallback(() => {
    setReloadToken((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;

    async function load() {
      setIsLoading(true);
      setError(null);

      try {
        const items = await fetchProjects({
          category,
          signal: controller.signal,
        });
        if (!isActive) return;
        setProjects(items);
      } catch (err) {
        if (!isActive || err.name === 'AbortError') return;
        setError(err.message || 'Unable to fetch projects from API.');
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    load();

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [category, reloadToken]);

  return {
    projects,
    category,
    setCategory,
    isLoading,
    error,
    refetch,
  };
}
