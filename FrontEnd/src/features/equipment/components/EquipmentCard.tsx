import type { Equipment } from "../types/equipment.types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Tag, Info } from "lucide-react";

function getStatusClasses(status: Equipment["status"]) {
  switch (status) {
    case "Disponible":
      return "bg-green-100 text-green-800 border-green-200";
    case "Prestado":
      return "bg-yellow-100 text-yellow-800 border-yellow-200";
    case "Mantenimiento":
      return "bg-red-100 text-red-800 border-red-200";
    default:
      return "bg-gray-100 text-gray-800";
  }
}

export default function EquipmentCard({ equipment }: { equipment: Equipment }) {
  return (
    <Card className="rounded-xl hover:shadow-lg transition-shadow">
      <CardHeader>
        <CardTitle>
          <Tag className="w-5 h-5 text-indigo-600" />
          {equipment.code}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3 text-gray-700">
        <div className="flex items-start gap-3">
          <Info className="w-4 h-4 text-blue-500 mt-1" />
          <div>
            <div className="text-sm text-gray-500">Descripción</div>
            <div className="text-base font-medium text-gray-800">{equipment.description}</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <MapPin className="w-4 h-4 text-pink-500" />
          <div>
            <div className="text-sm text-gray-500">Ubicación</div>
            <div className="text-sm text-gray-800">{equipment.location}</div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-sm text-gray-500">Estado</div>
            <Badge
              className={`${getStatusClasses(equipment.status)} ml-2 px-3 py-1`}
              variant="outline"
            >
              {equipment.status}
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
