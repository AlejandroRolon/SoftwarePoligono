-- =====================================================================
-- Datos semilla — Plataforma Polígono de Tiro (dbpoligono)
-- Se usa ON CONFLICT DO NOTHING para permitir reinicios sin duplicados.
-- =====================================================================

-- Deportistas (id, nombres, apellidos, edad, categoria, modalidad, altura, peso, fotoUrl, indicePromedio, nivel, oro)
INSERT INTO deportistas (id, nombres, apellidos, edad, categoria, modalidad, altura, peso, foto_url, indice_promedio, nivel, oro) VALUES
(1, 'Luis Alberto', 'González Pérez', 24, 'Rifle', 'Rifle Aire 10m', 178.5, 72.3, 'https://randomuser.me/api/portraits/men/32.jpg', 92.5, 'Élite', 5),
(2, 'María Fernanda', 'Rodríguez Silva', 22, 'Pistola', 'Pistola Aire 10m', 165.0, 58.0, 'https://randomuser.me/api/portraits/women/44.jpg', 88.2, 'Avanzado', 3),
(3, 'Carlos Andrés', 'Mendoza Ríos', 27, 'Escopeta', 'Foso Olímpico', 182.0, 80.5, 'https://randomuser.me/api/portraits/men/45.jpg', 85.7, 'Avanzado', 2),
(4, 'Valentina', 'Castro López', 19, 'Pistola', 'Pistola 25m', 168.2, 55.4, 'https://randomuser.me/api/portraits/women/65.jpg', 90.1, 'Élite', 4),
(5, 'Jorge Eduardo', 'Torres Vega', 30, 'Rifle', 'Rifle 50m Tres Posiciones', 175.0, 75.0, 'https://randomuser.me/api/portraits/men/68.jpg', 79.4, 'Intermedio', 1),
(6, 'Daniela', 'Ramos Fuentes', 21, 'Escopeta', 'Skeet', 170.0, 60.2, 'https://randomuser.me/api/portraits/women/22.jpg', 91.8, 'Élite', 6);

-- Rendimientos mensuales (deportista_id, mes, anio, puntaje)
INSERT INTO rendimiento_mensual (id, deportista_id, mes, anio, puntaje) VALUES
-- Deportista 1
(1, 1, 1, 2025, 88.0), (2, 1, 2, 2025, 90.0), (3, 1, 3, 2025, 91.5),
(4, 1, 4, 2025, 89.0), (5, 1, 5, 2025, 93.0), (6, 1, 6, 2025, 94.5),
(7, 1, 7, 2025, 92.0), (8, 1, 8, 2025, 95.0), (9, 1, 9, 2025, 94.0),
(10, 1, 10, 2025, 96.0), (11, 1, 11, 2025, 93.5), (12, 1, 12, 2025, 95.5),
-- Deportista 2
(13, 2, 1, 2025, 84.0), (14, 2, 2, 2025, 86.5), (15, 2, 3, 2025, 85.0),
(16, 2, 4, 2025, 88.0), (17, 2, 5, 2025, 87.5), (18, 2, 6, 2025, 89.0),
(19, 2, 7, 2025, 90.0), (20, 2, 8, 2025, 88.5), (21, 2, 9, 2025, 91.0),
(22, 2, 10, 2025, 90.5), (23, 2, 11, 2025, 92.0), (24, 2, 12, 2025, 91.5),
-- Deportista 3
(25, 3, 1, 2025, 80.0), (26, 3, 2, 2025, 82.5), (27, 3, 3, 2025, 84.0),
(28, 3, 4, 2025, 83.0), (29, 3, 5, 2025, 85.5), (30, 3, 6, 2025, 86.0),
(31, 3, 7, 2025, 84.5), (32, 3, 8, 2025, 87.0), (33, 3, 9, 2025, 86.5),
(34, 3, 10, 2025, 88.0), (35, 3, 11, 2025, 89.0), (36, 3, 12, 2025, 88.5),
-- Deportista 4
(37, 4, 1, 2025, 87.0), (38, 4, 2, 2025, 89.0), (39, 4, 3, 2025, 88.0),
(40, 4, 4, 2025, 90.5), (41, 4, 5, 2025, 91.0), (42, 4, 6, 2025, 89.5),
(43, 4, 7, 2025, 92.0), (44, 4, 8, 2025, 91.5), (45, 4, 9, 2025, 93.0),
(46, 4, 10, 2025, 92.5), (47, 4, 11, 2025, 94.0), (48, 4, 12, 2025, 93.5),
-- Deportista 5
(49, 5, 1, 2025, 74.0), (50, 5, 2, 2025, 76.5), (51, 5, 3, 2025, 78.0),
(52, 5, 4, 2025, 77.0), (53, 5, 5, 2025, 79.5), (54, 5, 6, 2025, 80.0),
(55, 5, 7, 2025, 78.5), (56, 5, 8, 2025, 81.0), (57, 5, 9, 2025, 82.0),
(58, 5, 10, 2025, 81.5), (59, 5, 11, 2025, 83.0), (60, 5, 12, 2025, 82.5),
-- Deportista 6
(61, 6, 1, 2025, 89.0), (62, 6, 2, 2025, 90.5), (63, 6, 3, 2025, 91.0),
(64, 6, 4, 2025, 90.0), (65, 6, 5, 2025, 92.5), (66, 6, 6, 2025, 93.0),
(67, 6, 7, 2025, 91.5), (68, 6, 8, 2025, 94.0), (69, 6, 9, 2025, 92.0),
(70, 6, 10, 2025, 95.0), (71, 6, 11, 2025, 93.5), (72, 6, 12, 2025, 96.0);

