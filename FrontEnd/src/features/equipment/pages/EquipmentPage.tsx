import { useState, useEffect } from "react";
import EquipmentList from "../components/EquipmentList";
import EquipmentFormDialog from "../components/EquipmentFormDialog";
import EquipmentSearch from "../components/EquipmentSearch";
import { useEquipment } from "../hooks/useEquipment";
import type { Equipment } from "../types/equipment.types";

export default function EquipmentPage() {
  const { data: equipmentData = [], isLoading, error } = useEquipment();
  const [filteredEquipment, setFilteredEquipment] = useState<Equipment[]>([]);

  useEffect(() => {
    setFilteredEquipment(equipmentData);
  }, [equipmentData]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Gestión de Equipos</h1>
        <EquipmentFormDialog />
      </div>

      <EquipmentSearch
        equipment={equipmentData}
        onResults={(results) => setFilteredEquipment(results)}
      />

      <EquipmentList
        equipment={filteredEquipment}
        isLoading={isLoading}
        error={error}
      />
    </div>
  );
}
