---
bloque: 01-jdbc
unidad: 03-DesignPrinciples
id_unidad: patrones-estandares-acceso-datos
fuente_pdf: 3.DesignPrinciplesES (1).pdf
paginas_revisadas: 1-49
estado: Activa
cargar_cuando: diseñar o refactorizar la arquitectura general en capas (UI, negocio, acceso a datos), crear fachadas de servicio, clases Action, menús, ServiceFactory o revisar imports entre capas
---

# Reglas de código — Patrones y estándares de acceso a datos

## 1. Resumen ejecutivo

- **Objetivo de la ficha:** Imponer la arquitectura por capas (**Layers**), el punto de acceso simplificado (**Fachada**) y la creación desacoplada de servicios (**Simple Factory**) establecidos sobre la evolución de CWS.
- **Reglas críticas (máxima prioridad):**
  - `JDBC-U03-MUST-01` y `JDBC-U03-MUST-02`: Separar **Presentación (`ui`) → Negocio (`service`) → Acceso a datos (`persistence`)** con dependencias unidireccionales estrictas.
  - `JDBC-U03-MUST-04` y `JDBC-U03-MUST-05`: Acceder al negocio únicamente mediante interfaz de fachada (`*Service`) obtenida desde `ServiceFactory`.
  - `JDBC-U03-MUST-06` y `JDBC-U03-NO-03`: Prohibido que `ui.*` importe o instancie `*ServiceImpl`, comandos internos o clases `java.sql.*`.
  - `JDBC-U03-NO-01`: Prohibido mezclar consola, reglas de negocio y JDBC/SQL en la misma clase `Action` (antipatrón CWS0).
- **Dependencias con otras fichas:** Refinada directamente por [03-2-separar-logica-negocio-persistencia.md](03-2-separar-logica-negocio-persistencia.md), que extrae definitivamente la capa `persistence` fuera de `service` e introduce DAO/TDG, `PersistenceFactory`, Transaction Script y `Command`/`CommandExecutor`.

## 2. Requisitos obligatorios (`MUST`)

| ID | Regla obligatoria | Ámbito | Cómo verificar | Fuente |
|---|---|---|---|---|
| `JDBC-U03-MUST-01` | Organizar el sistema con el patrón arquitectónico **Layers** separando responsabilidades en tres capas diferenciadas: Presentación (`ui`), Negocio (`service`) y Acceso a datos (`persistence`). | Estructura global del proyecto | Comprobar que cada clase pertenece exactamente a una capa según su única responsabilidad. | `PDF p. 19-25`, `unidad.md#layers` |
| `JDBC-U03-MUST-02` | Mantener dependencia estrictamente unidireccional hacia abajo: cada capa invoca **únicamente** los servicios de la capa inmediatamente inferior (`UI → Service → Persistence`). | Dependencias e `imports` entre paquetes | Verificar que no existen dependencias ascendentes ni saltos de capa (`ui` no importa `persistence` ni `java.sql`). | `PDF p. 21, 25`, `unidad.md#layers` |
| `JDBC-U03-MUST-03` | Limitar las clases `ui.***.action` a interacción con el usuario (`Console`), recogida/validación de formato de entrada, invocación al servicio y presentación de resultados. | Clases `*Action` en `ui` | Confirmar que las acciones no contienen reglas de negocio ni consultas/conexiones SQL. | `PDF p. 22, 25-26`, `unidad.md#layers` |
| `JDBC-U03-MUST-04` | Exponer cada subsistema de negocio mediante el patrón **Fachada**, separando la interfaz (`<Entidad>Service` o `<Entidad>CrudService`) de su implementación (`<Entidad>ServiceImpl` o `<Entidad>CrudServiceImpl`). | Capa `service` | Comprobar la pareja interfaz/implementación y que el cliente invoca la interfaz. | `PDF p. 35-39`, `unidad.md#fachada` |
| `JDBC-U03-MUST-05` | Centralizar la instanciación de fachadas de servicio en una **Simple Factory** (`ServiceFactory`) expuesta mediante métodos estáticos (`getMechanicService()`, etc.) cuyo tipo de retorno sea la **interfaz**. | Creación de servicios | Verificar que `ServiceFactory` devuelve el tipo interfaz y concentra los `new *ServiceImpl()`. | `PDF p. 43-47`, `unidad.md#simple-factory` |
| `JDBC-U03-MUST-06` | Limitar los `imports` de las clases de `ui.*` a `ServiceFactory`, interfaces `*Service`/`*CrudService` y DTOs (además de utilidades de UI/excepciones de negocio). | Paquete `ui.*` | Revisar `imports` de todas las clases bajo `ui.*`; cero referencias a `*ServiceImpl`, `commands.*` o `java.sql.*`. | `PDF p. 46-49`, `unidad.md#simple-factory` |

