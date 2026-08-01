package com.example.poligono.controller;

import com.example.poligono.dto.EstadisticasDTO;
import com.example.poligono.service.DeportistaService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/estadisticas")
@CrossOrigin(origins = "http://localhost:3000")
public class EstadisticasController {

    private final DeportistaService deportistaService;

    public EstadisticasController(DeportistaService deportistaService) {
        this.deportistaService = deportistaService;
    }

    @GetMapping("/resumen")
    public ResponseEntity<EstadisticasDTO> resumen() {
        return ResponseEntity.ok(deportistaService.obtenerEstadisticas());
    }
}

