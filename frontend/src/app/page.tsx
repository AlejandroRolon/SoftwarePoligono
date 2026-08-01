import Link from "next/link";
import { Users, BarChart3, TrendingUp, Award } from "lucide-react";

export default function Home() {
  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-500 via-orange-500 to-red-500 p-8 text-white sm:p-12">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
            Plataforma de Gestión
            <br />
            Polígono de Tiro
          </h1>
          <p className="mt-4 text-lg text-white/90">
            Administra deportistas, evalúa su rendimiento mensual y analiza
            estadísticas de participación en competencias nacionales e internacionales.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/deportistas"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-orange-600 shadow-lg transition-transform hover:scale-105"
            >
              <Users className="h-5 w-5" />
              Ver Deportistas
            </Link>
            <Link
              href="/estadisticas"
              className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-5 py-3 font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
            >
              <BarChart3 className="h-5 w-5" />
              Ver Estadísticas
            </Link>
          </div>
        </div>
      </section>

      {/* Feature cards */}
      <section className="grid gap-6 sm:grid-cols-3">
        <Link
          href="/deportistas"
          className="group rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400">
            <Users className="h-6 w-6" />
          </span>
          <h2 className="mt-4 text-xl font-semibold">Deportistas</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Consulta el listado completo, datos personales y rendimiento individual de
            cada deportista.
          </p>
        </Link>

        <Link
          href="/estadisticas"
          className="group rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400">
            <BarChart3 className="h-6 w-6" />
          </span>
          <h2 className="mt-4 text-xl font-semibold">Estadísticas</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Resumen general por categoría, modalidad y nivel de los deportistas.
          </p>
        </Link>

        <Link
          href="/deportistas"
          className="group rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-600 dark:bg-purple-900/50 dark:text-purple-400">
            <TrendingUp className="h-6 w-6" />
          </span>
          <h2 className="mt-4 text-xl font-semibold">Rendimiento</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Gráficas lineales de puntaje por mes, índice promedio y nivel de cada
            deportista.
          </p>
        </Link>
      </section>

      {/* Competiciones */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-400">
            <Award className="h-5 w-5" />
          </span>
          <h2 className="text-xl font-semibold">Eventos y competencias</h2>
        </div>
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
          El sistema registra la participación de cada deportista en:
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Juegos Nacionales 2027",
            "Juegos Juveniles 2028",
            "CAM RC 2025",
            "CAM RC 2026",
            "CAMP RC 2027",
            "Participación en Válida Nac.",
          ].map((evt) => (
            <div
              key={evt}
              className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm font-medium dark:border-zinc-800 dark:bg-zinc-800/50"
            >
              <Award className="h-4 w-4 shrink-0 text-amber-500" />
              {evt}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

