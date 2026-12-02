# GIAR-ORION — BE-PEND-006

## Estados y transiciones formales del Backend

**Código:** BE-PEND-006  
**Documento de trabajo:** Propuesta de resolución documental del pendiente BE-PEND-006 de DT-BE-01  
**Versión:** 0.9  
**Fecha:** 23/11/2026  
**Estado:** BORRADOR DE ANÁLISIS — BE06-DEC-005 a BE06-DEC-018 aprobadas; Línea B RESUELTA EN DISEÑO DOCUMENTAL; Línea A conserva tres pares administrativos SIN DEFINIR — NO HABILITADOS; dependencias técnicas pendientes  
**Documento maestro de referencia:** `DT-BE_Diseno_Tecnico_Integral_Backend_GIAR-ORION_v2.9.md` — última versión disponible y cotejada para esta actualización; sincronización posterior de DT-BE pendiente.  
**Ámbito principal:** DT-BE-01 — Arquitectura general del Backend  
**Diseño especializado relacionado:** DT-BE-05 — estados, eventos y ciclo de vida de agentes  
**Referencias funcionales:** DES-M16 v0.6; REG-001 v1.4; ARC-006  
**Ubicación documental prevista:** `GIAR-ORION/Documents/02_DESIGN/M01/FE-03_Backend/`  

> **Nota de estado y autoridad:** este documento es una propuesta de trabajo y consolidación de BE-PEND-006. No modifica DT-BE v2.9, DT-BE-05 ni DES-M16. Registra exclusivamente las decisiones expresamente aprobadas BE06-DEC-005 a BE06-DEC-018 y mantiene diferenciadas las propuestas, las cuestiones sin definir y las dependencias técnicas. Las decisiones de origen conservan su autoridad. Ninguna transición, guarda, temporización, política de reintento, código de error o mecanismo técnico se considerará aprobado por aparecer aquí. La aprobación de diseño documental no acredita implementación, integración, despliegue ni pruebas.

---

## Índice

