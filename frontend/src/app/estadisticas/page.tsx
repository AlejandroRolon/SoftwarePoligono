"use client";

import { useEffect, useState } from "react";
import {
  BarChart3,
  Users,
  Trophy,
  TrendingUp,
  Target,
  Layers,
} from "lucide-react";
import {
  getEstadisticas,
  type Estadisticas,
} from "@/lib/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const COLORS = [
  "#f59e0b",
  "#3b82f6",
  "#10b981",
  "#8b5cf6",
  "#ef4444",
  "#06b6d4",
  "#f97316",
];

export default function EstadisticasPage() {
  const [data, setData] = useState<Estadisticas | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getEstadisticas()
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-8 w-56 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
        <div className="grid gap-4 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="h-32 rounded-2xl bg-zinc-200 dark:bg-zinc-800"
            />
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="h-80 rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-80 rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="rounded-2xl border border-red-300 bg-red-50 p-8 text-center dark:border-red-800 dark:bg-red-900/30">
        <p className="font-semibold text-red-700 dark:text-red-300">
          Error al cargar las estadísticas
        </p>
        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>
      </div>
    );
  }

  const categoriaData = Object.entries(data.porCategoria).map(([name, value]) => ({
    name,
    value,
  }));
  const modalidadData = Object.entries(data.porModalidad).map(([name, value]) => ({
    name,
    value,
  }));
  const nivelData = Object.entries(data.porNivel).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400">
          <BarChart3 className="h-6 w-6" />
        </span>
        <div>
          <h1 className="text-2xl font-bold">Estadísticas</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Resumen general del polígono de tiro
          </p>
        </div>
      </div>

      {/* Tarjetas resumen */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400">
              <Users className="h-5 w-5" />
            </span>
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Total deportistas
            </p>
          </div>
          <p className="mt-4 text-4xl font-bold">{data.totalDeportistas}</p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-400">
              <Trophy className="h-5 w-5" />
            </span>
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Medallas de ORO
            </p>
          </div>
          <p className="mt-4 text-4xl font-bold">{data.totalOro}</p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400">
              <TrendingUp className="h-5 w-5" />
            </span>
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Índice promedio general
            </p>
          </div>
          <p className="mt-4 text-4xl font-bold">
            {data.promedioGeneral.toFixed(1)}
          </p>
        </div>
      </section>

      {/* Gráficas */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-4 flex items-center gap-2">
            <Target className="h-5 w-5 text-zinc-500" />
            <h2 className="text-lg font-semibold">Deportistas por categoría</h2>
          </div>
          {categoriaData.length === 0 ? (
            <p className="py-16 text-center text-zinc-400">Sin datos</p>
          ) : (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoriaData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#8884" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid #e4e4e7",
                      fontSize: 13,
                    }}
                  />
                  <Bar dataKey="value" name="Deportistas" radius={[8, 8, 0, 0]}>
                    {categoriaData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-4 flex items-center gap-2">
            <Layers className="h-5 w-5 text-zinc-500" />
            <h2 className="text-lg font-semibold">Deportistas por modalidad</h2>
          </div>
          {modalidadData.length === 0 ? (
            <p className="py-16 text-center text-zinc-400">Sin datos</p>
          ) : (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={modalidadData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#8884" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid #e4e4e7",
                      fontSize: 13,
                    }}
                  />
                  <Bar dataKey="value" name="Deportistas" radius={[8, 8, 0, 0]}>
                    {modalidadData.map((_, i) => (
                      <Cell key={i} fill={COLORS[(i + 2) % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-zinc-500" />
            <h2 className="text-lg font-semibold">Distribución por nivel</h2>
          </div>
          {nivelData.length === 0 ? (
            <p className="py-16 text-center text-zinc-400">Sin datos</p>
          ) : (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={nivelData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    label={({ name, value }) => `${name} (${value})`}
                  >
                    {nivelData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid #e4e4e7",
                      fontSize: 13,
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Lista detallada */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-4 flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-zinc-500" />
            <h2 className="text-lg font-semibold">Resumen detallado</h2>
          </div>
          <div className="space-y-4">
            <div>
              <p className="mb-2 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                Por categoría
              </p>
              <div className="space-y-1.5">
                {categoriaData.map((item, i) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2 text-sm dark:bg-zinc-800/50"
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: COLORS[i % COLORS.length] }}
                      />
                      {item.name}
                    </span>
                    <span className="font-semibold">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                Por modalidad
              </p>
              <div className="space-y-1.5">
                {modalidadData.map((item, i) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2 text-sm dark:bg-zinc-800/50"
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{
                          backgroundColor: COLORS[(i + 2) % COLORS.length],
                        }}
                      />
                      {item.name}
                    </span>
                    <span className="font-semibold">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                Por nivel
              </p>
              <div className="space-y-1.5">
                {nivelData.map((item, i) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2 text-sm dark:bg-zinc-800/50"
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: COLORS[i % COLORS.length] }}
                      />
                      {item.name}
                    </span>
                    <span className="font-semibold">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

