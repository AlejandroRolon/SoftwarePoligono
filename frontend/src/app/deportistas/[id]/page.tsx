"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  User,
  Medal,
  TrendingUp,
  Trophy,
  CalendarDays,
  Ruler,
  Weight,
  Target,
  Award,
} from "lucide-react";
import {
  getDeportista,
  nombreMes,
  type DeportistaDetalle,
} from "@/lib/api";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function DetalleDeportistaPage() {
  const params = useParams<{ id: string }>();
  const id = Number(params.id);

  const [data, setData] = useState<DeportistaDetalle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    getDeportista(id)
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-8 w-48 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="h-96 rounded-2xl bg-zinc-200 dark:bg-zinc-800 lg:col-span-1" />
          <div className="h-96 rounded-2xl bg-zinc-200 dark:bg-zinc-800 lg:col-span-2" />
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="rounded-2xl border border-red-300 bg-red-50 p-8 text-center dark:border-red-800 dark:bg-red-900/30">
        <p className="font-semibold text-red-700 dark:text-red-300">
          Error al cargar el deportista
        </p>
        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>
        <Link
          href="/deportistas"
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white dark:bg-zinc-50 dark:text-zinc-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al listado
        </Link>
      </div>
    );
  }

  const { deportista, rendimientos, participaciones } = data;

  const chartData = rendimientos.map((r) => ({
    label: `${nombreMes(r.mes)} ${r.anio}`,
    Puntaje: r.puntaje,
  }));

  const eventosEsperados = [
    "Juegos Nacionales 2027",
    "Juegos Juveniles 2028",
    "CAM RC 2025",
    "CAM RC 2026",
    "CAMP RC 2027",
    "Participación en Válida Nac.",
  ];

  const infoRows = [
    { icon: Target, label: "Categoría", value: deportista.categoria },
    { icon: Trophy, label: "Modalidad", value: deportista.modalidad },
    { icon: CalendarDays, label: "Edad", value: `${deportista.edad} años` },
    { icon: Ruler, label: "Altura", value: `${deportista.altura} cm` },
    { icon: Weight, label: "Peso", value: `${deportista.peso} kg` },
    { icon: TrendingUp, label: "Índice promedio", value: deportista.indicePromedio?.toFixed(1) },
    { icon: Medal, label: "Nivel", value: deportista.nivel },
    { icon: Trophy, label: "Medallas ORO", value: String(deportista.oro) },
  ];

  return (
    <div className="space-y-8">
      <Link
        href="/deportistas"
        className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver a Deportistas
      </Link>

      {/* Cabecera */}
      <section className="flex flex-col items-center gap-6 rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:flex-row">
        <img
          src={deportista.fotoUrl}
          alt={`${deportista.nombres} ${deportista.apellidos}`}
          className="h-40 w-40 rounded-3xl object-cover ring-4 ring-amber-100 dark:ring-amber-900/30"
        />
        <div className="text-center sm:text-left">
          <h1 className="text-3xl font-bold">
            {deportista.nombres} {deportista.apellidos}
          </h1>
          <p className="mt-2 flex items-center justify-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 sm:justify-start">
            <Medal className="h-4 w-4 text-amber-500" />
            {deportista.categoria} · {deportista.modalidad}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-400">
              Índice promedio: {deportista.indicePromedio?.toFixed(1)}
            </span>
            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700 dark:bg-blue-900/50 dark:text-blue-400">
              Nivel: {deportista.nivel}
            </span>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-bold text-amber-700 dark:bg-amber-900/50 dark:text-amber-400">
              🏅 {deportista.oro} ORO
            </span>
          </div>
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Datos personales */}
        <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-4 flex items-center gap-2">
            <User className="h-5 w-5 text-zinc-500" />
            <h2 className="text-lg font-semibold">Datos personales</h2>
          </div>
          <dl className="space-y-3">
            {infoRows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-xl bg-zinc-50 px-4 py-3 dark:bg-zinc-800/50"
              >
                <dt className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                  <row.icon className="h-4 w-4" />
                  {row.label}
                </dt>
                <dd className="text-sm font-semibold">{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Gráfica de rendimiento */}
        <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-zinc-500" />
              <h2 className="text-lg font-semibold">
                Puntaje por mes — Gráfica
              </h2>
            </div>
            <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
              {rendimientos.length} registros
            </span>
          </div>

          {chartData.length === 0 ? (
            <div className="flex h-80 items-center justify-center rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700">
              <p className="text-zinc-400">Sin datos de rendimiento mensual</p>
            </div>
          ) : (
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 8, right: 16, bottom: 8, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#8884" />
                  <XAxis dataKey="label" tick={{ fontSize: 12 }} interval="preserveStartEnd" />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                  <Tooltip
                    formatter={(value) => [`${Number(value)} pts`, "Puntaje"]}
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid #e4e4e7",
                      fontSize: 13,
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="Puntaje"
                    stroke="#f59e0b"
                    strokeWidth={3}
                    dot={{ r: 4, fill: "#f59e0b" }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </section>
      </div>

      {/* Participaciones en eventos */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-4 flex items-center gap-2">
          <Award className="h-5 w-5 text-zinc-500" />
          <h2 className="text-lg font-semibold">Participación en eventos</h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {eventosEsperados.map((evt) => {
            const participacion = participaciones.find((p) => p.evento === evt);
            return (
              <div
                key={evt}
                className={`rounded-xl border p-4 ${
                  participacion
                    ? "border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-800/50"
                    : "border-dashed border-zinc-300 bg-transparent dark:border-zinc-700"
                }`}
              >
                <p className="text-sm font-semibold">{evt}</p>
                {participacion ? (
                  <div className="mt-2 space-y-1">
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {participacion.detalle}
                    </p>
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-bold ${
                        participacion.resultado === "Oro"
                          ? "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-400"
                          : participacion.resultado === "Plata"
                            ? "bg-zinc-200 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200"
                            : participacion.resultado === "Bronce"
                              ? "bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-400"
                              : participacion.resultado === "Primer lugar" ||
                                  participacion.resultado === "Segundo lugar" ||
                                  participacion.resultado === "Tercer lugar"
                                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-400"
                                : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                      }`}
                    >
                      {participacion.resultado}
                    </span>
                  </div>
                ) : (
                  <p className="mt-2 text-xs text-zinc-400 dark:text-zinc-500">
                    Sin participación registrada
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