## 3. Convenciones obligatorias (`CONV`)

| ID | Convención | Ejemplo exacto | Ámbito | Fuente |
|---|---|---|---|---|
| `JDBC-U03-CONV-01` | Seguir el árbol de paquetes de CWS (`uo.ri.cws.application`): **UI por actores** (`ui.<actor>.<funcionalidad>.action`, p. ej. `manager`, `cashier`, `foreman`) y **Service por entidad** (`service.<entidad>` con interfaz `*Service`, `service.<entidad>.crud` con `*Impl` y `commands`, y `ServiceFactory` en `service`). | `uo.ri.cws.application.ui.manager.mechanic.action.AddMechanicAction` y `uo.ri.cws.application.service.mechanic.MechanicService` | Organización de paquetes | `PDF p. 7, 26, 38, 46`, `unidad.md#diagnostico-cws0`, `unidad.md#layers`, `unidad.md#simple-factory` |
| `JDBC-U03-CONV-02` | Nombrar los artefactos según su rol: acciones `*Action` implementando `Action` (`void execute() throws BusinessException`), menús `*Menu`, fachadas `*Service` / `*CrudService`, implementaciones `*ServiceImpl` / `*CrudServiceImpl`, factoría `ServiceFactory`. | `MechanicCrudService`, `MechanicCrudServiceImpl`, `ServiceFactory.getMechanicCrudService()` | Nombres de clases e interfaces | `PDF p. 10, 38-39, 46-47` |
| `JDBC-U03-CONV-03` | Cuando se prevean nuevas variantes de un concepto del dominio, modelarlas como jerarquía/clases de tipo en lugar de un `String` discriminador con condicionales. | `VehicleType` / `ElectricVehicleType` (con `chargingCost`) frente a `String vType` | Modelo extensible | `PDF p. 4, 13`, `unidad.md#atributos-calidad`, `unidad.md#diagnostico-cws0` |
| `JDBC-U03-CONV-04` | Auditar explícitamente los `imports` de cada clase afectada tras aplicar o refactorizar capas, fachada o factoría. | Comprobación de `imports` en `Action`, `*Service`, `*ServiceImpl` y `ServiceFactory` | Revisión de código | `PDF p. 41, 49`, `unidad.md#fachada`, `unidad.md#simple-factory` |

## 4. Elementos de código prohibidos (`NO`)

