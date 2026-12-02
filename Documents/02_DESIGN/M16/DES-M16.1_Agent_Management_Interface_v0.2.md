# GIAR-ORION — Diseño funcional de la interfaz de gestión de agentes

**Código:** DES-M16.1  
**Título:** Agent Management Interface  
**Versión:** 0.3  
**Fecha:** 13/11/2026  
**Estado:** DRAFT — Diseño funcional inicial elaborado sobre decisiones aprobadas  
**Módulo:** M16 — Administration & Configuration Manager  
**Alcance:** Sección AGENTES del Administration Center.  
**Naturaleza:** Especificación funcional. No constituye diseño técnico, contrato API ni evidencia de implementación.

---

## 1. Control de versiones

| Versión | Fecha | Cambios | Estado |
|---|---|---|---|
| 0.1 | 13/11/2026 | Primera consolidación formal de la sección AGENTES: listado, búsqueda, filtros, ficha individual, separación Core/Avatar/Voz, asistente de alta, validaciones y restricciones administrativas. | DRAFT — pendiente de revisión |
| 0.2 | 13/11/2026 | Se incorporan diagramas funcionales, wireframes de listado, ficha y asistente de alta, y el criterio de mockups de alta fidelidad alineados con la identidad visual de la interfaz principal GIAR-ORION. | DRAFT — pendiente de revisión |
| 0.3 | 13/11/2026 | Se incorpora el mockup integral M16 v0.4 como referencia visual de alta fidelidad, incluyendo listado, ficha, asistente y separación Core/Avatar/Voz. Se añade el criterio de uso del logotipo triangular GIAR-ORION mejorado y la advertencia sobre datos ilustrativos. | DRAFT — pendiente de revisión |

## 2. Referencias y decisiones aplicables

Este documento desarrolla la sección AGENTES de M16 y debe interpretarse junto con:

- REG-001 — Especificación funcional maestra de GIAR-ORION.
- M01-DEC-001 a M01-DEC-005: administración del registro general, selección de agentes visibles, ubicación de configuración y conservación de configuraciones individuales de avatar y voz.
- REG-DEC-001 a REG-DEC-024: identidad, runtime, estados, capacidades, requisitos, dependencias, validación y recuperación del registro.
- M16-DEC-001 a M16-DEC-008: acceso y navegación del Administration Center, Dashboard y actualización de información.
- M16-DEC-009 a M16-DEC-015: decisiones aprobadas para la sección AGENTES.

Las decisiones anteriores se consideran aprobadas en el alcance indicado. Los detalles que este documento identifica como pendientes no adquieren aprobación por aparecer aquí.

## 3. Objetivo

Proporcionar una interfaz administrativa centralizada para consultar, registrar, inspeccionar y administrar los agentes de GIAR-ORION, manteniendo la separación entre:

1. Identidad y registro administrativo del agente.
2. Estado operativo informado por el Backend.
3. Configuración de ejecución del Core.
4. Configuración visual del avatar.
5. Configuración de voz.
6. Capacidades, dependencias y requisitos declarados.

La interfaz no ejecutará directamente código de agentes ni editará archivos de registro por su cuenta. Las operaciones se solicitarán al Backend, que será el único responsable de validar y modificar el registro general.

## 4. Alcance funcional

### 4.1 Incluido

- Listado centralizado de agentes registrados.
- Búsqueda, filtros y ordenación.
- Visualización de estados administrativos y operativos.
- Acceso a la ficha individual.
- Consulta de identidad, runtime, capacidades, requisitos y dependencias.
- Consulta y configuración diferenciada de Core, avatar y voz.
- Alta de agentes previamente desarrollados y existentes en `Agents/<AGENT_ID>/`.
- Asistente de alta en cuatro pasos.
- Validación de datos y ubicación por parte del Backend.
- Acciones administrativas sujetas a estado, permisos y reglas de protección.
- Consulta de actividad del agente.

