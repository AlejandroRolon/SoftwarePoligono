package com.example.poligono.dto;

import java.util.LinkedHashMap;
import java.util.Map;

public class EstadisticasDTO {

    private long totalDeportistas;
    private long totalOro;
    private double promedioGeneral;
    private Map<String, Long> porCategoria = new LinkedHashMap<>();
    private Map<String, Long> porModalidad = new LinkedHashMap<>();
    private Map<String, Long> porNivel = new LinkedHashMap<>();

    public long getTotalDeportistas() {
        return totalDeportistas;
    }

    public void setTotalDeportistas(long totalDeportistas) {
        this.totalDeportistas = totalDeportistas;
    }

    public long getTotalOro() {
        return totalOro;
    }

    public void setTotalOro(long totalOro) {
        this.totalOro = totalOro;
    }

    public double getPromedioGeneral() {
        return promedioGeneral;
    }

    public void setPromedioGeneral(double promedioGeneral) {
        this.promedioGeneral = promedioGeneral;
    }

    public Map<String, Long> getPorCategoria() {
        return porCategoria;
    }

    public void setPorCategoria(Map<String, Long> porCategoria) {
        this.porCategoria = porCategoria;
    }

    public Map<String, Long> getPorModalidad() {
        return porModalidad;
    }

    public void setPorModalidad(Map<String, Long> porModalidad) {
        this.porModalidad = porModalidad;
    }

    public Map<String, Long> getPorNivel() {
        return porNivel;
    }

    public void setPorNivel(Map<String, Long> porNivel) {
        this.porNivel = porNivel;
    }
}

