package com.example.poligono.repository;

import com.example.poligono.model.ParticipacionEvento;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ParticipacionEventoRepository extends JpaRepository<ParticipacionEvento, Long> {

    List<ParticipacionEvento> findByDeportistaIdOrderByEventoAsc(Long deportistaId);
}

