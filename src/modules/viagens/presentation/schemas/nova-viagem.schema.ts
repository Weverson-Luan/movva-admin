/**
 * IMPORTS
 */
import { z } from "zod";
import { lerCoordenadas } from "@/shared/utils/coordenadas";

const coordenadasSchema = z
  .string()
  .refine(
    (valor) => valor.trim() === "" || lerCoordenadas(valor) !== null,
    "Use latitude, longitude. Ex.: -19.9678, -44.1983",
  );

// Mesmas regras do backend (CriarViagemEntrada). A viagem começa ao salvar: não há campo de início.
const novaViagemSchema = z.object({
  /** Só o admin escolhe; a do gestor vem da sessão. */
  empresaId: z.string().min(1, "Selecione a empresa."),
  motoristaId: z.string().min(1, "Selecione o motorista."),
  veiculoId: z.string().min(1, "Selecione o veículo."),
  codigoManifesto: z.string().trim().max(50, "O manifesto tem no máximo 50 caracteres."),
  origem: z.string().trim().max(255, "Origem muito longa."),
  destino: z.string().trim().max(255, "Destino muito longo."),
  odometroInicio: z.string().regex(/^\d{0,7}$/, "Informe só os quilômetros, sem ponto."),
  coordenadasInicio: coordenadasSchema,
  paradas: z
    .array(
      z.object({
        cliente: z.string().trim().min(1, "Informe o cliente.").max(150, "Nome muito longo."),
        endereco: z.string().trim().max(255, "Endereço muito longo."),
        coordenadas: coordenadasSchema,
      }),
    )
    .max(100, "A viagem tem no máximo 100 entregas."),
});

type NovaViagemFormData = z.infer<typeof novaViagemSchema>;

/**
 * EXPORTS
 */
export type { NovaViagemFormData };
export { novaViagemSchema };
