package com.example.poligono.service;

import com.example.poligono.dto.EntrenamientoDetalleDTO;
import com.example.poligono.dto.EntrenamientoDTO;
import com.example.poligono.dto.EntrenamientoFilaDTO;
import com.example.poligono.model.Deportista;
import com.example.poligono.model.Entrenamiento;
import com.example.poligono.repository.DeportistaRepository;
import com.example.poligono.repository.EntrenamientoRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class EntrenamientoService {

    private final EntrenamientoRepository entrenamientoRepository;
    private final DeportistaRepository deportistaRepository;

    public EntrenamientoService(EntrenamientoRepository entrenamientoRepository,
                                DeportistaRepository deportistaRepository) {
        this.entrenamientoRepository = entrenamientoRepository;
        this.deportistaRepository = deportistaRepository;
    }

    @Transactional
    public EntrenamientoDTO registrar(Long deportistaId, Entrenamiento entrenamiento) {
        Deportista deportista = deportistaRepository.findById(deportistaId)
                .orElseThrow(() -> new EntityNotFoundException("Deportista no encontrado: " + deportistaId));
        deportista.addEntrenamiento(entrenamiento);
        deportistaRepository.save(deportista);
        return new EntrenamientoDTO(entrenamiento);
    }

    @Transactional
    public void eliminar(Long id) {
        if (!entrenamientoRepository.existsById(id)) {
            throw new EntityNotFoundException("Entrenamiento no encontrado: " + id);
        }
        entrenamientoRepository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public List<EntrenamientoDTO> listarPorArea(Entrenamiento.Area area) {
        return entrenamientoRepository.findByAreaOrderByAnioDescMesDescDiaDesc(area).stream()
                .map(EntrenamientoDTO::new)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<EntrenamientoFilaDTO> obtenerTabla(Entrenamiento.Area area) {
        List<Entrenamiento> registros = entrenamientoRepository.findByAreaOrderByAnioDescMesDescDiaDesc(area);

        // Agrupar por deportista + fecha para calcular el "general" (promedio del día)
        Map<String, List<Entrenamiento>> grupos = registros.stream()
                .collect(Collectors.groupingBy(e -> e.getDeportista().getId() + "-" + e.getDia() + "-" + e.getMes() + "-" + e.getAnio()));

        List<EntrenamientoFilaDTO> filas = new ArrayList<>();
        for (List<Entrenamiento> grupo : grupos.values()) {
            double general = grupo.stream()
                    .mapToDouble(Entrenamiento::getCalificacion)
                    .average().orElse(0.0);
            for (Entrenamiento e : grupo) {
                filas.add(new EntrenamientoFilaDTO(
                        e.getDeportista().getId(),
                        e.getDeportista().getNombres() + " " + e.getDeportista().getApellidos(),
                        e.getDia(), e.getMes(), e.getAnio(),
                        e.getEjercicio(),
                        e.getCalificacion(),
                        e.getAsistencia(),
                        Math.round(general * 100.0) / 100.0
                ));
            }
        }
        return filas;
    }

    @Transactional(readOnly = true)
    public EntrenamientoDetalleDTO obtenerDetalle(Long deportistaId, Entrenamiento.Area area) {
        Deportista deportista = deportistaRepository.findById(deportistaId)
                .orElseThrow(() -> new EntityNotFoundException("Deportista no encontrado: " + deportistaId));

        EntrenamientoDetalleDTO dto = new EntrenamientoDetalleDTO();
        dto.setDeportistaId(deportistaId);
        dto.setDeportistaNombre(deportista.getNombres() + " " + deportista.getApellidos());
        dto.setArea(area.name());

        // Serie mensual (promedio por mes)
        List<Object[]> serie = entrenamientoRepository.promedioMensualPorArea(deportistaId, area);
        List<Map<String, Object>> serieMensual = new ArrayList<>();
        for (Object[] fila : serie) {
            Map<String, Object> punto = new LinkedHashMap<>();
            punto.put("mes", fila[0]);
            punto.put("anio", fila[1]);
            punto.put("promedio", Math.round(((Double) fila[2]) * 100.0) / 100.0);
            serieMensual.add(punto);
        }
        dto.setSerieMensual(serieMensual);

        // Promedio por ejercicio
        Map<String, Double> promedioPorEjercicio = new LinkedHashMap<>();
        List<Object[]> porEjercicio = entrenamientoRepository.promedioPorEjercicio(deportistaId, area);
        for (Object[] fila : porEjercicio) {
            promedioPorEjercicio.put((String) fila[0], Math.round(((Double) fila[1]) * 100.0) / 100.0);
        }
        dto.setPromedioPorEjercicio(promedioPorEjercicio);

        // Recomendaciones basadas en la tendencia mensual
        List<String> recomendaciones = new ArrayList<>();
        if (serieMensual.size() >= 2) {
            double primerPromedio = (Double) serieMensual.get(0).get("promedio");
            double ultimoPromedio = (Double) serieMensual.get(serieMensual.size() - 1).get("promedio");
            String areaLabel = areaLabel(area);
            if (ultimoPromedio > primerPromedio) {
                recomendaciones.add("El deportista ha mejorado en " + areaLabel + " en general (de " +
                        primerPromedio + " a " + ultimoPromedio + "). Siga así.");
            } else if (ultimoPromedio < primerPromedio) {
                recomendaciones.add("El rendimiento en " + areaLabel + " ha bajado en general (de " +
                        primerPromedio + " a " + ultimoPromedio + "). Se recomienda reforzar el entrenamiento.");
            } else {
                recomendaciones.add("El rendimiento en " + areaLabel + " se ha mantenido estable en " + ultimoPromedio + ".");
            }
        } else if (serieMensual.size() == 1) {
            recomendaciones.add("Solo hay un mes de datos. Continúa registrando para obtener una tendencia.");
        } else {
            recomendaciones.add("Aún no hay datos de entrenamiento en esta área.");
        }

        // Recomendación por ejercicio con menor promedio
        if (!promedioPorEjercicio.isEmpty()) {
            String peor = promedioPorEjercicio.entrySet().stream()
                    .min(Map.Entry.comparingByValue())
                    .map(Map.Entry::getKey)
                    .orElse(null);
            if (peor != null) {
                recomendaciones.add("El ejercicio con menor rendimiento es '" + peor +
                        "' (" + promedioPorEjercicio.get(peor) + "). Se recomienda dedicar más sesiones a mejorarlo.");
            }
        }

        dto.setRecomendaciones(recomendaciones);
        return dto;
    }

    private String areaLabel(Entrenamiento.Area area) {
        switch (area) {
            case FISICO: return "lo físico";
            case PSICOLOGICO: return "lo psicológico";
            case TECNICO: return "lo técnico";
            case TECNICO_ESPECIAL: return "lo técnico especial";
            case MEDICO: return "lo médico";
            default: return "esta área";
        }
    }
}
