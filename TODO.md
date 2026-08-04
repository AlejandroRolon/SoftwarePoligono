# TODO — Polígono de Tiro

## Pasos del plan

- [x] 1. Modificar `data.sql`: eliminar datos semilla y agregar índices en FK
- [x] 2. Verificar estructura y compilar backend (mvnw compile) — OK
- [ ] 3. Ejecutar backend (Spring Boot)
- [ ] 4. Ejecutar frontend (Next.js)
- [ ] 5. Probar comunicación frontend-backend

## Módulo Entrenamiento (visual)

- [x] Crear hub `/entrenamiento` con 5 áreas
- [x] Crear componente reutilizable `AreaEntrenamiento`
- [x] Crear página `/entrenamiento/fisico`
- [x] Crear página `/entrenamiento/psicologico`
- [x] Crear página `/entrenamiento/tecnico`
- [x] Crear página `/entrenamiento/tecnico-especial`
- [x] Crear página `/entrenamiento/medico`
- [x] Agregar enlace "Entrenamiento" en la navegación

## Módulo Entrenamiento (backend)

- [x] Crear entidad `Entrenamiento`
- [x] Crear repositorio `EntrenamientoRepository`
- [x] Agregar relación entrenamientos en `Deportista`
- [x] Crear DTOs: `EntrenamientoDTO`, `EntrenamientoFilaDTO`, `EntrenamientoDetalleDTO`
- [x] Crear servicio `EntrenamientoService`
- [x] Crear controlador `EntrenamientoController`
- [x] Agregar índices de entrenamiento en `data.sql`
- [x] Compilar backend — OK

## Módulo Entrenamiento (frontend funcional)

- [x] Agregar funciones de entrenamiento en `api.ts`
- [x] Rediseñar componente `AreaEntrenamiento` (registro, tabla, detalle)
- [x] Actualizar las 5 páginas de área
