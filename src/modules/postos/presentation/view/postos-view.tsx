/**
 * IMPORTS
 */
import { Plus } from "lucide-react";
import type { FC } from "react";
import { PostosLista } from "@/modules/postos/components/postos-lista";
import type { PostosViewModel } from "@/modules/postos/presentation/view-model/use-postos-view-model";
import { Button } from "@/shared/components/ui/button";
import { PageHeader } from "@/shared/components/ui/page-header";
import { Pagination } from "@/shared/components/ui/pagination";

const PostosView: FC<PostosViewModel> = ({
  titulo,
  subtitulo,
  isLoading,
  itens,
  paginacao,
  onNovoPosto,
  onAbrirPosto,
  onAlternarPosto,
}) => {
  return (
    <section>
      <PageHeader title={titulo} subtitle={subtitulo} />

      <div className="flex flex-col gap-5 p-8">
        <div className="flex justify-end">
          <Button onClick={onNovoPosto}>
            <Plus size={18} aria-hidden />
            Novo posto
          </Button>
        </div>

        <PostosLista
          itens={itens}
          isLoading={isLoading}
          onAbrirPosto={onAbrirPosto}
          onAlternarPosto={onAlternarPosto}
        />

        {paginacao.total > 0 ? <Pagination {...paginacao} /> : null}
      </div>
    </section>
  );
};

/**
 * EXPORTS
 */
export default PostosView;
