import { z } from "zod";
import { CardIdParamSchemaData } from "./cardIdParamSchema";

const updateCardBodySchema = z
  .object({
    nome: z.string().trim().min(1, "O nome nao pode ser vazio.").optional(),
    descricao: z
      .string()
      .trim()
      .min(1, "A descricao nao pode ser vazia.")
      .optional(),
    ataque: z
      .number({
        invalid_type_error: "O ataque precisa ser um numero.",
      })
      .int("O ataque precisa ser um numero inteiro.")
      .nonnegative("O ataque nao pode ser negativo.")
      .optional(),
    defesa: z
      .number({
        invalid_type_error: "A defesa precisa ser um numero.",
      })
      .int("A defesa precisa ser um numero inteiro.")
      .nonnegative("A defesa nao pode ser negativa.")
      .optional(),
    classe: z
      .enum(["MAGO", "PALADINO", "CACADOR", "DRUIDA", "QUALQUER"], {
        message: "Classe invalida.",
      })
      .optional(),
    tipo: z
      .enum(["MAGIA", "CRIATURA"], {
        message: "Tipo invalido.",
      })
      .optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "Informe ao menos um campo para atualizar.",
  });

export const updateCardSchema = z.object({
  body: updateCardBodySchema,
  params: z.object({
    id: z.coerce
      .number({
        invalid_type_error: "O id precisa ser um numero.",
        required_error: "O id e obrigatorio.",
      })
      .int("O id precisa ser um numero inteiro.")
      .positive("O id precisa ser maior que zero."),
  }),
  query: z.object({}),
});

export type UpdateCardSchemaData = z.infer<typeof updateCardBodySchema>;
export type UpdateCardParamSchemaData = CardIdParamSchemaData;
