package com.example.poligono.dto;

import com.example.poligono.model.Entrenamiento;

public class EntrenamientoDTO {

    private Long id;
    private Long deportistaId;
    private String deportistaNombre;
    private String area;
    private String ejercicio;
    private Integer dia;
    private Integer mes;
    private Integer anio;
    private Double calificacion;
    private String asistencia;
    private String observaciones;

    public EntrenamientoDTO() {
    }

    public EntrenamientoDTO(Entrenamiento e) {
        this.id = e.getId();
        this.area = e.getArea() != null ? e.getArea().name() : null;
        this.ejercicio = e.getEjercicio();
        this.dia = e.getDia();
        this.mes = e.getMes();
        this.anio = e.getAnio();
        this.calificacion = e.getCalificacion();
        this.asistencia = e.getAsistencia();
        this.observaciones = e.getObservaciones();
        if (e.getDeportista() != null) {
            this.deportistaId = e.getDeportista().getId();
            this.deportistaNombre = e.getDeportista().getNombres() + " " + e.getDeportista().getApellidos();
        }
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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

    public String getEjercicio() {
        return ejercicio;
    }

    public void setEjercicio(String ejercicio) {
        this.ejercicio = ejercicio;
    }

    public Integer getDia() {
        return dia;
    }

    public void setDia(Integer dia) {
        this.dia = dia;
    }

    public Integer getMes() {
        return mes;
    }

    public void setMes(Integer mes) {
        this.mes = mes;
    }

    public Integer getAnio() {
        return anio;
    }

    public void setAnio(Integer anio) {
        this.anio = anio;
    }

    public Double getCalificacion() {
        return calificacion;
    }

    public void setCalificacion(Double calificacion) {
        this.calificacion = calificacion;
    }

    public String getAsistencia() {
        return asistencia;
    }

    public void setAsistencia(String asistencia) {
        this.asistencia = asistencia;
    }

    public String getObservaciones() {
        return observaciones;
    }

    public void setObservaciones(String observaciones) {
        this.observaciones = observaciones;
    }
}
