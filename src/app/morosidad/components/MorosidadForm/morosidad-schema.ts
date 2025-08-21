import z from "zod";

export const morosidadSchema = z.object({
  program: z.number().gt(0, "El programa es obligatorio"),
  period: z.string().length(6, "El periodo es obligatorio"),
});
