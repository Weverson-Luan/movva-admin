/**
 * IMPORTS
 */
import type { SwitchProps } from "./interface";
import { switchVariants } from "./switch.variants";

const Switch = ({ checked, onCheckedChange, label, disabled }: SwitchProps) => {
  const styles = switchVariants({ state: checked ? "on" : "off" });

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      className={styles.track()}
    >
      <span className={styles.thumb()} />
    </button>
  );
};

/**
 * EXPORTS
 */
export { Switch };
