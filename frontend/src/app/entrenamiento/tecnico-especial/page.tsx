"use client";

import { Target } from "lucide-react";
import AreaEntrenamiento from "@/components/AreaEntrenamiento";

export default function TecnicoEspecialPage() {
  return (
    <AreaEntrenamiento
      titulo="Entrenamiento Técnico Especial"
      descripcion="Técnicas avanzadas y específicas según la modalidad de cada deportista."
      icono={Target}
      color="bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-400"
      area="TECNICO_ESPECIAL"
      subcategorias={[
        {
          nombre: "Técnicas avanzadas",
          descripcion:
            "Habilidades de alto nivel para perfeccionar la ejecución en situaciones de competencia.",
        },
        {
          nombre: "Especialidad por modalidad",
          descripcion:
            "Técnicas particulares de cada modalidad (foso, skeet, rifle, pistola, etc.).",
        },
      ]}
    />
  );
}
