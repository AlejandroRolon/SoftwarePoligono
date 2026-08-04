"use client";

import { Dumbbell } from "lucide-react";
import AreaEntrenamiento from "@/components/AreaEntrenamiento";

export default function FisicoPage() {
  return (
    <AreaEntrenamiento
      titulo="Entrenamiento Físico"
      descripcion="Condición física, resistencia, fuerza, agilidad y flexibilidad del deportista."
      icono={Dumbbell}
      color="bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400"
      area="FISICO"
      subcategorias={[
        {
          nombre: "Resistencia",
          descripcion:
            "Capacidad del deportista para mantener un esfuerzo prolongado durante la práctica y la competencia.",
        },
        {
          nombre: "Fuerza",
          descripcion:
            "Nivel de fuerza muscular aplicado a la postura y estabilidad del tiro.",
        },
        {
          nombre: "Agilidad",
          descripcion:
            "Capacidad de movimiento rápido y coordinado para posicionarse correctamente.",
        },
        {
          nombre: "Flexibilidad",
          descripcion:
            "Rango de movimiento articular y elasticidad muscular que favorece la técnica.",
        },
      ]}
    />
  );
}

