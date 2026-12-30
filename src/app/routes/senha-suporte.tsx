/**
 * IMPORTS
 */
import SenhaSuporteView from "@/modules/feature-flags/presentation/view/senha-suporte-view";
import { useSenhaSuporteViewModel } from "@/modules/feature-flags/presentation/view-model/use-senha-suporte-view-model";

const SenhaSuporteRoute = () => {
  return <SenhaSuporteView {...useSenhaSuporteViewModel()} />;
};

/**
 * EXPORTS
 */
export default SenhaSuporteRoute;
