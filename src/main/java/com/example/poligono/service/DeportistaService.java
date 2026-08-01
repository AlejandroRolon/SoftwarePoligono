package com.example.poligono.service;

import com.example.poligono.dto.DeportistaDTO;
import com.example.poligono.dto.DeportistaDetalleDTO;
import com.example.poligono.dto.EstadisticasDTO;
import com.example.poligono.model.Deportista;
import com.example.poligono.model.RendimientoMensual;
import com.example.poligono.repository.DeportistaRepository;
import com.example.poligono.repository.RendimientoMensualRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class DeportistaService {

    private final DeportistaRepository deportistaRepository;
    private final RendimientoMensualRepository rendimientoMensualRepository;

    public DeportistaService(DeportistaRepository deportistaRepository,
                             RendimientoMensualRepository rendimientoMensualRepository) {
        this.deportistaRepository = deportistaRepository;
        this.rendimientoMensualRepository = rendimientoMensualRepository;
    }

    @Transactional(readOnly = true)
    public List<DeportistaDTO> listarTodos() {
        return deportistaRepository.findAll().stream()
                .map(DeportistaDTO::new)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public DeportistaDetalleDTO obtenerDetalle(Long id) {
        Deportista deportista = deportistaRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Deportista no encontrado: " + id));
        return new DeportistaDetalleDTO(deportista);
    }

    @Transactional(readOnly = true)
    public List<RendimientoMensual> obtenerRendimiento(Long id) {
        return rendimientoMensualRepository.findByDeportistaIdOrderByAnioAscMesAsc(id);
    }

    @Transactional
    public DeportistaDTO crear(Deportista deportista) {
        recalcularIndice(deportista);
        return new DeportistaDTO(deportistaRepository.save(deportista));
    }

    @Transactional
    public DeportistaDTO actualizar(Long id, Deportista datos) {
        Deportista existente = deportistaRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Deportista no encontrado: " + id));

        existente.setNombres(datos.getNombres());
        existente.setApellidos(datos.getApellidos());
        existente.setEdad(datos.getEdad());
        existente.setCategoria(datos.getCategoria());
        existente.setModalidad(datos.getModalidad());
        existente.setAltura(datos.getAltura());
        existente.setPeso(datos.getPeso());
        existente.setFotoUrl(datos.getFotoUrl());
        existente.setNivel(datos.getNivel());
        existente.setOro(datos.getOro());
        recalcularIndice(existente);

        return new DeportistaDTO(deportistaRepository.save(existente));
    }

    @Transactional
    public void eliminar(Long id) {
        if (!deportistaRepository.existsById(id)) {
            throw new EntityNotFoundException("Deportista no encontrado: " + id);
        }
        deportistaRepository.deleteById(id);
    }

    @Transactional
    public RendimientoMensual agregarRendimiento(Long deportistaId, RendimientoMensual rendimiento) {
        Deportista deportista = deportistaRepository.findById(deportistaId)
                .orElseThrow(() -> new EntityNotFoundException("Deportista no encontrado: " + deportistaId));
        deportista.addRendimiento(rendimiento);
        recalcularIndice(deportista);
        deportistaRepository.save(deportista);
        return rendimiento;
    }

    @Transactional(readOnly = true)
    public EstadisticasDTO obtenerEstadisticas() {
        List<Deportista> todos = deportistaRepository.findAll();
        EstadisticasDTO dto = new EstadisticasDTO();
        dto.setTotalDeportistas(todos.size());
        dto.setTotalOro(todos.stream()
                .mapToLong(d -> d.getOro() == null ? 0L : d.getOro())
                .sum());
        dto.setPromedioGeneral(todos.stream()
                .mapToDouble(d -> d.getIndicePromedio() == null ? 0.0 : d.getIndicePromedio())
                .average().orElse(0.0));

        Map<String, Long> porCategoria = new java.util.LinkedHashMap<>();
        deportistaRepository.countByCategoria().forEach(fila ->
                porCategoria.put((String) fila[0], (Long) fila[1]));
        dto.setPorCategoria(porCategoria);

        Map<String, Long> porModalidad = new java.util.LinkedHashMap<>();
        deportistaRepository.countByModalidad().forEach(fila ->
                porModalidad.put((String) fila[0], (Long) fila[1]));
        dto.setPorModalidad(porModalidad);

        Map<String, Long> porNivel = new java.util.LinkedHashMap<>();
        deportistaRepository.countByNivel().forEach(fila ->
                porNivel.put((String) fila[0], (Long) fila[1]));
        dto.setPorNivel(porNivel);

        return dto;
    }

    private void recalcularIndice(Deportista deportista) {
        if (deportista.getRendimientos() != null && !deportista.getRendimientos().isEmpty()) {
            double promedio = deportista.getRendimientos().stream()
                    .mapToDouble(RendimientoMensual::getPuntaje)
                    .average().orElse(0.0);
            deportista.setIndicePromedio(Math.round(promedio * 100.0) / 100.0);
        }
    }
}

