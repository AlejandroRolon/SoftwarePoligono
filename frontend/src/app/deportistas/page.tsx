"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Users, Medal, TrendingUp, ChevronRight } from "lucide-react";
import { getDeportistas, type Deportista } from "@/lib/api";

export default function DeportistasPage() {
  const [deportistas, setDeportistas] = useState<Deportista[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getDeportistas()
      .then(setDeportistas)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400">
          <Users className="h-6 w-6" />
        </span>
        <div>
          <h1 className="text-2xl font-bold">Deportistas</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {deportistas.length} deportistas registrados
          </p>
        </div>
      </div>

      {loading && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-64 animate-pulse rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800"
            />
          ))}
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/30 dark:text-red-300">
          <p className="font-semibold">Error al cargar los deportistas</p>
          <p className="mt-1">{error}</p>
          <p className="mt-2 text-xs opacity-80">
            Verifica que el backend esté corriendo en{" "}
            <code className="rounded bg-red-100 px-1 py-0.5 dark:bg-red-900/50">
              http://localhost:8080
            </code>
          </p>
        </div>
      )}

      {!loading && !error && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {deportistas.map((d) => (
            <div
              key={d.id}
              className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex items-start gap-4">
                <img
                  src={d.fotoUrl}
                  alt={`${d.nombres} ${d.apellidos}`}
                  className="h-16 w-16 rounded-2xl object-cover ring-2 ring-zinc-200 dark:ring-zinc-700"
                />
                <div className="min-w-0">
                  <h2 className="truncate font-semibold">
                    {d.nombres} {d.apellidos}
                  </h2>
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    <Medal className="h-3.5 w-3.5 text-amber-500" />
                    {d.categoria} · {d.modalidad}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-400">
                    <TrendingUp className="h-3 w-3" />
                    Índice: {d.indicePromedio?.toFixed(1) ?? "—"}
                  </span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                <div className="rounded-lg bg-zinc-50 p-2 dark:bg-zinc-800/50">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Nivel</p>
                  <p className="font-semibold">{d.nivel}</p>
                </div>
                <div className="rounded-lg bg-zinc-50 p-2 dark:bg-zinc-800/50">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Edad</p>
                  <p className="font-semibold">{d.edad} años</p>
                </div>
                <div className="rounded-lg bg-zinc-50 p-2 dark:bg-zinc-800/50">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Altura</p>
                  <p className="font-semibold">{d.altura} cm</p>
                </div>
                <div className="rounded-lg bg-zinc-50 p-2 dark:bg-zinc-800/50">
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Peso</p>
                  <p className="font-semibold">{d.peso} kg</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-700 dark:bg-amber-900/50 dark:text-amber-400">
                  🏅 {d.oro} ORO
                </span>
                <Link
                  href={`/deportistas/${d.id}`}
                  className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-300"
                >
                  Ver detalle
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && !error && deportistas.length === 0 && (
        <div className="rounded-2xl border border-dashed border-zinc-300 p-12 text-center dark:border-zinc-700">
          <p className="text-lg font-medium text-zinc-500 dark:text-zinc-400">
            No hay deportistas registrados
          </p>
          <p className="mt-1 text-sm text-zinc-400 dark:text-zinc-500">
            Verifica que los datos semilla se hayan cargado en la base de datos.
          </p>
        </div>
      )}
    </div>
  );
}

