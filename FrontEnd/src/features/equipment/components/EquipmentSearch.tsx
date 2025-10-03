import { useState, useEffect } from "react";
import type { Equipment } from "../types/equipment.types";
import { EquipmentStatuses, type EquipmentStatus } from "../schemas/equipment.schema";

interface EquipmentSearchProps {
  equipment: Equipment[];
  onResults: (results: Equipment[]) => void;
}

export default function EquipmentSearch({ equipment, onResults }: EquipmentSearchProps) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<EquipmentStatus | "Todos">("Todos");

  useEffect(() => {
    const filtered = equipment.filter((item) => {
      const matchesText =
        item.code.toLowerCase().includes(query.toLowerCase()) ||
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.location.toLowerCase().includes(query.toLowerCase());

      const matchesStatus = statusFilter === "Todos" || item.status === statusFilter;

      return matchesText && matchesStatus;
    });

    onResults(filtered);
  }, [query, statusFilter, equipment, onResults]);

  return (
    <div className="flex flex-col md:flex-row gap-4">
      <input
        type="text"
        placeholder="Buscar por código, nombre o ubicación..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-1 h-12 px-4 rounded-lg border border-gray-300 shadow-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-500"
      />

      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value as EquipmentStatus | "Todos")}
        className="h-12 px-4 rounded-lg border border-gray-300 shadow-sm focus:border-purple-500 focus:ring-2 focus:ring-purple-500"
      >
        <option value="Todos">Todos</option>
        {EquipmentStatuses.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>
    </div>
  );
}