### 4.2 Fuera de alcance de esta especificación

- Creación automática del código fuente o del esqueleto interno de un agente.
- Implementación del ciclo técnico de arranque, parada o supervisión de procesos.
- Definición de contratos API, endpoints, eventos, payloads o protocolos.
- Definición del sistema completo de permisos de M16.4.
- Administración detallada de modelos, herramientas, recursos o secretos.
- Implementación del Core de ORION o de los agentes especializados.
- Diseño visual pixel-perfect.

## 5. Organización de la pantalla

La sección AGENTES se presenta dentro de `ADMINISTRATION CENTER`.

Se conserva la estructura aprobada del centro administrativo:

- Menú lateral administrativo persistente.
- Área central de trabajo.
- Identificación visible de la sección activa.
- Navegación a otras áreas administrativas sin abandonar el centro.
- Acceso permanente para regresar a la interfaz principal de GIAR-ORION.

La sección AGENTES contiene dos vistas principales:

1. **Listado de agentes:** vista inicial de la sección.
2. **Ficha del agente:** vista de detalle seleccionada desde el listado.

El menú lateral administrativo permanece visible al entrar en una ficha.

## 6. Vista A — Listado de agentes

### 6.1 Propósito

Mostrar en una única vista los agentes conocidos por el registro general, permitiendo localizar uno, consultar su situación y acceder a su ficha.

### 6.2 Contenido

La vista incluye:

- Título: `AGENTES`.
- Acción principal: `Registrar agente`.
- Campo de búsqueda.
- Controles de filtrado.
- Control de ordenación.
- Tabla o lista de agentes.
- Indicadores de carga, ausencia de resultados y errores.
- Fecha/hora de última actualización, cuando el Backend la proporcione.

### 6.3 Columnas

| Columna | Contenido |
|---|---|
| ID | Identificador único (`agent_id`). |
| Nombre | Nombre visible (`agent_name`). |
| Tipo | Coordinator o specialized (`agent_type`). |
| Versión | Versión declarada (`agent_version`). |
| Estado administrativo | `lifecycle_state` y, cuando corresponda, `enabled`. |
| Estado operativo | Estado dinámico informado por el Backend. |
| Modo de ejecución | `execution_mode`. |
| Acciones | Operaciones disponibles según agente, estado y permisos. |

No se debe inferir el estado operativo a partir de `enabled` o `lifecycle_state`. Son dimensiones diferentes.

### 6.4 Agentes contemplados inicialmente

El registro inicial contempla seis identidades:

| ID | Tipo | Función |
|---|---|---|
| ORION | coordinator | Coordinador central de la plataforma. |
| ORION-ROBOTICS | specialized | Agente especializado en robótica. |
| ORION-SOFTWARE | specialized | Agente especializado en software. |
| ORION-SECURITY | specialized | Agente especializado en seguridad. |
| ORION-LANGUAGES | specialized | Agente especializado en lenguajes. |
| ORION-MARKETING | specialized | Agente especializado en marketing. |

La lista refleja las identidades iniciales previstas en el registro. No implica que los seis agentes estén implementados o en ejecución.

ORION se muestra en el listado administrativo para consulta y supervisión, pero no forma parte de la selección de cinco agentes especializados que se presenta en la interfaz principal.

### 6.5 Búsqueda, filtros y ordenación

La búsqueda permite localizar agentes por, al menos:

- `agent_id`.
- `agent_name`.
- Descripción.

Filtros funcionales:

- Tipo de agente.
- Estado administrativo.
- Estado operativo.
- Modo de ejecución.

Ordenación funcional:

- Identificador.
- Nombre.
- Versión.
- Estado administrativo.
- Estado operativo.

La búsqueda y los filtros afectan únicamente a la presentación del listado; no modifican el registro.

### 6.6 Acciones del listado

Acciones previstas:

