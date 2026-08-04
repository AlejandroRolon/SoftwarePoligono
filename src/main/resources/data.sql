-- =====================================================================
-- Plataforma Polígono de Tiro (dbpoligono)
-- Este archivo ya NO contiene datos semilla.
-- Los datos (deportistas, rendimientos, participaciones) se agregan
-- manualmente desde el software (frontend -> API REST).
--
-- Solo se definen ÍNDICES para optimizar la comunicación con la base
-- de datos, especialmente en las consultas por llaves foráneas.
-- =====================================================================

-- Índice en la FK deportista_id de rendimiento_mensual
CREATE INDEX IF NOT EXISTS idx_rendimiento_deportista
    ON rendimiento_mensual (deportista_id);

-- Índice en la FK deportista_id de participacion_evento
CREATE INDEX IF NOT EXISTS idx_participacion_deportista
    ON participacion_evento (deportista_id);

-- Índice en deportistas por categoría (usado en estadísticas)
CREATE INDEX IF NOT EXISTS idx_deportista_categoria
    ON deportistas (categoria);

-- Índice en deportistas por modalidad (usado en estadísticas)
CREATE INDEX IF NOT EXISTS idx_deportista_modalidad
    ON deportistas (modalidad);

-- Índice en deportistas por nivel (usado en estadísticas)
CREATE INDEX IF NOT EXISTS idx_deportista_nivel
    ON deportistas (nivel);

-- Índice en la FK deportista_id de entrenamiento
CREATE INDEX IF NOT EXISTS idx_entrenamiento_deportista
    ON entrenamiento (deportista_id);

-- Índice por área de entrenamiento (para filtrar las 5 áreas)
CREATE INDEX IF NOT EXISTS idx_entrenamiento_area
    ON entrenamiento (area);
