/**
 * IMPORTS
 */
import type { ReactNode } from "react";
import type { FeatureName } from "./brand";
import { useFeature } from "./use-feature";

type FeatureProps = {
  name: FeatureName;
  children: ReactNode;
};

// Renderiza só se o cliente tiver a feature ligada no config.json.
const Feature = ({ name, children }: FeatureProps) => {
  const enabled = useFeature(name);
  return enabled ? children : null;
};

/**
 * EXPORTS
 */
export { Feature };