- **Ver:** abrir la ficha del agente.
- **Configurar:** abrir la ficha en el área de configuración correspondiente, si el usuario tiene autorización.
- **Habilitar / Deshabilitar:** solicitar al Backend el cambio permitido por las reglas de ciclo de vida y autorización.
- **Consultar actividad:** abrir el historial o vista de actividad disponible.
- **Dependencias:** acceder a la información de dependencias del agente.

Las acciones disponibles deben depender del agente seleccionado, su estado, las reglas de integridad y los permisos del usuario. El Frontend no debe decidir unilateralmente que una operación es válida.

Para ORION, las operaciones ordinarias de deshabilitación o eliminación deben estar protegidas. La interfaz no ofrecerá una acción ordinaria que permita deshabilitar o eliminar al coordinador central.

## 7. Vista B — Ficha individual del agente

### 7.1 Estructura general

La ficha muestra en su encabezado:

- Nombre e identificador.
- Tipo de agente.
- Versión.
- Estado administrativo.
- Estado operativo.
- Modo de ejecución.
- Acciones autorizadas.

La ficha se organiza mediante las siguientes pestañas:

| Pestaña | Contenido funcional |
|---|---|
| General | Identidad, descripción, tipo, versión, fecha de registro y estados. |
| Ejecución | Directorio raíz, punto de entrada, directorio de trabajo y modalidad de ejecución. |
| Capacidades | Capacidades y tipos de operación declarados. |
| Modelos | Modelos asociados o asignados al agente; el detalle de administración corresponde a la sección Modelos. |
| Herramientas | Herramientas disponibles o declaradas; la administración detallada queda fuera de este documento. |
| Dependencias | Dependencias, tipo, obligatoriedad y restricción de versión. |
| Recursos | Requisitos de hardware, software y plataforma; detalle de asignación en Recursos. |
| Actividad | Actividad e información de ejecución disponible a través del Backend. |
| Configuración | Parámetros generales del agente que estén dentro del alcance administrativo y de los permisos del usuario. |

### 7.2 Pestaña General

Presenta los campos de identidad y registro definidos para cada agente:

- `agent_id`
- `agent_name`
- `agent_version`
- `agent_type`
- `description`
- `registration_date`
- `enabled`
- `lifecycle_state`

Los campos se muestran como información de registro. La edición se habilitará únicamente para los atributos que el Backend declare modificables y que el usuario esté autorizado a cambiar.

### 7.3 Pestaña Ejecución — Core

Presenta la configuración `runtime`:

- `agent_root`
- `entry_point`
- `working_directory`
- `execution_mode`

El campo `entry_point` identifica el archivo o módulo que inicia el Core del agente. No representa el avatar ni el sistema de voz.

Reglas relevantes:

- Las rutas se expresan respecto de la raíz del proyecto GIAR-ORION, según las reglas del registro.
- El Backend comprueba la seguridad de las rutas y su existencia física.
- `entry_point` puede ser `null` para un agente aún no implementado o registrado sin punto de entrada.
- Un agente en estado `ACTIVE` debe disponer de un `entry_point` válido, conforme a REG-DEC-023.
- La interfaz debe distinguir claramente entre dato no configurado, ruta inválida y archivo inexistente.
- La modalidad inicial prevista para los seis agentes es `local_process`, conforme a REG-DEC-024. Esta previsión no acredita que los procesos estén implementados o probados.

**Precaución de configuración:** no se debe registrar una ruta de ejemplo como ruta real. En particular, `Core/main_multilinea.py` solo podrá utilizarse si se verifica que ese archivo existe en la ubicación declarada y que efectivamente inicia el Core del agente correspondiente.

### 7.4 Pestaña Apariencia — Avatar

La configuración del avatar es independiente del runtime del Core.

Se conserva el criterio M01-DEC-005 de mantener `avatar_config.json` y la configuración/recursos visuales propios del agente en su ubicación correspondiente dentro de `Interfaces/Avatars/`.

