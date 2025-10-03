import { z } from "zod";

const statuses = ["Disponible", "Prestado", "Mantenimiento"] as const;

export const EquipmentSchema = z.object({
  code: z.string().min(1, "El código es obligatorio"),
  name: z.string().min(1, "El nombre es obligatorio"),
  description: z.string().min(1, "La descripción es obligatoria"),
  status: z
    .string()
    .refine((val) => statuses.includes(val as typeof statuses[number]), {
      message: "Debes seleccionar un estado válido",
    }),
  location: z.string().min(1, "La ubicación es obligatoria"),
});

export type EquipmentStatus = (typeof statuses)[number];
export const EquipmentStatuses = statuses;