| ID | Elemento prohibido | Motivo según el temario | Alternativa obligatoria | Fuente |
|---|---|---|---|---|
| `JDBC-U03-NO-01` | Mezclar interacción con usuario (`Console`/`Scanner`), reglas de negocio y JDBC/SQL en la misma clase `Action` (antipatrón `UpdateMechanicAction` de CWS0). | Produce código enmarañado y disperso; destruye mantenibilidad, reusabilidad y extensibilidad. | Repartir responsabilidades entre `ui` (`*Action`), `service` (fachada/comandos) y `persistence` (gateways). | `PDF p. 10-12, 19-25`, `unidad.md#diagnostico-cws0`, `unidad.md#layers` |
| `JDBC-U03-NO-02` | Invocar `Console`, `Scanner` o importar cualquier clase de `ui.*` desde la capa `service` (o inferior). | Impide reutilizar la lógica de negocio desde otras interfaces (GUI, web, tests). | Recibir datos por parámetros/DTOs y devolver resultados o lanzar `BusinessException`. | `PDF p. 12, 25`, `unidad.md#diagnostico-cws0`, `unidad.md#layers` |
| `JDBC-U03-NO-03` | Instanciar clases concretas de negocio/comandos (`new AddMechanic(...)`, `new MechanicServiceImpl()`) desde `ui.*`. | Acopla al cliente a la implementación concreta del subsistema y rompe el desacoplamiento de Fachada + Simple Factory. | Obtener la interfaz del servicio mediante `ServiceFactory.get...Service()`. | `PDF p. 36, 43-47`, `unidad.md#fachada`, `unidad.md#simple-factory` |
| `JDBC-U03-NO-04` | Abrir conexiones mediante `DriverManager.getConnection(...)` desde clases `Action` de la UI. | Rompe la separación de capas y genera cuellos de botella de escalabilidad sobre recursos limitados. | Delegar en `service`, que a su vez usa `persistence` (y gestión centralizada de conexión/pool). | `PDF p. 10, 14`, `unidad.md#diagnostico-cws0` |
| `JDBC-U03-NO-05` | Encerrar lógica reutilizable de negocio (como `checkMechanicExists`) como método `private` dentro de una clase `Action` de un caso de uso concreto. | Impide reutilizar esa lógica desde otros casos de uso (baja reusabilidad). | Mover la validación a la capa `service`. | `PDF p. 10, 12`, `unidad.md#diagnostico-cws0` |
| `JDBC-U03-NO-06` | Resolver variantes extensibles mediante condicionales sobre un atributo `String` de tipo (p. ej. `String vType`). | Obliga a modificar código existente al añadir cada nueva variante (baja extensibilidad). | Introducir una clase/subtipo dedicado (p. ej. `ElectricVehicleType extends VehicleType`). | `PDF p. 4, 13`, `unidad.md#atributos-calidad`, `unidad.md#diagnostico-cws0` |

### Comparativas `PROHIBIDO (MAL)` vs `OBLIGATORIO (BIEN)`

#### `JDBC-U03-NO-01`, `JDBC-U03-NO-03` y `JDBC-U03-NO-04` — Acción acoplada frente a Fachada + Simple Factory

**PROHIBIDO (MAL):**

```java
// CWS0: mezcla UI, negocio y JDBC en la Action
public class AddMechanicAction implements Action {
    @Override
    public void execute() throws BusinessException {
        String nif = Console.readString("NIF");
        try (Connection c = DriverManager.getConnection(URL, USER, PASS);
             PreparedStatement pst = c.prepareStatement("INSERT INTO TMechanics ...")) {
            pst.setString(1, nif);
            pst.executeUpdate();
        } catch (SQLException e) {
            throw new RuntimeException(e);
        }
    }
}
```

**PROHIBIDO (MAL — sigue acoplando la UI a la implementación):**

```java
public class AddMechanicAction implements Action {
    @Override
    public void execute() throws BusinessException {
        // ...
        MechanicService s = new MechanicServiceImpl(); // Conoce la clase concreta
        s.addMechanic(dto);
    }
}
```

**OBLIGATORIO (BIEN):**

```java
public class AddMechanicAction implements Action {
    @Override
    public void execute() throws BusinessException {
        // 1. Interacción con el usuario y validación de entrada
        String nif = Console.readString("NIF");
        MechanicDto dto = new MechanicDto();
        dto.nif = nif;

        // 2. Delegación mediante Simple Factory + interfaz de fachada
        MechanicService service = ServiceFactory.getMechanicService();
        service.addMechanic(dto);

        // 3. Salida al usuario
        Console.println("Mechanic added");
    }
}
```

## 5. Reglas condicionales (`IF`)

