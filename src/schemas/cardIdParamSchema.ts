import { z } from "zod";

const cardIdSchema = z.object({
  id: z.coerce
    .number({
      invalid_type_error: "O id precisa ser um numero.",
      required_error: "O id e obrigatorio.",
    })
    .int("O id precisa ser um numero inteiro.")
    .positive("O id precisa ser maior que zero."),
});

export const cardIdParamSchema = z.object({
  body: z.object({}),
  params: cardIdSchema,
  query: z.object({}),
});

export type CardIdParamSchemaData = z.infer<typeof cardIdSchema>;
