"use client";

import { Crosshair } from "lucide-react";
import AreaEntrenamiento from "@/components/AreaEntrenamiento";

export default function TecnicoPage() {
  return (
    <AreaEntrenamiento
      titulo="Entrenamiento Técnico"
      descripcion="Técnica general de tiro: postura, empuñadura, puntería y control de respiración."
      icono={Crosshair}
      color="bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400"
      area="TECNICO"
      subcategorias={[
        {
          nombre: "Postura",
          descripcion:
            "Alineación y equilibrio corporal correctos para una ejecución estable del disparo.",
        },
        {
          nombre: "Empuñadura",
          descripcion:
            "Agarrre y control correcto del arma para mejorar la precisión y el control del retroceso.",
        },
        {
          nombre: "Puntería",
          descripcion:
            "Alineación de la mira y el punto de impacto para lograr tiros precisos.",
        },
        {
          nombre: "Respiración",
          descripcion:
            "Control del ritmo respiratorio para minimizar el movimiento y estabilizar el disparo.",
        },
      ]}
    />
  );
}
