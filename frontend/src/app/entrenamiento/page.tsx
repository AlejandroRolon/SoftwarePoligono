import Link from "next/link";
import {
  Dumbbell,
  Brain,
  Crosshair,
  Target,
  Stethoscope,
  ChevronRight,
} from "lucide-react";

const areas = [
  {
    href: "/entrenamiento/fisico",
    title: "Físico",
    description:
      "Condición física, resistencia, fuerza, agilidad y flexibilidad del deportista.",
    icon: Dumbbell,
    color: "bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400",
    subitems: ["Resistencia", "Fuerza", "Agilidad", "Flexibilidad"],
  },
  {
    href: "/entrenamiento/psicologico",
    title: "Psicológico",
    description:
      "Estado mental, concentración, manejo de presión, motivación y confianza.",
    icon: Brain,
    color: "bg-purple-100 text-purple-600 dark:bg-purple-900/50 dark:text-purple-400",
    subitems: ["Concentración", "Manejo de presión", "Motivación", "Confianza"],
  },
  {
    href: "/entrenamiento/tecnico",
    title: "Técnico",
    description:
      "Técnica general de tiro: postura, empuñadura, puntería y control de respiración.",
    icon: Crosshair,
    color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400",
    subitems: ["Postura", "Empuñadura", "Puntería", "Respiración"],
  },
  {
    href: "/entrenamiento/tecnico-especial",
    title: "Técnico Especial",
    description:
      "Técnicas avanzadas y específicas según la modalidad de cada deportista.",
    icon: Target,
    color: "bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-400",
    subitems: ["Técnicas avanzadas", "Especialidad por modalidad"],
  },
  {
    href: "/entrenamiento/medico",
    title: "Médico",
    description:
      "Control médico, lesiones, rehabilitación, nutrición y estado de salud general.",
    icon: Stethoscope,
    color: "bg-red-100 text-red-600 dark:bg-red-900/50 dark:text-red-400",
    subitems: ["Lesiones", "Control médico", "Rehabilitación", "Nutrición"],
  },
];

export default function EntrenamientoPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-900/50 dark:text-indigo-400">
          <Dumbbell className="h-6 w-6" />
        </span>
        <div>
          <h1 className="text-2xl font-bold">Entrenamiento</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Áreas de evaluación del rendimiento de los deportistas
          </p>
        </div>
      </div>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {areas.map((area) => (
          <Link
            key={area.href}
            href={area.href}
            className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="flex items-center justify-between">
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${area.color}`}
              >
                <area.icon className="h-6 w-6" />
              </span>
              <ChevronRight className="h-5 w-5 text-zinc-300 transition-transform group-hover:translate-x-1 dark:text-zinc-600" />
            </div>
            <h2 className="mt-4 text-xl font-semibold">{area.title}</h2>
            <p className="mt-2 flex-1 text-sm text-zinc-600 dark:text-zinc-400">
              {area.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {area.subitems.map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                >
                  {s}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