1. [Propósito](#1-propósito)
2. [Prompt rector y reglas de trabajo](#2-prompt-rector-y-reglas-de-trabajo)
3. [Regla de autoridad documental y control de contradicciones](#3-regla-de-autoridad-documental-y-control-de-contradicciones)
4. [Referencias y trazabilidad](#4-referencias-y-trazabilidad)
5. [Definición del pendiente BE-PEND-006](#5-definición-del-pendiente-be-pend-006)
6. [Estado de partida comprobado](#6-estado-de-partida-comprobado)
7. [Alcance propuesto y límites](#7-alcance-propuesto-y-límites)
8. [Estrategia de resolución por etapas](#8-estrategia-de-resolución-por-etapas)
9. [Modelo de estados: dimensiones que deben mantenerse separadas](#9-modelo-de-estados-dimensiones-que-deben-mantenerse-separadas)
10. [Matriz de trabajo para completar las transiciones](#10-matriz-de-trabajo-para-completar-las-transiciones)
11. [Secuencia de análisis y artefactos a producir](#11-secuencia-de-análisis-y-artefactos-a-producir)
12. [Dependencias, interfaces y límites de responsabilidad](#12-dependencias-interfaces-y-límites-de-responsabilidad)
13. [Criterios propuestos de cierre documental](#13-criterios-propuestos-de-cierre-documental)
14. [Riesgos de contradicción y controles](#14-riesgos-de-contradicción-y-controles)
15. [Registro inicial de decisiones](#15-registro-inicial-de-decisiones)
16. [Matriz de trazabilidad del pendiente](#16-matriz-de-trazabilidad-del-pendiente)
17. [Historial de versiones](#17-historial-de-versiones)
18. [Bitácora de trabajo](#18-bitácora-de-trabajo)
19. [Auditoría de fuentes y consistencia — v0.2](#19-auditoría-de-fuentes-y-consistencia--v02)
20. [Línea A — matriz administrativa de análisis](#20-línea-a--matriz-administrativa-de-análisis)
21. [Línea B — matriz operativa de análisis](#21-línea-b--matriz-operativa-de-análisis)
    - [21.7 Matriz integral de transiciones operativas — BE06-DEC-011](#matriz-integral-de-transiciones-operativas-be06-dec-011)
    - [21.8 Reglas transversales de la matriz integral](#reglas-transversales-de-la-matriz-integral)
22. [Cuestiones transversales y dependencias](#22-cuestiones-transversales-y-dependencias)
23. [Registro de decisiones y estado de aprobación](#23-registro-de-decisiones-y-estado-de-aprobación)
24. [Actualización de control documental — v0.3](#24-actualización-de-control-documental--v03)
25. [Decisión aprobada — terminalidad administrativa de RETIRED](#25-decisión-aprobada--terminalidad-administrativa-de-retired)
26. [Decisión aprobada — evidencia suficiente para iniciar la revalidación](#26-decisión-aprobada--evidencia-suficiente-para-iniciar-la-revalidación)
27. [Interfaz documental con BE-PEND-005 — resultados NO_CONCLUYENTE](#27-interfaz-documental-con-be-pend-005--resultados-no_concluyente)
28. [Criterios aprobados para BUSY — admisión y fallos de operaciones](#28-criterios-aprobados-para-busy--admisión-y-fallos-de-operaciones)
29. [Actualización de control documental — v0.8](#29-actualización-de-control-documental--v08)
30. [Decisión aprobada — habilitación y deshabilitación administrativa](#30-decisión-aprobada--habilitación-y-deshabilitación-administrativa)
31. [Decisión aprobada — obsolescencia, reactivación y retirada](#31-decisión-aprobada--obsolescencia-reactivación-y-retirada)
32. [Decisión aprobada — condiciones de entrada y finalización de RETIRED](#32-decisión-aprobada--condiciones-de-entrada-y-finalización-de-retired)
33. [Decisión aprobada — delimitación de UNAVAILABLE frente a UNKNOWN](#33-decisión-aprobada--delimitación-de-unavailable-frente-a-unknown)
34. [Decisión aprobada — habilitación explícita de transiciones](#34-decisión-aprobada--habilitación-explícita-de-transiciones)
35. [Decisión aprobada — asignación de INITIALIZING](#35-decisión-aprobada--asignación-de-initializing)
36. [Decisión aprobada — transiciones efectivas y condiciones de permanencia](#36-decisión-aprobada--transiciones-efectivas-y-condiciones-de-permanencia)
37. [Actualización de control documental — v0.9](#37-actualización-de-control-documental--v09)

---

## 1. Propósito

Establecer y mantener una especificación documental verificable para **BE-PEND-006 — Estados y transiciones formales**, identificado inicialmente en §12 de DT-BE v2.7 y todavía registrado como parcialmente resuelto en DT-BE v2.9. Esta versión consolida las decisiones aprobadas BE06-DEC-005 a BE06-DEC-018, sin declarar cerrado el pendiente global ni sustituir la sincronización que debe realizarse en el documento maestro.

El trabajo debe convertir las definiciones existentes de estados y dimensiones en una especificación coherente de transiciones: origen y destino, disparadores, precondiciones, guardas, eventos, condiciones de error y estados terminales, sin inventar reglas que no estén respaldadas por decisiones aprobadas o que no reciban aprobación expresa durante este proceso.

El resultado esperado es una especificación documental completa y trazable que permita declarar el pendiente **RESUELTO EN DISEÑO DOCUMENTAL**, manteniendo separados los trabajos técnicos, de seguridad, integración y pruebas que correspondan a otros documentos.

## 2. Prompt rector y reglas de trabajo

### 2.1 Prompt rector

Resolver BE-PEND-006 a partir de la línea base histórica DT-BE v2.7, las actualizaciones posteriores del documento maestro (hasta DT-BE v2.9, última versión cotejada) y las fuentes normativas relacionadas, mediante un proceso incremental de análisis, propuesta, revisión y aprobación expresa. Cada versión de este documento debe ser autocontenida y acumulativa: conservar todo el contenido válido de la versión anterior, incorporar lo nuevo y modificar contenido previo únicamente cuando exista una razón documentada, trazabilidad y aprobación cuando corresponda.

Antes de incorporar cualquier cambio se deberá:

1. Identificar las fuentes y decisiones que gobiernan el tema.
2. Distinguir hechos documentados, decisiones aprobadas, propuestas y cuestiones desconocidas.
3. Verificar compatibilidad con todas las decisiones aprobadas y con los límites de otros pendientes.
4. Detectar y explicar cualquier contradicción, sin resolverla por inferencia.
5. Proponer una salida y solicitar aprobación cuando la decisión corresponda al usuario.
6. Actualizar simultáneamente matrices, registro de decisiones, referencias cruzadas, historial y bitácora.
7. Comprobar que Markdown y HTML representan el mismo contenido y que el HTML conserva el estilo de referencia de BE-PEND-006 v0.1.
8. Cuando se modifique el documento maestro `DT-BE_Diseno_Tecnico_Integral_Backend_GIAR-ORION` y se genere una nueva versión HTML, conservar el diseño visual y la hoja de estilos (`style`/CSS) del HTML de la versión inmediatamente anterior. El HTML nuevo debe partir del HTML anterior como referencia de presentación: mantener tipografías, colores, márgenes, encabezados, tablas, contenedores, espaciados, navegación y demás reglas visuales; actualizar únicamente el contenido documental, el título y los metadatos que correspondan. No sustituir el diseño por el estilo predeterminado de Pandoc ni introducir cambios visuales no solicitados. Antes de entregar, verificar que la hoja de estilos se conserva y que el título visible, el índice, las tablas y el contenido corresponden a la nueva versión Markdown. Si el HTML anterior no está disponible, solicitarlo antes de generar el nuevo HTML; no reconstruir ni aproximar el estilo por inferencia.

No inventar estados, transiciones, guardas, eventos, umbrales, temporizadores, reintentos, códigos, responsabilidades ni aprobaciones. No presentar ejemplos ilustrativos como reglas normativas. No afirmar implementación, integración o pruebas sin evidencia.

Además:

- Cuando sea técnicamente posible, desarrollar en paralelo líneas de análisis independientes, manteniendo explícitos sus límites, dependencias y puntos de integración.
- Antes de cada nueva versión del documento maestro, auditar contradicciones con decisiones aprobadas y fuentes vigentes.
- Si una cuestión indispensable excede el alcance de BE-PEND-006, registrar la necesidad, justificarla y analizar impactos antes de proponer una actualización del documento rector.
- Una anomalía de metadatos en una fuente se registra como tal; no autoriza a modificarla ni a descartar automáticamente su contenido.
- Las reproducciones históricas de documentos fuente se preservan íntegras; las precisiones vigentes se incorporan mediante una capa consolidada identificada y trazable.

### 2.2 Regla de versiones acumulativas

- `BE-PEND-006_v0.1.md` y `.html` constituyen la línea base de trabajo.
- Cada revisión posterior incrementará la versión: v0.2, v0.3, etc.
- Cada versión será autocontenida; no dependerá de consultar versiones anteriores para comprender el diseño vigente.
- Se preservarán los antecedentes y decisiones reemplazados en el historial cuando sea necesario para trazabilidad.
- No se sobrescribirán archivos de versiones anteriores.
- Antes de generar cada versión se realizará una auditoría de coherencia contra la versión anterior y las fuentes vigentes.

## 3. Regla de autoridad documental y control de contradicciones

1. Las decisiones aprobadas en sus fuentes de origen mantienen autoridad.
2. Este documento desarrolla BE-PEND-006, pero no modifica unilateralmente DT-BE, DT-BE-05, DES-M16 ni REG-001.
3. La presencia de una propuesta en una versión no equivale a aprobación.
4. Si dos fuentes parecen incompatibles, se registrará la discrepancia con ubicación y alcance; la regla afectada quedará suspendida hasta resolverla.
5. No se extenderá el alcance de BE-PEND-006 para absorber pendientes independientes.
6. Una aprobación de diseño documental no equivale a implementación, integración ejecutable, despliegue ni validación PASS.
7. Los cambios que afecten otros pendientes se propondrán como interfaces o transferencias explícitas, sin declarar resueltos esos pendientes.

## 4. Referencias y trazabilidad

| Fuente | Alcance relevante | Tratamiento inicial |
|---|---|---|
| DT-BE v2.9, §12 y Matriz Maestra | Identifica BE-PEND-006 y mantiene su estado parcialmente resuelto; incorpora v0.6 como referencia histórica en Anexo N y la interfaz de §11.35. | Fuente maestra vigente cotejada; la sincronización con v0.9 queda pendiente. |
| DT-BE v2.9, matriz de subpendientes DT-BE-05 | Desglosa BE05-PEND-002, BE05-PEND-003 y BE05-PEND-014. | Base de dependencias; conserva pendientes técnicos y de integración. |
| DT-BE-05, apartados 3, 4 y 5 | Catálogos, dimensiones, estados y elegibilidad. | Fuente técnica especializada que debe cotejarse en su versión íntegra. |
| DES-M16 v0.6 | Ciclo administrativo, estados operativos y separación de visibilidad/habilitación. | Fuente funcional de estados administrativos y operativos. |
| REG-001 v1.4 | Visión, papel de ORION y marco funcional de agentes. | Fuente funcional general. |
| ARC-006 | Contrato común mínimo de agentes, incluida la dimensión de estados. | Restricción arquitectónica aprobada. |
| BE-PEND-005 v2.7 | Gestor de arranque, límites de autoridad Backend/ORION y tratamiento diagnóstico de resultados `NO_CONCLUYENTE` durante `RUNNING` (BE05-DEC-030). | Referencia de frontera; conservar la separación entre estado operativo principal e información diagnóstica; no duplicar la regla ni reabrir el alcance de BE-PEND-005. |

**Reserva histórica:** las referencias a DT-BE v2.7 y v2.8 en las secciones de línea base y auditorías anteriores describen las fuentes consultadas en esas etapas; no deben interpretarse como identificación del documento maestro vigente. Para v0.9 se cotejó DT-BE v2.9, cuya §11.35 y Anexo N todavía remiten a BE-PEND-006 v0.6. La actualización del documento maestro para reflejar esta v0.9 permanece pendiente.

## 5. Definición del pendiente BE-PEND-006

**Descripción en DT-BE v2.7:** “Estados y transiciones formales”.

**Estado en §12:** PARCIALMENTE RESUELTO.

**Trabajo expresamente pendiente:** completar y aprobar la matriz completa de transiciones, guardas, condiciones, eventos y transiciones de error; posteriormente incorporar referencias normativas precisas y evidencia de validación cuando corresponda.

La matriz de subpendientes del documento maestro precisa que:

- `BE-PEND-006.a`: catálogo de estados administrativos y operativos — DEFINIDO.
- `BE-PEND-006.b`: separación entre registro, visibilidad, ciclo administrativo, disponibilidad, runtime y actividad — DEFINIDO.
- `BE-PEND-006.c`: matriz completa de transiciones origen/destino, guardas, condiciones, eventos y transiciones de error — PARCIAL.

El objetivo de este trabajo es cerrar el componente pendiente sin reescribir ni duplicar las partes ya definidas.

## 6. Estado de partida comprobado

### 6.1 Elementos definidos

Según la matriz de trazabilidad de DT-BE v2.7:

| Subcomponente | Estado registrado | Fuente indicada |
|---|---|---|
| BE-PEND-006.a — Catálogo de estados administrativos y operativos | DEFINIDO | DES-M16 v0.6 y DT-BE-05, apartados 3 y 4. |
| BE-PEND-006.b — Separación de dimensiones | DEFINIDO | DT-BE-05, apartado 4. |
| BE-PEND-006.c — Matriz integral de transiciones | PARCIAL | BE05-PEND-002 y BE05-PEND-014. |

### 6.2 Vacíos relacionados identificados en DT-BE v2.7

| Referencia | Vacío pendiente | Relación con BE-PEND-006 |
|---|---|---|
| BE05-PEND-002.b | Separación de dimensiones y criterios generales de elegibilidad. | Completar solo lo necesario para que las guardas no mezclen dimensiones. |
| BE05-PEND-002.c | Matriz origen/destino, disparadores, precondiciones, guardas y estados terminales. | Núcleo directo del pendiente. |
| BE05-PEND-002.d | Transiciones por timeout, degradación, error, recuperación y runtime. | Núcleo directo, sujeto a dependencias de runtime y umbrales. |
| BE05-PEND-003 | Tratamiento de `UNKNOWN`, exposición y elegibilidad. | Interfaz necesaria; no debe resolverse por suposición dentro de este documento. |
| BE05-PEND-004/005 | Health check, intervalos, timeouts, reintentos y umbrales. | Proporcionan señales y parámetros; sus valores no se inventarán aquí. |
| BE05-PEND-006 | Supervisión por modalidad runtime. | Aporta condiciones específicas por modalidad; permanece con su alcance propio. |
| BE05-PEND-012 | Reason codes, errores y exposición diagnóstica. | Requiere coordinación; no crear un catálogo paralelo. |
| BE05-PEND-014.b | Transiciones administrativas permitidas y precondiciones. | Núcleo directo del ciclo administrativo. |
| BE05-PEND-014.c | Protección especial de ORION y coherencia con M16. | Restricción obligatoria para transiciones administrativas. |
| BE05-PEND-014.d | Autorización, auditoría y pruebas. | Seguridad y pruebas conservan sus responsables documentales. |

### 6.3 Interpretación de partida

La existencia de un catálogo de estados no demuestra que las transiciones entre ellos estén definidas. Del mismo modo, la existencia de categorías generales de error no acredita que cada transición de error, su disparador y su recuperación estén especificados.

Por tanto, no se considera correcto declarar resuelto BE-PEND-006 únicamente reproduciendo las listas de estados existentes.

## 7. Alcance propuesto y límites

### 7.1 Incluido

1. Consolidar el catálogo de estados ya definido, con referencia a su fuente.
2. Mantener separadas las dimensiones administrativas, operativas, de registro, visibilidad, runtime y actividad.
3. Completar las transiciones administrativas entre estados de ciclo de vida.
4. Completar las transiciones operativas y sus condiciones.
5. Identificar disparadores, precondiciones, guardas, resultado, evento asociado y tratamiento de error.
6. Identificar transiciones de recuperación y condiciones de terminalidad cuando estén respaldadas.
7. Definir cómo se relacionan las dimensiones sin colapsarlas en un único estado.
8. Establecer invariantes y reglas de consistencia.
9. Trazar dependencias con runtime, health checks, errores, autorización, auditoría y pruebas.
10. Elaborar criterios documentales de cierre.

### 7.2 Fuera de alcance

- Definir el contrato de salud específico de ORION CORE y Message Broker (BE-PEND-007 / BE05-PEND-009).
- Definir intervalos, timeouts, reintentos o umbrales numéricos aún no aprobados (BE05-PEND-005).
- Diseñar el protocolo/payload completo de health check por modalidad (BE05-PEND-004).
- Resolver toda la supervisión, aislamiento, permisos, cierre y recuperación de cada runtime (BE05-PEND-006 y pendientes asociados).
- Definir el mecanismo de autenticación/autorización, secretos y endurecimiento (DT-BE-06).
- Crear un catálogo completo alternativo de errores o su mapeo HTTP (BE05-PEND-012 y DT-BE-03/06).
- Definir persistencia/retención del historial de estados (BE05-PEND-013).
- Ejecutar pruebas o declarar resultados de conformidad (DT-BE-07).
- Definir la política global de inicio/apagado del gestor independiente ya tratada por BE-PEND-005.

## 8. Estrategia de resolución por etapas

### Etapa 0 — Congelamiento de línea base

- Registrar las versiones exactas de DT-BE v2.7, DT-BE-05, DES-M16 y REG-001 usadas.
- Extraer las definiciones vigentes de estados, dimensiones, invariantes y decisiones.
- Identificar divergencias de nomenclatura o semántica.
- Resultado: inventario de fuentes y línea base aprobada para análisis; no se crean reglas nuevas.

### Etapa 1 — Normalización del modelo de estados

- Consolidar cada dimensión por separado.
- Para cada estado registrar: identificador, dimensión, significado, autoridad que lo determina, fuente, persistencia/publicación si están definidas y restricciones.
- Marcar expresamente lo no definido.
- Resultado: catálogo trazado sin duplicaciones ni estados inventados.

### Etapa 2 — Matriz de transiciones administrativas

- Analizar el ciclo `REGISTERED`, `ACTIVE`, `DISABLED`, `DEPRECATED`, `RETIRED`.
- Para cada par origen/destino determinar si la transición está permitida, prohibida o aún no decidida.
- Identificar actor autorizado, precondiciones, guardas, efectos y auditoría.
- Tratar explícitamente las protecciones de ORION, sin inferir excepciones.
- Resultado: matriz administrativa completa o lista explícita de decisiones pendientes para aprobación.

### Etapa 3 — Matriz de transiciones operativas

- Analizar los estados operativos existentes en DT-BE-05/DES-M16.
- Separar señales observadas, estado derivado y ausencia de evidencia.
- Definir transiciones de inicialización, disponibilidad, ocupación, degradación, indisponibilidad, error y recuperación solo cuando las fuentes permitan hacerlo.
- Relacionar cada transición con el runtime correspondiente sin asumir un mecanismo de health check no aprobado.
- Resultado: matriz operativa con trazabilidad y parámetros externos referenciados, no inventados.

### Etapa 4 — Guardas, eventos y errores

- Para cada transición documentar disparador, precondiciones, guarda, evento, resultado y posibles fallos.
- Reutilizar las categorías/catálogos de error existentes; solicitar ampliaciones en el documento responsable si faltan códigos.
- Determinar qué aspectos son internos del Backend y cuáles se exponen al Frontend, respetando BE05-PEND-003 y DT-BE-03.
- Resultado: contratos conceptuales completos y dependencias claramente asignadas.

### Etapa 5 — Recuperación, terminalidad e invariantes

- Verificar qué estados son terminales y si admiten reactivación o sustitución.
- Documentar condiciones de recuperación sin asumir reintentos o tiempos.
- Formular invariantes entre dimensiones: por ejemplo, que visibilidad no sea interpretada como habilitación, ni actividad como disponibilidad.
- Resultado: reglas de consistencia y límites de transición.

### Etapa 6 — Revisión cruzada y aprobación

- Auditar compatibilidad con DES-M16, REG-001, ARC-006, DT-BE-05 y BE-PEND-005.
- Resolver contradicciones antes de proponer aprobación.
- Presentar las decisiones una por una o por bloques claramente delimitados.
- Resultado: registro de decisiones aprobado y matriz normativa consolidada.

### Etapa 7 — Cierre documental y transferencia

- Completar matriz de trazabilidad, criterios de cierre, bitácora e historial.
- Asignar explícitamente los mecanismos y pruebas que sigan pendientes a DT-BE-05/06/07 y sus subpendientes responsables.
- Preparar la futura incorporación controlada a DT-BE, sin modificarlo desde este documento.
- Resultado esperado: BE-PEND-006 RESUELTO EN DISEÑO DOCUMENTAL, si se cumplen todos los criterios.

## 9. Modelo de estados: dimensiones que deben mantenerse separadas

La matriz de DT-BE v2.7 identifica como definidas las dimensiones de registro, visibilidad, ciclo administrativo, disponibilidad, runtime y actividad. La siguiente tabla es una guía de separación, no una redefinición de sus valores.

| Dimensión | Pregunta que responde | Tratamiento requerido |
|---|---|---|
| Registro | ¿El agente está incorporado al registro administrativo? | No confundir existencia registral con habilitación o ejecución. |
| Visibilidad | ¿Debe mostrarse en la interfaz? | No inferir disponibilidad ni autorización. |
| Ciclo administrativo | ¿Cuál es su condición administrativa? | Usar el catálogo definido en DES-M16 v0.6. |
| Disponibilidad/estado operativo | ¿Puede aceptar trabajo según la evaluación operativa? | Usar catálogo vigente; resolver UNKNOWN según BE05-PEND-003. |
| Runtime | ¿Qué modalidad de ejecución/conexión se declara o detecta? | No confundir modalidad configurada con evidencia de proceso vivo. |
| Actividad | ¿Está ejecutando/atendiendo trabajo? | No equiparar BUSY con salud ni con habilitación administrativa. |

**Regla de prudencia:** no se propone en v0.1 una tabla de transiciones concreta con estados operativos porque primero debe cotejarse el catálogo íntegro y la semántica normativa de DT-BE-05. La matriz de trabajo del apartado 10 especifica qué campos deben completarse.

## 10. Matriz de trabajo para completar las transiciones

### 10.1 Esquema mínimo de cada transición

| Campo | Definición que deberá documentarse |
|---|---|
| ID | Identificador único y estable de la transición. |
| Dimensión | Administrativa, operativa u otra dimensión formalmente reconocida. |
| Estado origen | Estado exacto de origen, o condición inicial si la fuente la define. |
| Estado destino | Estado exacto de destino. |
| Disparador | Acción, evento o señal que inicia la evaluación. |
| Precondiciones | Condiciones que deben cumplirse antes de evaluar la guarda. |
| Guarda | Expresión lógica verificable que habilita la transición. |
| Actor/autoridad | Componente o principal autorizado para solicitar/ejecutar el cambio. |
| Efectos | Cambios de estado y efectos laterales autorizados. |
| Evento emitido | Evento de dominio correspondiente, con referencia a su contrato. |
| Error/rechazo | Condición de rechazo y referencia al catálogo de errores responsable. |
| Recuperación | Condición para reintentar, revertir o recuperar, solo si está definida. |
| Auditoría | Datos mínimos y responsable, conforme al diseño de seguridad/auditoría. |
| Fuente/decisión | Referencia normativa exacta y decisión aprobatoria. |
| Estado documental | DEFINIDO, PARCIAL, PENDIENTE o PROPUESTO. |

### 10.2 Matriz administrativa — plantilla sin reglas inventadas

Estados existentes: `REGISTERED`, `ACTIVE`, `DISABLED`, `DEPRECATED`, `RETIRED`.

| Origen | Destino | Estado de definición en v0.1 | Trabajo necesario |
|---|---|---|---|
| REGISTERED | ACTIVE | PENDIENTE DE MATRIZ | Verificar precondiciones y autoridad. |
| REGISTERED | DISABLED | PENDIENTE DE MATRIZ | Confirmar si está permitido y bajo qué condición. |
| REGISTERED | DEPRECATED | PENDIENTE DE MATRIZ | Confirmar semántica y legitimidad de la transición. |
| REGISTERED | RETIRED | PENDIENTE DE MATRIZ | Confirmar si puede retirarse directamente. |
| ACTIVE | REGISTERED | PENDIENTE DE MATRIZ | No asumir reversibilidad. |
| ACTIVE | DISABLED | PENDIENTE DE MATRIZ | Definir autorización y efectos. |
| ACTIVE | DEPRECATED | PENDIENTE DE MATRIZ | Definir política de retirada. |
| ACTIVE | RETIRED | PENDIENTE DE MATRIZ | Confirmar restricciones y pasos intermedios. |
| DISABLED | REGISTERED | PENDIENTE DE MATRIZ | Confirmar reingreso a estado registrado. |
| DISABLED | ACTIVE | PENDIENTE DE MATRIZ | Definir reactivación y validaciones. |
| DISABLED | DEPRECATED | PENDIENTE DE MATRIZ | Confirmar transición permitida. |
| DISABLED | RETIRED | PENDIENTE DE MATRIZ | Confirmar condiciones de retiro. |
| DEPRECATED | REGISTERED | PENDIENTE DE MATRIZ | No asumir reversibilidad. |
| DEPRECATED | ACTIVE | PENDIENTE DE MATRIZ | Requiere decisión explícita sobre reactivación. |
| DEPRECATED | DISABLED | PENDIENTE DE MATRIZ | Confirmar si ambos estados son compatibles/secuenciales. |
| DEPRECATED | RETIRED | PENDIENTE DE MATRIZ | Confirmar condición de cierre. |
| RETIRED | REGISTERED | PENDIENTE DE MATRIZ | Tratar como cuestión crítica; no asumir reactivación. |
| RETIRED | ACTIVE | PENDIENTE DE MATRIZ | Tratar como cuestión crítica; no asumir reactivación. |
| RETIRED | DISABLED | PENDIENTE DE MATRIZ | Confirmar si existe transición posterior al retiro. |
| RETIRED | DEPRECATED | PENDIENTE DE MATRIZ | Confirmar si existe transición posterior al retiro. |

La tabla enumera pares para revisión, no declara que todos sean transiciones válidas. Los pares no permitidos deberán quedar registrados como PROHIBIDOS únicamente después de confirmar la regla en una fuente aprobada o mediante decisión expresa.

### 10.3 Matriz operativa — estructura pendiente de cotejo

La matriz operativa se construirá usando exclusivamente los identificadores y significados de estado que figuren en la versión normativa de DT-BE-05 y DES-M16. No se agregan aquí nombres de estados ni relaciones origen/destino no verificadas.

| Grupo de escenarios | Casos que deben analizarse | Dependencias |
|---|---|---|
| Inicialización | Entrada a inicialización, resultado satisfactorio y fallido. | Runtime y contrato de agente. |
| Disponibilidad | Señal positiva, señal negativa y ausencia de evidencia. | BE05-PEND-003/004/005. |
| Actividad | Inicio y finalización de trabajo; relación con BUSY. | Contrato común y Task Manager. |
| Degradación | Condición, señal y recuperación. | BE05-PEND-004/005/006/012. |
| Error | Error recuperable/no recuperable, clasificación y exposición. | BE05-PEND-012; DT-BE-06. |
| Recuperación | Retorno a estado operativo conocido y verificación posterior. | BE05-PEND-004/005/006/013. |
| Terminalidad | Estados finales y posibilidad de reactivación. | BE05-PEND-002/014. |

### 10.4 Matriz de guardas y condiciones

Cada transición deberá expresar guardas comprobables, evitando fórmulas vagas como “si corresponde”, “si está bien” o “cuando esté disponible”. Si la guarda depende de un umbral, timeout o política aún no definida, la matriz deberá referenciar el pendiente propietario y conservar el parámetro como PENDIENTE; no asignará un valor por conveniencia.

## 11. Secuencia de análisis y artefactos a producir

| Orden | Artefacto | Contenido | Condición para avanzar |
|---:|---|---|---|
| 1 | Inventario de estados | Catálogo por dimensión, significado y fuente. | Cotejo con DT-BE-05 y DES-M16. |
| 2 | Mapa de dimensiones | Relación y límites entre estados/dimensiones. | Sin solapamientos semánticos. |
| 3 | Matriz administrativa | Pares origen/destino, prohibiciones, guardas y actor. | Revisión BE05-PEND-014 y protección ORION. |
| 4 | Matriz operativa | Transiciones de estados operativos y escenarios de fallo/recuperación. | Revisión BE05-PEND-002/003 y dependencias runtime. |
| 5 | Catálogo de eventos asociados | Referencia a eventos ya definidos y campos requeridos. | No duplicar contratos ni inventar eventos. |
| 6 | Matriz de errores/rechazos | Condiciones y referencia al catálogo responsable. | Coordinación BE05-PEND-012 y DT-BE-06. |
| 7 | Invariantes y terminalidad | Reglas entre dimensiones y estados finales. | Revisión integral de coherencia. |
| 8 | Auditoría de trazabilidad | Fuente, decisión, estado y evidencia por regla. | Cobertura completa. |
| 9 | Criterios de cierre | Verificación de completitud documental. | Aprobación expresa del usuario. |

## 12. Dependencias, interfaces y límites de responsabilidad

| Dependencia | Aporte esperado | Límite de BE-PEND-006 |
|---|---|---|
| BE05-PEND-003 | Tratamiento interno y exposición de UNKNOWN, mapeo API y elegibilidad. | Respetar BE06-DEC-015: UNKNOWN no se incorpora al catálogo operativo ni se publica al Frontend; no diseñar aquí su representación técnica interna. |
| BE05-PEND-004 | Protocolo y payload de health check. | Consumir señales definidas; no diseñar un protocolo paralelo. |
| BE05-PEND-005 | Intervalos, timeouts, reintentos y umbrales. | No asignar números ni política temporal. |
| BE05-PEND-006 | Supervisión por modalidad runtime. | No resolver aislamiento/recuperación de cada runtime. |
| BE05-PEND-010 | Concurrencia, capacidad, reservas, colas, backpressure y admisión técnica. | BE06-DEC-010 fija solo criterios conceptuales; los mecanismos técnicos permanecen en este pendiente. |
| BE05-PEND-012 | Reason codes y exposición de errores. | Referenciar catálogo común. |
| BE05-PEND-013 | Persistencia e historial. | No definir retención ni almacenamiento. |
| BE05-PEND-014 | Transiciones administrativas, protección ORION, autorización y auditoría. | Coordinar y transferir mecanismos de seguridad/prueba. |
| DT-BE-06 | Identidad, permisos, autorización y auditoría. | No inventar roles, credenciales o controles. |
| DT-BE-07 | Plan y evidencia de pruebas. | No declarar PASS sin resultados. |
| BE-PEND-005 | Límites de autoridad del gestor externo, Backend y ORION. | No alterar el diseño ya cerrado documentalmente. |

## 13. Criterios propuestos de cierre documental

El cierre solo podrá proponerse cuando se cumplan todos los criterios aplicables:

| ID | Criterio | Evidencia documental requerida |
|---|---|---|
| C-01 | Catálogo y dimensiones consolidados sin duplicación. | Tabla de estados con fuentes exactas. |
| C-02 | Separación semántica de dimensiones. | Definiciones e invariantes coherentes. |
| C-03 | Transiciones administrativas completas. | Matriz origen/destino, permitidas/prohibidas/condicionadas, guardas y autoridad. |
| C-04 | Transiciones operativas completas dentro del alcance. | Matriz operativa con disparadores, precondiciones, guardas, eventos y errores. |
| C-05 | Transiciones de error y recuperación tratadas. | Escenarios y referencias a dependencias responsables. |
| C-06 | Protección de ORION preservada. | Cotejo explícito con DES-M16/REG-001 y decisiones aplicables. |
| C-07 | Dependencias externas delimitadas. | Matriz de transferencias sin absorber otros pendientes. |
| C-08 | Trazabilidad completa. | Cada regla vinculada a fuente o decisión aprobada. |
| C-09 | Coherencia cruzada. | Auditoría sin contradicciones abiertas que afecten el diseño. |
| C-10 | Aprobación expresa. | Registro de aprobación del usuario y estado actualizado. |
| C-11 | Documentación autocontenida y sincronizada. | MD/HTML equivalentes, historial, índice, matrices y bitácora actualizados. |

La ejecución de pruebas puede ser una actividad posterior gestionada por DT-BE-07; no se afirmará realizada ni se exigirá como evidencia de diseño documental salvo que una fuente normativa lo establezca expresamente. El cierre no acreditará implementación ni conformidad ejecutable.

### 13.1 Evaluación de los criterios al emitir v0.9

| ID | Estado en v0.9 | Observación |
|---|---|---|
| C-01 | CUMPLIDO EN DISEÑO DOCUMENTAL | Se conserva el catálogo de estados y sus dimensiones diferenciadas. |
| C-02 | CUMPLIDO EN DISEÑO DOCUMENTAL | Se mantienen separados ciclo administrativo, estado operativo, runtime, actividad y diagnóstico. |
| C-03 | PARCIAL | La matriz administrativa incorpora las transiciones aprobadas; A-10, A-11 y A-12 siguen SIN DEFINIR — NO HABILITADAS. |
| C-04 | CUMPLIDO EN DISEÑO DOCUMENTAL | La matriz operativa de 26 registros está aprobada por BE06-DEC-011; no acredita contratos ni ejecución técnica. |
| C-05 | CUMPLIDO EN DISEÑO CONCEPTUAL; TÉCNICA PENDIENTE | Se documentan criterios de error y recuperación; señales, parámetros, mecanismos y pruebas siguen en documentos responsables. |
| C-06 | CUMPLIDO EN DISEÑO DOCUMENTAL | Se preservan las protecciones estructurales de ORION sin extenderlas por inferencia. |
| C-07 | CUMPLIDO EN DOCUMENTACIÓN | Las dependencias y límites de responsabilidad están identificados en §12 y §22. |
| C-08 | CUMPLIDO EN DOCUMENTACIÓN | Las decisiones BE06-DEC-005 a BE06-DEC-018 están registradas; las propuestas iniciales conservan su clasificación. |
| C-09 | CUMPLIDO EN LA AUDITORÍA DOCUMENTAL REALIZADA | No se identificó contradicción que obligue a reabrir las decisiones aprobadas; la sincronización con DT-BE v2.9 sigue pendiente. |
| C-10 | CUMPLIDO PARA LAS DECISIONES REGISTRADAS | Las decisiones hasta BE06-DEC-018 están aprobadas; no existe aprobación de cierre global de BE-PEND-006. |
| C-11 | PARCIAL | Markdown y HTML de v0.9 se verifican como equivalentes y el CSS se conserva; DT-BE aún debe sincronizarse en una actualización independiente. |

## 14. Riesgos de contradicción y controles

| Riesgo | Control obligatorio |
|---|---|
| Confundir ciclo administrativo con estado operativo. | Mantener matrices y campos separados. |
| Inferir disponibilidad a partir de `enabled`, visibilidad o registro. | Definir invariantes explícitos y validar cada transición. |
| Tratar `UNKNOWN` como un estado operativo publicado o como equivalente a `UNAVAILABLE`. | Aplicar BE06-DEC-015: no incorporarlo al catálogo ni publicarlo al Frontend; mantener diferenciada la ausencia de determinación de la indisponibilidad acreditada. |
| Crear temporizadores, umbrales o reintentos. | Referenciar BE05-PEND-005; no asignar valores. |
| Crear reason codes paralelos. | Reutilizar BE05-PEND-012 o solicitar su ampliación. |
| Permitir una transición administrativa de ORION incompatible con su protección. | Cotejar DES-M16 y registrar guardas específicas solo con respaldo. |
| Duplicar el ciclo de inicio/apagado del gestor externo. | Respetar BE-PEND-005 v2.6. |
| Confundir evento de estado con evento de inferencia de M20. | Verificar contratos y no reutilizar nombres/campos sin cotejo. |
| Declarar pruebas superadas por tener una matriz completa. | Separar diseño documental y resultados DT-BE-07. |

### 14.1 Protocolo ante contradicción

Cuando una propuesta nueva contradiga una decisión aprobada o una fuente normativa:

1. Detener la incorporación de la regla afectada.
2. Identificar ambas formulaciones y sus referencias exactas.
3. Explicar el impacto sobre las transiciones, estados y documentos relacionados.
4. Presentar una solución compatible o alternativas claramente diferenciadas.
5. Solicitar decisión expresa.
6. Registrar resolución, alcance y versión en que se incorpora.

## 15. Registro inicial de decisiones

| Código | Tema | Estado | Observación |
|---|---|---|---|
| BE06-DEC-001 | Adopción del método incremental, acumulativo y con auditoría previa. | PROPUESTA | Se somete a confirmación como regla de trabajo documental. |
| BE06-DEC-002 | Mantener separadas las dimensiones de estado identificadas en DT-BE v2.7. | RESPALDADA POR FUENTE | La separación figura como definida; no se crea una decisión nueva sobre su contenido. |
| BE06-DEC-003 | No inventar transiciones ni parámetros temporales; mantener pendientes los elementos sin fuente. | PROPUESTA DE CONTROL | Deriva de la regla de autoridad documental; requiere aceptación como regla operativa de este documento. |

No se registra ninguna aprobación nueva en esta v0.1.

## 16. Matriz de trazabilidad del pendiente

| Elemento original | Estado en DT-BE v2.7 | Tratamiento en BE-PEND-006 v0.1 | Próximo paso |
|---|---|---|---|
| BE-PEND-006.a — Catálogo de estados | DEFINIDO | Se preserva y se remite a fuentes. | Cotejar literalidad y versión. |
| BE-PEND-006.b — Separación de dimensiones | DEFINIDO | Se organiza como principio de no colapso semántico. | Cotejar reglas e invariantes. |
| BE-PEND-006.c — Matriz integral de transiciones | PARCIAL | Se define método y estructura de matrices; no se inventan reglas. | Completar matrices con fuentes y aprobaciones. |
| Guardas y precondiciones | PARCIAL/PENDIENTE según subpendiente | Se define plantilla de especificación. | Resolver por transición. |
| Eventos asociados | Pendiente de cotejo contractual | Se exige referencia al catálogo existente. | Auditar DT-BE-05 y contratos relacionados. |
| Transiciones de error/recuperación | PENDIENTE según dependencias | Se identifican escenarios y propietarios. | Resolver con BE05-PEND-004/005/006/012. |
| Referencias normativas precisas | Pendiente | Se inicia trazabilidad. | Añadir sección/decisión exacta por regla. |
| Evidencia de validación | No acreditada | No se declara. | Planificar/ejecutar bajo DT-BE-07 cuando corresponda. |

### 16.1 Estado de trazabilidad actualizado — v0.9

La tabla anterior conserva el estado de partida y el tratamiento histórico de v0.1. La situación consolidada al emitir v0.9 es la siguiente:

| Elemento | Estado actual | Evidencia / límite |
|---|---|---|
| Catálogos administrativos y operativos | DEFINIDOS | DES-M16 v0.6 y DT-BE-05; no se amplían los catálogos. |
| Separación de dimensiones | DEFINIDA | DT-BE v2.9 §11.34 y fuentes especializadas. |
| Matriz administrativa | PARCIALMENTE RESUELTA EN DISEÑO DOCUMENTAL | Transiciones aprobadas en §20.2; A-10/A-11/A-12 permanecen sin definir y no habilitadas. |
| Matriz operativa | RESUELTA EN DISEÑO DOCUMENTAL | BE06-DEC-011; 26 registros INT-E01 a INT-E26 conservados. |
| Semántica `UNAVAILABLE` / `UNKNOWN` | RESUELTA CONCEPTUALMENTE | BE06-DEC-015; representación técnica interna de UNKNOWN pendiente. |
| Transiciones operativas no enumeradas | NO HABILITADAS | BE06-DEC-016; no equivale a prohibición definitiva. |
| Asignación de `INITIALIZING` | RESUELTA CONCEPTUALMENTE | BE06-DEC-017; mecanismo de inicio pendiente. |
| Condiciones de permanencia | RESUELTAS CONCEPTUALMENTE | BE06-DEC-018; no se crean nuevas transiciones. |
| Guardas técnicas, eventos y contratos | PENDIENTES SEGÚN RESPONSABLE | BE05-PEND-004/005/006/010/012 y contratos aplicables. |
| Autorización, auditoría, persistencia y pruebas | PENDIENTES SEGÚN RESPONSABLE | BE05-PEND-013/014.d, DT-BE-06 y DT-BE-07. |
| Sincronización del documento maestro | PENDIENTE | DT-BE v2.9 conserva Anexo N con v0.6 y §11.35 con la referencia histórica. |

## 17. Historial de versiones

| Versión | Fecha | Cambios | Estado |
|---|---|---|---|
| 0.1 | 23/11/2026 | Apertura del documento temporal. Se analiza el alcance de BE-PEND-006 según DT-BE v2.7; se distingue lo definido de lo parcial; se propone un camino por etapas, plantillas de matrices, dependencias, controles de contradicción y criterios de cierre. No se incorporan transiciones normativas nuevas ni se declara aprobación. | PROPUESTA INICIAL PARA REVISIÓN |
| 0.2 | 23/11/2026 | Incorpora auditoría de DT-BE v2.8 y DES-M16 v0.6; registra la anomalía de metadatos sin alterar la fuente; desarrolla la línea A con el catálogo y restricciones de ORION; extrae la matriz operativa propuesta de DT-BE-05 §11.2 sin elevarla a decisión; actualiza dependencias, cuestiones transversales y registro de decisiones. No aprueba transiciones, guardas, parámetros ni pruebas. | BORRADOR DE ANÁLISIS — decisiones pendientes |
| 0.3 | 23/11/2026 | Amplía el prompt rector con una regla obligatoria de continuidad visual para futuras versiones HTML de DT-BE: conservar el CSS y el diseño del HTML inmediatamente anterior, actualizar el título y verificar la correspondencia con Markdown. No modifica matrices ni aprueba transiciones. | BORRADOR DE ANÁLISIS — regla de presentación incorporada |
| 0.4 | 23/11/2026 | Registra BE06-DEC-005, aprobada expresamente por el usuario: `RETIRED` es terminal y no admite transiciones administrativas salientes ordinarias. Actualiza la clasificación de los cuatro pares salientes desde `RETIRED`, manteniendo sin definir cualquier procedimiento extraordinario y sin autorizar transiciones de entrada. | BORRADOR DE ANÁLISIS — decisión administrativa registrada; línea B pendiente |
| 0.5 | 23/11/2026 | Incorpora BE06-DEC-008, aprobada expresamente por el usuario: define la evidencia suficiente para iniciar la revalidación tras recuperar comunicación. Distingue evidencia de recuperación de comunicación de evidencia habilitante para revalidación; incorpora cuatro principios, exclusiones y dependencias técnicas sin fijar protocolos ni parámetros. Consolida en el registro las decisiones operativas previas BE06-DEC-006 y BE06-DEC-007. | BORRADOR DE ANÁLISIS — criterio conceptual de evidencia aprobado; línea B pendiente |
| 0.6 | 23/11/2026 | Incorpora una interfaz documental con BE-PEND-005 v2.7 y BE05-DEC-030: los resultados `NO_CONCLUYENTE` durante `RUNNING` se tratan como información diagnóstica y no como un estado operativo adicional ni como transición automática. Se explicita la correspondencia con BE06-DEC-006, que mantiene separado el estado operativo principal de la información diagnóstica. No se duplica la política ni se aprueban nuevas transiciones, guardas, parámetros o acciones en BE-PEND-006. Se conserva el estado parcialmente resuelto de las líneas A y B. | BORRADOR DE ANÁLISIS — interfaz documental incorporada; líneas A/B pendientes |
| 0.7 | 23/11/2026 | Incorpora BE06-DEC-009 y BE06-DEC-010, aprobadas expresamente por el usuario. Amplía la Línea B con matrices de condiciones de admisión y tratamiento de fallos de operaciones durante `BUSY`; explicita los efectos sobre el conjunto de operaciones admitidas y el estado principal; vincula la evaluación funcional con las capacidades esperadas para la configuración y con los criterios `DEGRADED`/`ERROR`. Mantiene fuera de alcance la implementación de concurrencia, atomicidad, colas, backpressure, reintentos, rollback y recuperación técnica. La matriz general de transiciones sigue parcialmente pendiente. | BORRADOR DE ANÁLISIS — criterios BUSY aprobados; Línea B parcialmente desarrollada |
| 0.8 | 23/11/2026 | Incorpora BE06-DEC-011, aprobada expresamente por el usuario: consolida la matriz integral de transiciones operativas y sus reglas transversales en §21.7–§21.8, integrando los criterios previamente aprobados BE06-DEC-006 a BE06-DEC-010. Precisa que `DEGRADED` prevalece sobre `BUSY` cuando existe degradación funcional acreditada, sin establecer precedencia universal entre `DEGRADED` y `ERROR`; establece que la recuperación desde `ERROR` requiere autorización y pasa por `INITIALIZING`. Se preservan los límites técnicos, las dependencias y el estado parcial global de BE-PEND-006. No acredita implementación, integración ni pruebas. | BORRADOR DE ANÁLISIS — matriz operativa aprobada en diseño documental; Línea A y dependencias técnicas pendientes |
| 0.9 | 23/11/2026 | Incorpora BE06-DEC-012 a BE06-DEC-018 aprobadas expresamente; consolida la matriz administrativa; mantiene A-10/A-11/A-12 como SIN DEFINIR — NO HABILITADAS; actualiza la semántica de `UNAVAILABLE`, la habilitación explícita de transiciones, la asignación de `INITIALIZING` y la clasificación de condiciones de permanencia. Conserva íntegramente los 26 registros de la matriz operativa. Actualiza el registro de decisiones, dependencias y control documental; no modifica DT-BE v2.9 ni acredita implementación, integración o pruebas. | BORRADOR DE ANÁLISIS — Línea B resuelta en diseño documental; Línea A y dependencias técnicas parcialmente pendientes |

## 18. Bitácora de trabajo

| Fecha | Actividad | Resultado |
|---|---|---|
| 23/11/2026 | Lectura y búsqueda dirigida en DT-BE v2.7 y fuentes asociadas; identificación del alcance de BE-PEND-006, subcomponentes y dependencias. | Línea base documental inicial. |
| 23/11/2026 | Elaboración de BE-PEND-006 v0.1 en Markdown y HTML. | Propuesta de ruta de resolución; pendiente de revisión y aprobación. |
| 23/11/2026 | Auditoría cruzada de DT-BE v2.8, DES-M16 v0.6 y DT-BE-05 v0.1 reproducido en Anexo E. | Hallazgos de metadatos y consistencia registrados; se preservan fuentes históricas. |
| 23/11/2026 | Desarrollo paralelo inicial de líneas A y B. | Línea A: matriz administrativa continúa pendiente; protección explícita de ORION preservada. Línea B: diez transiciones conceptuales extraídas como propuestas, no aprobadas. |
| 23/11/2026 | Actualización de BE-PEND-006 v0.3 a solicitud del usuario. | Se incorpora al prompt rector la obligación de conservar en cada nuevo HTML de DT-BE el estilo/CSS del HTML inmediatamente anterior, con verificación del título visible y de la correspondencia Markdown–HTML. |
| 23/11/2026 | Aprobación expresa del usuario sobre `RETIRED`. | Se registra BE06-DEC-005: `RETIRED` es terminal, sin transiciones administrativas salientes ordinarias. Se clasifican como prohibidos en el régimen ordinario los cuatro pares salientes; no se define ni presume una vía extraordinaria. |
| 23/11/2026 | Aprobación expresa del usuario de la definición de «evidencia suficiente» para iniciar la revalidación. | Se registra BE06-DEC-008: se distinguen la evidencia de recuperación de comunicación y la evidencia suficiente para iniciar revalidación; se aprueban los principios de identidad, actualidad/verificabilidad, correspondencia con runtime y habilitación de la revalidación. No se fijan protocolos ni parámetros técnicos. |
| 23/11/2026 | Auditoría de interfaz con BE-PEND-005 v2.7 y actualización acumulativa a v0.6. | Se incorpora una referencia cruzada a BE05-DEC-030: `NO_CONCLUYENTE` durante `RUNNING` permanece como información diagnóstica, separada del estado operativo principal conforme a BE06-DEC-006. No se define una nueva transición ni se duplican umbrales, ventanas o acciones de supervisión. El estado parcialmente resuelto de BE-PEND-006 se conserva. |
| 23/11/2026 | Análisis y aprobación de criterios de admisión y fallos de operaciones durante `BUSY`; consolidación acumulativa en v0.7. | Se registra BE06-DEC-009 sobre `READY` y capacidades esperadas y BE06-DEC-010 sobre admisión y fallos de operaciones. Se incorporan las matrices BUSY-ADM y BUSY-FAIL, preservando la distinción entre fallo individual y afectación funcional del agente. Se mantienen en BE05-PEND-010 los mecanismos técnicos de concurrencia, atomicidad, colas y backpressure. |
| 23/11/2026 | Aprobación expresa de la matriz integral de transiciones operativas y consolidación acumulativa en v0.8. | Se registra BE06-DEC-011. Se incorporan §21.7 y §21.8 con transiciones desde `INITIALIZING`, `READY`, `BUSY`, `DEGRADED`, `UNAVAILABLE` y `ERROR`, reglas transversales y límites de autoridad. Se mantiene abierta la Línea A y las dependencias técnicas; no se declaran implementación ni pruebas. |
| 23/11/2026 | Auditoría integral de coherencia y consolidación de decisiones BE06-DEC-012 a BE06-DEC-018; preparación acumulativa de v0.9 y revisión de referencias frente a DT-BE v2.9. | Línea B resuelta en diseño documental; matriz administrativa consolidada con tres transiciones aún no habilitadas; dependencias técnicas preservadas. |

---

**Cierre histórico de la versión 0.1:** BE-PEND-006 continuaba **PARCIALMENTE RESUELTO** en DT-BE v2.7. La versión 0.1 constituyó una propuesta de método y estructura; no cerró el pendiente ni introdujo decisiones de transición aprobadas.

## 19. Auditoría de fuentes y consistencia — v0.2

### 19.1 Fuentes cotejadas

| Fuente | Contenido cotejado | Resultado para BE-PEND-006 |
|---|---|---|
| DT-BE v2.8 | §7, §11.34, §12 y Anexo E (DT-BE-05 v0.1 reproducido). | §11.34 incorpora la auditoría y la precisión consolidada de ORION. La fila BE-PEND-006 permanece PARCIALMENTE RESUELTO. El Anexo E se conserva como reproducción histórica; sus formulaciones no se reescriben. |
| DES-M16 v0.6, HTML consultado el 23/11/2026 | §§4, 6.3, 7.1–7.2, 20.6–20.7 y 34. | Catálogos y reglas de ORION cotejados. La matriz administrativa completa no está definida en el contenido revisado. |
| DT-BE-05 v0.1, Anexo E de DT-BE v2.8 | §§5.3, 6.1–6.3, 7.2–7.3, 11.1–11.2, 13.4, 20–22. | La matriz administrativa se declara pendiente. La matriz operativa de §11.2 es expresamente propuesta, no normativa aprobada. |
| DT-BE v2.8, matriz §12 | BE-PEND-006.a–c y BE05-PEND-002/014. | Catálogos y separación de dimensiones definidos; matriz completa de transiciones parcial; transiciones administrativas y operativas requieren desarrollo. |

### 19.2 Hallazgos documentales

| ID | Hallazgo | Tratamiento |
|---|---|---|
| AUD-BE06-01 | DT-BE-05 v0.1 conserva referencias a DES-M16 v0.4, mientras que DT-BE v2.8 y la matriz de pendientes identifican DES-M16 v0.6. | No reescribir el Anexo E histórico. Utilizar §11.34 de DT-BE v2.8 como precisión consolidada vigente para este trabajo. |
| AUD-BE06-02 | DES-M16 identificado como v0.6 presenta metadatos internos no sincronizados: metadato de versión 0.5 y cierre histórico v0.4; sección 34 rotulada actualización v0.6. | Registrar la anomalía. No modificar DES-M16 ni asumir que la anomalía invalida §34. |
| AUD-BE06-03 | DT-BE-05 §4.1 declara dimensiones independientes, pero §4.2 presenta un diagrama secuencial. | Adoptar para la lectura consolidada el criterio de dimensiones paralelas y elegibilidad como evaluación derivada, conforme a DT-BE v2.8 §11.34. |
| AUD-BE06-04 | La condición arquitectónica de ORION puede confundirse con una ruta ejecutable disponible. | Mantener separados el rol permanente de ORION y `runtime.entry_point`, que permanece `null` hasta definición e implementación de la ruta real. |

### 19.3 Reglas de autoridad confirmadas

1. Los catálogos administrativos y operativos no se amplían en v0.2.
2. La protección de ORION impide su deshabilitación o eliminación mediante operaciones administrativas ordinarias. No se extrapola esa prohibición a transiciones administrativas distintas que la fuente no resuelve.
3. El usuario puede abrir conversaciones directas con agentes especializados; la protección de ORION no las bloquea ni intercepta.
4. El gestor de arranque independiente inicia Backend y ORION como procesos separados. Backend supervisa disponibilidad de ORION y se comunica mediante adaptador; no inicia ORION como módulo interno.
5. `UNKNOWN` sigue siendo propuesta interna no publicada; no se agrega al catálogo ni se define su exposición.
6. BE05-PEND-013 (persistencia/retención de historial) permanece fuera del alcance.

## 20. Línea A — matriz administrativa de análisis

### 20.1 Hechos respaldados

El catálogo administrativo documentado contiene `REGISTERED`, `ACTIVE`, `DISABLED`, `DEPRECATED` y `RETIRED`. La correspondencia con `enabled` es: `REGISTERED`, `DISABLED`, `DEPRECATED` y `RETIRED` → `false`; `ACTIVE` → `true`. Esta correspondencia es una regla de coherencia de datos, no una matriz de transiciones.

DT-BE-05 §5.3 expresa que no se dispone de una matriz completa de transiciones administrativas; la autorización y las restricciones corresponden a M16 y DT-BE-06. BE05-PEND-014.b permanece PARCIAL. BE05-PEND-014.d (autorización, auditoría y pruebas) permanece PENDIENTE. Por decisión expresa del usuario registrada como **BE06-DEC-005**, `RETIRED` se considera estado terminal: no admite transiciones administrativas salientes ordinarias. Esta decisión completa una regla de la matriz A, pero no define ni aprueba un procedimiento extraordinario de recuperación.

### 20.2 Matriz administrativa — clasificación consolidada vigente

La siguiente matriz incorpora las decisiones aprobadas BE06-DEC-005, BE06-DEC-012, BE06-DEC-013 y BE06-DEC-014. La clasificación describe el estado del diseño documental y no acredita que los mecanismos de autorización, persistencia o ejecución estén implementados.

| Origen | Destino | Clasificación vigente | Fuente / alcance |
|---|---|---|---|
| `REGISTERED` | `ACTIVE` | PERMITIDA BAJO VALIDACIONES — BE06-DEC-012 | Validaciones estructurales, semánticas, físicas y de dependencias aplicables a la configuración; no acredita `READY`. |
| `REGISTERED` | `DISABLED` | SIN DEFINIR — NO HABILITADA | No se ha aprobado ni prohibido expresamente. |
| `REGISTERED` | `DEPRECATED` | PERMITIDA — BE06-DEC-013 | La entrada en `DEPRECATED` establece `enabled:false`; no admite nuevas operaciones ordinarias. |
| `REGISTERED` | `RETIRED` | PROHIBIDA como transición directa ordinaria — BE06-DEC-014 | La entrada ordinaria en `RETIRED` solo se alcanza desde `DEPRECATED`. |
| `ACTIVE` | `REGISTERED` | SIN DEFINIR — NO HABILITADA | No se ha aprobado ni prohibido expresamente. |
| `ACTIVE` | `DISABLED` | PERMITIDA — BE06-DEC-012 | Independiente del estado operativo; no detiene forzosamente procesos ni cancela operaciones admitidas. |
| `ACTIVE` | `DEPRECATED` | PERMITIDA — BE06-DEC-013 | La entrada en `DEPRECATED` establece `enabled:false`; no admite nuevas operaciones ordinarias. |
| `ACTIVE` | `RETIRED` | PROHIBIDA como transición directa ordinaria — BE06-DEC-014 | La entrada ordinaria en `RETIRED` solo se alcanza desde `DEPRECATED`. |
| `DISABLED` | `REGISTERED` | SIN DEFINIR — NO HABILITADA | No se ha aprobado ni prohibido expresamente. |
| `DISABLED` | `ACTIVE` | PERMITIDA BAJO VALIDACIONES — BE06-DEC-012 | Requiere volver a ejecutar las validaciones aplicables; no se presume vigencia de validaciones anteriores. |
| `DISABLED` | `DEPRECATED` | PERMITIDA — BE06-DEC-013 | La entrada en `DEPRECATED` establece `enabled:false`; no admite nuevas operaciones ordinarias. |
| `DISABLED` | `RETIRED` | PROHIBIDA como transición directa ordinaria — BE06-DEC-014 | La entrada ordinaria en `RETIRED` solo se alcanza desde `DEPRECATED`. |
| `DEPRECATED` | `REGISTERED` | PROHIBIDA en régimen ordinario — BE06-DEC-013 | No se habilita retorno ordinario a condición de registro. |
| `DEPRECATED` | `ACTIVE` | REACTIVACIÓN EXCEPCIONAL — BE06-DEC-013 | Revisión expresa, justificación, autorización específica y validaciones satisfactorias. |
| `DEPRECATED` | `DISABLED` | NO PERMITIDA como transición ordinaria — BE06-DEC-013 | No se define una conversión ordinaria a `DISABLED`. |
| `DEPRECATED` | `RETIRED` | PERMITIDA BAJO CONDICIONES — BE06-DEC-014 | Requiere `enabled:false`, ausencia de operaciones admitidas pendientes, confirmación administrativa, autorización, registro auditable y evaluación del impacto sobre dependencias. |
| `RETIRED` | `REGISTERED` | PROHIBIDA — BE06-DEC-005 | Estado administrativo terminal en régimen ordinario. |
| `RETIRED` | `ACTIVE` | PROHIBIDA — BE06-DEC-005 | Estado administrativo terminal en régimen ordinario. |
| `RETIRED` | `DISABLED` | PROHIBIDA — BE06-DEC-005 | Estado administrativo terminal en régimen ordinario. |
| `RETIRED` | `DEPRECATED` | PROHIBIDA — BE06-DEC-005 | Estado administrativo terminal en régimen ordinario. |

**Reglas de lectura:**

1. **SIN DEFINIR — NO HABILITADA** no equivale a PROHIBIDA; expresa que el diseño vigente no autoriza ejecutar esa transición y tampoco contiene una prohibición expresa.
2. **PROHIBIDA** identifica una restricción expresa en el régimen indicado; no debe extenderse fuera de ese régimen.
3. **PERMITIDA BAJO VALIDACIONES/CONDICIONES** no significa ejecución automática ni acredita que las validaciones, autorizaciones o registros técnicos estén implementados.
4. `DEPRECATED → RETIRED` es la única entrada ordinaria aprobada a `RETIRED`; no se infiere una vía extraordinaria.
5. La protección especial de ORION se mantiene: las operaciones ordinarias de habilitación/deshabilitación o retirada de agentes especializados no se aplican a ORION como a un especializado más. Esto no prohíbe indiscriminadamente todas las modificaciones administrativas de ORION ni define una vía extraordinaria.
6. La clasificación de la matriz no altera el estado operativo, no implica detención forzosa de procesos y no cancela automáticamente operaciones admitidas.

### 20.3 Cuestiones por resolver en línea A

La matriz administrativa está consolidada para las transiciones que cuentan con decisión aprobada. Permanecen expresamente sin habilitar y sin clasificación de prohibición las siguientes tres cuestiones:

| ID de análisis | Transición | Estado | Cuestión conservada |
|---|---|---|---|
| A-10 | `REGISTERED → DISABLED` | SIN DEFINIR — NO HABILITADA | Determinar si tiene sentido deshabilitar administrativamente un agente que nunca ha sido habilitado. |
| A-11 | `ACTIVE → REGISTERED` | SIN DEFINIR — NO HABILITADA | Determinar si debe poder revertirse el alta administrativa de un agente habilitado. |
| A-12 | `DISABLED → REGISTERED` | SIN DEFINIR — NO HABILITADA | Determinar si un agente deshabilitado puede volver a la condición inicial de registro. |

No se incorporan estas transiciones a la matriz como permitidas ni como prohibidas. Su resolución requiere análisis específico y aprobación expresa. La ausencia de habilitación se mantiene como estado documental SIN DEFINIR — NO HABILITADA hasta que exista análisis y decisión expresa. BE06-DEC-016 regula las transiciones operativas y no se extiende a la matriz administrativa.

Permanecen además pendientes, en sus documentos responsables, los mecanismos de autorización, permisos efectivos, auditoría, persistencia, atomicidad y pruebas. La protección estructural de ORION se conserva conforme a DES-M16 y a las decisiones aprobadas, sin ampliar su alcance por inferencia.

## 21. Línea B — matriz operativa de análisis

### 21.1 Catálogo operativo preservado

Se mantienen exactamente los estados `INITIALIZING`, `READY`, `BUSY`, `DEGRADED`, `UNAVAILABLE` y `ERROR`. La siguiente matriz reproduce las transiciones conceptuales propuestas en DT-BE-05 §11.2. Su presencia en la fuente no las convierte en decisiones aprobadas: el propio documento declara que son propuestas y que las condiciones exactas, eventos y clasificación deben cerrarse con el contrato común de agentes.

### 21.2 Matriz de transiciones operativas propuestas por la fuente

| Estado actual | Evento/evidencia descrito en DT-BE-05 | Estado siguiente propuesto | Estado documental | Información aún no cerrada |
|---|---|---|---|---|
| `INITIALIZING` | Comprobación funcional satisfactoria | `READY` | PROPUESTA DE DT-BE-05 | Contrato de salud, evidencia mínima, identidad y guarda. |
| `INITIALIZING` | Fallo de inicialización | `ERROR` | PROPUESTA DE DT-BE-05 | Clasificación del fallo, condición de error y evento. |
| `INITIALIZING` | Timeout de inicialización | `UNAVAILABLE` o `ERROR` | PROPUESTA DE DT-BE-05 | Diferenciación pendiente; no se define timeout ni umbral. |
| `READY` | Se admite una operación | `BUSY` | PROPUESTA DE DT-BE-05 | Relación con concurrencia y capacidad del agente. |
| `BUSY` | Finalizan operaciones y salud satisfactoria | `READY` | PROPUESTA DE DT-BE-05 | Regla para múltiples operaciones concurrentes y evidencia de salud. |
| `BUSY` | Capacidad parcial o dependencia degradada | `DEGRADED` | PROPUESTA DE DT-BE-05 | Definición de capacidad afectada y clasificación de degradación. |
| `READY` / `BUSY` | Pérdida confirmada de comunicación | `UNAVAILABLE` | PROPUESTA DE DT-BE-05 | Confirmación, señales y umbrales pendientes. |
| Cualquier estado operativo | Error recuperable/no recuperable | `DEGRADED` o `ERROR` | PROPUESTA DE DT-BE-05 | Clasificación recuperable/no recuperable y reason codes. |
| `UNAVAILABLE` | Recuperación confirmada | `INITIALIZING` | PROPUESTA DE DT-BE-05 | Evidencia de recuperación por modalidad runtime. |
| `ERROR` | Recuperación o reinicialización autorizada | `INITIALIZING` | PROPUESTA DE DT-BE-05 | Autoridad y mecanismo de reinicialización; no se concede autoridad al Backend por inferencia. |

### 21.3 Límites de la matriz operativa

1. La matriz de §21.7 constituye la matriz integral aprobada en diseño documental por BE06-DEC-011; su aprobación no acredita implementación, integración ni pruebas.
2. El catálogo operativo conserva exactamente seis estados: `INITIALIZING`, `READY`, `BUSY`, `DEGRADED`, `UNAVAILABLE` y `ERROR`. `UNKNOWN` no se incorpora al catálogo.
3. Conforme a BE06-DEC-015, `UNAVAILABLE` representa una condición acreditada de indisponibilidad de comunicación con el agente esperado, por la cual el Backend no puede confirmar que pueda recibir y atender solicitudes ordinarias. Su declaración requiere evidencia suficiente para clasificar esa indisponibilidad y distinguirla de ausencia de determinación, comprobación no concluyente o falta temporal de información.
4. La falta de respuesta, la falta de información o una comprobación no concluyente no permiten declarar `UNAVAILABLE` por sí solas. `UNKNOWN` se conserva únicamente como observación interna propuesta para expresar que el estado todavía no se ha determinado; su incorporación al catálogo y su publicación al Frontend no están aprobadas.
5. Si se identifica un error que impide atender solicitudes ordinarias y requiere tratamiento o diagnóstico, se aplica el criterio de `ERROR` de BE06-DEC-007. No se establece una precedencia universal entre `DEGRADED` y `ERROR`.
6. La recuperación desde `UNAVAILABLE` requiere la evidencia aprobada en BE06-DEC-008 y conduce a `INITIALIZING`; no directamente a `READY`.
7. La recuperación desde `ERROR` requiere autorización y conduce a `INITIALIZING`, conforme a BE06-DEC-011. La transición no concede por sí misma autoridad para ejecutar acciones correctivas.
8. Conforme a BE06-DEC-016, únicamente las transiciones expresamente enumeradas en la matriz integral se consideran habilitadas por el diseño documental. La ausencia de una transición en la matriz no la convierte automáticamente en prohibida, pero tampoco autoriza su ejecución.
9. La recepción de un evento o la detección de una condición no contemplada no autoriza por sí misma un cambio del estado operativo principal. La situación se conserva como información de observación o diagnóstico y se remite al mecanismo responsable de su clasificación, sin inventar una transición ni una acción correctiva.
10. Los timeouts, intervalos, reintentos, umbrales, señales, protocolos y payloads siguen siendo responsabilidad de BE05-PEND-004/005/006 y de los contratos técnicos aplicables.

### 21.4 Evidencia suficiente para iniciar la revalidación — BE06-DEC-008

Por decisión expresa del usuario registrada como **BE06-DEC-008**, se aprueba el criterio conceptual de suficiencia de evidencia para habilitar el inicio de la revalidación de un agente que se encuentra en `UNAVAILABLE`.

La decisión distingue dos niveles que no deben confundirse:

1. **Evidencia de recuperación de comunicación:** permite comprobar que el agente esperado vuelve a comunicarse. Por sí sola no demuestra que el agente pueda ejecutar correctamente sus funciones ni habilita automáticamente el paso a `READY`.
2. **Evidencia suficiente para iniciar la revalidación:** conjunto de observaciones positivas, actuales, verificables y atribuibles al agente y a su instancia de ejecución esperada, obtenidas mediante el adaptador correspondiente, que permiten confirmar la recuperación de la comunicación y habilitan el inicio de las comprobaciones funcionales. Esta evidencia no demuestra por sí misma que el agente esté funcionalmente disponible ni autoriza su transición a `READY`.

La evidencia suficiente debe satisfacer estos cuatro principios conceptuales:

| Principio | Criterio aprobado |
|---|---|
| Identidad | Identifica al agente y corresponde a su instancia de ejecución esperada. |
| Actualidad y verificabilidad | Es actual y puede verificarse; no basta una observación antigua o almacenada. |
| Correspondencia con runtime | Se obtiene mediante el mecanismo de integración correspondiente a la modalidad runtime del agente. |
| Habilitación de la revalidación | Permite iniciar las comprobaciones funcionales; no presume que estas ya hayan sido superadas. |

**Regla de transición conceptual:** mientras no se reúna evidencia suficiente para iniciar la revalidación, el agente permanece en `UNAVAILABLE`. Cuando se reúna, podrá iniciarse la transición `UNAVAILABLE → INITIALIZING`. La transición posterior a `READY` requiere que las comprobaciones funcionales resulten satisfactorias y se rige por el contrato correspondiente.

No constituyen evidencia suficiente por sí solas: el estado administrativo `ACTIVE`, la existencia del punto de entrada, la creación o presencia de un proceso, la apertura de un puerto, una comprobación superficial del proceso ni una respuesta antigua. La mera recuperación de comunicación tampoco basta si no puede atribuirse de forma verificable al agente y a la instancia esperada o no habilita la revalidación funcional.

La decisión es conceptual. No selecciona protocolos, señales concretas, payloads, cantidad de observaciones, frecuencia, duración, timeouts, reintentos, umbrales ni tecnologías. Esos aspectos permanecen sujetos a BE05-PEND-004, BE05-PEND-005 y BE05-PEND-006. No acredita implementación ni pruebas.

### 21.5 Matriz de condiciones de admisión durante `BUSY` — BE06-DEC-010

Esta matriz desarrolla el criterio de admisión para un agente que ya se encuentra en `BUSY`. Distingue la capacidad efectiva de admisión del estado operativo principal. No define el mecanismo técnico de reserva ni la política de colas.

| ID | Situación | Criterio aprobado | Consecuencia conceptual | Límite / dependencia |
|---|---|---|---|---|
| BUSY-ADM-01 | Existe capacidad disponible. | Se cumplen las condiciones de admisión y el contrato del agente permite concurrencia para la operación solicitada. | El agente puede admitir la operación y permanece en `BUSY`. | La capacidad y los límites concretos dependen del contrato aplicable. |
| BUSY-ADM-02 | Capacidad agotada. | No existe capacidad disponible para admitir otra operación en ese momento. | La solicitud queda **NO ADMITIDA EN ESE MOMENTO**. | La política operativa determinará si se rechaza o se encola. |
| BUSY-ADM-03 | Capacidad desconocida. | No existe información suficiente para determinar si el agente puede admitir otra operación. | No se presume capacidad disponible; la solicitud no se admite en ese momento. | No se define aquí cómo obtener ni actualizar la información de capacidad. |
| BUSY-ADM-04 | Recursos insuficientes. | Los recursos necesarios para la operación no están disponibles. | La solicitud no se admite en ese momento. | La evaluación concreta de recursos corresponde al contrato y diseño operativo. |
| BUSY-ADM-05 | Capacidad incompatible. | La operación requiere una capacidad o modalidad que el agente no puede proporcionar para su configuración. | La solicitud no se admite por incompatibilidad. | No se prescribe aquí el formato de rechazo ni su código. |
| BUSY-ADM-06 | Solicitudes simultáneas. | La admisión concurrente debe respetar la capacidad efectiva del agente y no sobrepasar sus límites. | Solo se consideran admitidas las operaciones cuya admisión haya sido efectivamente confirmada. | Reserva, atomicidad y resolución de carreras pertenecen a BE05-PEND-010. |

**Reglas de efecto sobre el estado y el conjunto de operaciones:**

1. La admisión efectiva de una nueva operación mientras el agente está `BUSY` no genera una transición adicional: el agente permanece en `BUSY`.
2. Una solicitud no admitida no se incorpora al conjunto de operaciones admitidas y no modifica por sí misma el estado operativo.
3. Una solicitud encolada tampoco se considera operación admitida ni altera por sí misma el estado operativo; su admisión efectiva, si posteriormente ocurre, se evalúa en ese momento.
4. La falta de capacidad para admitir una solicitud no constituye por sí sola un fallo funcional del agente ni determina `DEGRADED` o `ERROR`.
5. El retorno a `READY` requiere que no queden operaciones admitidas pendientes y que se satisfagan las condiciones funcionales aplicables. La matriz general de transición `BUSY → READY` continúa pendiente de completar.

**Límite de alcance:** BE-PEND-006 fija el criterio conceptual de admisión, pero no define reserva de capacidad, sincronización, atomicidad, backpressure, política de colas, rechazo técnico ni valores cuantitativos. Estos elementos permanecen en BE05-PEND-010, que DT-BE v2.8 mantiene ABIERTO.

### 21.6 Matriz de tratamiento de fallos de operaciones admitidas durante `BUSY` — BE06-DEC-010

La matriz distingue el resultado de una operación individual de la condición funcional del agente. El fallo de una operación no se convierte automáticamente en un fallo del agente.

| ID | Situación | Criterio aprobado | Consecuencia conceptual | Límite / dependencia |
|---|---|---|---|---|
| BUSY-FAIL-01 | Falla una operación aislada. | El resultado fallido se registra asociado a esa operación. | No cambia automáticamente el estado operativo del agente. | No se prescribe código ni esquema diagnóstico. |
| BUSY-FAIL-02 | Falla una operación, pero el agente conserva sus capacidades esperadas. | Se evalúa el fallo como limitado a la operación cuando no hay evidencia de afectación funcional del agente. | El agente continúa en `BUSY` si mantiene otras operaciones admitidas pendientes; el fallo queda como diagnóstico de la operación. | No se define aquí la clasificación técnica de excepciones. |
| BUSY-FAIL-03 | El fallo evidencia afectación de una capacidad esperada, pero el agente conserva capacidad para atender solicitudes ordinarias. | Se evalúa el impacto sobre las capacidades funcionales esperadas para la configuración. | Corresponde evaluar `DEGRADED` conforme a BE06-DEC-007. | La identificación de capacidades esperadas se rige por BE06-DEC-009. |
| BUSY-FAIL-04 | El fallo evidencia que el agente no puede atender solicitudes ordinarias y requiere tratamiento o diagnóstico. | Se aplica el criterio funcional aprobado para `ERROR`. | Corresponde evaluar `ERROR` conforme a BE06-DEC-007. | No se define aquí la acción correctiva ni la autoridad para ejecutarla. |
| BUSY-FAIL-05 | Falla una operación mientras existen otras operaciones admitidas pendientes. | Cada operación conserva su seguimiento individual; el fallo de una no finaliza automáticamente las demás. | El agente permanece en `BUSY` mientras existan operaciones admitidas pendientes, salvo que la evaluación funcional determine una condición operativa distinta. | Cancelación, rollback, reintentos y recuperación de efectos parciales quedan fuera de alcance. |

**Reglas de interpretación aprobadas:**

1. El fallo de una operación admitida no determina por sí mismo un cambio del estado operativo del agente.
2. El Backend debe evaluar si el fallo está limitado a esa operación o si evidencia una afectación de las capacidades funcionales del agente.
3. La evaluación debe considerar las capacidades funcionales esperadas para la configuración del agente, conforme a BE06-DEC-009.
4. La clasificación del impacto debe respetar BE06-DEC-007: `DEGRADED` cuando conserva capacidad para atender solicitudes ordinarias; `ERROR` cuando no puede atenderlas y requiere tratamiento o diagnóstico.
5. El fallo de una operación no elimina ni finaliza automáticamente las demás operaciones admitidas.
6. Los errores y diagnósticos permanecen como información complementaria y no crean un segundo estado operativo, conforme a BE06-DEC-006.

**Límites preservados:** no se aprueban políticas de reintento, reasignación, cancelación automática de operaciones relacionadas, rollback, recuperación de efectos parciales, clasificación técnica de excepciones ni códigos de error. Estos aspectos deben resolverse en sus documentos responsables, incluyendo BE05-PEND-010 y BE05-PEND-015 cuando corresponda.


### 21.7 Matriz integral de transiciones operativas — BE06-DEC-011

Esta matriz consolida las transiciones operativas del catálogo vigente de seis estados. Su aprobación corresponde al nivel de diseño documental y se limita a los criterios funcionales, las condiciones conceptuales y las reglas de clasificación expresamente aprobadas. No selecciona protocolos, señales, payloads, temporizadores, umbrales, reintentos, códigos técnicos ni mecanismos de ejecución.

| ID | Estado de origen | Evento o condición acreditada | Estado resultante | Guarda y criterio de clasificación | Estado documental / límite |
|---|---|---|---|---|---|
| INT-E01 | `INITIALIZING` | Revalidación funcional satisfactoria de todas las capacidades esperadas para la configuración; no quedan operaciones admitidas pendientes. | `READY` | Aplican BE06-DEC-006, BE06-DEC-007 y BE06-DEC-009. | APROBADA EN DISEÑO DOCUMENTAL. La evidencia y los chequeos técnicos pertenecen a sus contratos responsables. |
| INT-E02 | `INITIALIZING` | Revalidación funcional satisfactoria de todas las capacidades esperadas, con operaciones admitidas aún pendientes de finalización. | `BUSY` | La capacidad funcional está completa y el conjunto de operaciones admitidas pendientes no está vacío. | APROBADA EN DISEÑO DOCUMENTAL. No define cómo se preservan técnicamente las operaciones durante la revalidación. |
| INT-E03 | `INITIALIZING` | La revalidación acredita capacidad parcial y una o más capacidades esperadas continúan limitadas, pero el agente conserva capacidad para atender solicitudes ordinarias. | `DEGRADED` | Aplican BE06-DEC-007 y BE06-DEC-009. | APROBADA EN DISEÑO DOCUMENTAL. No fija el procedimiento técnico de comprobación. |
| INT-E04 | `INITIALIZING` | Se acredita pérdida total de comunicación o falta de disponibilidad de comunicación, sin error identificado que requiera tratamiento/diagnóstico. | `UNAVAILABLE` | La clasificación se basa en evidencia de comunicación y no en una mera comprobación NO_CONCLUYENTE. | APROBADA EN DISEÑO DOCUMENTAL. Señales y umbrales dependen de BE05-PEND-004/005/006. |
| INT-E05 | `INITIALIZING` | Se identifica un error que impide atender solicitudes ordinarias y requiere tratamiento o diagnóstico. | `ERROR` | Aplican BE06-DEC-006 y BE06-DEC-007. | APROBADA EN DISEÑO DOCUMENTAL. No autoriza acciones correctivas. |
| INT-E06 | `INITIALIZING` | La comprobación devuelve `NO_CONCLUYENTE` o no aporta evidencia suficiente para clasificar recuperación o pérdida funcional. | `INITIALIZING` | La ausencia de evidencia concluyente no demuestra recuperación ni pérdida de capacidad. | APROBADA EN DISEÑO DOCUMENTAL. El tratamiento diagnóstico se rige por BE-PEND-005; no se crea un estado adicional. |
| INT-E07 | `READY` | Se admite efectivamente la primera operación. | `BUSY` | La admisión debe cumplir BE06-DEC-010 y el contrato aplicable. | APROBADA EN DISEÑO DOCUMENTAL. La admisión técnica y la concurrencia pertenecen a BE05-PEND-010. |
| INT-E08 | `READY` | Se acredita pérdida parcial de una o más capacidades esperadas, conservándose capacidad para atender solicitudes ordinarias. | `DEGRADED` | Aplican BE06-DEC-007 y BE06-DEC-009. | APROBADA EN DISEÑO DOCUMENTAL. |
| INT-E09 | `READY` | Se acredita pérdida total de comunicación, sin error identificado que requiera tratamiento/diagnóstico. | `UNAVAILABLE` | Debe existir evidencia suficiente para clasificar la indisponibilidad de comunicación. | APROBADA EN DISEÑO DOCUMENTAL. Parámetros y señales permanecen pendientes. |
| INT-E10 | `READY` | Se identifica un error que impide atender solicitudes ordinarias y requiere tratamiento o diagnóstico. | `ERROR` | Aplican BE06-DEC-006 y BE06-DEC-007. | APROBADA EN DISEÑO DOCUMENTAL. No concede autoridad correctiva. |
| INT-E11 | `BUSY` | Finaliza una operación admitida, quedan otras operaciones admitidas pendientes y la capacidad funcional esperada permanece completa. | `BUSY` | El conjunto de operaciones pendientes no está vacío y no se acredita degradación funcional. | APROBADA EN DISEÑO DOCUMENTAL. Cada operación conserva identidad y seguimiento. |
| INT-E12 | `BUSY` | Finaliza la última operación admitida pendiente y la capacidad funcional esperada permanece completa. | `READY` | No quedan operaciones admitidas pendientes y se cumplen las condiciones funcionales de BE06-DEC-009. | APROBADA EN DISEÑO DOCUMENTAL. |
| INT-E13 | `BUSY` | Finaliza la última operación admitida pendiente, pero persiste una limitación acreditada de capacidad esperada y el agente conserva capacidad para atender solicitudes ordinarias. | `DEGRADED` | La condición funcional degradada prevalece sobre la mera ausencia de operaciones pendientes. | APROBADA EN DISEÑO DOCUMENTAL. |
| INT-E14 | `BUSY` | Se acredita pérdida parcial de capacidad funcional esperada, o una recuperación parcial que deja capacidades esperadas aún limitadas, mientras existen operaciones admitidas pendientes o en curso. | `DEGRADED` | La clasificación responde a la capacidad funcional vigente, no a la mera actividad pendiente; la recuperación parcial no restablece la capacidad completa. | APROBADA EN DISEÑO DOCUMENTAL. Las operaciones admitidas conservan seguimiento; no se cancelan automáticamente. |
| INT-E15 | `BUSY` | Se acredita pérdida total de comunicación, sin error identificado que requiera tratamiento/diagnóstico. | `UNAVAILABLE` | La pérdida total debe estar acreditada; no se infiere de una solicitud rechazada ni de falta de capacidad de admisión. | APROBADA EN DISEÑO DOCUMENTAL. |
| INT-E16 | `BUSY` | Se identifica un error que impide atender solicitudes ordinarias y requiere tratamiento o diagnóstico. | `ERROR` | Aplican BE06-DEC-006 y BE06-DEC-007. | APROBADA EN DISEÑO DOCUMENTAL. No finaliza ni cancela automáticamente operaciones pendientes. |
| INT-E17 | `BUSY` | Llega una nueva solicitud, pero aún no se ha confirmado su admisión efectiva. | `BUSY` | La recepción no es admisión. Una solicitud rechazada o encolada no se incorpora al conjunto de operaciones admitidas. | APROBADA EN DISEÑO DOCUMENTAL conforme a BE06-DEC-010. |
| INT-E18 | `BUSY` | Se recupera la capacidad funcional completa y siguen existiendo operaciones admitidas pendientes. | `BUSY` | Capacidad completa más conjunto de operaciones admitidas pendientes no vacío. | APROBADA EN DISEÑO DOCUMENTAL. |
| INT-E19 | `BUSY` | Se recupera la capacidad funcional completa y no quedan operaciones admitidas pendientes. | `READY` | Se cumplen todas las capacidades esperadas para la configuración y no hay operaciones admitidas pendientes. | APROBADA EN DISEÑO DOCUMENTAL. |
| INT-E20 | `DEGRADED` | Persiste una o más limitaciones de capacidades esperadas, o se recupera una capacidad individual mientras otras limitaciones continúan; el agente conserva capacidad para atender solicitudes ordinarias. | `DEGRADED` | La recuperación parcial no equivale a recuperación funcional completa. La condición degradada se mantiene mientras no se acredite recuperación completa ni pérdida total. | APROBADA EN DISEÑO DOCUMENTAL. |
| INT-E21 | `DEGRADED` | Se acredita recuperación funcional completa y no quedan operaciones admitidas pendientes. | `READY` | Todas las capacidades esperadas para la configuración cuentan con evidencia funcional satisfactoria. | APROBADA EN DISEÑO DOCUMENTAL conforme a BE06-DEC-009. |
| INT-E22 | `DEGRADED` | Se acredita recuperación funcional completa, pero quedan operaciones admitidas pendientes. | `BUSY` | Capacidad funcional completa y conjunto de operaciones admitidas pendientes no vacío. | APROBADA EN DISEÑO DOCUMENTAL. |
| INT-E23 | `DEGRADED` | Se acredita pérdida total de comunicación, sin error identificado que requiera tratamiento/diagnóstico. | `UNAVAILABLE` | La pérdida total debe estar respaldada por evidencia suficiente. | APROBADA EN DISEÑO DOCUMENTAL. |
| INT-E24 | `DEGRADED` | Se identifica un error que impide atender solicitudes ordinarias y requiere tratamiento o diagnóstico. | `ERROR` | Aplican BE06-DEC-006 y BE06-DEC-007; no se establece precedencia universal frente a otros estados. | APROBADA EN DISEÑO DOCUMENTAL. No autoriza acciones correctivas. |
| INT-E25 | `UNAVAILABLE` | Se reúne la evidencia positiva, actual, verificable y atribuible exigida por BE06-DEC-008. | `INITIALIZING` | La evidencia confirma recuperación de comunicación y habilita revalidación, pero no demuestra disponibilidad funcional ni autoriza `READY`. | APROBADA EN DISEÑO DOCUMENTAL conforme a BE06-DEC-008. |
| INT-E26 | `ERROR` | Existe autorización para iniciar la recuperación del agente. | `INITIALIZING` | La recuperación desde `ERROR` requiere autorización y pasa obligatoriamente por `INITIALIZING`; no existe transición directa `ERROR → READY`, `ERROR → DEGRADED` ni `ERROR → BUSY`. | APROBADA EN DISEÑO DOCUMENTAL conforme a BE06-DEC-011. La autorización y las acciones correctivas se rigen por sus documentos responsables. |

### 21.8 Reglas transversales de la matriz integral

Las reglas 1 a 16 forman parte de la consolidación aprobada de BE06-DEC-011 y se leen junto con las decisiones relacionadas. Las reglas 17 a 20 incorporan las precisiones posteriores aprobadas en BE06-DEC-015 a BE06-DEC-018; no alteran el contenido ni los 26 registros INT-E01 a INT-E26 de la matriz.

1. **Un único estado principal:** el agente mantiene un solo estado operativo principal. Los errores, resultados de comprobación, anomalías y diagnósticos son información complementaria; no crean un segundo estado.
2. **Clasificación por capacidad funcional:** la clasificación se determina por la capacidad funcional vigente respecto de las capacidades esperadas para la configuración concreta del agente, no únicamente por la existencia de operaciones pendientes.
3. **`DEGRADED` frente a `BUSY`:** cuando existe degradación funcional acreditada y el agente conserva capacidad para atender solicitudes ordinarias, el estado principal es `DEGRADED`, aunque existan operaciones admitidas pendientes. `BUSY` corresponde cuando la capacidad funcional esperada está completa y hay al menos una operación admitida pendiente.
4. **`READY`:** requiere evidencia funcional satisfactoria para todas las capacidades esperadas de la configuración y ausencia de operaciones admitidas pendientes. No exige capacidades que no forman parte de esa configuración.
5. **Seguimiento de operaciones admitidas:** las operaciones admitidas conservan identidad y seguimiento hasta su finalización. Un cambio de estado no las cancela, finaliza, reasigna ni revierte automáticamente.
6. **Solicitud recibida, encolada y operación admitida:** son situaciones distintas. La recepción no cambia por sí sola el estado; una solicitud encolada no se considera admitida; solo la admisión efectiva incorpora la operación al conjunto pendiente.
7. **Solicitudes no admitidas:** no se incorporan al conjunto de operaciones admitidas ni provocan por sí mismas una transición. La falta de capacidad para admitir una solicitud no equivale a pérdida de capacidad funcional del agente.
8. **Pérdida total:** si el agente no puede atender solicitudes ordinarias, se clasifica como `UNAVAILABLE` cuando la condición acreditada es pérdida de comunicación sin error identificado que requiera tratamiento; se clasifica como `ERROR` cuando existe un error identificado que requiere tratamiento o diagnóstico. La clasificación sigue BE06-DEC-007.
9. **Sin precedencia universal `DEGRADED`/`ERROR`:** BE06-DEC-011 no establece una jerarquía universal entre ambos estados. Se aplica la distinción funcional aprobada en BE06-DEC-007 según la condición acreditada; no se infiere exclusividad ni precedencia general.
10. **Recuperación desde `UNAVAILABLE`:** requiere la evidencia positiva, actual, verificable y atribuible prevista en BE06-DEC-008 y conduce a `INITIALIZING`, no directamente a `READY`.
11. **Recuperación desde `ERROR`:** requiere autorización y conduce a `INITIALIZING`. La transición de estado no concede por sí misma autoridad para reiniciar, detener, recuperar procesos ni ejecutar acciones correctivas.
12. **`INITIALIZING` como etapa de revalidación:** indica que se están realizando comprobaciones funcionales. No representa por sí mismo una acción correctiva ni acredita que la revalidación haya concluido satisfactoriamente.
13. **Recuperación completa:** cuando se acredita capacidad funcional completa, el resultado es `BUSY` si quedan operaciones admitidas pendientes y `READY` si no quedan.
14. **Recuperación parcial:** mientras persista una limitación de capacidades esperadas, se mantiene `DEGRADED`; recuperar una capacidad individual no basta para alcanzar `READY`.
15. **Falta de evidencia / `NO_CONCLUYENTE`:** la ausencia de evidencia suficiente o un resultado `NO_CONCLUYENTE` no demuestra por sí solo recuperación, pérdida de capacidad, indisponibilidad ni error; no habilita una transición automática. Se conserva el estado conforme a la condición funcional acreditada y se aplica la interfaz diagnóstica de BE-PEND-005.
16. **Sin acciones correctivas implícitas:** ninguna transición de esta matriz autoriza por sí sola reinicialización técnica, reinicio, detención, recuperación de procesos, cancelación de operaciones, rollback ni reintentos.
17. **Delimitación de `UNAVAILABLE` — BE06-DEC-015:** solo se declara cuando existe evidencia suficiente para clasificar una indisponibilidad de comunicación con el agente esperado. La ausencia de determinación, la falta temporal de información o una comprobación no concluyente no bastan por sí solas. `UNKNOWN` no se incorpora al catálogo operativo ni se autoriza su publicación al Frontend.
18. **Habilitación explícita — BE06-DEC-016:** las transiciones operativas no enumeradas en §21.7 no están habilitadas para su ejecución por el diseño documental. Su ausencia no equivale a una prohibición definitiva; cualquier incorporación requiere análisis, justificación y aprobación formal.
19. **Asignación de `INITIALIZING` — BE06-DEC-017:** `INITIALIZING` se asigna cuando el Backend inicia formalmente el proceso de comprobación funcional de una instancia de agente. El alta administrativa y la mera habilitación no producen por sí solas esa asignación.
20. **Transiciones efectivas y permanencias — BE06-DEC-018:** los registros cuyo estado de origen coincide con el estado resultante representan condiciones de permanencia o continuidad, no transiciones efectivas entre estados diferentes. La ausencia de una condición de permanencia enumerada no autoriza un cambio automático de estado.

**Límites técnicos y dependencias:** esta matriz no define contratos de health check, protocolos, payloads, señales, cantidad o frecuencia de observaciones, temporizadores, timeouts, umbrales, reintentos, códigos técnicos, mecanismos de persistencia, concurrencia, reservas de capacidad, atomicidad, colas, backpressure, autorización técnica ni pruebas. Se mantienen en los documentos responsables, entre ellos BE05-PEND-004, BE05-PEND-005, BE05-PEND-006, BE05-PEND-010, BE05-PEND-012, BE05-PEND-013, BE05-PEND-014.d, DT-BE-06 y DT-BE-07.

## 22. Cuestiones transversales y dependencias

| Cuestión | Estado | Responsable/referencia | Tratamiento en BE-PEND-006 |
|---|---|---|---|
| `UNKNOWN` vs `UNAVAILABLE` | RESUELTO CONCEPTUALMENTE — BE06-DEC-015; exposición técnica de UNKNOWN pendiente. | BE05-PEND-003/004. | `UNAVAILABLE` requiere indisponibilidad de comunicación acreditada; UNKNOWN no se incorpora al catálogo ni se publica al Frontend. |
| `DEGRADED` vs `ERROR` | Criterio funcional general aprobado; no existe precedencia universal aprobada. | BE06-DEC-007 y BE06-DEC-011; BE05-PEND-002/012. | Aplicar el criterio aprobado de capacidad para atender solicitudes ordinarias; no inferir exclusividad ni precedencia universal. |
| Transiciones no enumeradas | RESUELTO CONCEPTUALMENTE — BE06-DEC-016. | BE06-DEC-016. | No están habilitadas; ausencia no equivale a prohibición definitiva. |
| Asignación de `INITIALIZING` | RESUELTO CONCEPTUALMENTE — BE06-DEC-017. | BE06-DEC-017; BE05-PEND-004/005/006. | Se asigna al inicio formal de la comprobación funcional; no por alta o habilitación administrativa. |
| Condiciones de permanencia | RESUELTO CONCEPTUALMENTE — BE06-DEC-018. | BE06-DEC-018; §21.7. | Se distinguen de transiciones efectivas; se conservan los 26 registros. |
| Runtime por modalidad | Pendiente. | BE05-PEND-006. | No inferir estado operativo por proceso/puerto o modalidad declarada. |
| Health check | Pendiente. | BE05-PEND-004. | Las guardas operativas dependerán del contrato y payload aprobados. |
| Intervalos y umbrales | Pendiente. | BE05-PEND-005. | No asignar valores. |
| Reason codes y API | Parcial/pendiente. | BE05-PEND-012; DT-BE-03/06. | Referenciar catálogo responsable, sin crear códigos paralelos. |
| Persistencia e historial | Pendiente. | BE05-PEND-013. | Fuera de alcance de esta matriz. |
| Autorización/auditoría | Pendiente. | BE05-PEND-014.d; DT-BE-06. | Definir interfaz y transferir mecanismos. |
| Pruebas | Planificadas/pendientes según DT-BE-07. | BE07-PEND-004; DT-BE-07. | No declarar PASS sin evidencia. |

## 23. Registro de decisiones y estado de aprobación

| Código | Tema | Estado de aprobación | Observación |
|---|---|---|---|
| BE06-DEC-001 | Método incremental, acumulativo y auditoría previa. | PROPUESTA DE v0.1; no consta aprobación expresa en el corpus cotejado. | Se conserva como regla de trabajo propuesta. |
| BE06-DEC-002 | Separación de dimensiones. | RESPALDADA POR FUENTE. | DT-BE v2.8 §11.34 establece dimensiones paralelas; no se crea una decisión nueva sobre el contenido de origen. |
| BE06-DEC-003 | No inventar transiciones ni parámetros temporales. | PROPUESTA DE CONTROL. | Deriva de la autoridad documental; no se presume aprobación formal independiente. |
| BE06-DEC-004 | Criterio de análisis paralelo de líneas A/B. | PROPUESTA DE MÉTODO. | No altera el orden de aprobación: cada línea mantiene sus dependencias y debe integrarse mediante auditoría. |
| **BE06-DEC-005** | **`RETIRED` como estado administrativo terminal.** | **APROBADA EXPRESAMENTE POR EL USUARIO — 23/11/2026.** | **`RETIRED` no admite transiciones administrativas salientes ordinarias. Los cuatro pares salientes se clasifican como prohibidos en el régimen ordinario. No se define ni presume un procedimiento extraordinario de recuperación; tampoco se aprueban transiciones de entrada a `RETIRED`.** |
| **BE06-DEC-006** | **Separación entre estado operativo principal e información diagnóstica.** | **APROBADA — 23/11/2026.** | **Se mantiene un único estado operativo principal; los errores y diagnósticos se representan como información complementaria, sin crear un segundo estado ni ampliar el catálogo.** |
| **BE06-DEC-007** | **Criterio general de distinción entre `DEGRADED` y `ERROR`.** | **APROBADA — 23/11/2026.** | **`DEGRADED` cuando el agente conserva capacidades para atender solicitudes ordinarias; `ERROR` cuando no puede atenderlas y requiere tratamiento o diagnóstico.** |
| **BE06-DEC-008** | **Criterio conceptual de evidencia suficiente para iniciar la revalidación.** | **APROBADA EXPRESAMENTE POR EL USUARIO — 23/11/2026.** | **La evidencia debe ser positiva, actual, verificable y atribuible al agente y a su instancia esperada, obtenida mediante el adaptador correspondiente; confirma recuperación de comunicación y habilita iniciar comprobaciones funcionales, pero no demuestra disponibilidad funcional ni autoriza `READY`. Se aprueban cuatro principios: identidad, actualidad/verificabilidad, correspondencia con runtime y habilitación de revalidación.** |
| **BE06-DEC-009** | **Criterio funcional de `READY` según capacidades esperadas para la configuración del agente.** | **APROBADA EXPRESAMENTE POR EL USUARIO — 23/11/2026.** | **`READY` no exige todas las capacidades posibles del contrato común, sino las declaradas y esperadas para la configuración. Todas las capacidades funcionales esperadas para esa configuración deben contar con evidencia funcional satisfactoria para alcanzar `READY`. La ausencia de una capacidad no esperada no constituye por sí sola degradación. La pérdida de una capacidad esperada se evalúa según su impacto funcional y BE06-DEC-007. Las comprobaciones técnicas concretas permanecen en los documentos responsables.** |
| **BE06-DEC-010** | **Criterios conceptuales de admisión y tratamiento de fallos de operaciones durante `BUSY`.** | **APROBADA EXPRESAMENTE POR EL USUARIO — 23/11/2026.** | **La admisión depende de capacidad disponible, condiciones de admisión y contrato aplicable. Si no hay capacidad o esta es desconocida, la solicitud queda NO ADMITIDA EN ESE MOMENTO; la política operativa decide rechazo o encolado. La solicitud no admitida no se incorpora al conjunto de operaciones admitidas ni cambia por sí misma el estado. Una operación admitida que falla no determina por sí sola un cambio de estado: se evalúa si el fallo es individual o afecta capacidades esperadas, aplicando BE06-DEC-006, BE06-DEC-007 y BE06-DEC-009. No se definen mecanismos de concurrencia, atomicidad, colas, backpressure, reintentos, rollback ni recuperación técnica.** |
| **BE06-DEC-011** | **Matriz integral de transiciones operativas y reglas transversales.** | **APROBADA EXPRESAMENTE POR EL USUARIO — 23/11/2026.** | **Se aprueba en diseño documental la matriz integral de §21.7 y las reglas transversales de §21.8 para los seis estados operativos. La clasificación prioriza la condición funcional acreditada: `DEGRADED` prevalece sobre `BUSY` cuando existe degradación funcional; `BUSY` requiere capacidad funcional completa y operaciones admitidas pendientes. Se mantiene la distinción funcional entre `UNAVAILABLE` y `ERROR` de BE06-DEC-007, sin establecer precedencia universal entre `DEGRADED` y `ERROR`. La recuperación desde `ERROR` requiere autorización y pasa por `INITIALIZING`; la recuperación desde `UNAVAILABLE` requiere BE06-DEC-008 y también pasa por `INITIALIZING`. No se aprueban mecanismos técnicos, parámetros, acciones correctivas ni pruebas.** |
| **BE06-DEC-012** | **Criterios de habilitación y deshabilitación administrativa.** | **APROBADA EXPRESAMENTE POR EL USUARIO — 23/11/2026.** | **`REGISTERED → ACTIVE` y `DISABLED → ACTIVE` requieren validaciones estructurales, semánticas, físicas y de dependencias aplicables a la configuración; las validaciones se ejecutan también al rehabilitar. Superarlas permite habilitación administrativa, pero no acredita disponibilidad operativa ni `READY`. `ACTIVE → DISABLED` es independiente del estado operativo, no detiene forzosamente el proceso ni cancela automáticamente operaciones admitidas. Tras confirmar la deshabilitación no se admiten nuevas operaciones ordinarias; las ya admitidas pueden finalizar conforme a sus contratos. Se conserva la protección especial de ORION. Roles, permisos, atomicidad, persistencia y auditoría técnica permanecen pendientes.** |
| **BE06-DEC-013** | **Criterios de obsolescencia, reactivación y retirada administrativa.** | **APROBADA EXPRESAMENTE POR EL USUARIO — 23/11/2026.** | **Se permiten entradas a `DEPRECATED` desde `REGISTERED`, `ACTIVE` y `DISABLED`; toda entrada establece `enabled:false` y bloquea nuevas operaciones ordinarias. Las operaciones previamente admitidas pueden finalizar conforme a sus contratos. `DEPRECATED → ACTIVE` solo mediante reactivación excepcional con revisión expresa, justificación, autorización específica y validaciones satisfactorias. `DEPRECATED → RETIRED` finaliza administrativamente la retirada. `DEPRECATED → REGISTERED` y `DEPRECATED → DISABLED` no se permiten en régimen ordinario. `RETIRED` no implica eliminación física. ORION queda protegido frente a la retirada ordinaria.** |
| **BE06-DEC-014** | **Condiciones de entrada y finalización del estado administrativo `RETIRED`.** | **APROBADA EXPRESAMENTE POR EL USUARIO — 23/11/2026.** | **`RETIRED` solo se alcanza ordinariamente desde `DEPRECATED`, con `enabled:false`, sin operaciones admitidas pendientes, confirmación administrativa de finalización, autorización y registro auditable. Debe evaluarse el impacto sobre dependencias, sin imponer universalmente la ausencia de agentes dependientes. No implica detener procesos ni eliminar recursos físicos. ORION queda excluido del procedimiento ordinario. Se mantiene la terminalidad de BE06-DEC-005.** |
| **BE06-DEC-015** | **Delimitación semántica de `UNAVAILABLE` frente a `UNKNOWN`.** | **APROBADA EXPRESAMENTE POR EL USUARIO — 23/11/2026.** | **`UNAVAILABLE` representa una condición acreditada de indisponibilidad de comunicación con el agente esperado, que impide al Backend confirmar que pueda recibir y atender solicitudes ordinarias. Requiere evidencia suficiente para clasificar esa indisponibilidad y distinguirla de ausencia de determinación, comprobación no concluyente o falta temporal de información. `UNKNOWN` permanece como observación interna propuesta; no se incorpora al catálogo operativo ni se autoriza su publicación al Frontend.** |
| **BE06-DEC-016** | **Habilitación explícita de transiciones operativas.** | **APROBADA EXPRESAMENTE POR EL USUARIO — 23/11/2026.** | **Únicamente las transiciones expresamente contempladas en la matriz integral se consideran habilitadas por el diseño documental. Las no enumeradas no están autorizadas para su ejecución ni pueden inferirse por analogía, evento o condición técnica. Su ausencia no equivale a prohibición definitiva. Los eventos no contemplados no autorizan por sí mismos un cambio del estado operativo principal.** |
| **BE06-DEC-017** | **Asignación del estado operativo `INITIALIZING`.** | **APROBADA EXPRESAMENTE POR EL USUARIO — 23/11/2026.** | **`INITIALIZING` se asigna cuando el Backend inicia formalmente el proceso de comprobación funcional de una instancia de agente. El alta administrativa y la mera habilitación no implican por sí solas esa asignación. No se definen el solicitante, mecanismo técnico, concurrencia, persistencia ni eventos de inicio.** |
| **BE06-DEC-018** | **Diferenciación entre transiciones efectivas y condiciones de permanencia del estado operativo.** | **APROBADA EXPRESAMENTE POR EL USUARIO — 23/11/2026.** | **Los registros cuyo estado de origen coincide con el estado resultante describen condiciones de permanencia o continuidad, no transiciones efectivas entre estados diferentes. Se conservan los 26 registros INT-E01 a INT-E26 y se identifican INT-E06, INT-E11, INT-E17, INT-E18 e INT-E20 como condiciones de permanencia/continuidad. No se crean estados, transiciones, guardas, temporizadores ni mecanismos técnicos.** |

### 21.3 Límites de la matriz operativa

1. La matriz de §21.7 constituye la matriz integral aprobada en diseño documental por BE06-DEC-011; su aprobación no acredita implementación, integración ni pruebas.
2. El catálogo operativo conserva exactamente seis estados: `INITIALIZING`, `READY`, `BUSY`, `DEGRADED`, `UNAVAILABLE` y `ERROR`. `UNKNOWN` no se incorpora al catálogo.
3. Conforme a BE06-DEC-015, `UNAVAILABLE` representa una condición acreditada de indisponibilidad de comunicación con el agente esperado, por la cual el Backend no puede confirmar que pueda recibir y atender solicitudes ordinarias. Su declaración requiere evidencia suficiente para clasificar esa indisponibilidad y distinguirla de ausencia de determinación, comprobación no concluyente o falta temporal de información.
4. La falta de respuesta, la falta de información o una comprobación no concluyente no permiten declarar `UNAVAILABLE` por sí solas. `UNKNOWN` se conserva únicamente como observación interna propuesta para expresar que el estado todavía no se ha determinado; su incorporación al catálogo y su publicación al Frontend no están aprobadas.
5. Si se identifica un error que impide atender solicitudes ordinarias y requiere tratamiento o diagnóstico, se aplica el criterio de `ERROR` de BE06-DEC-007. No se establece una precedencia universal entre `DEGRADED` y `ERROR`.
6. La recuperación desde `UNAVAILABLE` requiere la evidencia aprobada en BE06-DEC-008 y conduce a `INITIALIZING`; no directamente a `READY`.
7. La recuperación desde `ERROR` requiere autorización y conduce a `INITIALIZING`, conforme a BE06-DEC-011. La transición no concede por sí misma autoridad para ejecutar acciones correctivas.
8. Conforme a BE06-DEC-016, únicamente las transiciones expresamente enumeradas en la matriz integral se consideran habilitadas por el diseño documental. La ausencia de una transición en la matriz no la convierte automáticamente en prohibida, pero tampoco autoriza su ejecución.
9. La recepción de un evento o la detección de una condición no contemplada no autoriza por sí misma un cambio del estado operativo principal. La situación se conserva como información de observación o diagnóstico y se remite al mecanismo responsable de su clasificación, sin inventar una transición ni una acción correctiva.
10. Los timeouts, intervalos, reintentos, umbrales, señales, protocolos y payloads siguen siendo responsabilidad de BE05-PEND-004/005/006 y de los contratos técnicos aplicables.



---

**Estado final de la versión 0.7:** BE-PEND-006 continúa **PARCIALMENTE RESUELTO**. La v0.7 registra las decisiones aprobadas BE06-DEC-005 a BE06-DEC-010. La Línea A conserva pendientes sobre transiciones de entrada a `RETIRED` y los restantes pares administrativos. La Línea B incorpora criterios aprobados para `READY`, admisión durante `BUSY` y tratamiento de fallos de operaciones, pero mantiene pendiente la matriz integral de transiciones, guardas, eventos y dependencias técnicas. No se acredita implementación, integración ni pruebas.


## 24. Actualización de control documental — v0.3

La versión 0.3 incorpora exclusivamente una regla de continuidad visual al prompt rector (§2.1, regla 8). En las futuras modificaciones de DT-BE, el HTML deberá conservar el diseño y la hoja de estilos del HTML inmediatamente anterior, sin recurrir al estilo predeterminado de la herramienta de conversión. La regla exige verificar CSS, título visible, índice, tablas y correspondencia con Markdown. No modifica el contenido técnico de las líneas A y B ni el estado de aprobación de ninguna transición.


## 25. Decisión aprobada — terminalidad administrativa de RETIRED

### 25.1 Registro formal

| Campo | Valor |
|---|---|
| **Identificador** | BE06-DEC-005 |
| **Tema** | Terminalidad del estado administrativo `RETIRED`. |
| **Decisión** | `RETIRED` es un estado terminal y no admite transiciones administrativas salientes ordinarias. |
| **Aprobación** | Aprobada expresamente por el usuario en la conversación del 23/11/2026. |
| **Alcance** | Matriz administrativa de la Línea A de BE-PEND-006. |
| **Estado** | APROBADA. |
| **Impacto** | Los pares `RETIRED → REGISTERED`, `RETIRED → ACTIVE`, `RETIRED → DISABLED` y `RETIRED → DEPRECATED` se clasifican como PROHIBIDOS EN RÉGIMEN ORDINARIO. |

### 25.2 Interpretación normativa acotada

1. Una vez que un agente se encuentra en `RETIRED`, no puede salir de ese estado mediante una transición administrativa ordinaria.
2. La decisión no define si existe una vía extraordinaria de recuperación. No se presume su existencia, autoridad, procedimiento, autorización, controles ni auditoría.
3. La decisión no aprueba ninguna transición de entrada a `RETIRED`; las condiciones para alcanzar ese estado continúan pendientes.
4. La terminalidad no altera la correspondencia `RETIRED → enabled:false`.
5. La decisión no modifica los estados operativos ni impide que se documenten observaciones técnicas de runtime o disponibilidad de forma independiente.
6. La protección especial de ORION permanece vigente. Esta decisión no habilita su retiro ni modifica las restricciones ya aprobadas sobre su condición de punto de entrada.

### 25.3 Efecto sobre la matriz A

| Origen | Destino | Clasificación |
|---|---|---|
| `RETIRED` | `REGISTERED` | PROHIBIDA EN RÉGIMEN ORDINARIO |
| `RETIRED` | `ACTIVE` | PROHIBIDA EN RÉGIMEN ORDINARIO |
| `RETIRED` | `DISABLED` | PROHIBIDA EN RÉGIMEN ORDINARIO |
| `RETIRED` | `DEPRECATED` | PROHIBIDA EN RÉGIMEN ORDINARIO |

Los restantes pares de la matriz A conservan su clasificación previa, salvo que exista otra decisión expresa o evidencia documental que permita modificarlos.

### 25.4 Cuestiones que permanecen abiertas

- Condiciones y autoridad para efectuar una transición hacia `RETIRED`.
- Eventual existencia y alcance de un procedimiento extraordinario de recuperación.
- Requisitos de autorización, auditoría y evidencia para operaciones administrativas, conforme a DT-BE-06.
- Pruebas y validación de las reglas, conforme a DT-BE-07.

La decisión BE06-DEC-005 no cierra por sí sola la Línea A ni BE-PEND-006.


## 26. Decisión aprobada — evidencia suficiente para iniciar la revalidación

### 26.1 Registro formal

| Campo | Valor |
|---|---|
| **Identificador** | BE06-DEC-008 |
| **Tema** | Significado de «evidencia suficiente» para iniciar la revalidación tras la recuperación de comunicación. |
| **Decisión** | Se aprueba la definición conceptual y sus cuatro principios: identidad, actualidad/verificabilidad, correspondencia con runtime y habilitación de la revalidación. |
| **Aprobación** | Aprobada expresamente por el usuario en la conversación del 23/11/2026. |
| **Alcance** | Línea B — recuperación operativa; criterio conceptual para habilitar `UNAVAILABLE → INITIALIZING`. |
| **Estado** | APROBADA. |

### 26.2 Definición aprobada

> **Evidencia suficiente para iniciar la revalidación:** conjunto de observaciones positivas, actuales, verificables y atribuibles al agente y a su instancia de ejecución esperada, obtenidas mediante el adaptador correspondiente, que permiten confirmar la recuperación de la comunicación y habilitan el inicio de las comprobaciones funcionales. Esta evidencia no demuestra por sí misma que el agente esté funcionalmente disponible ni autoriza su transición a `READY`.

### 26.3 Principios aprobados

1. La evidencia debe identificar al agente y corresponder a su instancia de ejecución esperada.
2. Debe ser actual y verificable.
3. Debe obtenerse mediante el mecanismo de integración correspondiente a su modalidad runtime.
4. Debe permitir iniciar la revalidación funcional sin presumir que esta ya fue superada.

### 26.4 Exclusiones y límites

No son suficientes por sí solos el estado administrativo `ACTIVE`, la existencia del punto de entrada, la creación o presencia de un proceso, la apertura de un puerto, una comprobación superficial del proceso ni una respuesta antigua. La recuperación de comunicación, sin identidad/instancia verificadas y sin posibilidad de iniciar la revalidación funcional, tampoco satisface el criterio.

La aprobación no selecciona protocolos, señales, payloads, cantidad de observaciones, frecuencia, duración, timeouts, reintentos, umbrales ni tecnologías. Estos detalles permanecen en BE05-PEND-004, BE05-PEND-005 y BE05-PEND-006. Tampoco acredita implementación, integración ni pruebas.

### 26.5 Efecto sobre la secuencia operativa

La decisión precisa el criterio conceptual que debe cumplirse antes de iniciar `UNAVAILABLE → INITIALIZING`. La transición `INITIALIZING → READY` continúa condicionada a la superación satisfactoria de las comprobaciones funcionales y a la especificación del contrato correspondiente. No se aprueba la matriz operativa completa ni se reabre la semántica de `DEGRADED` y `ERROR`, ya tratada por BE06-DEC-007.


## 27. Interfaz documental con BE-PEND-005 — resultados NO_CONCLUYENTE

### 27.1 Fuente y alcance de la interfaz

BE-PEND-005 v2.7 incorpora BE05-DEC-030, aprobada el 23/11/2026, sobre el tratamiento de resultados `NO_CONCLUYENTE` obtenidos durante `RUNNING`. La regla pertenece al ámbito de supervisión funcional de disponibilidad y se desarrolla en BE-PEND-005. BE-PEND-006 la referencia únicamente para preservar la coherencia del modelo de estados.

### 27.2 Correspondencia con BE06-DEC-006

La interfaz es coherente con BE06-DEC-006: se mantiene un único estado operativo principal y los errores, observaciones y diagnósticos se representan como información complementaria.

En consecuencia:

1. `NO_CONCLUYENTE` no se incorpora al catálogo de estados operativos.
2. Un resultado `NO_CONCLUYENTE` aislado durante `RUNNING` no constituye una transición ni modifica por sí solo el estado operativo principal.
3. La acumulación diagnóstica definida en BE05-DEC-030 no crea un segundo estado operativo ni una transición automática.
4. El registro y la interpretación de esos resultados se rigen por BE-PEND-005 v2.7; BE-PEND-006 no duplica ni amplía esa política.

### 27.3 Límites preservados

Esta referencia cruzada no aprueba ni modifica transiciones de la Línea A o la Línea B, guardas, eventos, umbrales, ventanas temporales, temporizadores, reintentos, protocolos, acciones de supervisión ni procedimientos de recuperación.

La interrupción de una secuencia de resultados no concluyentes por un resultado satisfactorio para la misma capacidad es una regla de trazabilidad diagnóstica de BE05-DEC-030; no equivale, por sí sola, a autorizar `READY` ni a declarar superadas las comprobaciones funcionales.

### 27.4 Estado de BE-PEND-006

BE-PEND-006 continúa **PARCIALMENTE RESUELTO**. La v0.6 incorporó una interfaz de coherencia con BE-PEND-005 v2.7. Esta afirmación describe el estado histórico de v0.6 y no el estado consolidado de v0.9. No se acredita implementación, integración ni pruebas.


## 28. Criterios aprobados para BUSY — admisión y fallos de operaciones

### 28.1 Registro formal de BE06-DEC-009

| Campo | Valor |
|---|---|
| **Identificador** | BE06-DEC-009 |
| **Tema** | Criterio funcional de `READY` según capacidades esperadas para la configuración del agente. |
| **Aprobación** | Aprobada expresamente por el usuario el 23/11/2026. |
| **Alcance** | Línea B — criterio funcional de disponibilidad. |
| **Estado** | APROBADA. |

`READY` se evalúa respecto de las capacidades declaradas y esperadas para la configuración concreta del agente; no exige todas las capacidades posibles del contrato común. La ausencia de una capacidad que no corresponde a la configuración no constituye por sí sola degradación. La pérdida de una capacidad esperada se evalúa según su impacto funcional y BE06-DEC-007. Las comprobaciones técnicas concretas quedan en los documentos responsables. La aprobación no completa la matriz general ni autoriza `READY` sin evidencia funcional satisfactoria de todas las capacidades esperadas.

### 28.2 Registro formal de BE06-DEC-010

| Campo | Valor |
|---|---|
| **Identificador** | BE06-DEC-010 |
| **Tema** | Condiciones conceptuales de admisión y tratamiento de fallos de operaciones durante `BUSY`. |
| **Aprobación** | Aprobada expresamente por el usuario el 23/11/2026. |
| **Alcance** | Línea B — admisión de operaciones y evaluación del impacto de fallos sobre el estado funcional del agente. |
| **Estado** | APROBADA. |

**Decisión aprobada:**

> Cuando el agente se encuentra en `BUSY`, una nueva operación solo puede admitirse si existe capacidad disponible, se cumplen las condiciones de admisión y el contrato aplicable permite esa operación. Si no existe capacidad, los recursos son insuficientes, la capacidad requerida es incompatible o no hay información suficiente para determinar la capacidad disponible, la solicitud queda **NO ADMITIDA EN ESE MOMENTO**. La política operativa correspondiente determinará si se rechaza o se encola. La solicitud no admitida no se incorpora al conjunto de operaciones admitidas y no modifica por sí misma el estado operativo.
>
> El fallo de una operación admitida no determina por sí mismo un cambio del estado operativo del agente. El Backend debe evaluar si el fallo está limitado a esa operación o si evidencia una afectación de las capacidades funcionales esperadas para la configuración. La clasificación debe respetar BE06-DEC-007: `DEGRADED` cuando el agente conserva capacidad para atender solicitudes ordinarias; `ERROR` cuando no puede atenderlas y requiere tratamiento o diagnóstico. Los errores y diagnósticos permanecen como información complementaria, conforme a BE06-DEC-006.

### 28.3 Efectos y límites aprobados

1. La admisión efectiva de operaciones concurrentes mantiene al agente en `BUSY`; no se crea una transición adicional por cada operación.
2. Una solicitud no admitida no se cuenta como operación admitida. Una solicitud encolada tampoco se considera admitida hasta que se confirme su admisión efectiva.
3. La falta de capacidad no constituye por sí sola un fallo funcional ni determina `DEGRADED` o `ERROR`.
4. El fallo de una operación no finaliza automáticamente otras operaciones admitidas pendientes.
5. El retorno a `READY` requiere que no queden operaciones admitidas pendientes y que se satisfagan las condiciones funcionales aplicables; la transición general `BUSY → READY` no queda completamente especificada por esta decisión.
6. Los mecanismos de reserva, atomicidad, concurrencia simultánea, backpressure, colas y rechazo técnico permanecen en BE05-PEND-010.
7. Las políticas de reintento, reasignación, cancelación, rollback y recuperación de efectos parciales no quedan aprobadas por BE06-DEC-010.

### 28.4 Estado documental resultante

La v0.7 incorporó criterios aprobados para el estado `BUSY`. Esta descripción corresponde al estado histórico de v0.7; la matriz integral se aprobó posteriormente mediante BE06-DEC-011 en v0.8. No se acredita implementación, integración ni pruebas.


## 29. Actualización de control documental — v0.8

La versión 0.8 incorpora la aprobación expresa de **BE06-DEC-011** y consolida la matriz integral de transiciones operativas en §21.7, junto con sus reglas transversales en §21.8. La incorporación se realiza dentro de la Línea B y antes de §22 para conservar la estructura temática y las secciones históricas posteriores.

### 29.1 Alcance incorporado

1. Se documentan las transiciones operativas conceptuales de `INITIALIZING`, `READY`, `BUSY`, `DEGRADED`, `UNAVAILABLE` y `ERROR`.
2. Se integran las decisiones aprobadas BE06-DEC-006 a BE06-DEC-010 relativas al estado principal, distinción `DEGRADED`/`ERROR`, revalidación, capacidades esperadas, admisión y fallos de operaciones.
3. Se establece que la degradación funcional acreditada conduce a `DEGRADED` aunque existan operaciones admitidas pendientes; `BUSY` queda asociado a capacidad funcional completa y operaciones admitidas pendientes.
4. Se establece que la recuperación desde `ERROR` requiere autorización y transita por `INITIALIZING`; no se autoriza un salto directo a `READY`, `DEGRADED` o `BUSY`.
5. Se conserva la regla BE06-DEC-008 para la recuperación desde `UNAVAILABLE`, también a través de `INITIALIZING`.

### 29.2 Estado documental resultante

La **matriz integral de transiciones operativas de la Línea B queda RESUELTA EN DISEÑO DOCUMENTAL** en el alcance de BE06-DEC-011. Esto no equivale al cierre global de BE-PEND-006: la Línea A conserva pendientes relativos a las transiciones administrativas distintas de la terminalidad de `RETIRED`, y permanecen abiertas las dependencias técnicas, de autorización, auditoría, contratos, persistencia y pruebas identificadas en §22. Por ello, el estado global de BE-PEND-006 continúa **PARCIALMENTE RESUELTO**.

La versión 0.8 no modifica DT-BE v2.8 ni los documentos especializados responsables; no acredita implementación, integración, despliegue ni pruebas PASS.

## 30. Decisión aprobada — habilitación y deshabilitación administrativa

### 30.1 Registro formal

| Campo | Valor |
|---|---|
| Identificador | BE06-DEC-012 |
| Tema | Criterios de habilitación y deshabilitación administrativa. |
| Aprobación | Aprobada expresamente por el usuario el 23/11/2026. |
| Estado | APROBADA. |
| Alcance | Línea A — transiciones `REGISTERED → ACTIVE`, `DISABLED → ACTIVE` y `ACTIVE → DISABLED`. |

### 30.2 Habilitación

1. `REGISTERED → ACTIVE` y `DISABLED → ACTIVE` requieren superar satisfactoriamente las validaciones estructurales, semánticas, físicas y de dependencias que correspondan a la configuración.
2. Las validaciones deben ejecutarse también al rehabilitar; no se presume la vigencia de validaciones anteriores.
3. Superar las validaciones permite la habilitación administrativa, pero no acredita disponibilidad operativa ni autoriza por sí mismo `READY`.

### 30.3 Deshabilitación

1. `ACTIVE → DISABLED` es independiente del estado operativo.
2. La deshabilitación no implica detener forzosamente el proceso ni cancelar automáticamente operaciones admitidas.
3. Las operaciones admitidas pueden finalizar conforme a sus contratos.
4. Una vez confirmada la deshabilitación, no se admiten nuevas operaciones ordinarias. Las solicitudes todavía no admitidas no se consideran operaciones en curso.

### 30.4 Protección de ORION y límites

Las operaciones ordinarias de habilitación/deshabilitación de agentes especializados no se aplican a ORION como a un especializado más. Se mantienen su condición de punto de entrada permanente y sus protecciones estructurales. Esta decisión no prohíbe todas las modificaciones administrativas de ORION.

No se definen roles/permisos, autorización reforzada, atomicidad/concurrencia, coordinación técnica de admisión, persistencia/auditoría ni recuperación de fallos parciales. Estos aspectos permanecen en los documentos responsables.

## 31. Decisión aprobada — obsolescencia, reactivación y retirada

### 31.1 Registro formal

| Campo | Valor |
|---|---|
| Identificador | BE06-DEC-013 |
| Tema | Criterios de obsolescencia, reactivación y retirada administrativa. |
| Aprobación | Aprobada expresamente por el usuario el 23/11/2026. |
| Estado | APROBADA. |
| Alcance | Línea A — transiciones desde y hacia `DEPRECATED`. |

### 31.2 Entrada en `DEPRECATED`

Se admiten las transiciones ordinarias:

- `REGISTERED → DEPRECATED`.
- `ACTIVE → DEPRECATED`.
- `DISABLED → DEPRECATED`.

Toda entrada en `DEPRECATED` establece `enabled:false` y no admite nuevas operaciones ordinarias.

### 31.3 Operaciones previamente admitidas

Las operaciones admitidas antes de la declaración de obsolescencia pueden finalizar conforme a sus contratos. La obsolescencia no las cancela automáticamente ni implica detener forzosamente el proceso.

### 31.4 Reactivación y transiciones no permitidas

`DEPRECATED → ACTIVE` solo se admite mediante reactivación excepcional con revisión expresa, justificación, autorización específica y validaciones estructurales, semánticas, físicas y de dependencias satisfactorias.

`DEPRECATED → RETIRED` finaliza administrativamente la retirada, bajo las condiciones adicionales de BE06-DEC-014.

No se permiten como transiciones ordinarias `DEPRECATED → DISABLED` ni `DEPRECATED → REGISTERED`.

### 31.5 Retirada y ORION

`RETIRED` no implica eliminación física de código, archivos, configuración ni datos. No se aplica a ORION la retirada ordinaria de agentes especializados que deshabilite su función permanente ni se le retira mediante operaciones administrativas ordinarias. No se define una vía extraordinaria de retirada o recuperación de ORION.

La decisión no define autorizaciones concretas, auditoría técnica, gestión técnica de operaciones pendientes, dependencias, persistencia ni pruebas.

## 32. Decisión aprobada — condiciones de entrada y finalización de `RETIRED`

### 32.1 Registro formal

| Campo | Valor |
|---|---|
| Identificador | BE06-DEC-014 |
| Tema | Condiciones de entrada y finalización del estado administrativo `RETIRED`. |
| Aprobación | Aprobada expresamente por el usuario el 23/11/2026. |
| Estado | APROBADA. |
| Alcance | Línea A — transición ordinaria `DEPRECATED → RETIRED`. |

### 32.2 Condiciones aprobadas

1. `RETIRED` solo se alcanza desde `DEPRECATED` en régimen ordinario.
2. Son transiciones directas ordinarias prohibidas `REGISTERED → RETIRED`, `ACTIVE → RETIRED` y `DISABLED → RETIRED`.
3. El agente debe encontrarse en `DEPRECATED` y `enabled:false`.
4. No deben existir operaciones admitidas pendientes.
5. Debe confirmarse administrativamente la finalización del proceso de retirada.
6. La operación requiere autorización y registro auditable.
7. Debe evaluarse el impacto sobre dependencias, sin imponer universalmente la ausencia de agentes dependientes.
8. La retirada administrativa no implica detener procesos ni eliminar recursos físicos.
9. ORION queda excluido del procedimiento ordinario.
10. Se mantiene la terminalidad de `RETIRED` establecida por BE06-DEC-005.

### 32.3 Límites técnicos

No se definen roles concretos, mecanismo de autorización, formato de auditoría, atomicidad, persistencia, coordinación con runtime ni pruebas. La obligación conceptual de autorización y registro auditable está aprobada; su materialización técnica permanece en DT-BE-06 y los pendientes responsables.

## 33. Decisión aprobada — delimitación de `UNAVAILABLE` frente a `UNKNOWN`

### 33.1 Registro formal

| Campo | Valor |
|---|---|
| Identificador | BE06-DEC-015 |
| Tema | Delimitación semántica de `UNAVAILABLE` frente a `UNKNOWN`. |
| Aprobación | Aprobada expresamente por el usuario el 23/11/2026. |
| Estado | APROBADA. |
| Alcance | Línea B — semántica del estado operativo y tratamiento de ausencia de determinación. |

### 33.2 Definición aprobada

> **`UNAVAILABLE`:** estado operativo que representa una condición acreditada de indisponibilidad de comunicación con el agente esperado, por la cual el Backend no puede confirmar que el agente pueda recibir y atender solicitudes ordinarias. Su declaración requiere evidencia suficiente para clasificar dicha indisponibilidad y distinguirla de una ausencia de determinación, de una comprobación no concluyente o de una falta temporal de información.

### 33.3 Criterios de clasificación

| Situación | Tratamiento aprobado |
|---|---|
| Todavía no se ha determinado el estado. | `UNKNOWN` como observación interna propuesta; no se incorpora al catálogo operativo. |
| Comprobación no concluyente. | No genera transición automática. |
| Falta de información o evidencia insuficiente para clasificar pérdida de comunicación. | No permite declarar `UNAVAILABLE` por sí sola. |
| Pérdida total de comunicación acreditada. | Puede producir `UNAVAILABLE`, conforme a la matriz integral y sus criterios. |
| Error identificado que impide atender solicitudes ordinarias y requiere diagnóstico. | `ERROR`, conforme a BE06-DEC-007. |
| Recuperación de comunicación con evidencia suficiente BE06-DEC-008. | `UNAVAILABLE → INITIALIZING`. |

### 33.4 Exclusiones

No se incorpora `UNKNOWN` al catálogo operativo ni se autoriza su publicación al Frontend. Esta decisión no selecciona protocolos, señales, payloads, cantidad de observaciones, frecuencia, duración, timeouts, reintentos, umbrales ni tecnologías. No acredita implementación ni pruebas.

## 34. Decisión aprobada — habilitación explícita de transiciones

### 34.1 Registro formal

| Campo | Valor |
|---|---|
| Identificador | BE06-DEC-016 |
| Tema | Habilitación explícita de transiciones operativas. |
| Aprobación | Aprobada expresamente por el usuario el 23/11/2026. |
| Estado | APROBADA. |
| Alcance | Línea B — matriz integral de transiciones operativas. |

### 34.2 Regla aprobada

> Únicamente las transiciones operativas expresamente contempladas en la matriz integral de BE-PEND-006 se consideran habilitadas por el diseño documental. Una transición no enumerada no está autorizada para su ejecución y no puede inferirse a partir de la existencia de los estados de origen y destino, de un evento, de una condición técnica o de una analogía con otra transición.

### 34.3 Distinción entre ausencia de habilitación y prohibición

- **NO HABILITADA — NO CONTEMPLADA:** la transición no está autorizada para su ejecución por el diseño documental vigente.
- **PROHIBIDA:** existe una decisión expresa que impide la transición en el régimen correspondiente.
- La ausencia de una transición en la matriz no implica prohibición definitiva.
- Su incorporación futura exige análisis, justificación, guardas, dependencias y aprobación.

La recepción de un evento o detección de una condición no contemplada no autoriza por sí misma un cambio del estado operativo principal. La situación se conserva como información de observación o diagnóstico y se remite al mecanismo responsable de su clasificación, sin inventar una transición ni una acción correctiva.

No se determina cómo se almacena esa observación, cómo se comunica ni cuánto se conserva.

## 35. Decisión aprobada — asignación de `INITIALIZING`

### 35.1 Registro formal

| Campo | Valor |
|---|---|
| Identificador | BE06-DEC-017 |
| Tema | Asignación del estado operativo `INITIALIZING`. |
| Aprobación | Aprobada expresamente por el usuario el 23/11/2026. |
| Estado | APROBADA. |
| Alcance | Línea B — relación entre inicio de comprobación funcional y asignación del estado operativo. |

### 35.2 Criterio aprobado

> `INITIALIZING` es el estado operativo que se asigna cuando el Backend inicia formalmente el proceso de comprobación funcional de una instancia de agente.
>
> El alta administrativa y la mera habilitación de un agente no implican por sí solas la asignación de `INITIALIZING`.

### 35.3 Alcance y límites

1. El estado administrativo y el estado operativo permanecen independientes.
2. El alta en `REGISTERED` no provoca automáticamente una transición operativa.
3. La transición administrativa a `ACTIVE` tampoco acredita el inicio de la comprobación funcional.
4. La asignación de `INITIALIZING` queda vinculada al inicio formal del proceso de comprobación funcional de la instancia.
5. Desde `INITIALIZING` se aplican las condiciones de revalidación y las transiciones contempladas en la matriz aprobada por BE06-DEC-011.

No se determina quién o qué componente solicita el inicio, el mecanismo técnico, la gestión de instancias simultáneas, la persistencia, los eventos, los temporizadores ni el tratamiento de fallos durante el inicio del proceso. No se infiere una transición desde un estado inicial inexistente en el catálogo.

## 36. Decisión aprobada — transiciones efectivas y condiciones de permanencia

### 36.1 Registro formal

| Campo | Valor |
|---|---|
| Identificador | BE06-DEC-018 |
| Tema | Diferenciación entre transiciones efectivas y condiciones de permanencia del estado operativo. |
| Aprobación | Aprobada expresamente por el usuario el 23/11/2026. |
| Estado | APROBADA. |
| Alcance | Línea B — interpretación y clasificación documental de la matriz integral. |

### 36.2 Regla aprobada

> La matriz integral de estados operativos distingue entre transiciones efectivas, en las que cambia el estado operativo principal, y condiciones de permanencia, en las que un evento, resultado de comprobación o condición funcional no produce un cambio del estado principal.
>
> Los registros cuyo estado de origen coincide con el estado resultante describen condiciones de permanencia o continuidad y no constituyen transiciones efectivas entre estados diferentes.
>
> Esta clasificación no modifica las condiciones funcionales aprobadas en BE06-DEC-011 ni habilita transiciones adicionales.
>
> La ausencia de una condición de permanencia explícitamente enumerada para un estado no implica que deba producirse un cambio automático de estado ante cualquier evento o condición no contemplada.
>
> Los eventos no contemplados continúan sujetos a BE06-DEC-016.

### 36.3 Registros de permanencia o continuidad identificados

| ID | Estado de origen y resultante | Interpretación documental |
|---|---|---|
| INT-E06 | `INITIALIZING` → `INITIALIZING` | Permanencia ante comprobación no concluyente o falta de evidencia suficiente para clasificar. |
| INT-E11 | `BUSY` → `BUSY` | Continuidad mientras quedan otras operaciones admitidas pendientes y la capacidad funcional completa se conserva. |
| INT-E17 | `BUSY` → `BUSY` | Evento sin cambio de estado: la solicitud aún no está admitida; recepción no equivale a admisión. |
| INT-E18 | `BUSY` → `BUSY` | Permanencia mientras se recupera capacidad funcional completa y continúan operaciones admitidas pendientes. |
| INT-E20 | `DEGRADED` → `DEGRADED` | Permanencia mientras persisten limitaciones funcionales o la recuperación es parcial. |

Se conservan íntegramente los 26 registros INT-E01 a INT-E26. Esta clasificación no cambia destinos, guardas ni condiciones aprobadas; no crea estados, transiciones, temporizadores ni mecanismos técnicos. La ausencia de filas de permanencia para otros estados no autoriza una transición automática.

## 37. Actualización de control documental — v0.9

La versión 0.9 actualiza acumulativamente BE-PEND-006 v0.8 y registra las decisiones aprobadas BE06-DEC-012 a BE06-DEC-018. No sustituye las secciones históricas ni modifica la matriz operativa aprobada por BE06-DEC-011.

### 37.1 Alcance incorporado

1. Se consolida la matriz administrativa de §20.2 con BE06-DEC-012, BE06-DEC-013 y BE06-DEC-014.
2. Se mantienen expresamente A-10, A-11 y A-12 como SIN DEFINIR — NO HABILITADAS; no se convierten en prohibiciones.
3. Se actualiza la semántica de `UNAVAILABLE` y su distinción frente a `UNKNOWN` conforme a BE06-DEC-015.
4. Se incorpora la regla de habilitación explícita de transiciones no enumeradas conforme a BE06-DEC-016.
5. Se documenta la asignación de `INITIALIZING` al inicio formal de la comprobación funcional conforme a BE06-DEC-017.
6. Se clasifican INT-E06, INT-E11, INT-E17, INT-E18 e INT-E20 como condiciones de permanencia o continuidad conforme a BE06-DEC-018, conservando los 26 registros de la matriz integral.
7. Se actualizan el registro de decisiones, las cuestiones transversales, el historial, la bitácora y las referencias al documento maestro.

### 37.2 Estado documental resultante

**Línea B:** RESUELTA EN DISEÑO DOCUMENTAL en el alcance de BE06-DEC-011 y sus precisiones BE06-DEC-015 a BE06-DEC-018. La matriz de 26 registros se conserva sin modificación; se aclaran sus reglas de lectura y clasificación.

**Línea A:** matriz administrativa consolidada para las transiciones con decisión aprobada. Permanecen A-10 (`REGISTERED → DISABLED`), A-11 (`ACTIVE → REGISTERED`) y A-12 (`DISABLED → REGISTERED`) como SIN DEFINIR — NO HABILITADAS. No se declara cerrada íntegramente la Línea A.

**Dependencias técnicas:** continúan pendientes en sus documentos responsables: health check, supervisión temporal, runtime, concurrencia/capacidad, reason codes/API, persistencia, autorización/auditoría y pruebas.

**Estado global de BE-PEND-006: PARCIALMENTE RESUELTO.** Esta versión no modifica DT-BE v2.9 ni sus anexos históricos. DT-BE v2.9 mantiene en su Anexo N la reproducción íntegra de BE-PEND-006 v0.6; la sincronización del documento maestro con esta v0.9 deberá realizarse mediante una actualización acumulativa independiente. No se acredita implementación, integración, despliegue ni pruebas PASS.
