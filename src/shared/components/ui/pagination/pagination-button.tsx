/**
 * IMPORTS
 */
import type { PaginationButtonProps } from "./interface";
import { paginationButtonVariants } from "./pagination.variants";

const PaginationButton = ({ label, isActive = false, disabled, onClick, children }: PaginationButtonProps) => {
  return (
    <button
      type="button"
      aria-label={label}
      aria-current={isActive ? "page" : undefined}
      disabled={disabled}
      className={paginationButtonVariants({ state: isActive ? "active" : "inactive" })}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

/**
 * EXPORTS
 */
export { PaginationButton };
