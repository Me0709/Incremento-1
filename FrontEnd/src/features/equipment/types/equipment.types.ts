import type z from "zod";
import type { EquipmentSchema } from "../schemas/equipment.schema";

export interface Equipment extends EquipmentFormData {
  id: string;
}
export type EquipmentFormData = z.infer<typeof EquipmentSchema>;
export type EquipmentInput = Omit<Equipment, "id">;
