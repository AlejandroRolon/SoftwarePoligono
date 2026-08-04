"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Plus,
  History,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Lightbulb,
  Check,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  getDeportistas,
  registrarEntrenamiento,
  getTablaEntrenamiento,
  getDetalleEntrenamiento,
  nombreMes,
  type Deportista,
  type AreaEntrenamiento,
  type EntrenamientoFila,
  type EntrenamientoDetalle,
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

interface Subcategoria {
  nombre: string;
  descripcion: string;
}

interface AreaEntrenamientoProps {
  titulo: string;
  descripcion: string;
  icono: LucideIcon;
  color: string;
  area: AreaEntrenamiento;
  subcategorias: Subcategoria[];
}

export default function AreaEntrenamiento({
  titulo,
  descripcion,
  icono: Icono,
  color,
  area,
  subcategorias,
}: AreaEntrenamientoProps) {
  const [selected, setSelected] = useState<string>(subcategorias[0]?.nombre ?? "");
  const [view, setView] = useState<"detalle" | "registro" | "estadisticas">(
    "detalle"
  );

  // Datos para formulario
  const [deportistas, setDeportistas] = useState<Deportista[]>([]);
  const [formDeportista, setFormDeportista] = useState("");
  const [formEjercicio, setFormEjercicio] = useState(subcategorias[0]?.nombre ?? "");
  const [formDia, setFormDia] = useState(new Date().getDate());
  const [formMes, setFormMes] = useState(new Date().getMonth() + 1);
  const [formAnio, setFormAnio] = useState(new Date().getFullYear());
const [formCalificacion, setFormCalificacion] = useState(50);
  const [formAsistencia, setFormAsistencia] = useState<"" | "PRESENTE" | "AUSENTE">("");
  const [formObservaciones, setFormObservaciones] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Datos de estadísticas
  const [filas, setFilas] = useState<EntrenamientoFila[]>([]);
  const [loadingStats, setLoadingStats] = useState(false);
  const [detalle, setDetalle] = useState<EntrenamientoDetalle | null>(null);
  const [detalleDeportista, setDetalleDeportista] = useState<number | null>(null);
  const [loadingDetalle, setLoadingDetalle] = useState(false);

  useEffect(() => {
    getDeportistas()
      .then((d) => setDeportistas(d))
      .catch(() => setDeportistas([]));
  }, []);

  const cargarTabla = () => {
    setLoadingStats(true);
    getTablaEntrenamiento(area)
      .then(setFilas)
      .catch(() => setFilas([]))
      .finally(() => setLoadingStats(false));
  };

  const verDetalle = (deportistaId: number) => {
    setDetalleDeportista(deportistaId);
    setLoadingDetalle(true);
    getDetalleEntrenamiento(deportistaId, area)
      .then(setDetalle)
      .catch(() => setDetalle(null))
      .finally(() => setLoadingDetalle(false));
  };

  const manejarAsistencia = (tipo: "PRESENTE" | "AUSENTE") => {
    setFormAsistencia(tipo);
    if (tipo === "AUSENTE") {
      setFormCalificacion(20); // Rango automático 10-30 (punto medio)
    }
  };

  const handleGuardar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formDeportista) {
      setSaveMsg({ type: "err", text: "Selecciona un deportista." });
      return;
    }
    if (!formAsistencia) {
      setSaveMsg({
        type: "err",
        text: "Marca la asistencia (presente o ausente) para poder registrar.",
      });
      return;
    }
    setSaving(true);
    setSaveMsg(null);
    try {
      await registrarEntrenamiento(Number(formDeportista), {
        area,
        ejercicio: formEjercicio,
        dia: formDia,
        mes: formMes,
        anio: formAnio,
        calificacion: formCalificacion,
        asistencia: formAsistencia,
        observaciones: formObservaciones || undefined,
      });
      setSaveMsg({ type: "ok", text: "Registro guardado correctamente." });
      setFormObservaciones("");
      setFormCalificacion(50);
      setFormAsistencia("");
    } catch (err) {
      setSaveMsg({
        type: "err",
        text: err && typeof err === "object" && "message" in err
          ? String((err as Error).message)
          : "Error al guardar el registro.",
      });
    } finally {
      setSaving(false);
    }
  };

  const categoriaCalificacion = (
    valor: number
  ): { label: string; clase: string } => {
    if (valor <= 30)
      return {
        label: "Mala",
        clase:
          "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-400",
      };
    if (valor <= 60)
      return {
        label: "Regular",
        clase:
          "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-400",
      };
    return {
      label: "Buena",
      clase:
        "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-400",
    };
  };

  const chartData = (detalle?.serieMensual ?? []).map((p) => ({
    label: `${nombreMes(p.mes)} ${p.anio}`,
    Promedio: p.promedio,
  }));

  return (
    <div className="space-y-6">
      <Link
        href="/entrenamiento"
        className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver a Entrenamiento
      </Link>

      {/* Cabecera del área */}
      <section className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span
              className={`flex h-14 w-14 items-center justify-center rounded-2xl ${color}`}
            >
              <Icono className="h-7 w-7" />
            </span>
            <div>
              <h1 className="text-2xl font-bold">{titulo}</h1>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                {descripcion}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setView("detalle")}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                view === "detalle"
                  ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400"
              }`}
            >
              Detalle
            </button>
            <button
              onClick={() => {
                setView("registro");
              }}
              className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                view === "registro"
                  ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400"
              }`}
            >
              <Plus className="h-4 w-4" />
              Registrar
            </button>
            <button
              onClick={() => {
                setView("estadisticas");
                cargarTabla();
              }}
              className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                view === "estadisticas"
                  ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400"
              }`}
            >
              <BarChart3 className="h-4 w-4" />
              Estadísticas
            </button>
          </div>
        </div>
      </section>

      {/* Vista: Detalle */}
      {view === "detalle" && (
        <>
          <section className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex flex-wrap gap-2">
              {subcategorias.map((s) => (
                <button
                  key={s.nombre}
                  onClick={() => setSelected(s.nombre)}
                  className={`rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                    selected === s.nombre
                      ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
                      : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
                  }`}
                >
                  {s.nombre}
                </button>
              ))}
            </div>
          </section>
          <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-lg font-semibold">{selected}</h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {subcategorias.find((s) => s.nombre === selected)?.descripcion}
            </p>
            <div className="mt-6 rounded-xl border border-dashed border-zinc-300 p-8 text-center text-sm text-zinc-400 dark:border-zinc-700">
              Descripción de la subcategoría{" "}
              <span className="font-semibold">{selected}</span> de{" "}
              <span className="font-semibold">{titulo}</span>.
            </div>
          </section>
        </>
      )}

      {/* Vista: Registrar */}
      {view === "registro" && (
        <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Plus className="h-5 w-5 text-zinc-500" />
              <h2 className="text-lg font-semibold">Nuevo registro — {titulo}</h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-lg bg-zinc-100 px-3 py-1.5 text-xs font-semibold text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                Asistencia
              </span>
              <button
                type="button"
                onClick={() => manejarAsistencia("PRESENTE")}
                className={`flex h-9 w-9 items-center justify-center rounded-xl border-2 text-sm font-bold transition-all ${
                  formAsistencia === "PRESENTE"
                    ? "border-emerald-500 bg-emerald-100 text-emerald-600 dark:border-emerald-400 dark:bg-emerald-900/50 dark:text-emerald-400"
                    : "border-zinc-300 bg-white text-zinc-400 hover:bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-500"
                }`}
              >
                <Check className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => manejarAsistencia("AUSENTE")}
                className={`flex h-9 w-9 items-center justify-center rounded-xl border-2 text-sm font-bold transition-all ${
                  formAsistencia === "AUSENTE"
                    ? "border-red-500 bg-red-100 text-red-600 dark:border-red-400 dark:bg-red-900/50 dark:text-red-400"
                    : "border-zinc-300 bg-white text-zinc-400 hover:bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-500"
                }`}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
          <form onSubmit={handleGuardar} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Deportista
                </label>
                <select
                  value={formDeportista}
                  onChange={(e) => setFormDeportista(e.target.value)}
                  className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800"
                  required
                >
                  <option value="">Selecciona un deportista</option>
                  {deportistas.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.nombres} {d.apellidos}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Tipo de ejercicio
                </label>
                <select
                  value={formEjercicio}
                  onChange={(e) => setFormEjercicio(e.target.value)}
                  className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800"
                >
                  {subcategorias.map((s) => (
                    <option key={s.nombre} value={s.nombre}>
                      {s.nombre}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Día
                </label>
                <input
                  type="number"
                  min={1}
                  max={31}
                  value={formDia}
                  onChange={(e) => setFormDia(Number(e.target.value))}
                  className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800"
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Mes
                </label>
                <select
                  value={formMes}
                  onChange={(e) => setFormMes(Number(e.target.value))}
                  className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800"
                >
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                    <option key={m} value={m}>
                      {nombreMes(m)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  Año
                </label>
                <input
                  type="number"
                  value={formAnio}
                  onChange={(e) => setFormAnio(Number(e.target.value))}
                  className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800"
                  required
                />
              </div>
              <div>
                <div className="mb-1 flex items-center justify-between gap-2">
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    Calificación (10-100)
                  </label>
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${
                      categoriaCalificacion(formCalificacion).clase
                    }`}
                  >
                    {categoriaCalificacion(formCalificacion).label}
                  </span>
                </div>
                <input
                  type="number"
                  min={10}
                  max={100}
                  value={formCalificacion}
                  onChange={(e) => setFormCalificacion(Number(e.target.value))}
                  disabled={formAsistencia === "AUSENTE"}
                  className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm focus:border-zinc-500 focus:outline-none disabled:cursor-not-allowed disabled:bg-zinc-100 disabled:text-zinc-400 dark:border-zinc-700 dark:bg-zinc-800 dark:disabled:bg-zinc-800/50"
                  required
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 rounded-xl bg-zinc-50 p-3 text-xs text-zinc-600 dark:bg-zinc-800/50 dark:text-zinc-400">
              <span className="font-semibold">Escala:</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2 py-0.5 font-semibold text-red-700 dark:bg-red-900/50 dark:text-red-400">
                10-30 Mala
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 font-semibold text-amber-700 dark:bg-amber-900/50 dark:text-amber-400">
                30-60 Regular
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 font-semibold text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-400">
                60-100 Buena
              </span>
              {formAsistencia === "AUSENTE" && (
                <span className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400">
                  Calificación automática (10-30) por ausencia
                </span>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Observaciones
              </label>
              <textarea
                value={formObservaciones}
                onChange={(e) => setFormObservaciones(e.target.value)}
                rows={3}
                className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-sm focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800"
              />
            </div>

            {saveMsg && (
              <div
                className={`rounded-xl p-3 text-sm ${
                  saveMsg.type === "ok"
                    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
                    : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
                }`}
              >
                {saveMsg.text}
              </div>
            )}

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:opacity-50"
            >
              <Plus className="h-4 w-4" />
              {saving ? "Guardando..." : "Guardar registro"}
            </button>
          </form>
        </section>
      )}

      {/* Vista: Estadísticas */}
      {view === "estadisticas" && (
        <>
          <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-zinc-500" />
                <h2 className="text-lg font-semibold">Estadísticas — {titulo}</h2>
              </div>
              <button
                onClick={cargarTabla}
                className="text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
              >
                Actualizar
              </button>
            </div>

            {loadingStats ? (
              <div className="py-10 text-center text-sm text-zinc-400">
                Cargando estadísticas...
              </div>
            ) : filas.length === 0 ? (
              <div className="rounded-xl border border-dashed border-zinc-300 p-10 text-center text-sm text-zinc-400 dark:border-zinc-700">
                No hay registros de entrenamiento en esta área todavía.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-zinc-200 text-xs uppercase text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
                      <th className="px-3 py-2">Deportista</th>
                      <th className="px-3 py-2">Fecha</th>
                      <th className="px-3 py-2">Ejercicio</th>
                      <th className="px-3 py-2">Calificación</th>
                      <th className="px-3 py-2">Asistencia</th>
                      <th className="px-3 py-2">General</th>
                      <th className="px-3 py-2 text-right">Detalle</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filas.map((f, i) => (
                      <tr
                        key={i}
                        className="border-b border-zinc-100 dark:border-zinc-800"
                      >
                        <td className="px-3 py-2 font-medium">
                          {f.deportistaNombre}
                        </td>
                        <td className="px-3 py-2">
                          {f.dia}/{f.mes}/{f.anio}
                        </td>
                        <td className="px-3 py-2">{f.ejercicio}</td>
                        <td className="px-3 py-2">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${categoriaCalificacion(f.calificacion).clase}`}
                          >
                            {f.calificacion}
                          </span>
                        </td>
                        <td className="px-3 py-2">
                          {f.asistencia === "AUSENTE" ? (
                            <span
                              className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-700 dark:bg-red-900/50 dark:text-red-400"
                            >
                              <X className="h-3 w-3" />
                              Ausente
                            </span>
                          ) : (
                            <span
                              className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-400"
                            >
                              <Check className="h-3 w-3" />
                              Presente
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-2">
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-400">
                            {f.general}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-right">
                          <button
                            onClick={() => verDetalle(f.deportistaId)}
                            className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900"
                          >
                            <BarChart3 className="h-3.5 w-3.5" />
                            Ver detalle
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Detalle con gráfica */}
          {detalleDeportista && (
            <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-zinc-500" />
                  <h3 className="text-lg font-semibold">
                    Detalle — {detalle?.deportistaNombre}
                  </h3>
                </div>
                <button
                  onClick={() => setDetalleDeportista(null)}
                  className="text-sm font-medium text-zinc-500 hover:underline"
                >
                  Cerrar
                </button>
              </div>

              {loadingDetalle ? (
                <div className="py-10 text-center text-sm text-zinc-400">
                  Cargando detalle...
                </div>
              ) : detalle ? (
                <div className="grid gap-6 lg:grid-cols-2">
                  <div>
                    <h4 className="mb-3 text-sm font-semibold text-zinc-600 dark:text-zinc-400">
                      General mensual (0-100)
                    </h4>
                    {chartData.length === 0 ? (
                      <p className="py-10 text-center text-sm text-zinc-400">
                        Sin datos mensuales
                      </p>
                    ) : (
                      <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart
                            data={chartData}
                            margin={{ top: 8, right: 16, bottom: 8, left: 0 }}
                          >
                            <CartesianGrid strokeDasharray="3 3" stroke="#8884" />
                            <XAxis
                              dataKey="label"
                              tick={{ fontSize: 12 }}
                              interval="preserveStartEnd"
                            />
                            <YAxis
                              domain={[0, 100]}
                              tick={{ fontSize: 12 }}
                            />
                            <Tooltip
                              formatter={(value) => [`${Number(value)} pts`, "Promedio"]}
                              contentStyle={{
                                borderRadius: 12,
                                border: "1px solid #e4e4e7",
                                fontSize: 13,
                              }}
                            />
                            <Legend />
                            <Line
                              type="monotone"
                              dataKey="Promedio"
                              stroke="#f59e0b"
                              strokeWidth={3}
                              dot={{ r: 4, fill: "#f59e0b" }}
                              activeDot={{ r: 6 }}
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="mb-2 text-sm font-semibold text-zinc-600 dark:text-zinc-400">
                        Promedio por ejercicio
                      </h4>
                      <div className="space-y-1.5">
                        {Object.entries(detalle.promedioPorEjercicio).map(
                          ([ej, prom]) => (
                            <div
                              key={ej}
                              className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2 text-sm dark:bg-zinc-800/50"
                            >
                              <span>{ej}</span>
                              <span className="font-semibold">{prom}</span>
                            </div>
                          )
                        )}
                      </div>
                    </div>

                    <div>
                      <h4 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-zinc-600 dark:text-zinc-400">
                        <Lightbulb className="h-4 w-4 text-amber-500" />
                        Recomendaciones
                      </h4>
                      <div className="space-y-2">
                        {detalle.recomendaciones.map((rec, i) => {
                          const esMejora = rec.toLowerCase().includes("mejorado") ||
                            rec.toLowerCase().includes("estable");
                          const esBaja = rec.toLowerCase().includes("baj") ||
                            rec.toLowerCase().includes("menor rendimiento");
                          return (
                            <div
                              key={i}
                              className={`flex items-start gap-2 rounded-lg p-3 text-sm ${
                                esBaja
                                  ? "bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-300"
                                  : esMejora
                                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
                                    : "bg-zinc-50 text-zinc-700 dark:bg-zinc-800/50 dark:text-zinc-300"
                              }`}
                            >
                              {esBaja ? (
                                <TrendingDown className="mt-0.5 h-4 w-4 shrink-0" />
                              ) : esMejora ? (
                                <TrendingUp className="mt-0.5 h-4 w-4 shrink-0" />
                              ) : (
                                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0" />
                              )}
                              <span>{rec}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="py-8 text-center text-sm text-zinc-400">
                  No se pudo cargar el detalle.
                </p>
              )}
            </section>
          )}
        </>
      )}
    </div>
  );
}
