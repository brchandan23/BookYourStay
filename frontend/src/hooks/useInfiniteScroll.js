import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Custom hook for infinite scroll functionality
 * @param {Function} fetchFunction - Function to fetch more data, should return {data, hasMore}
 * @param {number} threshold - Scroll threshold (0-1), default 0.8 (80%)
 * @returns {Object} - {data, loading, hasMore, error, reset}
 */
export const useInfiniteScroll = (fetchFunction, threshold = 0.8) => {
    const [data, setData] = useState([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [error, setError] = useState(null);
    const observerRef = useRef(null);
    const loadingRef = useRef(false);

    // Fetch data function
    const fetchData = useCallback(async (pageNum) => {
        if (loadingRef.current || !hasMore) return;

        loadingRef.current = true;
        setLoading(true);
        setError(null);

        try {
            const result = await fetchFunction(pageNum);

            setData(prev => pageNum === 1 ? result.data : [...prev, ...result.data]);
            setHasMore(result.hasMore !== false && result.data.length > 0);

        } catch (err) {
            console.error('Error fetching data:', err);
            setError(err.message || 'Failed to fetch data');
        } finally {
            setLoading(false);
            loadingRef.current = false;
        }
    }, [fetchFunction, hasMore]);

    // Initial fetch
    useEffect(() => {
        fetchData(1);
    }, []);

    // Intersection Observer setup
    useEffect(() => {
        if (!hasMore || loading) return;

        const handleScroll = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight;
            const clientHeight = document.documentElement.clientHeight;

            const scrollPercentage = (scrollTop + clientHeight) / scrollHeight;

            if (scrollPercentage >= threshold && !loadingRef.current && hasMore) {
                setPage(prev => prev + 1);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [threshold, loading, hasMore]);

    // Fetch when page changes
    useEffect(() => {
        if (page > 1) {
            fetchData(page);
        }
    }, [page]);

    // Reset function
    const reset = useCallback(() => {
        setData([]);
        setPage(1);
        setHasMore(true);
        setError(null);
        fetchData(1);
    }, [fetchData]);

    return {
        data,
        loading,
        hasMore,
        error,
        reset
    };
};

export default useInfiniteScroll;
