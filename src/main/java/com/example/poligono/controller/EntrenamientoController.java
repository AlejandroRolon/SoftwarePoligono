package com.example.poligono.controller;

import com.example.poligono.dto.EntrenamientoDetalleDTO;
import com.example.poligono.dto.EntrenamientoDTO;
import com.example.poligono.dto.EntrenamientoFilaDTO;
import com.example.poligono.model.Entrenamiento;
import com.example.poligono.service.EntrenamientoService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/entrenamientos")
@CrossOrigin(origins = "http://localhost:3000")
public class EntrenamientoController {

    private final EntrenamientoService entrenamientoService;

    public EntrenamientoController(EntrenamientoService entrenamientoService) {
        this.entrenamientoService = entrenamientoService;
    }

    @PostMapping("/{deportistaId}")
    public ResponseEntity<EntrenamientoDTO> registrar(@PathVariable Long deportistaId,
                                                      @RequestBody Entrenamiento entrenamiento) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(entrenamientoService.registrar(deportistaId, entrenamiento));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        entrenamientoService.eliminar(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping
    public ResponseEntity<List<EntrenamientoDTO>> listar(@RequestParam Entrenamiento.Area area) {
        return ResponseEntity.ok(entrenamientoService.listarPorArea(area));
    }

    @GetMapping("/tabla")
    public ResponseEntity<List<EntrenamientoFilaDTO>> tabla(@RequestParam Entrenamiento.Area area) {
        return ResponseEntity.ok(entrenamientoService.obtenerTabla(area));
    }

    @GetMapping("/detalle/{deportistaId}")
    public ResponseEntity<EntrenamientoDetalleDTO> detalle(@PathVariable Long deportistaId,
                                                           @RequestParam Entrenamiento.Area area) {
        return ResponseEntity.ok(entrenamientoService.obtenerDetalle(deportistaId, area));
    }
}
