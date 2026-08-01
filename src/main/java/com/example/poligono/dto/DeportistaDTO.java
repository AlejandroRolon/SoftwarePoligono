package com.example.poligono.dto;

import com.example.poligono.model.Deportista;

public class DeportistaDTO {

    private Long id;
    private String nombres;
    private String apellidos;
    private Integer edad;
    private String categoria;
    private String modalidad;
    private Double altura;
    private Double peso;
    private String fotoUrl;
    private Double indicePromedio;
    private String nivel;
    private Integer oro;

    public DeportistaDTO() {
    }

    public DeportistaDTO(Deportista d) {
        this.id = d.getId();
        this.nombres = d.getNombres();
        this.apellidos = d.getApellidos();
        this.edad = d.getEdad();
        this.categoria = d.getCategoria();
        this.modalidad = d.getModalidad();
        this.altura = d.getAltura();
        this.peso = d.getPeso();
        this.fotoUrl = d.getFotoUrl();
        this.indicePromedio = d.getIndicePromedio();
        this.nivel = d.getNivel();
        this.oro = d.getOro();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNombres() {
        return nombres;
    }

    public void setNombres(String nombres) {
        this.nombres = nombres;
    }

    public String getApellidos() {
        return apellidos;
    }

    public void setApellidos(String apellidos) {
        this.apellidos = apellidos;
    }

    public Integer getEdad() {
        return edad;
    }

    public void setEdad(Integer edad) {
        this.edad = edad;
    }

    public String getCategoria() {
        return categoria;
    }

    public void setCategoria(String categoria) {
        this.categoria = categoria;
    }

    public String getModalidad() {
        return modalidad;
    }

    public void setModalidad(String modalidad) {
        this.modalidad = modalidad;
    }

    public Double getAltura() {
        return altura;
    }

    public void setAltura(Double altura) {
        this.altura = altura;
    }

    public Double getPeso() {
        return peso;
    }

    public void setPeso(Double peso) {
        this.peso = peso;
    }

    public String getFotoUrl() {
        return fotoUrl;
    }

    public void setFotoUrl(String fotoUrl) {
        this.fotoUrl = fotoUrl;
    }

    public Double getIndicePromedio() {
        return indicePromedio;
    }

    public void setIndicePromedio(Double indicePromedio) {
        this.indicePromedio = indicePromedio;
    }

    public String getNivel() {
        return nivel;
    }

    public void setNivel(String nivel) {
        this.nivel = nivel;
    }

    public Integer getOro() {
        return oro;
    }

    public void setOro(Integer oro) {
        this.oro = oro;
    }
}