| ID | Condición (`SI ...`) | Acción obligatoria (`ENTONCES ...`) | Fuente |
|---|---|---|---|
| `JDBC-U03-IF-01` | Debe sustituirse la implementación de un servicio (p. ej. `MechanicServiceImpl` → otra versión). | Realizar el cambio **únicamente** dentro del método correspondiente de `ServiceFactory`, sin modificar las clases de `ui.*`. | `PDF p. 44, 47`, `unidad.md#simple-factory` |
| `JDBC-U03-IF-02` | El proyecto separa además negocio y persistencia (etapa posterior al primer paso de Layers). | Aplicar los contratos más estrictos de [03-2-separar-logica-negocio-persistencia.md](03-2-separar-logica-negocio-persistencia.md) para extraer todo SQL/JDBC fuera de `service`. | `PDF p. 26`, `unidad.md#layers` |

## 6. Contratos técnicos exactos

- **Árbol de paquetes de referencia (`PDF p. 7, 26, 38, 46`):**
  - `uo.ri.cws.application.ui.<actor>.<funcionalidad>.action` (`*Action`, `MainMenu`, `*Menu`)
  - `uo.ri.cws.application.service` (`ServiceFactory`)
  - `uo.ri.cws.application.service.<entidad>` (`*Service` / `*CrudService`, `*Dto`)
  - `uo.ri.cws.application.service.<entidad>.crud` (`*ServiceImpl` / `*CrudServiceImpl`)
  - `uo.ri.cws.application.service.<entidad>.crud.commands` (`Add*`, `Delete*`, `Update*`, `Find*`)
  - *(Nota: en la diapositiva 26 `service` todavía agrupa negocio + persistencia; la unidad 3.2 separa definitivamente `persistence`.)*
- **Dependencias permitidas:**
  - `ui.<actor>.*` → `service.ServiceFactory`, `service.<entidad>.*Service`, DTOs de servicio, `BusinessException`.
  - `service.ServiceFactory` → `service.<entidad>.*Service` y `service.<entidad>.crud.*ServiceImpl` (único punto acoplado a la clase concreta).
  - `service.<entidad>.crud.*ServiceImpl` → comandos de `service.<entidad>.crud.commands` (y `CommandExecutor` según unidad 3.2).
- **Dependencias prohibidas:**
  - `ui.*` ─X→ `service.*.crud.*ServiceImpl`, `service.*.crud.commands.*`, `persistence.*`, `java.sql.*`.
  - `service.*` ─X→ `ui.*`, `Console`, `Scanner`.
- **Contratos de fachada vistos en diagrama (`PDF p. 39`):** interfaz `MechanicCrudService` con operaciones de alta, borrado, actualización y búsqueda (`addMechanic`, `deleteMechanic`, `updateMechanic`, `findMechanicById`, `findAllMechanics`).
- **Aclaración de Simple Factory y Fachada:**
  - La fachada simplifica el acceso pero **no impide** técnicamente el acceso directo por lenguaje; la prohibición de salto se hace cumplir por revisión/reglas de `imports`.
  - `Simple Factory` **no elimina** el acoplamiento con `*ServiceImpl`; lo **concentra en un único punto** (`ServiceFactory`).

## 7. Excepciones, transacciones y ciclo de vida

- Las acciones `Action.execute()` propagan `throws BusinessException`.
- Esta unidad no define todavía la centralización transaccional (`CommandExecutor`); aplicar [02-transacciones.md](02-transacciones.md) y [03-2-separar-logica-negocio-persistencia.md](03-2-separar-logica-negocio-persistencia.md).

## 8. Límites, erratas y ambigüedades de la fuente

