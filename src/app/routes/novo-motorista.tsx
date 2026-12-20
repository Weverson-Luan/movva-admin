/**
 * IMPORTS
 */
import NovoMotoristaView from "@/modules/motoristas/presentation/view/novo-motorista-view";
import { useNovoMotoristaViewModel } from "@/modules/motoristas/presentation/view-model/use-novo-motorista-view-model";

const NovoMotoristaRoute = () => {
  return <NovoMotoristaView {...useNovoMotoristaViewModel()} />;
};

/**
 * EXPORTS
 */
export default NovoMotoristaRoute;