La ficha permitirá consultar la configuración visual disponible, por ejemplo:

- Configuración del avatar.
- Modelo visual.
- Texturas.
- Animaciones.

La estructura concreta de archivos, formatos y recursos será especificada en el diseño correspondiente a avatares. Esta ficha no debe interpretar un avatar como punto de entrada ejecutable del agente.

### 7.5 Pestaña Voz

La configuración de voz también es independiente del runtime del Core y de la apariencia.

Se conserva `voice_config.json` como archivo de configuración individual. La ficha permitirá consultar los parámetros de voz disponibles, por ejemplo:

- Motor o proveedor de voz.
- Modelo vocal.
- Idioma.
- Parámetros de voz.

La selección de motores, modelos, licencias y recursos de voz se detallará en el diseño funcional/técnico correspondiente. No se debe asumir que un agente tiene voz configurada por el solo hecho de estar registrado.

### 7.6 Pestañas Modelos, Herramientas, Dependencias y Recursos

Estas pestañas ofrecen una vista contextual de la relación del agente con otros componentes.

La sección AGENTES no sustituye a las áreas administrativas especializadas de M16. Su responsabilidad es presentar el contexto y permitir la navegación hacia la sección propietaria de cada configuración.

Las dependencias deben distinguir, conforme al registro:

- `component`
- `agent`
- `service`
- `software`

También deben mostrar si son obligatorias y la restricción de versión declarada, cuando exista.

## 8. Alta de un agente — Asistente de cuatro pasos

### 8.1 Principio

El alta administrativa registra un agente previamente desarrollado. No crea código, no genera automáticamente el Core y no construye por sí sola la estructura de carpetas.

El agente debe existir previamente dentro de `Agents/<AGENT_ID>/`. El Backend verifica la ubicación y los componentes requeridos antes de aceptar el registro.

### 8.2 Paso 1 — Identificación

Datos:

- ID del agente.
- Nombre visible.
- Tipo.
- Versión.
- Descripción.

Validaciones:

- Campos obligatorios.
- Formato permitido del identificador.
- Unicidad del `agent_id`.
- Coherencia entre identidad y tipo.
- Reglas especiales para el coordinador ORION.

El identificador no puede colisionar con otro agente ya registrado.

### 8.3 Paso 2 — Ubicación e integración

Datos:

- `agent_root`.
- `entry_point`.
- `working_directory`.
- `execution_mode`.

Comportamiento:

- El usuario selecciona o indica la ubicación relativa del agente dentro del proyecto.
- El Backend comprueba que la ruta es relativa y segura.
- El Backend verifica la existencia del directorio y de los elementos declarados.
- El Backend verifica el punto de entrada cuando se proporciona.
- Si el agente todavía no está implementado, `entry_point` podrá permanecer en `null` y el agente no podrá activarse hasta cumplir las condiciones correspondientes.

El asistente no debe completar rutas por suposición ni aceptar como válida una ruta solo porque tenga formato de texto correcto.

### 8.4 Paso 3 — Capacidades y dependencias

Datos:

- Capacidades declaradas.
- Tipos de operación.
- Requisitos de software, hardware y plataforma, cuando correspondan.
- Dependencias y sus atributos.

Tipos de operación admitidos por el registro:

- `inference`
- `execution`
- `analysis`
- `research`
- `management`
- `communication`

El Backend comprueba la estructura, la resolución de dependencias y la ausencia de ciclos en dependencias obligatorias, de acuerdo con las reglas del registro.

### 8.5 Paso 4 — Validación y registro

Antes de confirmar, se presenta un resumen de los datos ingresados y el resultado de las validaciones.

El Backend realiza, como mínimo, las comprobaciones aplicables de:

