"use client";

import { Brain } from "lucide-react";
import AreaEntrenamiento from "@/components/AreaEntrenamiento";

export default function PsicologicoPage() {
  return (
    <AreaEntrenamiento
      titulo="Entrenamiento Psicológico"
      descripcion="Estado mental, concentración, manejo de presión, motivación y confianza del deportista."
      icono={Brain}
      color="bg-purple-100 text-purple-600 dark:bg-purple-900/50 dark:text-purple-400"
      area="PSICOLOGICO"
      subcategorias={[
        {
          nombre: "Concentración",
          descripcion:
            "Capacidad para mantener el foco en la tarea durante entrenamientos y competencias.",
        },
        {
          nombre: "Manejo de presión",
          descripcion:
            "Habilidad para controlar la ansiedad y mantener el rendimiento en situaciones de alta exigencia.",
        },
        {
          nombre: "Motivación",
          descripcion:
            "Nivel de impulso y compromiso hacia las metas deportivas y el entrenamiento continuo.",
        },
        {
          nombre: "Confianza",
          descripcion:
            "Seguridad del deportista en sus capacidades y en su desempeño competitivo.",
        },
      ]}
    />
  );
}
