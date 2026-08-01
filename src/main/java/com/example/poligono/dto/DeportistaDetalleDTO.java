package com.example.poligono.dto;

import com.example.poligono.model.Deportista;
import com.example.poligono.model.ParticipacionEvento;
import com.example.poligono.model.RendimientoMensual;

import java.util.ArrayList;
import java.util.List;

public class DeportistaDetalleDTO {

    private DeportistaDTO deportista;
    private List<RendimientoMensual> rendimientos = new ArrayList<>();
    private List<ParticipacionEvento> participaciones = new ArrayList<>();

    public DeportistaDetalleDTO() {
    }

    public DeportistaDetalleDTO(Deportista d) {
        this.deportista = new DeportistaDTO(d);
        this.rendimientos = d.getRendimientos();
        this.participaciones = d.getParticipaciones();
    }

    public DeportistaDTO getDeportista() {
        return deportista;
    }

    public void setDeportista(DeportistaDTO deportista) {
        this.deportista = deportista;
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
}

