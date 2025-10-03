import api from "../../../api";
import type { Equipment, EquipmentInput } from "../types/equipment.types";

export async function fetchEquipment(): Promise<Equipment[]> {
  const { data } = await api.get<Equipment[]>("/equipment");
  return data;
}

export async function createEquipment(
  equipment: EquipmentInput
): Promise<Equipment> {
  const { data } = await api.post<Equipment>("/equipment", equipment);
  return data;
}
