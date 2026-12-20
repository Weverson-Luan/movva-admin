/**
 * IMPORTS
 */
import { Skeleton } from "@/shared/components/ui/skeleton";

// variáveis de estilo do componente
import { indicatorCardVariants } from "./indicator-card.variants";

const IndicatorCardSkeleton = () => {
  const styles = indicatorCardVariants();

  return (
    <div className={styles.root()}>
      <Skeleton className="h-4 w-32" />
      <Skeleton className="mt-6 h-9 w-24" />
      <Skeleton className="mt-4 h-3 w-36" />
    </div>
  );
};

/**
 * EXPORTS
 */
export { IndicatorCardSkeleton };
