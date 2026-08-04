"use client";

import { Stethoscope } from "lucide-react";
import AreaEntrenamiento from "@/components/AreaEntrenamiento";

export default function MedicoPage() {
  return (
    <AreaEntrenamiento
      titulo="Control Médico"
      descripcion="Control médico, lesiones, rehabilitación, nutrición y estado de salud general del deportista."
      icono={Stethoscope}
      color="bg-red-100 text-red-600 dark:bg-red-900/50 dark:text-red-400"
      area="MEDICO"
      subcategorias={[
        {
          nombre: "Lesiones",
          descripcion:
            "Registro de lesiones, su evolución y el estado de recuperación del deportista.",
        },
        {
          nombre: "Control médico",
          descripcion:
            "Evaluaciones médicas periódicas, análisis y seguimiento del estado de salud.",
        },
        {
          nombre: "Rehabilitación",
          descripcion:
            "Planes de recuperación y terapias para volver al rendimiento óptimo.",
        },
        {
          nombre: "Nutrición",
          descripcion:
            "Planificación alimentaria y seguimiento nutricional para el rendimiento deportivo.",
        },
      ]}
    />
  );
}
