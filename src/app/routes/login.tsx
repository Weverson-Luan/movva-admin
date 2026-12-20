/**
 * IMPORTS
 */
import LoginView from "@/modules/auth/presentation/view/login-view";
import { useLoginViewModel } from "@/modules/auth/presentation/view-model/use-login-view-model";

const LoginRoute = () => {
  return <LoginView {...useLoginViewModel()} />;
};

/**
 * EXPORTS
 */
export default LoginRoute;
