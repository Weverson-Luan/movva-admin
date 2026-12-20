/**
 * IMPORTS
 */
import type { SkeletonProps } from "./interface";
import { skeletonVariants } from "./skeleton.variants";

const Skeleton = ({ className, ...props }: SkeletonProps) => {
  return <div aria-hidden className={skeletonVariants({ className })} {...props} />;
};

/**
 * EXPORTS
 */
export { Skeleton };
