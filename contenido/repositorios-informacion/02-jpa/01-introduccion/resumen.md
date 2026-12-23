---
asignatura: Repositorios de Información
titulo: Introducción — resumen
resumen: Síntesis del salto de CWS/JDBC a CWS/JPA, cuándo compensa el Modelo de Dominio (DDD), requisitos para persistir grafos de objetos y papel del ORM.
fuente: ES. Introducción.pdf
---

# Introducción: resumen

Esta unidad introduce el paso de **CWS/JDBC** a **CWS/JPA**. En lugar de lógica procedimental sobre tablas (*Transaction Script* y *Table Data Gateway*), se adopta un **Modelo de Dominio** orientado a objetos respaldado por arquitectura hexagonal y un **mapeador objeto/relacional (ORM)** que evita la intrusión de la persistencia manual.

## Cambio de arquitectura: CWS/JDBC vs CWS/JPA

| Aspecto | CWS / JDBC | CWS / JPA |
| --- | --- | --- |
| Organización | `Service Layer` (`Layers` y `Transaction Script` tachados) | `Hexagonal / Ports & Adapters`, `Service Layer` y `Domain Model` |
| Dependencias | `Simple Factory` + `Registry` con `Connection` por hilo | `Abstract Factory` + `Registry` con `EntityManager` por hilo |
| Datos y acceso | `Table Data Gateway` + `Persistent Record` | **DDD táctico**: `Entity` (`BaseEntity`), `Value Object`, `Aggregate` y `Repository` |
| Proveedor | API `JDBC` directa | `Data Mapper / ORM` (`EntityManager`, `EclipseLink`, …) |
| Pruebas y mapeos | No mostrados | `Builder` en `test_extended`; mapeos y listeners externalizados a XML |

Se mantienen como roles de coordinación `Facade`, `Command`, `CommandExecutor`, `DTO` y `Assembler` (ahora de entidades a DTO).

## ¿Por qué Modelo de Dominio y DDD?

Según la gráfica de **Martin Fowler** (*PoEAA*, p. 29), con lógica de negocio simple los enfoques procedimentales (*Transaction Script*, *Table Module*) cuestan menos esfuerzo inicial. Sin embargo, cuando la **complejidad del dominio crece**, el esfuerzo de evolucionarlos se dispara, mientras que el **Modelo de Dominio** escala de forma mucho más contenida.

**DDD** (*Domain-Driven Design*) conecta profundamente implementación, modelo de negocio y conceptos centrales. Combinarlo con bases de datos relacionales permite mantener OO desde el análisis hasta la implementación, persistir y consultar grandes volúmenes eficientemente y ajustarse a la realidad empresarial.

## Persistir un grafo de objetos y el papel del ORM

Un flujo OO del taller (`Client`, `Vehicle`, `WorkOrder`, `Mechanic`, `Intervention`, `Substitution`, `SparePart`, `Invoice`, `Charge`, `PaymentMean`) genera una red o **grafo de objetos en RAM**. Persistirlo exige:

1. Guardar estado y relaciones sustituyendo referencias en memoria por **identificadores persistentes**.
2. Reconstruir el grafo **preservando la identidad**, incluidas **referencias compartidas y ciclos**.
3. Registrar altas, cambios y bajas pendientes coordinando el guardado con una **Unit of Work**.
4. Separar la persistencia de las clases de dominio para minimizar la intrusión.

Un **ORM** ofrece persistencia **automática y transparente** en BD relacionales con bajo coste de rendimiento y mínima alteración del código. Sus ventajas principales son: soporte de concurrencia, lenguajes de consulta, adecuación a la realidad empresarial, diseño OO puro y eliminación del código JDBC repetitivo.

## Desadaptación de impedancias

| Mundo OO | Mundo relacional |
| --- | --- |
| Grafos de objetos | Tablas con integridad referencial |
| Navegación por referencias | Uniones (`JOIN`) entre tablas |
| Sin modelo formal único | Álgebra relacional |
| Grafos/objetos | Siempre conjuntos (tablas) |

Este choque entre ambos paradigmas es la **desadaptación de impedancias**, desarrollada en la siguiente unidad.

## Enlaces de estudio

- Apuntes completos: [Introducción](?u=repositorios-informacion%2Fjpa-introduccion)
- Claves de examen: [Introducción — claves de examen](?u=repositorios-informacion%2Fjpa-introduccion&vista=examen)
- Cuestionarios de práctica: [Fácil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-introduccion--facil) · [Medio (50 preguntas)](?cuestionario=repositorios-informacion--jpa-introduccion--medio) · [Difícil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-introduccion--dificil)
- Apartados clave: [Evolución arquitectónica](?u=repositorios-informacion%2Fjpa-introduccion#evolucion-arquitectonica) · [Modelo de dominio y relaciones](?u=repositorios-informacion%2Fjpa-introduccion#modelo-dominio-y-relaciones) · [Grafo en RAM](?u=repositorios-informacion%2Fjpa-introduccion#flujo-oo-grafo-ram) · [Requisitos y ORM](?u=repositorios-informacion%2Fjpa-introduccion#requisitos-persistencia-orm) · [Paradigmas diferentes](?u=repositorios-informacion%2Fjpa-introduccion#paradigmas-desadaptacion)
- PDF original: [ES. Introducción.pdf](ES.%20Introducci%C3%B3n.pdf) ([p. 1](ES.%20Introducci%C3%B3n.pdf#page=1) · [p. 3](ES.%20Introducci%C3%B3n.pdf#page=3) · [p. 4](ES.%20Introducci%C3%B3n.pdf#page=4) · [p. 16](ES.%20Introducci%C3%B3n.pdf#page=16) · [p. 18](ES.%20Introducci%C3%B3n.pdf#page=18))
