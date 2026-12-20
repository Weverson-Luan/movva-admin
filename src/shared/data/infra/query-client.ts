/**
 * IMPORTS
 */
import { QueryCache, QueryClient } from "@tanstack/react-query";
import { showErrorToast } from "@/shared/utils/toast";

// useQuery (v5) não tem onError: o toast de erro das consultas fica no cache.
// Mutations usam `onError: showErrorToast` no hook do módulo.
const queryClient = new QueryClient({
  queryCache: new QueryCache({ onError: showErrorToast }),
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

/**
 * EXPORTS
 */
export { queryClient };