- Integridad del documento de registro.
- Conformidad con los esquemas.
- Identidad única.
- Coherencia entre `enabled` y `lifecycle_state`.
- Seguridad y existencia de rutas.
- Existencia de directorios y archivos declarados.
- Consistencia de dependencias.
- Reglas específicas del coordinador ORION.
- Compatibilidad con el registro general existente.

El usuario confirma el envío del alta. El Backend es el único componente que escribe el registro general.

Si la validación falla, el asistente informa los errores y permite regresar al paso correspondiente. No debe dejar un registro parcial o inconsistente.

## 9. Estados y presentación

La interfaz debe presentar por separado:

### 9.1 Estado administrativo / ciclo de vida

Valores definidos por el registro:

- `REGISTERED`
- `ACTIVE`
- `DISABLED`
- `DEPRECATED`
- `RETIRED`

### 9.2 Estado operativo

Valores dinámicos informados por el Backend:

- `INITIALIZING`
- `READY`
- `BUSY`
- `DEGRADED`
- `UNAVAILABLE`
- `ERROR`

El estado operativo no se deduce del estado administrativo. Un agente registrado puede no estar implementado ni disponible para ejecución. Un agente administrativamente activo puede atravesar estados operativos distintos.

La traducción visual, colores, iconografía y textos de ayuda de cada estado quedan pendientes de especificación visual.

## 10. Reglas de protección e integridad

1. El Frontend no modifica directamente `agents_registry.json`.
2. El Backend es el único responsable de modificar el registro general.
3. La interfaz no debe presentar como exitoso un cambio hasta recibir confirmación del Backend.
4. No se deben mostrar estados operativos ficticios ni inferidos localmente.
5. ORION debe permanecer protegido frente a deshabilitación o eliminación mediante las operaciones administrativas ordinarias.
6. Las operaciones deben respetar las reglas de ciclo de vida y coherencia de `enabled`.
7. Las rutas deben ser relativas, seguras y verificadas físicamente por el Backend.
8. El alta no debe crear ni alterar código fuente del agente.
9. Los cambios de configuración inválidos no deben dejar el registro general en un estado parcial.
10. Los errores deben identificar el agente y el campo o regla afectados, sin ocultar la causa.
11. Las acciones visibles deben corresponder a permisos y capacidades confirmados por el Backend.
12. La consulta de una ficha no debe modificar datos.

## 11. Actualización de información

La sección AGENTES consume información suministrada por el Backend.

Se aplica el criterio híbrido aprobado para el Dashboard administrativo: actualización basada en eventos y consultas periódicas de respaldo. La frecuencia, el protocolo y los contratos concretos quedan pendientes del diseño técnico.

La interfaz debe:

- Reflejar cambios confirmados por el Backend.
- Distinguir datos actualizados de datos cuya actualización haya fallado.
- Informar pérdida de conexión o indisponibilidad del servicio.
- Evitar sobrescribir información nueva con respuestas atrasadas.
- No simular actividad ni disponibilidad.

## 12. Errores y situaciones excepcionales

La interfaz debe contemplar, al menos:

- Registro general no disponible.
- Error al cargar el listado.
- Agente no encontrado.
- Ficha incompleta o no disponible.
- Error de validación de esquema.
- Ruta insegura o fuera del directorio permitido.
- Directorio o archivo inexistente.
- `entry_point` no configurado.
- Dependencia no resuelta.
- Dependencia obligatoria cíclica.
- Conflicto por ID duplicado.
- Operación no autorizada.
- Operación protegida por tratarse de ORION.
- Fallo al guardar o confirmar un cambio.
- Pérdida de conexión con el Backend.

Los mensajes deben ser claros y accionables. El detalle técnico puede quedar disponible en una vista de diagnóstico o registro, respetando permisos.

## 13. Requisitos funcionales

