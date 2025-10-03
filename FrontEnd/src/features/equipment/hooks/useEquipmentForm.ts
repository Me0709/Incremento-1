import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { EquipmentSchema } from "../schemas/equipment.schema";
import type { EquipmentFormData } from "../types/equipment.types";

export function useEquipmentForm() {
  return useForm<EquipmentFormData>({
    resolver: zodResolver(EquipmentSchema),
    defaultValues: {
      code: "",
      name: "",
      description: "",
      status: "Disponible",
      location: "",
    },
  });
}
