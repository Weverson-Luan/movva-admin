/**
 * IMPORTS
 */
import { Plus } from "lucide-react";
import type { FormEvent } from "react";
import { Button } from "@/shared/components/ui/button";
import { FileInputControlled } from "@/shared/components/ui/file-input/file-input-controlled";
import { InputControlled } from "@/shared/components/ui/input/input-controlled";
import { SelectControlled } from "@/shared/components/ui/select/select-controlled";
import { formatarChaveDeAcesso } from "@/shared/utils/mascaras";
import { documentoFormVariants } from "./documento-form.variants";
import type { DocumentoFormProps } from "./interface";

// Um documento da viagem (MDF-e, CT-e, NF-e ou outro), com o PDF opcional.
const DocumentoForm = ({
  control,
  tipos,
  entregas,
  isEscolhendoEntrega,
  isDocumentoFiscal,
  textoEnviar,
  isEnviando,
  onSubmit,
}: DocumentoFormProps) => {
  const styles = documentoFormVariants();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form className={styles.root()} onSubmit={handleSubmit} noValidate>
      <div className={styles.fields()}>
        <SelectControlled control={control} name="tipo" label="Tipo" options={tipos} />
        {isEscolhendoEntrega ? (
          <SelectControlled
            control={control}
            name="paradaId"
            label="Entrega"
            placeholder="Viagem toda"
            options={entregas}
          />
        ) : null}
        {isDocumentoFiscal ? (
          <InputControlled
            control={control}
            name="chave"
            label="Chave de acesso"
            placeholder="44 dígitos"
            inputMode="numeric"
            formatar={formatarChaveDeAcesso}
          />
        ) : (
          <InputControlled control={control} name="descricao" label="O que é" placeholder="Ex.: Vale-pedágio" />
        )}
        <InputControlled
          control={control}
          name="numero"
          label={isDocumentoFiscal ? "Número (dispensável com a chave)" : "Número (opcional)"}
          placeholder="Ex.: 987"
        />
        <FileInputControlled
          control={control}
          name="arquivo"
          label="PDF (opcional)"
          accept="application/pdf"
          placeholder="Escolher PDF de até 10 MB"
          disabled={isEnviando}
        />
      </div>
      <div>
        <Button type="submit" appearance="ghost" isLoading={isEnviando}>
          {isEnviando ? null : <Plus size={18} aria-hidden />}
          {textoEnviar}
        </Button>
      </div>
    </form>
  );
};

/**
 * EXPORTS
 */
export { DocumentoForm };
