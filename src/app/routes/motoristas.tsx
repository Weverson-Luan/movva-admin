/**
 * IMPORTS
 */
import MotoristasView from "@/modules/motoristas/presentation/view/motoristas-view";
import { useMotoristasViewModel } from "@/modules/motoristas/presentation/view-model/use-motoristas-view-model";

const MotoristasRoute = () => {
  return <MotoristasView {...useMotoristasViewModel()} />;
};

/**
 * EXPORTS
 */
export default MotoristasRoute;
