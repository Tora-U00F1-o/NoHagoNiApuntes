-- 300-Insertar-datos.sql.sql
-- Versión 1.0 28/Noviembre.2026 Juan Manuel Cueva Lovelle. Universidad de Oviedo

USE gestion_cursos;

-- Insertar estudiantes
INSERT INTO estudiantes (nombre, email) VALUES
('Juan Pérez', 'juan.perez@example.com'),
('María López', 'maria.lopez@example.com'),
('Carlos García', 'carlos.garcia@example.com'),
('Ana Torres', 'ana.torres@example.com');

-- Insertar cursos
INSERT INTO cursos (nombre_curso, descripcion) VALUES
('Programación en PHP', 'Curso básico de desarrollo web con PHP y MySQL'),
('Bases de Datos', 'Introducción a SQL y diseño de bases de datos relacionales'),
('Desarrollo Frontend', 'HTML, CSS y JavaScript para interfaces modernas'),
('Administración de Sistemas', 'Conceptos básicos de servidores y redes');

-- Insertar inscripciones (relación estudiantes-cursos)
INSERT INTO inscripciones (id_estudiante, id_curso, fecha_inscripcion) VALUES
(1, 1, '2025-11-01'),
(1, 2, '2025-11-02'),
(2, 1, '2025-11-03'),
(3, 3, '2025-11-04'),
(4, 2, '2025-11-05'),
(4, 4, '2025-11-06');