-- Participaciones en eventos (deportista_id, evento, detalle, resultado)
INSERT INTO participacion_evento (id, deportista_id, evento, detalle, resultado) VALUES
-- Deportista 1
(1, 1, 'Juegos Nacionales 2027', 'Rifle Aire 10m', 'Oro'),
(2, 1, 'Juegos Juveniles 2028', 'Rifle Aire 10m', 'Clasificado'),
(3, 1, 'CAM RC 2025', 'Campeonato Nacional', 'Plata'),
(4, 1, 'CAM RC 2026', 'Campeonato Nacional', 'Oro'),
(5, 1, 'CAMP RC 2027', 'Campeonato Panamericano', 'Oro'),
(6, 1, 'Participación en Válida Nac.', 'Válida Nacional', 'Primer lugar'),
-- Deportista 2
(7, 2, 'Juegos Nacionales 2027', 'Pistola Aire 10m', 'Plata'),
(8, 2, 'Juegos Juveniles 2028', 'Pistola Aire 10m', 'Clasificado'),
(9, 2, 'CAM RC 2025', 'Campeonato Nacional', 'Bronce'),
(10, 2, 'CAM RC 2026', 'Campeonato Nacional', 'Plata'),
(11, 2, 'CAMP RC 2027', 'Campeonato Panamericano', 'Participó'),
(12, 2, 'Participación en Válida Nac.', 'Válida Nacional', 'Segundo lugar'),
-- Deportista 3
(13, 3, 'Juegos Nacionales 2027', 'Foso Olímpico', 'Bronce'),
(14, 3, 'Juegos Juveniles 2028', 'Foso Olímpico', 'Clasificado'),
(15, 3, 'CAM RC 2025', 'Campeonato Nacional', 'Participó'),
(16, 3, 'CAM RC 2026', 'Campeonato Nacional', 'Plata'),
(17, 3, 'CAMP RC 2027', 'Campeonato Panamericano', 'Participó'),
(18, 3, 'Participación en Válida Nac.', 'Válida Nacional', 'Tercer lugar'),
-- Deportista 4
(19, 4, 'Juegos Nacionales 2027', 'Pistola 25m', 'Oro'),
(20, 4, 'Juegos Juveniles 2028', 'Pistola 25m', 'Clasificado'),
(21, 4, 'CAM RC 2025', 'Campeonato Nacional', 'Oro'),
(22, 4, 'CAM RC 2026', 'Campeonato Nacional', 'Oro'),
(23, 4, 'CAMP RC 2027', 'Campeonato Panamericano', 'Plata'),
(24, 4, 'Participación en Válida Nac.', 'Válida Nacional', 'Primer lugar'),
-- Deportista 5
(25, 5, 'Juegos Nacionales 2027', 'Rifle 50m TP', 'Participó'),
(26, 5, 'Juegos Juveniles 2028', 'Rifle 50m TP', 'Clasificado'),
(27, 5, 'CAM RC 2025', 'Campeonato Nacional', 'Participó'),
(28, 5, 'CAM RC 2026', 'Campeonato Nacional', 'Bronce'),
(29, 5, 'CAMP RC 2027', 'Campeonato Panamericano', 'Participó'),
(30, 5, 'Participación en Válida Nac.', 'Válida Nacional', 'Participó'),
-- Deportista 6
(31, 6, 'Juegos Nacionales 2027', 'Skeet', 'Oro'),
(32, 6, 'Juegos Juveniles 2028', 'Skeet', 'Clasificado'),
(33, 6, 'CAM RC 2025', 'Campeonato Nacional', 'Oro'),
(34, 6, 'CAM RC 2026', 'Campeonato Nacional', 'Oro'),
(35, 6, 'CAMP RC 2027', 'Campeonato Panamericano', 'Oro'),
(36, 6, 'Participación en Válida Nac.', 'Válida Nacional', 'Primer lugar');

