-- 300-Consulta-estudiantes-cursos.sql
-- Versión 1.0 28/Noviembre.2026 Juan Manuel Cueva Lovelle. Universidad de Oviedo

SELECT
    e.nombre AS estudiante,
    c.nombre_curso AS curso,
    i.fecha_inscripcion
FROM inscripciones i
JOIN estudiantes e
    ON i.id_estudiante = e.id_estudiante
JOIN cursos c
    ON i.id_curso = c.id_curso
ORDER BY e.nombre, c.nombre_curso;