package com.example.poligono.repository;

import com.example.poligono.model.RendimientoMensual;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RendimientoMensualRepository extends JpaRepository<RendimientoMensual, Long> {

    List<RendimientoMensual> findByDeportistaIdOrderByAnioAscMesAsc(Long deportistaId);
}