| ID | Requisito |
|---|---|
| M16.1-FR-001 | El sistema mostrará un listado centralizado de los agentes del registro general. |
| M16.1-FR-002 | El listado mostrará identidad, tipo, versión, estado administrativo, estado operativo y modo de ejecución. |
| M16.1-FR-003 | El usuario podrá buscar agentes por identificador, nombre y descripción. |
| M16.1-FR-004 | El usuario podrá filtrar por tipo, estado administrativo, estado operativo y modo de ejecución. |
| M16.1-FR-005 | El usuario podrá ordenar el listado por los campos definidos en esta especificación. |
| M16.1-FR-006 | El usuario podrá abrir la ficha individual de un agente. |
| M16.1-FR-007 | La ficha separará General, Ejecución, Capacidades, Modelos, Herramientas, Dependencias, Recursos, Actividad y Configuración. |
| M16.1-FR-008 | La configuración de Core se presentará separada de Avatar y Voz. |
| M16.1-FR-009 | Se conservarán `avatar_config.json` y `voice_config.json` como configuraciones individuales. |
| M16.1-FR-010 | El sistema permitirá iniciar el asistente de alta de un agente previamente desarrollado. |
| M16.1-FR-011 | El asistente organizará el alta en cuatro pasos. |
| M16.1-FR-012 | El Backend validará identidad, rutas, archivos, dependencias e integridad antes de registrar. |
| M16.1-FR-013 | El Frontend no escribirá directamente el registro general. |
| M16.1-FR-014 | La interfaz presentará separadamente estado administrativo y operativo. |
| M16.1-FR-015 | La interfaz protegerá a ORION frente a deshabilitación o eliminación ordinarias. |
| M16.1-FR-016 | La interfaz informará errores de carga, validación y operación. |
| M16.1-FR-017 | La interfaz reflejará los cambios confirmados por el Backend sin inventar estados. |
| M16.1-FR-018 | La consulta de datos no modificará el registro. |

## 14. Criterios de aceptación funcional

La sección podrá considerarse funcionalmente conforme cuando se compruebe que:

1. Se visualizan los agentes presentes en el registro, sin duplicarlos ni inventar agentes.
2. Los seis agentes iniciales se representan con sus identidades y tipos correctos.
3. ORION se distingue como coordinador central y no aparece como uno de los cinco especializados visibles en la interfaz principal.
4. Búsqueda, filtros y ordenación actúan sobre los datos recibidos.
5. La ficha muestra por separado los datos de identidad, ejecución, avatar y voz.
6. `entry_point` se presenta como punto de entrada del Core, no como recurso visual o vocal.
7. El alta solo permite registrar agentes existentes en la ubicación admitida.
8. El asistente ejecuta los cuatro pasos definidos y muestra el resultado de validación.
9. El Backend es el único responsable de escribir el registro.
10. La interfaz no permite deshabilitar ni eliminar ORION mediante acciones ordinarias.
11. Estados administrativos y operativos se muestran como dimensiones distintas.
12. Los fallos se comunican sin presentar operaciones no confirmadas como exitosas.

## 15. Pendientes para diseño técnico

No se resuelven en esta especificación:

- Contratos API entre Frontend y Backend.
- Endpoints, métodos, esquemas de solicitud/respuesta y códigos de error.
- Modelo de eventos y estrategia de actualización.
- Frecuencia de consultas periódicas de respaldo.
- Modelo de permisos detallado y autorización por operación.
- Definición exacta de acciones de arranque, parada, reinicio y recuperación.
- Diseño visual detallado, iconos, colores y estados responsive.
- Formatos y estructura definitiva de recursos de avatar y voz.
- Administración detallada de modelos, herramientas y recursos.
- Política de versionado y actualización de agentes.
- Política de auditoría específica de cada acción administrativa.

## 16. Estado del documento

**DES-M16.1 v0.1 — DRAFT.**

El documento formaliza las decisiones M16-DEC-009 a M16-DEC-015, aprobadas por el usuario, y desarrolla su comportamiento funcional. La especificación aquí elaborada queda pendiente de revisión y aprobación documental.

