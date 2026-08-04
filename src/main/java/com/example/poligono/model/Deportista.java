package com.example.poligono.model;

import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "deportistas")
public class Deportista {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String nombres;

    @Column(nullable = false, length = 100)
    private String apellidos;

    private Integer edad;

    @Column(nullable = false, length = 60)
    private String categoria;

    @Column(nullable = false, length = 60)
    private String modalidad;

    private Double altura; // en cm

    private Double peso; // en kg

    @Column(length = 255)
    private String fotoUrl;

    private Double indicePromedio;

    @Column(length = 60)
    private String nivel;

    private Integer oro;

    @OneToMany(mappedBy = "deportista", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    @OrderBy("anio ASC, mes ASC")
    private List<RendimientoMensual> rendimientos = new ArrayList<>();

    @OneToMany(mappedBy = "deportista", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private List<ParticipacionEvento> participaciones = new ArrayList<>();

    @OneToMany(mappedBy = "deportista", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private List<Entrenamiento> entrenamientos = new ArrayList<>();

    public Deportista() {
    }

    public Deportista(String nombres, String apellidos, Integer edad, String categoria, String modalidad,
                      Double altura, Double peso, String fotoUrl, Double indicePromedio, String nivel, Integer oro) {
        this.nombres = nombres;
        this.apellidos = apellidos;
        this.edad = edad;
        this.categoria = categoria;
        this.modalidad = modalidad;
        this.altura = altura;
        this.peso = peso;
        this.fotoUrl = fotoUrl;
        this.indicePromedio = indicePromedio;
        this.nivel = nivel;
        this.oro = oro;
    }

    public void addRendimiento(RendimientoMensual r) {
        rendimientos.add(r);
        r.setDeportista(this);
    }

    public void removeRendimiento(RendimientoMensual r) {
        rendimientos.remove(r);
        r.setDeportista(null);
    }

    public void addParticipacion(ParticipacionEvento p) {
        participaciones.add(p);
        p.setDeportista(this);
    }

    public void removeParticipacion(ParticipacionEvento p) {
        participaciones.remove(p);
        p.setDeportista(null);
    }

    public void addEntrenamiento(Entrenamiento e) {
        entrenamientos.add(e);
        e.setDeportista(this);
    }

    public void removeEntrenamiento(Entrenamiento e) {
        entrenamientos.remove(e);
        e.setDeportista(null);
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

    public List<RendimientoMensual> getRendimientos() {
        return rendimientos;
    }

    public void setRendimientos(List<RendimientoMensual> rendimientos) {
        this.rendimientos = rendimientos;
    }

    public List<ParticipacionEvento> getParticipaciones() {
        return participaciones;
    }

    public void setParticipaciones(List<ParticipacionEvento> participaciones) {
        this.participaciones = participaciones;
    }

    public List<Entrenamiento> getEntrenamientos() {
        return entrenamientos;
    }

    public void setEntrenamientos(List<Entrenamiento> entrenamientos) {
        this.entrenamientos = entrenamientos;
    }
}
