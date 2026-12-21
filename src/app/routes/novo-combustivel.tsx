/**
 * IMPORTS
 */
import NovoCombustivelView from "@/modules/combustiveis/presentation/view/novo-combustivel-view";
import { useNovoCombustivelViewModel } from "@/modules/combustiveis/presentation/view-model/use-novo-combustivel-view-model";

const NovoCombustivelRoute = () => {
  return <NovoCombustivelView {...useNovoCombustivelViewModel()} />;
};

/**
 * EXPORTS
 */
export default NovoCombustivelRoute;