- **Erratas en diagramas UML del PDF:** la nota al pie 2 de la diapositiva 27 advierte expresamente que los diagramas UML de las diapositivas siguientes (p. 27, 29, 39, 47) pueden contener errores tipográficos en nombres de paquetes, clases o métodos. Por ejemplo, el diagrama p. 39/47 alterna `MechanicCrudService` / `MechanicCRUDService` y `ui.admin` frente a `ui.manager` en el árbol de paquetes p. 26/38/46.
- **Coste de Layers:** el PDF señala que una separación estricta puede introducir sobrecarga/complejidad en sistemas muy pequeños; no obstante, en el proyecto CWS de la asignatura las 3 capas son la arquitectura exigida.
- **Sin nombres de paquetes de `persistence` detallados aquí:** se completan en [03-2-separar-logica-negocio-persistencia.md](03-2-separar-logica-negocio-persistencia.md).

## 9. Checklist binario de auditoría (`PASS` / `FAIL`)

- [ ] `PASS / FAIL` — `JDBC-U03-MUST-01`: ¿Están claramente separadas las capas `ui`, `service` y `persistence`?
- [ ] `PASS / FAIL` — `JDBC-U03-MUST-02`: ¿Todas las dependencias fluyen únicamente hacia la capa inmediatamente inferior (`UI → Service → Persistence`)?
- [ ] `PASS / FAIL` — `JDBC-U03-MUST-03`: ¿Las clases `*Action` solo realizan interacción con usuario, validación de entrada, llamada a servicio y salida?
- [ ] `PASS / FAIL` — `JDBC-U03-MUST-04`: ¿Cada subsistema de negocio expone pareja interfaz `*Service` / implementación `*ServiceImpl`?
- [ ] `PASS / FAIL` — `JDBC-U03-MUST-05`: ¿Existe `ServiceFactory` con métodos estáticos que devuelven interfaces de servicio?
- [ ] `PASS / FAIL` — `JDBC-U03-MUST-06`: ¿Los `imports` de `ui.*` excluyen por completo `*ServiceImpl`, `commands.*`, `persistence.*` y `java.sql.*`?
- [ ] `PASS / FAIL` — `JDBC-U03-CONV-01`: ¿Los paquetes siguen `ui` por actores y `service` por entidad?
- [ ] `PASS / FAIL` — `JDBC-U03-CONV-02`: ¿Los nombres siguen `*Action`, `*Menu`, `*Service`/`*CrudService`, `*ServiceImpl`/`*CrudServiceImpl` y `ServiceFactory`?
- [ ] `PASS / FAIL` — `JDBC-U03-CONV-03`: ¿Las variantes extensibles se modelan con tipos/subclases en vez de `String` discriminador?
- [ ] `PASS / FAIL` — `JDBC-U03-CONV-04`: ¿Se han revisado los `imports` de las clases modificadas?
- [ ] `PASS / FAIL` — `JDBC-U03-NO-01`: ¿Ausencia de clases `Action` que mezclen UI, negocio y JDBC/SQL?
- [ ] `PASS / FAIL` — `JDBC-U03-NO-02`: ¿Ausencia de referencias a `Console`/`Scanner`/`ui.*` dentro de `service`?
- [ ] `PASS / FAIL` — `JDBC-U03-NO-03`: ¿Ausencia de `new *ServiceImpl()` o `new Add*()` en `ui.*`?
- [ ] `PASS / FAIL` — `JDBC-U03-NO-04`: ¿Ausencia de `DriverManager.getConnection(...)` en clases `Action`?
- [ ] `PASS / FAIL` — `JDBC-U03-NO-05`: ¿Ausencia de validaciones de negocio reutilizables encerradas como métodos privados en `Action`?
- [ ] `PASS / FAIL` — `JDBC-U03-NO-06`: ¿Ausencia de condicionales sobre `String` de tipo para variantes extensibles?
- [ ] `PASS / FAIL` — `JDBC-U03-IF-01`: (O `N/A`) Si cambia la implementación de un servicio, ¿solo se edita `ServiceFactory`?
- [ ] `PASS / FAIL` — `JDBC-U03-IF-02`: (O `N/A`) Si se separa negocio de persistencia, ¿se cumplen además todas las reglas de `03-2`?
