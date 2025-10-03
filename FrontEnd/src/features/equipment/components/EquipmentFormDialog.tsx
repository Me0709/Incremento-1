import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import EquipmentForm from "./EquipmentForm";
import { useState } from "react";

export default function EquipmentFormDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium shadow hover:opacity-90 transition">
          + Agregar equipo
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Registrar nuevo equipo</DialogTitle>
        </DialogHeader>
        <EquipmentForm onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
