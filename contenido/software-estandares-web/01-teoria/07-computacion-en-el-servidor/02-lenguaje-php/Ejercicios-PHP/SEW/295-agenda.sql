-- 295-agenda.sql
-- Versión 1.0 29/Noviembre/2026 Juan Manuel Cueva Lovelle. Universidad de Oviedo
-- =====================================================
-- CREACIÓN DE LA BASE DE DATOS
-- =====================================================

CREATE DATABASE agenda
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

-- =====================================================
-- CREACIÓN DEL USUARIO
-- =====================================================

CREATE USER 'DBUSERSEW'@'localhost'
IDENTIFIED BY 'DBPSWDSEW';

-- =====================================================
-- PERMISOS SOBRE LA BASE DE DATOS
-- =====================================================

GRANT SELECT,
      INSERT,
      UPDATE,
      DELETE
ON agenda.*
TO 'DBUSERSEW'@'localhost';

FLUSH PRIVILEGES;

-- =====================================================
-- USAR LA BASE DE DATOS
-- =====================================================

USE agenda;

-- =====================================================
-- CREACIÓN DE LA TABLA PERSONA
-- =====================================================

CREATE TABLE persona (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellidos VARCHAR(150) NOT NULL,
    dni VARCHAR(20) NOT NULL UNIQUE,
    telefono VARCHAR(30),
    direccion VARCHAR(200),
    ciudad VARCHAR(100),
    codigo_postal VARCHAR(20),
    pais VARCHAR(100)
);

-- =====================================================
-- DATOS DE PRUEBA
-- =====================================================

INSERT INTO persona (
    nombre,
    apellidos,
    dni,
    telefono,
    direccion,
    ciudad,
    codigo_postal,
    pais
)
VALUES
(
    'Juan',
    'Pérez García',
    '12345678A',
    '600123456',
    'Calle Mayor 10',
    'Oviedo',
    '33001',
    'España'
),
(
    'María',
    'López Fernández',
    '87654321B',
    '600654321',
    'Avenida Universidad 20',
    'Gijón',
    '33201',
    'España'
);

-- =====================================================
-- CONSULTAS DE COMPROBACIÓN
-- =====================================================

SELECT * FROM persona;

SHOW GRANTS FOR 'DBUSERSEW'@'localhost';

