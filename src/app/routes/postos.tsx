/**
 * IMPORTS
 */
import PostosView from "@/modules/postos/presentation/view/postos-view";
import { usePostosViewModel } from "@/modules/postos/presentation/view-model/use-postos-view-model";

const PostosRoute = () => {
  return <PostosView {...usePostosViewModel()} />;
};

/**
 * EXPORTS
 */
export default PostosRoute;
