package com.example.poligono.dto;

public class EntrenamientoFilaDTO {

    private Long deportistaId;
    private String deportistaNombre;
    private Integer dia;
    private Integer mes;
    private Integer anio;
    private String ejercicio;
    private Double calificacion;
    private String asistencia;
    private Double general;

    public EntrenamientoFilaDTO() {
    }

    public EntrenamientoFilaDTO(Long deportistaId, String deportistaNombre, Integer dia, Integer mes,
                                Integer anio, String ejercicio, Double calificacion, String asistencia,
                                Double general) {
        this.deportistaId = deportistaId;
        this.deportistaNombre = deportistaNombre;
        this.dia = dia;
        this.mes = mes;
        this.anio = anio;
        this.ejercicio = ejercicio;
        this.calificacion = calificacion;
        this.asistencia = asistencia;
        this.general = general;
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

    public String getEjercicio() {
        return ejercicio;
    }

    public void setEjercicio(String ejercicio) {
        this.ejercicio = ejercicio;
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

    public Double getGeneral() {
        return general;
    }

    public void setGeneral(Double general) {
        this.general = general;
    }
}
