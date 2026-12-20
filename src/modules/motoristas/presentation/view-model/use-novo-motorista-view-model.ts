/**
 * IMPORTS
 */
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo, useState } from "react";
import { type Control, useForm, useWatch } from "react-hook-form";
import { useNavigate } from "react-router";
import { extrairDominioCorporativo } from "@/modules/empresas/domain/rules/dominio-corporativo";
import { useEmpresa } from "@/modules/empresas/presentation/hooks/use-empresa";
import { useEmpresasAtivas } from "@/modules/empresas/presentation/hooks/use-empresas-ativas";
import { useCadastrarMotorista } from "@/modules/motoristas/presentation/hooks/use-cadastrar-motorista";
import {
  type NovoMotoristaFormData,
  novoMotoristaSchema,
} from "@/modules/motoristas/presentation/schemas/novo-motorista.schema";
import { CATEGORIAS_CNH, type OpcaoSelecao } from "@/modules/motoristas/presentation/view-model/opcoes-motorista";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import { ROUTES } from "@/shared/presentation/routes/routes";
import { showSuccessToast } from "@/shared/utils/toast";

type NovoMotoristaViewModel = {
  titulo: string;
  subtitulo: string;
  control: Control<NovoMotoristaFormData>;
  /** Empresa fixa da sessão (gestor); null = o usuário escolhe na lista. */
  empresaFixa: string | null;
  empresas: OpcaoSelecao[];
  isCarregandoEmpresas: boolean;
  /** "@dominio" à direita do campo de e-mail; null = sem domínio ou e-mail completo digitado */
  sufixoEmail: string | null;
  placeholderEmail: string;
  categoriasCnh: OpcaoSelecao[];
  isSenhaVisivel: boolean;
  isSubmitting: boolean;
  onAlternarSenha: () => void;
  onCancelar: () => void;
  onSubmit: () => void;
};

const useNovoMotoristaViewModel = (): NovoMotoristaViewModel => {
  const navigate = useNavigate();
  // Com empresa na sessão (gestor), o motorista é dela; sem (admin), escolhe na lista.
  const empresaDaSessao = useSessionStore((state) => state.usuario?.empresa ?? null);
  const empresasAtivas = useEmpresasAtivas(empresaDaSessao === null);
  const cadastrarMotorista = useCadastrarMotorista();
  const [isSenhaVisivel, setIsSenhaVisivel] = useState(false);

  const { control, handleSubmit, setValue } = useForm<NovoMotoristaFormData>({
    resolver: zodResolver(novoMotoristaSchema),
    defaultValues: {
      nome: "",
      usuario: "",
      senha: "",
      email: "",
      dominioEmail: "",
      cpf: "",
      telefone: "",
      empresaId: empresaDaSessao?.id ?? "",
      matricula: "",
      cnhNumero: "",
      cnhCategoria: "",
      cnhValidade: "",
      dataAdmissao: "",
    },
  });

  const empresas = useMemo<OpcaoSelecao[]>(
    () =>
      (empresasAtivas.data ?? []).map((empresa) => ({
        value: empresa.id,
        label: empresa.nomeFantasia ?? empresa.razaoSocial,
      })),
    [empresasAtivas.data],
  );

  // Domínio do e-mail: o da empresa escolhida (gestor: a da sessão; admin: a da lista).
  const empresaId = useWatch({ control, name: "empresaId" });
  const emailDigitado = useWatch({ control, name: "email" });
  const empresaDaSessaoCompleta = useEmpresa(empresaDaSessao?.id ?? null);
  const emailDaEmpresa = empresaDaSessao
    ? empresaDaSessaoCompleta.data?.email
    : empresasAtivas.data?.find((empresa) => empresa.id === empresaId)?.email;
  const dominioEmail = extrairDominioCorporativo(emailDaEmpresa);

  // O schema valida o e-mail conforme exista domínio: ele vai junto no formulário.
  useEffect(() => {
    setValue("dominioEmail", dominioEmail ?? "");
  }, [dominioEmail, setValue]);

  const onSubmit = handleSubmit((dados) => {
    cadastrarMotorista.mutate(dados, {
      onSuccess: (motorista) => {
        showSuccessToast(`${motorista.nome} cadastrado. Já pode entrar no app com o usuário ${dados.usuario}.`);
        navigate(ROUTES.motoristas);
      },
    });
  });

  return {
    titulo: "Novo motorista",
    subtitulo: "Cria o acesso ao app e os dados de motorista de uma vez.",
    control,
    empresaFixa: empresaDaSessao ? (empresaDaSessao.nomeFantasia ?? empresaDaSessao.razaoSocial) : null,
    empresas,
    isCarregandoEmpresas: empresasAtivas.isLoading,
    sufixoEmail: dominioEmail && !emailDigitado.includes("@") ? `@${dominioEmail}` : null,
    placeholderEmail: dominioEmail ? "joselucas" : "motorista@empresa.com.br",
    categoriasCnh: CATEGORIAS_CNH,
    isSenhaVisivel,
    isSubmitting: cadastrarMotorista.isPending,
    onAlternarSenha: () => setIsSenhaVisivel((visivel) => !visivel),
    onCancelar: () => navigate(ROUTES.motoristas),
    onSubmit: () => void onSubmit(),
  };
};

/**
 * EXPORTS
 */
export type { NovoMotoristaViewModel, OpcaoSelecao };
export { useNovoMotoristaViewModel };
