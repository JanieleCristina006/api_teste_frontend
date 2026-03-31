import { z } from "zod";

const cardBodySchema = z.object({
  nome: z.string().trim().min(1, "O nome e obrigatorio."),
  descricao: z.string().trim().min(1, "A descricao e obrigatoria."),
  ataque: z
    .number({
      invalid_type_error: "O ataque precisa ser um numero.",
      required_error: "O ataque e obrigatorio.",
    })
    .int("O ataque precisa ser um numero inteiro.")
    .nonnegative("O ataque nao pode ser negativo."),
  defesa: z
    .number({
      invalid_type_error: "A defesa precisa ser um numero.",
      required_error: "A defesa e obrigatoria.",
    })
    .int("A defesa precisa ser um numero inteiro.")
    .nonnegative("A defesa nao pode ser negativa."),
  classe: z.enum(["MAGO", "PALADINO", "CACADOR", "DRUIDA", "QUALQUER"], {
    message: "Classe invalida.",
  }),
  tipo: z.enum(["MAGIA", "CRIATURA"], {
    message: "Tipo invalido.",
  }),
});

export const createCardSchema = z.object({
  body: cardBodySchema,
  params: z.object({}),
  query: z.object({}),
});

export type CreateCardSchemaData = z.infer<typeof cardBodySchema>;
