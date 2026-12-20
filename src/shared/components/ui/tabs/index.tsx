/**
 * IMPORTS
 */
import type { TabsProps } from "./interface";
import { tabsVariants } from "./tabs.variants";

const Tabs = <T extends string>({ label, tabs, value, onChange }: TabsProps<T>) => {
  const styles = tabsVariants();

  return (
    <div role="tablist" aria-label={label} className={styles.root()}>
      {tabs.map((tab) => {
        const isActive = tab.value === value;
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={tabsVariants({ state: isActive ? "active" : "inactive" }).tab()}
            onClick={() => onChange(tab.value)}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};

/**
 * EXPORTS
 */
export { Tabs };
