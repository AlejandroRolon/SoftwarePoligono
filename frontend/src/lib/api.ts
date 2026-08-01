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

