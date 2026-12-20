/**
 * IMPORTS
 */
import { QueryClientProvider } from "@tanstack/react-query";
import type { ReactNode } from "react";
import { Toaster } from "sonner";
import { queryClient } from "@/shared/data/infra/query-client";
import { useColorModeStore } from "@/shared/data/store/color-mode/color-mode-store";

type ProvidersProps = {
  children: ReactNode;
};

const Providers = ({ children }: ProvidersProps) => {
  const modo = useColorModeStore((state) => state.modo);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster theme={modo} position="top-right" richColors />
    </QueryClientProvider>
  );
};

/**
 * EXPORTS
 */
export default Providers;
