/**
 * IMPORTS
 */
import DashboardView from "@/modules/dashboard/presentation/view/dashboard-view";
import { useDashboardViewModel } from "@/modules/dashboard/presentation/view-model/use-dashboard-view-model";

const DashboardRoute = () => {
  return <DashboardView {...useDashboardViewModel()} />;
};

/**
 * EXPORTS
 */
export default DashboardRoute;