La aprobación de este diseño funcional no implica que el Backend, las API, las pantallas o las operaciones estén implementados.


---

## 17. Representación gráfica de la sección AGENTES

La sección se documenta mediante diagramas funcionales y wireframes. Los mockups de alta fidelidad se producirán como artefactos visuales posteriores, respetando la referencia gráfica de la interfaz principal de GIAR-ORION.

### 17.1 Diagrama funcional — Backend y Frontend de AGENTES

```text
                  BACKEND GIAR-ORION
                          |
               +----------+----------+
               |                     |
        EVENTOS DEL SISTEMA   CONSULTAS PERIODICAS
               |                     |
               +----------+----------+
                          |
                          v
                   FRONTEND M16
                          |
                   SECCION AGENTES
                          |
          +---------------+----------------+
          |               |                |
          v               v                v
       LISTADO          FICHA           ASISTENTE
       AGENTES          AGENTE          DE ALTA
          |               |                |
          +---------------+----------------+
                          |
                          v
                SOLICITUDES AL BACKEND
                          |
                          v
              VALIDACION / REGISTRO
```

El diagrama es funcional y conceptual. No define endpoints, protocolos ni una arquitectura de eventos concreta. El Backend mantiene la responsabilidad exclusiva de validar y modificar el registro general.

### 17.2 Wireframe A — Listado de agentes

```text
+---------------------------------------------------------------------+
| GIAR-ORION / ADMINISTRATION CENTER                [Volver] [Estado] |
+------------------+--------------------------------------------------+
| ADMINISTRATION   | AGENTES                         [+ Registrar]   |
|                  |                                                  |
| > Dashboard      | Buscar: [____________________________]          |
|                  |                                                  |
| > Agentes        | Tipo: [Todos v] Estado: [Todos v]                |
|                  | Operativo: [Todos v] Ejecucion: [Todos v]       |
|                  |                                                  |
|                  | +------------------------------------------------+
|                  | | ID              TIPO          ESTADO   ACCION  |
|                  | +------------------------------------------------+
|                  | | ORION           Coordinator   ...      [Ver]   |
|                  | | ORION-ROBOTICS  Specialized   ...      [Ver]   |
|                  | | ORION-SOFTWARE  Specialized   ...      [Ver]   |
|                  | | ORION-SECURITY  Specialized   ...      [Ver]   |
|                  | | ORION-LANGUAGES Specialized   ...      [Ver]   |
|                  | | ORION-MARKETING Specialized   ...      [Ver]   |
|                  | +------------------------------------------------+
|                  |                                                  |
+------------------+--------------------------------------------------+
```

Los puntos suspensivos indican valores suministrados por el Backend. El wireframe no asigna estados de ejemplo como si fueran estados reales.

### 17.3 Wireframe B — Ficha individual

```text
+---------------------------------------------------------------------+
| GIAR-ORION / ADMINISTRATION CENTER                [Volver] [Estado] |
+------------------+--------------------------------------------------+
| ADMINISTRATION   | AGENTE: [AGENT_ID]                               |
|                  |                                                  |
| > Dashboard      | [General] [Ejecucion] [Capacidades] [Modelos]   |
|                  | [Herramientas] [Dependencias] [Recursos]         |
| > Agentes        | [Actividad] [Configuracion]                      |
|                  |                                                  |
|                  | IDENTIDAD / CONTENIDO DE LA PESTAÑA ACTIVA       |
|                  | +----------------------------------------------+ |
|                  | | Campos y datos suministrados por Backend     | |
|                  | |                                              | |
|                  | |                                              | |
|                  | +----------------------------------------------+ |
|                  |                                                  |
|                  | [Acciones habilitadas según permisos y estado]  |
+------------------+--------------------------------------------------+
```

La pestaña Apariencia/Avatar y la pestaña Voz se mantienen diferenciadas de Ejecución. Su inclusión en la navegación de la ficha se expresa como apartados de configuración separados; la organización visual definitiva de estas pestañas queda pendiente de revisión del wireframe.

