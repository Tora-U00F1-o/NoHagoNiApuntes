-- 200-Crear-BD-Permisos.sql
-- Versión 1.0 28/Noviembre.2026 Juan Manuel Cueva Lovelle. Universidad de Oviedo

-- Crear base de datos con ordenación en español
CREATE DATABASE agenda
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

CREATE USER 'DBUSERSEW'@'localhost' IDENTIFIED BY 'DBPSWDSEW';
GRANT ALL PRIVILEGES ON agenda.* TO 'DBUSERSEW'@'localhost';
FLUSH PRIVILEGES;
