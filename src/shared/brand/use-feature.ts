/**
 * IMPORTS
 */
import { brand, type FeatureName } from "./brand";

const useFeature = (name: FeatureName): boolean => brand.features[name];

/**
 * EXPORTS
 */
export { useFeature };
