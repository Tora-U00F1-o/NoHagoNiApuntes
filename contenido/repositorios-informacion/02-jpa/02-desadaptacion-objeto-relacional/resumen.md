---
asignatura: Repositorios de Información
titulo: Desadaptación objeto-relacional — resumen
resumen: Resumen de las 4 diferencias estructurales, las 3 dinámicas, el papel del ORM y la especificación JPA 3.2 (Jakarta Persistence).
fuente: ES. Desadaptacion objeto-relacional.pdf
---

# Desadaptación objeto-relacional: resumen

La **desadaptación objeto-relacional** (*impedance mismatch*) surge al persistir **grafos de objetos** navegados por referencias (sin modelo formal único) en **tablas relacionales** gobernadas por claves, integridad referencial, álgebra relacional y `JOIN`.

## Mapa de diferencias (de menor a mayor dificultad relativa)

| Tipo | Diferencia | Choque principal y clave de diseño |
| --- | --- | --- |
| **Estructural** | **Granularidad** | Los tipos valor (`Address`) se componen como objetos en Java pero se despliegan en columnas de la tabla de la entidad (`USERS`). **Entidades**: identidad propia y ciclo independiente; **tipos valor**: sin identidad, atributos dependientes. |
| **Estructural** | **Subtipado** | La herencia y el polimorfismo (`BillingDetail` → `CreditCard`/`BankAccount`) no tienen equivalente estándar en el modelo relacional; deben simularse con estrategias de mapeo. |
| **Estructural** | **Identidad** | Tres nociones distintas: referencia Java (`a == b`), equivalencia (`a.equals(b)`) y clave primaria relacional. Definir `equals()` y `hashCode()` sobre **atributos que nunca cambien** para evitar fallos en `Set` y `Map`. |
| **Estructural** | **Asociaciones** | En Java son referencias/colecciones (unidireccionales o bidireccionales; 1:1, 1:N, N:M); en SQL son **claves ajenas y `JOIN`**. |
| **Dinámica** | **Navegación** | Para seguir referencias el grafo debe reconstruirse en memoria: **carga anticipada (*eager*)** arriesga exceso de datos y **producto cartesiano**; **carga diferida (*lazy*)** arriesga demasiados `SELECT` y el problema de las **`n+1` consultas**. |
| **Dinámica** | **Caché** | Reduce accesos y habilita escritura diferida y operaciones por lotes. Ámbitos: contexto de persistencia (`EntityManager`), segundo nivel (aplicación) y distribuida (clúster). **A mayor ámbito, mayor coste de coherencia.** |
| **Dinámica** | **Concurrencia** | Varios hilos accediendo a datos posiblemente cacheados. Solución más sencilla para ACID: **una caché por hilo** y **dejar que la base de datos gestione las transacciones**. |

## El ORM como adaptador

Un **mapeador objeto-relacional (ORM)** proporciona una capa de mapeo entre ambos mundos con: API CRUD, portabilidad, lenguaje/API de consultas, metadatos de mapeo y políticas configurables (caché, carga anticipada/diferida y transacciones). Sus ventajas son **productividad**, **mantenibilidad**, **rendimiento** (matiz: **depende del mapeo y de las consultas**) e **independencia de la base de datos**.

## JPA 3.2

**JPA** es una **especificación** (como JDBC), no una librería concreta. En la asignatura se usa **Jakarta Persistence 3.2 (abril de 2024)**. Entre sus implementaciones ORM están Hibernate, EclipseLink, TopLink, CocoBase, OpenJPA, Kodo, DataNucleus y Amber; algunas BD OO puras (ObjectDB, Versant ODB, Intersystems C, …) también la usan como interfaz.

## Enlaces de estudio

- Apuntes completos: [Desadaptación objeto-relacional](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional)
- Claves de examen: [Desadaptación objeto-relacional — claves de examen](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional&vista=examen)
- Cuestionarios de práctica: [Fácil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-desadaptacion-objeto-relacional--facil) · [Medio (50 preguntas)](?cuestionario=repositorios-informacion--jpa-desadaptacion-objeto-relacional--medio) · [Difícil (50 preguntas)](?cuestionario=repositorios-informacion--jpa-desadaptacion-objeto-relacional--dificil)
- Apartados clave: [Paradigmas y mapa](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#paradigmas-y-mapa) · [Granularidad](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#granularidad) · [Identidad](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#identidad) · [Navegabilidad](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#navegabilidad) · [Caché](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#cache) · [ORM y JPA 3.2](?u=repositorios-informacion%2Fjpa-desadaptacion-objeto-relacional#orm-y-jpa)
- PDF original: [ES. Desadaptacion objeto-relacional.pdf](ES.%20Desadaptacion%20objeto-relacional.pdf) ([p. 4](ES.%20Desadaptacion%20objeto-relacional.pdf#page=4) · [p. 11](ES.%20Desadaptacion%20objeto-relacional.pdf#page=11) · [p. 20](ES.%20Desadaptacion%20objeto-relacional.pdf#page=20) · [p. 22](ES.%20Desadaptacion%20objeto-relacional.pdf#page=22) · [p. 27](ES.%20Desadaptacion%20objeto-relacional.pdf#page=27))
