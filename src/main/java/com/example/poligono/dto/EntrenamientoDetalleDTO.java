package com.example.poligono.dto;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

public class EntrenamientoDetalleDTO {

    private Long deportistaId;
    private String deportistaNombre;
    private String area;
    private List<Map<String, Object>> serieMensual = new ArrayList<>();
    private Map<String, Double> promedioPorEjercicio = new LinkedHashMap<>();
    private List<String> recomendaciones = new ArrayList<>();

    public EntrenamientoDetalleDTO() {
    }

    public Long getDeportistaId() {
        return deportistaId;
    }

    public void setDeportistaId(Long deportistaId) {
        this.deportistaId = deportistaId;
    }

    public String getDeportistaNombre() {
        return deportistaNombre;
    }

    public void setDeportistaNombre(String deportistaNombre) {
        this.deportistaNombre = deportistaNombre;
    }

    public String getArea() {
        return area;
    }

    public void setArea(String area) {
        this.area = area;
    }

    public List<Map<String, Object>> getSerieMensual() {
        return serieMensual;
    }

    public void setSerieMensual(List<Map<String, Object>> serieMensual) {
        this.serieMensual = serieMensual;
    }

    public Map<String, Double> getPromedioPorEjercicio() {
        return promedioPorEjercicio;
    }

    public void setPromedioPorEjercicio(Map<String, Double> promedioPorEjercicio) {
        this.promedioPorEjercicio = promedioPorEjercicio;
    }

    public List<String> getRecomendaciones() {
        return recomendaciones;
    }

    public void setRecomendaciones(List<String> recomendaciones) {
        this.recomendaciones = recomendaciones;
    }
}
