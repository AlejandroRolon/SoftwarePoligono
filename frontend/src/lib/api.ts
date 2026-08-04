const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080/api";

export interface Deportista {
  id: number;
  nombres: string;
  apellidos: string;
  edad: number;
  categoria: string;
  modalidad: string;
  altura: number;
  peso: number;
  fotoUrl: string;
  indicePromedio: number;
  nivel: string;
  oro: number;
}

export interface Rendimiento {
  id: number;
  mes: number;
  anio: number;
  puntaje: number;
}

export interface Participacion {
  id: number;
  evento: string;
  detalle: string;
  resultado: string;
}

export interface DeportistaDetalle {
  deportista: Deportista;
  rendimientos: Rendimiento[];
  participaciones: Participacion[];
}

export interface Estadisticas {
  totalDeportistas: number;
  totalOro: number;
  promedioGeneral: number;
  porCategoria: Record<string, number>;
  porModalidad: Record<string, number>;
  porNivel: Record<string, number>;
}

const MESES = [
  "Ene", "Feb", "Mar", "Abr", "May", "Jun",
  "Jul", "Ago", "Sep", "Oct", "Nov", "Dic",
];

export function nombreMes(mes: number): string {
  return MESES[mes - 1] ?? `M${mes}`;
}

export async function getDeportistas(): Promise<Deportista[]> {
  const res = await fetch(`${API_BASE}/deportistas`);
  if (!res.ok) throw new Error(`Error ${res.status} al obtener deportistas`);
  return res.json();
}

export async function getDeportista(id: number): Promise<DeportistaDetalle> {
  const res = await fetch(`${API_BASE}/deportistas/${id}`);
  if (!res.ok) throw new Error(`Error ${res.status} al obtener deportista`);
  return res.json();
}

export async function getEstadisticas(): Promise<Estadisticas> {
  const res = await fetch(`${API_BASE}/estadisticas/resumen`);
  if (!res.ok) throw new Error(`Error ${res.status} al obtener estadísticas`);
  return res.json();
}

// ===== Entrenamiento =====

export type AreaEntrenamiento =
  | "FISICO"
  | "PSICOLOGICO"
  | "TECNICO"
  | "TECNICO_ESPECIAL"
  | "MEDICO";

export interface EntrenamientoRegistro {
  id?: number;
  deportistaId: number;
  deportistaNombre?: string;
  area: AreaEntrenamiento;
  ejercicio: string;
  dia: number;
  mes: number;
  anio: number;
  calificacion: number;
  asistencia?: "PRESENTE" | "AUSENTE";
  observaciones?: string;
}

export interface EntrenamientoFila {
  deportistaId: number;
  deportistaNombre: string;
  dia: number;
  mes: number;
  anio: number;
  ejercicio: string;
  calificacion: number;
  asistencia?: "PRESENTE" | "AUSENTE";
  general: number;
}

export interface PuntoMensual {
  mes: number;
  anio: number;
  promedio: number;
}

export interface EntrenamientoDetalle {
  deportistaId: number;
  deportistaNombre: string;
  area: AreaEntrenamiento;
  serieMensual: PuntoMensual[];
  promedioPorEjercicio: Record<string, number>;
  recomendaciones: string[];
}

export async function registrarEntrenamiento(
  deportistaId: number,
  data: Omit<EntrenamientoRegistro, "deportistaId" | "id">
): Promise<EntrenamientoRegistro> {
  const res = await fetch(`${API_BASE}/entrenamientos/${deportistaId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Error ${res.status} al registrar entrenamiento`);
  return res.json();
}

export async function getTablaEntrenamiento(
  area: AreaEntrenamiento
): Promise<EntrenamientoFila[]> {
  const res = await fetch(`${API_BASE}/entrenamientos/tabla?area=${area}`);
  if (!res.ok) throw new Error(`Error ${res.status} al obtener tabla de entrenamiento`);
  return res.json();
}

export async function getDetalleEntrenamiento(
  deportistaId: number,
  area: AreaEntrenamiento
): Promise<EntrenamientoDetalle> {
  const res = await fetch(
    `${API_BASE}/entrenamientos/detalle/${deportistaId}?area=${area}`
  );
  if (!res.ok) throw new Error(`Error ${res.status} al obtener detalle de entrenamiento`);
  return res.json();
}

