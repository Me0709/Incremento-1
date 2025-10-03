import type { Equipment } from "../types/equipment.types";
import EquipmentCard from "./EquipmentCard";

interface EquipmentListProps {
  equipment: Equipment[];
  isLoading: boolean;
  error: unknown;
}

export default function EquipmentList({ equipment, isLoading, error }: EquipmentListProps) {
  if (isLoading) return <p className="text-gray-600">Cargando equipos...</p>;
  if (error) return <p className="text-red-500">Error al cargar los equipos</p>;

  if (!equipment || equipment.length === 0) {
    return (
      <div className="p-6 text-center text-gray-500 bg-white rounded-lg shadow">
        No hay equipos registrados.
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {equipment.map((item) => (
        <EquipmentCard key={item.id} equipment={item} />
      ))}
    </div>
  );
}
