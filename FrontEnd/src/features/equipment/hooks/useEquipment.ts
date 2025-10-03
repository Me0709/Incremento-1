import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchEquipment, createEquipment } from "../services/equipment.api";
import type { EquipmentInput } from "../types/equipment.types";

export function useEquipment() {
  return useQuery({ queryKey: ["equipment"], queryFn: fetchEquipment });
}

export function useCreateEquipment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: EquipmentInput) => createEquipment(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["equipment"] }),
  });
}
