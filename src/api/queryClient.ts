import { CONFIG } from '@/src/constants/config';
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: CONFIG.QUERY_STALE_TIME,
            gcTime: CONFIG.QUERY_GC_TIME,
            retry: CONFIG.API_RETRY_COUNT,
            retryDelay: CONFIG.API_RETRY_DELAY,
            refetchOnReconnect: true,
            refetchOnWindowFocus: false,
        }
    }
});