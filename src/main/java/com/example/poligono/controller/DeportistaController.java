package com.example.poligono.controller;

import com.example.poligono.dto.DeportistaDTO;
import com.example.poligono.dto.DeportistaDetalleDTO;
import com.example.poligono.model.Deportista;
import com.example.poligono.model.RendimientoMensual;
import com.example.poligono.service.DeportistaService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/deportistas")
@CrossOrigin(origins = "http://localhost:3000")
public class DeportistaController {

    private final DeportistaService deportistaService;

    public DeportistaController(DeportistaService deportistaService) {
        this.deportistaService = deportistaService;
    }

    @GetMapping
    public List<DeportistaDTO> listar() {
        return deportistaService.listarTodos();
    }

    @GetMapping("/{id}")
    public ResponseEntity<DeportistaDetalleDTO> detalle(@PathVariable Long id) {
        return ResponseEntity.ok(deportistaService.obtenerDetalle(id));
    }

    @GetMapping("/{id}/rendimiento")
    public ResponseEntity<List<RendimientoMensual>> rendimiento(@PathVariable Long id) {
        return ResponseEntity.ok(deportistaService.obtenerRendimiento(id));
    }

    @PostMapping
    public ResponseEntity<DeportistaDTO> crear(@Valid @RequestBody Deportista deportista) {
        return ResponseEntity.status(HttpStatus.CREATED).body(deportistaService.crear(deportista));
    }

    @PutMapping("/{id}")
    public ResponseEntity<DeportistaDTO> actualizar(@PathVariable Long id,
                                                    @Valid @RequestBody Deportista deportista) {
        return ResponseEntity.ok(deportistaService.actualizar(id, deportista));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        deportistaService.eliminar(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/rendimiento")
    public ResponseEntity<RendimientoMensual> agregarRendimiento(@PathVariable Long id,
                                                                 @Valid @RequestBody RendimientoMensual rendimiento) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(deportistaService.agregarRendimiento(id, rendimiento));
    }
}