### 17.4 Wireframe C — Asistente de alta

```text
+---------------------------------------------------------------------+
| GIAR-ORION / ADMINISTRATION CENTER                [Cancelar]        |
+------------------+--------------------------------------------------+
| ADMINISTRATION   | REGISTRAR AGENTE                                 |
|                  |                                                  |
| > Dashboard      | (1) Identificacion                               |
|                  | (2) Ubicacion e integracion                      |
| > Agentes        | (3) Capacidades y dependencias                   |
|                  | (4) Validacion y registro                        |
|                  |                                                  |
|                  | DATOS DEL PASO ACTUAL                            |
|                  | +----------------------------------------------+ |
|                  | | Campos correspondientes al paso              | |
|                  | |                                              | |
|                  | +----------------------------------------------+ |
|                  |                                                  |
|                  | [Anterior]                     [Continuar]      |
+------------------+--------------------------------------------------+
```

El Backend valida cada conjunto de datos y realiza la validación integral antes de registrar. El asistente no crea código ni estructura interna del agente.

### 17.5 Separación funcional Core, Avatar y Voz

```text
                         AGENTE
                            |
              +-------------+-------------+
              |             |             |
              v             v             v
             CORE         AVATAR          VOZ
              |             |             |
              v             v             v
          EJECUCION     APARIENCIA    COMUNICACION
              |             |             |
         entry_point    Modelo visual  voice_config
         runtime        Texturas       Motor/modelo
                        Animaciones    Idioma
```

El diagrama expresa separación de responsabilidades y configuración. No presupone que sean procesos independientes ni define sus mecanismos internos de integración.

### 17.6 Mockups de alta fidelidad

Los mockups administrativos deberán respetar la identidad visual de la interfaz principal de GIAR-ORION:

- Fondo oscuro grafito/azul.
- Paneles y divisiones con acentos cian.
- Tipografía clara y jerarquía visual tecnológica.
- Iconografía coherente con la interfaz principal.
- Indicadores de estado diferenciados.
- Diseño adaptable a distintas resoluciones.

La captura de la interfaz principal se utiliza como **referencia visual**, no como mockup de la sección AGENTES. Los mockups específicos del listado, ficha y asistente quedan pendientes de producción y aprobación.

### 17.7 Criterio de lectura de los gráficos

Los diagramas describen responsabilidades y relaciones funcionales; los wireframes describen la distribución estructural; los mockups representan una propuesta estética. Ninguno de estos artefactos acredita por sí mismo que la pantalla esté implementada o conectada al Backend.


## 18. Referencia visual integral y logotipo

Se incorpora la lámina `GIAR-ORION_M16_Mockup_Alta_Fidelidad_v0.4.png` como referencia visual de conjunto para el Administration Center y la sección AGENTES.

Para la sección AGENTES, la lámina permite visualizar conjuntamente:
- El listado y sus controles de búsqueda y filtrado.
- La ficha individual y sus pestañas.
- La separación entre Ejecución (Core), Apariencia (Avatar) y Voz.
- El asistente de alta.
- La navegación lateral compartida del Administration Center.

El logotipo triangular luminoso de la esquina superior izquierda se toma como referencia de calidad y estilo para el activo de marca que se utilice en los futuros mockups. Debe conservarse la identidad del símbolo y mejorar su definición, bordes, brillo y legibilidad. La lámina no reemplaza el archivo maestro del logotipo.

Los valores de ejemplo que aparecen en el mockup —estados, versiones, modelos, recursos, métricas y actividad— son ilustrativos. La interfaz implementada deberá mostrar exclusivamente datos confirmados por el Backend.

La incorporación de esta lámina no significa que todas las pantallas o funciones estén implementadas ni que todos los detalles visuales hayan sido aprobados individualmente.
