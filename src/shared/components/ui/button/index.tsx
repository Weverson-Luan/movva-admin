/**
 * IMPORTS
 */
import { LoaderCircle } from "lucide-react";
import { buttonVariants } from "./button.variants";
import type { ButtonProps } from "./interface";

const Button = ({ appearance, size, isLoading = false, disabled, className, children, ...props }: ButtonProps) => {
  return (
    <button
      type="button"
      className={buttonVariants({ appearance, size, className })}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      {...props}
    >
      {isLoading ? <LoaderCircle size={18} className="animate-spin" aria-hidden /> : null}
      {children}
    </button>
  );
};

/**
 * EXPORTS
 */
export { Button };
