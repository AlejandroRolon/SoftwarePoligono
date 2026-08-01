package com.example.poligono.repository;

import com.example.poligono.model.Deportista;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface DeportistaRepository extends JpaRepository<Deportista, Long> {

    List<Deportista> findByCategoria(String categoria);

    List<Deportista> findByModalidad(String modalidad);

    @Query("SELECT d.categoria, COUNT(d) FROM Deportista d GROUP BY d.categoria")
    List<Object[]> countByCategoria();

    @Query("SELECT d.modalidad, COUNT(d) FROM Deportista d GROUP BY d.modalidad")
    List<Object[]> countByModalidad();

    @Query("SELECT d.nivel, COUNT(d) FROM Deportista d GROUP BY d.nivel")
    List<Object[]> countByNivel();
}

