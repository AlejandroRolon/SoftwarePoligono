package com.example.poligono.repository;

import com.example.poligono.model.Entrenamiento;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface EntrenamientoRepository extends JpaRepository<Entrenamiento, Long> {

    List<Entrenamiento> findByAreaOrderByAnioDescMesDescDiaDesc(Entrenamiento.Area area);

    List<Entrenamiento> findByDeportistaIdAndAreaOrderByAnioAscMesAscDiaAsc(Long deportistaId, Entrenamiento.Area area);

    List<Entrenamiento> findByDeportistaIdAndAreaOrderByAnioDescMesDescDiaDesc(Long deportistaId, Entrenamiento.Area area);

    @Query("SELECT e.mes, e.anio, AVG(e.calificacion) FROM Entrenamiento e " +
           "WHERE e.deportista.id = :deportistaId AND e.area = :area " +
           "GROUP BY e.mes, e.anio ORDER BY e.anio ASC, e.mes ASC")
    List<Object[]> promedioMensualPorArea(@Param("deportistaId") Long deportistaId,
                                          @Param("area") Entrenamiento.Area area);

    @Query("SELECT e.ejercicio, AVG(e.calificacion) " +
           "FROM Entrenamiento e WHERE e.deportista.id = :deportistaId AND e.area = :area " +
           "GROUP BY e.ejercicio")
    List<Object[]> promedioPorEjercicio(@Param("deportistaId") Long deportistaId,
                                        @Param("area") Entrenamiento.Area area);
}
