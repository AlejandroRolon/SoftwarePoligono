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


necesito que "Detalle" que me gusta esos filtros que hay pero agrega un calendario para filtrar por fecha y si no hay contenido pues salga el mensaje de "No hay contenido disponible" también se puede por deportista y ejercicio, tal como esta, en la tabla debe mostrar nombres y apellidos, tipo de ejercicio y la calificacion que tiene, el dia, mes y año y si cumplio con la asistencia y general del desempeño en todos los ejercicio, hacer un promedio general y ponerlo tambien en la tabla, ademas un boton de ver detalles y salga un ventana modal con la grafica de lineas la de creciente y descdiente dependiendo el rendimiento y se pueda filtrar por ejercicio o general y por fecha que sea mes, dia y año