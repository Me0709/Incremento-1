import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { EquipmentSchema } from "../schemas/equipment.schema";
import { Button } from "@/components/ui/button";
import { useCreateEquipment } from "../hooks/useEquipment";
import { toast } from "sonner";
import type { EquipmentFormData } from "../types/equipment.types";

type EquipmentFormProps = {
  onSuccess?: () => void;
};

export default function EquipmentForm({ onSuccess }: EquipmentFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<EquipmentFormData>({
    resolver: zodResolver(EquipmentSchema),
  });

  const createEquipmentMutation = useCreateEquipment();

  const onSubmit = (data: EquipmentFormData) => {
    createEquipmentMutation.mutate(data, {
      onSuccess: () => {
        toast.success("Equipo registrado exitosamente");
        reset();
        onSuccess?.();
      },
      onError: () => {
        toast.error("Ocurrió un error intentando añadir el equipo");
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label className="block text-base font-medium text-gray-700">Código</label>
        <input
          type="text"
          {...register("code")}
          placeholder="Ingrese el código del equipo"
          className="mt-2 block w-full h-12 px-4 rounded-lg border border-gray-300 shadow-sm 
            focus:border-purple-500 focus:ring-2 focus:ring-purple-500 text-base"
        />
        {errors.code && <p className="text-red-500 text-sm mt-1">{errors.code.message}</p>}
      </div>

      <div>
        <label className="block text-base font-medium text-gray-700">Nombre</label>
        <input
          type="text"
          {...register("name")}
          placeholder="Ingrese el nombre del equipo"
          className="mt-2 block w-full h-12 px-4 rounded-lg border border-gray-300 shadow-sm 
            focus:border-purple-500 focus:ring-2 focus:ring-purple-500 text-base"
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
      </div>

      <div>
        <label className="block text-base font-medium text-gray-700">Descripción</label>
        <input
          type="text"
          {...register("description")}
          placeholder="Ingrese la descripción"
          className="mt-2 block w-full h-12 px-4 rounded-lg border border-gray-300 shadow-sm 
            focus:border-purple-500 focus:ring-2 focus:ring-purple-500 text-base"
        />
        {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
      </div>

      <div>
        <label className="block text-base font-medium text-gray-700">Ubicación</label>
        <input
          type="text"
          {...register("location")}
          placeholder="Ingrese la ubicación"
          className="mt-2 block w-full h-12 px-4 rounded-lg border border-gray-300 shadow-sm 
            focus:border-purple-500 focus:ring-2 focus:ring-purple-500 text-base"
        />
        {errors.location && <p className="text-red-500 text-sm mt-1">{errors.location.message}</p>}
      </div>

      <div>
        <label className="block text-base font-medium text-gray-700">Estado</label>
        <select
          {...register("status")}
          className="mt-2 block w-full h-12 px-4 rounded-lg border border-gray-300 shadow-sm 
            focus:border-purple-500 focus:ring-2 focus:ring-purple-500 text-base"
        >
          <option value="">Seleccione un estado</option>
          <option value="Disponible">Disponible</option>
          <option value="Prestado">Prestado</option>
          <option value="Mantenimiento">Mantenimiento</option>
        </select>
        {errors.status && <p className="text-red-500 text-sm mt-1">{errors.status.message}</p>}
      </div>

      <Button
        type="submit"
        className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-blue-500 to-purple-600 
          text-white shadow-md hover:from-blue-600 hover:to-purple-700"
      >
        Guardar equipo
      </Button>
    </form>
  );
}
