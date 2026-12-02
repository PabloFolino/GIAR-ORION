# FT-03 — Formalización del mecanismo de exclusión interproceso

| Campo | Valor |
|---|---|
| **Código** | FT-03 |
| **Título** | Formalización del mecanismo de exclusión interproceso |
| **Iniciativa** | GIAR-ORION — Backend / FE-03.1 |
| **Versión** | 0.1 |
| **Fecha** | 29/11/2026 |
| **Estado** | **DOCUMENTO DE TRABAJO — EN DESARROLLO** |
| **Documento receptor principal** | DT-BE-04 — Servicio de gestión y validación de configuración |
| **Línea base documental** | DT-BE-04 v0.2 — APROBADO DOCUMENTALMENTE |
| **Referencias** | FT-01; FT-02; FT03-R01 a FT03-R40; DT-BE-04 v0.2, §11.4 y §18 |
| **Ubicación documental prevista** | `GIAR-ORION/Documents/02_DESIGN/M01/FE-03_Backend/` |
| **Artefacto fuente** | Este archivo Markdown (`.md`) |

> **Nota de estado y alcance:** FT-03 v0.1 consolida el trabajo documental desarrollado para formalizar el mecanismo de exclusión interproceso. No reemplaza ni modifica DT-BE-04 v0.2, que permanece como línea base aprobada. Las reglas FT03-R01 a FT03-R40 se registran como aprobadas en el plano documental. Las cuatro líneas FT03-ACC, FT03-FAL, FT03-CMP y FT03-TEST organizan el trabajo posterior; su inclusión aquí no significa que sus criterios, matrices o escenarios estén completados ni aprobados. La aprobación de decisiones de diseño no acredita implementación, integración ejecutable, despliegue, validación técnica ni ejecución satisfactoria de pruebas en Windows 11 o Ubuntu.

## 1. Propósito

Consolidar la formalización documental del mecanismo de exclusión interproceso requerido por DT-BE-04, preservando las decisiones aprobadas, su trazabilidad, las cuestiones técnicas que todavía requieren tratamiento y el orden de trabajo para completar los criterios de aceptación, el análisis de fallos, la compatibilidad multiplataforma y las pruebas.

Este documento funciona como artefacto de trabajo controlado. No constituye por sí mismo una especificación de implementación terminada ni una evidencia de funcionamiento.

## 2. Alcance y límites

### 2.1 Incluido

- Registro de las decisiones aprobadas FT-01 y FT-02.
- Consolidación de las reglas FT03-R01 a FT03-R40.
- Matriz de formalización y trazabilidad.
- Identificación de decisiones técnicas que todavía requieren tratamiento.
- Organización del trabajo en cuatro líneas: FT03-ACC, FT03-FAL, FT03-CMP y FT03-TEST.
- Criterios de control documental y de estado.

### 2.2 Fuera del alcance

- Implementación de adaptadores o primitivas de bloqueo.
- Selección de bibliotecas adicionales o APIs no aprobadas.
- Declaración de compatibilidad técnica efectiva con Windows 11 o Ubuntu.
- Ejecución de pruebas, mediciones o validaciones no realizadas.
- Modificación de contratos, estados del diario o reglas ya aprobadas en DT-BE-04 v0.2.
- Cierre automático de pendientes asignados a DT-BE-03, DT-BE-06 o DT-BE-07.

## 3. Referencias y línea base

| Referencia | Contenido aplicable | Estado considerado |
|---|---|---|
| DT-BE-04 v0.2 | Servicio de gestión y validación de configuración; §11.4 formaliza el protocolo lógico EXC-01..EXC-07 | APROBADO DOCUMENTALMENTE |
| FT-01-DEC-001 | Criterios para seleccionar el mecanismo de exclusión | APROBADO EN DISEÑO DOCUMENTAL |
| FT-01-DEC-002 | Primitivas nativas con adaptadores por plataforma | APROBADO EN DISEÑO DOCUMENTAL |
| FT-02 | Contrato funcional común del adaptador | Base funcional aprobada; detalles de firma y tipos pendientes |
| FT03-R01..R40 | Reglas de consistencia, ciclo de vida, fallos, trazabilidad y compatibilidad | APROBADAS DOCUMENTALMENTE |
| DT-BE-06 | Formalizaciones receptoras de recuperación general y aspectos de trazabilidad que le correspondan | Pendiente según asignación aplicable |
| DT-BE-07 | Formalización y ejecución de pruebas técnicas | Pendiente |

## 4. Decisiones técnicas aprobadas

### 4.1 FT-01 — Selección del mecanismo de exclusión

| ID | Decisión | Definición aprobada | Estado |
|---|---|---|---|
| FT-01-DEC-001 | Criterio de selección | La selección debe considerar exclusión efectiva entre procesos independientes, liberación segura ante terminación inesperada, posibilidad de detectar/investigar operaciones abandonadas, timeout controlado y comportamiento verificable en Windows 11 y Ubuntu. La compatibilidad de API por sí sola no es suficiente. | APROBADA |
| FT-01-DEC-002 | Primitivas por plataforma | Se adopta una estrategia de primitivas nativas con adaptadores por plataforma: Mutex nombrado en Windows 11 y `flock()` exclusivo en Ubuntu, bajo un contrato funcional común, con timeout controlado, tratamiento diferenciado de terminación inesperada e inspección obligatoria del diario cuando corresponda. | APROBADA |

La diferencia semántica entre plataformas debe conservarse: Windows puede informar `WAIT_ABANDONED`; `flock()` libera el bloqueo al cerrarse los descriptores, pero no proporciona una señal equivalente. En ninguna de las plataformas la liberación del bloqueo equivale a recuperar la transacción.

**Condición de validación:** los adaptadores requieren pruebas específicas en ambas plataformas antes de considerar validada la solución. Esa validación no se acredita en v0.1.

### 4.2 FT-02 — Contrato funcional común

Las siguientes operaciones constituyen la base funcional aprobada. Las firmas exactas, tipos, excepciones, errores detallados y reglas de consistencia aún requieren formalización.

| Operación | Función aprobada | Resultados / semántica aprobada |
|---|---|---|
| `acquire(timeout)` | Solicitar adquisición de la exclusión con espera limitada | `ACQUIRED`, `ACQUIRED_AFTER_ABANDONMENT`, `TIMEOUT`, `ERROR`. Si se obtiene después de abandono, inspeccionar el diario antes de cualquier nueva publicación. |
| `release()` | Solicitar liberación de la exclusión mantenida por el contexto propietario | `RELEASED`, `NOT_HELD`, `ERROR`. Ante `ERROR`, no asumir que quedó liberada ni que continúa mantenida: el resultado es indeterminado. |
| `get_acquisition_status()` | Consultar el estado de adquisición conocido por el adaptador | `NORMAL`, `ABANDONED`, `UNKNOWN`, `NOT_ACQUIRED`. No representa estados de transacción ni sustituye al diario. |
| `get_owner_context()` | Obtener contexto de identificación y trazabilidad del propietario | `process_id`, `process_start_time`, `operation_id` (nullable), `agent_id` (nullable cuando no corresponda), `hostname`. No prueba que el proceso siga activo ni que la operación continúe vigente. |
| `is_held()` | Consultar si el adaptador mantiene exclusión adquirida en el contexto actual | `true` si el contexto actual mantiene la exclusión; `false` en caso contrario. No adquiere, renueva ni libera, ni determina recuperación o modificaciones externas. |

### 4.3 Relación entre FT-01, FT-02 y FT-03

| Nivel | Artefacto | Responsabilidad | No debe confundirse con |
|---|---|---|---|
| Selección | FT-01 | Define criterios y primitivas elegidas por plataforma | Validación real de las primitivas |
| Contrato | FT-02 | Define operaciones y semántica funcional común | Firma técnica definitiva o implementación |
| Consistencia | FT-03 | Define reglas de ciclo de vida, fallos, identificación, trazabilidad y compatibilidad | Evidencia de ejecución satisfactoria |

## 5. Matriz de formalización y trazabilidad

La matriz identifica qué se ha aprobado, qué línea desarrolla cada dimensión y qué documento receptor puede requerir formalización posterior. La asignación no implica que el contenido receptor ya esté incorporado.

| Dominio | Referencia | Formalización registrada | Línea de trabajo | Receptor / dependencia | Estado |
|---|---|---|---|---|---|
| Selección de primitivas | FT-01-DEC-001/002 | Criterio y elección de Mutex nombrado / `flock()` | FT03-CMP | DT-BE-04 | APROBADO DOCUMENTALMENTE; validación pendiente |
| Contrato funcional | FT-02 | Cinco operaciones base, resultados y contexto de propietario | FT03-ACC / FT03-CMP | DT-BE-04 | BASE APROBADA; detalles técnicos pendientes |
| Propiedad y liberación | FT03-R01..R03, R19 | Propiedad exclusiva, resultado y liberación idempotente | FT03-ACC / FT03-FAL / FT03-TEST | DT-BE-04 | REGLAS APROBADAS |
| Indeterminación y ámbito | FT03-R04..R12 | Aislamiento, identidad estable, colisiones, persistencia y protección del espacio de nombres | FT03-ACC / FT03-FAL / FT03-CMP | DT-BE-04 | REGLAS APROBADAS; criterios detallados pendientes |
| Inicialización y adquisición | FT03-R13..R18 | Fallos, timeout, reintentos y cancelación | FT03-ACC / FT03-FAL / FT03-TEST | DT-BE-04 | REGLAS APROBADAS; ampliación de resultados pendiente |
| Terminación y recuperación | FT03-R20..R26 | Reinicios, recuperación sucesiva, evidencias y correlación | FT03-FAL / FT03-TEST | DT-BE-04 / DT-BE-06 | REGLAS APROBADAS; formalización receptora pendiente |
| Registro y observabilidad | FT03-R27..R32 | Eventos, conservación, fallos, tiempo, duplicados y correlación | FT03-FAL / FT03-ACC / FT03-TEST | DT-BE-06 / DT-BE-07 | REGLAS APROBADAS; políticas y pruebas pendientes |
| Comunicación y reinicialización | FT03-R33..R34 | Resultado indeterminado y reinicialización segura | FT03-FAL / FT03-TEST | DT-BE-04 / DT-BE-07 | REGLAS APROBADAS; escenarios pendientes |
| Equivalencia de adaptadores | FT03-R35..R40 | Contrato común, capacidades, rechazo seguro y evidencia | FT03-CMP / FT03-ACC / FT03-TEST | DT-BE-04 / DT-BE-07 | REGLAS APROBADAS; verificación multiplataforma pendiente |

## 6. Reglas FT-03 aprobadas

Las reglas siguientes se registran como aprobadas en el plano documental. Sus criterios de aceptación, matriz de fallos, evaluación multiplataforma y escenarios de prueba se desarrollarán en las líneas de trabajo indicadas.

| ID | Regla | Formalización aprobada | Líneas relacionadas |
|---|---|---|---|
| FT03-R01 | Liberación exclusiva por el proceso propietario | Solo el proceso/contexto propietario puede liberar la exclusión que adquirió; otro proceso no puede liberarla en su nombre. | ACC, FAL, TEST |
| FT03-R02 | Liberación y resultado de la operación | La liberación debe ser coherente con el resultado identificable de la operación protegida; no se libera de forma que habilite una publicación incompatible o no resuelta. | ACC, FAL, TEST |
| FT03-R03 | Fallo durante la liberación | Si la liberación informa error, el estado de la exclusión se considera indeterminado; no se presume liberación ni permanencia. | ACC, FAL, TEST |
| FT03-R04 | Exclusión ante estado indeterminado | Ante incertidumbre sobre adquisición, propiedad o liberación, no se permite continuar una publicación como si la exclusión estuviera garantizada. | ACC, FAL, TEST |
| FT03-R05 | Aislamiento por ámbito protegido | La exclusión se aplica al ámbito de recurso que debe serializarse, evitando interferencias entre ámbitos independientes. | ACC, CMP, TEST |
| FT03-R06 | Identificación estable del ámbito | Cada ámbito protegido debe contar con una identidad estable para que procesos independientes soliciten la misma exclusión. | ACC, CMP, TEST |
| FT03-R07 | Independencia respecto del identificador de operación | La identidad del ámbito no depende de `operation_id`; distintas operaciones sobre el mismo ámbito comparten la exclusión correspondiente. | ACC, CMP, TEST |
| FT03-R08 | Consistencia de identificación entre plataformas | Un mismo ámbito lógico debe resolverse a una identidad funcionalmente equivalente en Windows 11 y Ubuntu. | ACC, CMP, TEST |
| FT03-R09 | Colisiones de identificación | Las colisiones de identidad deben detectarse o prevenirse; no pueden provocar que ámbitos distintos compartan exclusión inadvertidamente. | ACC, CMP, TEST |
| FT03-R10 | Persistencia de la identidad del ámbito | La identidad debe mantenerse estable a través de reinicios y nuevas instancias, conforme a la definición del ámbito. | ACC, FAL, CMP, TEST |
| FT03-R11 | Protección del espacio de nombres | El espacio de nombres usado para identificar recursos de exclusión debe estar protegido frente a interferencias o suplantaciones no autorizadas. | FAL, CMP, TEST |
| FT03-R12 | Validación del recurso de exclusión | Antes de operar, debe verificarse que el recurso de exclusión corresponde al ámbito esperado y satisface las condiciones requeridas. | ACC, FAL, CMP, TEST |
| FT03-R13 | Fallo durante la inicialización | Un fallo de inicialización debe impedir que el adaptador se considere operativo o que se inicie una operación protegida sin garantías. | ACC, FAL, CMP, TEST |
| FT03-R14 | Fallo durante la adquisición | Un error de adquisición no puede interpretarse como adquisición exitosa; el resultado debe comunicarse y tratarse de forma segura. | ACC, FAL, TEST |
| FT03-R15 | Tratamiento del timeout | El vencimiento del tiempo de espera produce un resultado identificable de timeout y no habilita la sección crítica. | ACC, FAL, TEST |
| FT03-R16 | Política de reintentos | Los reintentos deben responder a una política explícita, limitada y trazable; no se permiten bucles indefinidos ni reintentos que oculten errores. | ACC, FAL, TEST |
| FT03-R17 | Cancelación durante la espera | La cancelación mientras se espera adquisición debe detener la espera de forma controlada y dejar un resultado distinguible. La incorporación de un resultado específico de cancelación a `acquire(timeout)` requiere formalización y aprobación posterior; no altera los cuatro resultados ya aprobados. | ACC, FAL, TEST |
| FT03-R18 | Cancelación después de adquirir | Una cancelación posterior a la adquisición no puede provocar pérdida inadvertida de propiedad ni liberar recursos ajenos; debe completar el tratamiento seguro de la operación y la exclusión. | ACC, FAL, TEST |
| FT03-R19 | Idempotencia de la liberación | La repetición de una solicitud de liberación debe tratarse de forma segura, distinguiendo liberación ya efectuada de ausencia de adquisición; nunca puede liberar el bloqueo de otro proceso. | ACC, FAL, TEST |
| FT03-R20 | Terminación inesperada del proceso propietario | Un proceso posterior puede solicitar la exclusión; si la plataforma informa abandono, debe inspeccionarse el diario antes de nueva publicación. La ausencia de señal de abandono no prueba finalización correcta. | FAL, CMP, TEST |
| FT03-R21 | Reinicio del Backend durante una operación | Tras reinicio, Backend debe adquirir la exclusión antes de inspeccionar o intervenir, consultar el diario y no presumir que la operación anterior finalizó. | FAL, TEST |
| FT03-R22 | Reinicio del equipo | Tras reinicio del equipo, debe reconstruirse la identidad, inicializarse el adaptador, adquirirse la exclusión e inspeccionarse el diario antes de continuar. | FAL, CMP, TEST |
| FT03-R23 | Reinicio mientras existe una recuperación pendiente | Debe adquirirse la exclusión e inspeccionarse el diario para determinar el estado del procedimiento interrumpido; no se reinicia la recuperación a ciegas. | FAL, TEST |
| FT03-R24 | Recuperaciones sucesivas | Cada intento conserva trazabilidad, verifica el estado persistido y respeta una política explícita de reiteración. | FAL, ACC, TEST |
| FT03-R25 | Integridad de las evidencias de recuperación | Las evidencias deben conservar integridad, origen, temporalidad y vinculación; no se reemplazan ni modifican silenciosamente. | ACC, FAL, TEST |
| FT03-R26 | Correlación entre exclusión y recuperación | Deben correlacionarse adquisición, ámbito, operación, intento de recuperación, proceso y liberación, sin confundir sus identidades. | ACC, FAL, TEST |
| FT03-R27 | Registro de eventos del mecanismo de exclusión | Deben registrarse solicitudes, adquisiciones, abandono, timeout, errores, cancelaciones, liberaciones y fallos de liberación. El registro no sustituye al diario transaccional. | ACC, FAL, TEST |
| FT03-R28 | Protección y conservación de los registros | Los registros deben protegerse contra modificación o eliminación no autorizada. Retención y rotación requieren definición explícita. | FAL, ACC, TEST |
| FT03-R29 | Fallos del sistema de registro | Si falla un registro obligatorio, no se declara trazabilidad completa ni se publica ignorando los controles requeridos. | ACC, FAL, TEST |
| FT03-R30 | Consistencia temporal de los eventos | La secuencia temporal debe ser interpretable; no debe depender exclusivamente de relojes locales cuando no sean confiables. | ACC, CMP, TEST |
| FT03-R31 | Identificación de eventos duplicados | Deben identificarse duplicados sin eliminar eventos legítimos ni alterar el historial. | ACC, FAL, TEST |
| FT03-R32 | Correlación de eventos entre procesos | Los eventos de distintos procesos deben correlacionarse sin confundir identidades ni transferir propiedad de la exclusión. | ACC, FAL, TEST |
| FT03-R33 | Fallo de comunicación entre componentes | Si falla la comunicación Backend-adaptador, el resultado es indeterminado; el envío de una solicitud no prueba adquisición ni liberación. | FAL, TEST |
| FT03-R34 | Reinicialización del adaptador | La reinicialización no debe liberar inadvertidamente la exclusión ni perder estado; si no puede determinarse, se aplica tratamiento indeterminado. | FAL, CMP, TEST |
| FT03-R35 | Compatibilidad funcional entre adaptadores | Los adaptadores deben cumplir el mismo contrato funcional; las diferencias de plataforma quedan encapsuladas. | CMP, ACC, TEST |
| FT03-R36 | Fallo de compatibilidad funcional | Si un adaptador no cumple el contrato en una plataforma, debe informar incompatibilidad; no puede simular cumplimiento ni degradar silenciosamente. | CMP, FAL, TEST |
| FT03-R37 | Validación de capacidades al inicializar | Las capacidades obligatorias deben verificarse durante la inicialización; si no están disponibles o no son verificables, el adaptador no queda operativo. | CMP, ACC, TEST |
| FT03-R38 | Evidencia de validación de capacidades | Debe producirse evidencia reproducible de las capacidades verificadas, plataforma, versión del adaptador y contexto de inicialización. | CMP, ACC, TEST |
| FT03-R39 | Rechazo seguro ante condiciones no verificadas | Si no puede verificarse una condición necesaria, se rechaza la operación y se comunica el motivo; la ausencia de errores no demuestra funcionamiento. | ACC, FAL, CMP, TEST |
| FT03-R40 | Evidencia de rechazo seguro | El rechazo seguro debe registrarse con ámbito, operación, condición y evidencia disponible, diferenciándolo de timeout, error y cancelación. | ACC, FAL, TEST |

## 7. Decisiones técnicas que todavía requieren tratamiento

Esta sección reúne cuestiones abiertas o que requieren una formalización más precisa. No revoca las decisiones aprobadas ni autoriza a resolverlas por inferencia.

| ID | Tema | Situación conocida | Tratamiento requerido | Línea / receptor | Estado |
|---|---|---|---|---|---|
| PEND-FT03-01 | Firmas y tipos de FT-02 | Las cinco operaciones y su semántica base están aprobadas; las firmas exactas, tipos, excepciones y errores detallados no. | Definir contrato técnico completo sin alterar la semántica aprobada. | FT03-ACC / FT03-CMP; DT-BE-04 | PENDIENTE |
| PEND-FT03-02 | Resultado de cancelación de `acquire(timeout)` | FT03-R17 requiere distinguir cancelación durante la espera; los cuatro resultados de `acquire` aprobados se conservan. | Proponer resultado/representación y someter cualquier ampliación a aprobación expresa. | FT03-ACC / FT03-TEST | PENDIENTE DE DECISIÓN |
| PEND-FT03-03 | Identidad del ámbito y nombres de recurso | Se aprobaron identidad estable, independencia de `operation_id`, consistencia entre plataformas y tratamiento de colisiones; falta formalizar el esquema concreto. | Definir derivación, normalización, namespace y persistencia, preservando separación de ámbitos. | FT03-CMP / FT03-ACC | PENDIENTE |
| PEND-FT03-04 | Seguridad del espacio de nombres | La protección del espacio de nombres está aprobada como requisito, no como mecanismo implementado. | Precisar permisos, creación, validación y protección por plataforma. | FT03-CMP / FT03-FAL | PENDIENTE |
| PEND-FT03-05 | Contexto del propietario | Los campos de identificación están aprobados; no se ha definido el contrato técnico completo ni se debe inferir actividad del proceso a partir de esos datos. | Formalizar tipos, obtención, consistencia y tratamiento de datos no disponibles. | FT03-ACC / FT03-CMP | PENDIENTE |
| PEND-FT03-06 | Timeout, reintentos y cancelación | Las reglas están aprobadas, pero faltan parámetros, unidades, límites y política concreta. | Definir política explícita, resultados y evidencia verificable. | FT03-ACC / FT03-FAL / FT03-TEST | PENDIENTE |
| PEND-FT03-07 | Abandono y recuperación | Windows puede informar `WAIT_ABANDONED`; `flock()` no ofrece señal equivalente. La liberación no recupera la transacción. | Formalizar tratamiento común sin fingir equivalencia de señales; integrar inspección del diario y recuperación. | FT03-FAL / FT03-CMP / DT-BE-06 | PENDIENTE |
| PEND-FT03-08 | Fallos durante adquisición/liberación y resultado indeterminado | Las reglas de seguridad están aprobadas, pero falta catálogo técnico de fallos y consecuencias. | Construir matriz de fallos, estado observable, acción segura y evidencia. | FT03-FAL | PENDIENTE |
| PEND-FT03-09 | Registro, retención y rotación | Se aprobaron eventos y protección; retención y rotación se dejaron expresamente para definición. | Determinar política y responsabilidades receptoras sin confundir registro con diario. | FT03-FAL / DT-BE-06 | PENDIENTE |
| PEND-FT03-10 | Consistencia temporal y duplicados | Se aprobaron los requisitos; faltan mecanismos concretos y criterios verificables. | Definir estrategia de secuencia temporal, correlación e idempotencia de eventos. | FT03-ACC / FT03-TEST | PENDIENTE |
| PEND-FT03-11 | Capacidades y evidencia por plataforma | Se aprobó verificar capacidades al inicializar y rechazar condiciones no verificadas. | Determinar capacidades obligatorias y formato de evidencia por adaptador. | FT03-CMP / FT03-ACC / FT03-TEST | PENDIENTE |
| PEND-FT03-12 | Validación Windows 11 / Ubuntu | La selección de primitivas está aprobada documentalmente; no se han acreditado pruebas en ambas plataformas. | Diseñar y ejecutar pruebas separadas, conservar evidencias y registrar limitaciones. | FT03-CMP / FT03-TEST | NO EJECUTADO |
| PEND-FT03-13 | Criterios de aceptación | Las reglas FT03-R01..R40 están aprobadas; no se ha completado su traducción a criterios verificables. | Elaborar matriz de aceptación trazada a cada regla. | FT03-ACC | PENDIENTE |
| PEND-FT03-14 | Escenarios y evidencias | No se ha completado el catálogo de pruebas FT-03. | Definir escenarios, precondiciones, pasos, resultados esperados y evidencias, sin declarar ejecución. | FT03-TEST / DT-BE-07 | PENDIENTE |

## 8. Organización del trabajo posterior

Se aprobó organizar el desarrollo en cuatro líneas paralelas. La ejecución paralela no cambia el orden de aprobación: los resultados deberán integrarse y auditarse antes de incorporarse a documentos receptores.

| Línea | Identificador | Alcance | Producto documental esperado | Dependencias principales | Estado inicial |
|---|---|---|---|---|---|
| A | **FT03-ACC** | Criterios de aceptación funcional | Matriz de criterios verificables trazados a FT03-R01..R40 y FT-02 | Reglas FT-03, contrato FT-02 | POR DESARROLLAR |
| B | **FT03-FAL** | Matriz de fallos, consecuencias y recuperación | Catálogo de fallos, detección, consecuencia, estado, acción segura y recuperación | FT03-R01..R34; DT-BE-04; DT-BE-06 | POR DESARROLLAR |
| C | **FT03-CMP** | Compatibilidad Windows 11 / Ubuntu | Matriz comparativa de capacidades, diferencias semánticas, límites y evidencias requeridas | FT-01-DEC-002; FT03-R05..R12 y R20, R22, R30, R34..R38 | POR DESARROLLAR |
| D | **FT03-TEST** | Escenarios de prueba y evidencias | Catálogo de escenarios con precondiciones, pasos, resultados esperados y evidencia | FT03-ACC, FT03-FAL, FT03-CMP | POR DESARROLLAR |

### 8.1 FT03-ACC — Criterios de aceptación funcional

Traducirá las reglas aprobadas en condiciones observables y verificables. Cada criterio deberá identificar ID propio, regla fuente, condición, resultado esperado, evidencia y estado. La definición de un criterio no significa que haya sido ejecutado.

### 8.2 FT03-FAL — Matriz de fallos, consecuencias y recuperación

Describirá, como mínimo, condición de fallo, punto del ciclo de vida, detección, resultado observable, riesgo, acción segura, relación con diario/recuperación, trazabilidad y evidencia. No elegirá un algoritmo de recuperación que no esté aprobado en el documento receptor correspondiente.

### 8.3 FT03-CMP — Compatibilidad Windows 11 / Ubuntu

Comparará el adaptador Windows basado en Mutex nombrado y el adaptador Ubuntu basado en `flock()` frente al contrato común. Debe documentar diferencias reales de semántica y separar: requisito, expectativa de diseño, comportamiento documentado de plataforma y resultado efectivamente probado. No se declarará equivalencia técnica sin evidencia.

### 8.4 FT03-TEST — Escenarios de prueba y evidencias

Definirá escenarios reproducibles con identificador, objetivo, plataforma, precondiciones, configuración, pasos, resultado esperado, evidencia a conservar y estado de ejecución. Los estados de ejecución deberán distinguir al menos NO EJECUTADO, EJECUTADO CONFORME, EJECUTADO NO CONFORME y BLOQUEADO, con evidencia asociada.

## 9. Orden de trabajo propuesto

| Orden | Actividad | Resultado esperado | Condición para avanzar |
|---|---|---|---|
| 1 | Desarrollar FT03-ACC | Criterios de aceptación funcional trazados a las reglas | Revisión y aprobación de criterios |
| 2 | Desarrollar FT03-FAL | Matriz de fallos, consecuencias y recuperación | Revisión de cobertura y coherencia con DT-BE-04 / DT-BE-06 |
| 3 | Desarrollar FT03-CMP | Comparativa funcional Windows 11 / Ubuntu | Diferencias y capacidades explícitas; sin declarar pruebas no ejecutadas |
| 4 | Desarrollar FT03-TEST | Escenarios y plan de evidencias | Trazabilidad hacia criterios, fallos y compatibilidad |
| 5 | Auditoría cruzada | Verificación de consistencia entre las cuatro líneas y FT03-R01..R40 | Hallazgos identificados, resueltos o asignados |
| 6 | Integración documental | Determinar qué contenidos corresponden a DT-BE-04, DT-BE-06 y DT-BE-07 | Aprobación explícita de los cambios receptores |
| 7 | Validación técnica futura | Ejecución de pruebas en Windows 11 y Ubuntu | Evidencias reproducibles y resultados revisados |

El trabajo en las cuatro líneas podrá desarrollarse en paralelo cuando no exista dependencia de contenido. El orden de la tabla es el orden de integración y control, no una prohibición de trabajo simultáneo.

## 10. Reglas de control y estados

### 10.1 Estados documentales

| Estado | Significado | Uso permitido |
|---|---|---|
| APROBADO DOCUMENTALMENTE | Contenido revisado y aprobado en el plano documental | Puede utilizarse como línea base dentro de su alcance |
| PROPUESTO PARA REVISIÓN | Contenido elaborado pero aún no aprobado | No tratar como decisión vigente |
| PENDIENTE DE DECISIÓN | Requiere una elección o aprobación expresa | No completar por inferencia |
| PENDIENTE DE FORMALIZACIÓN | Existe una regla o decisión general, pero falta especificación receptora | Mantener la limitación explícita |
| PENDIENTE DE IMPLEMENTACIÓN | Diseño aprobado sin implementación acreditada | No afirmar disponibilidad funcional |
| PENDIENTE DE VALIDACIÓN TÉCNICA | Implementación o diseño aún no verificado en el entorno objetivo | No declarar compatibilidad validada |
| NO EJECUTADO | No existe evidencia de ejecución de la prueba | No inferir resultado |
| BLOQUEADO | No puede avanzarse por dependencia o condición faltante | Registrar causa y dependencia |

### 10.2 Reglas de preservación

1. FT03-R01..R40 no se modifican ni reinterpretan al desarrollar las cuatro líneas.
2. Toda propuesta que amplíe o altere FT-02 o FT-03 requiere identificación propia y aprobación expresa.
3. Los resultados de cada línea deben conservar trazabilidad hacia las reglas fuente.
4. Las diferencias entre Windows 11 y Ubuntu se documentan; no se ocultan bajo una equivalencia nominal.
5. La liberación de la exclusión no se confunde con recuperación transaccional.
6. La ausencia de señal de abandono no prueba que una operación haya finalizado correctamente.
7. Ningún criterio o escenario se marca como ejecutado sin evidencia verificable.
8. Los documentos aprobados DT-BE-04 v0.2 y DT-BE v3.4 permanecen inalterados durante este trabajo.

## 11. Control de versiones

| Versión | Fecha | Descripción | Estado |
|---|---|---|---|
| 0.1 | 29/11/2026 | Primera consolidación documental de FT-01, FT-02, FT03-R01..R40, matriz de trazabilidad, decisiones por tratar y organización FT03-ACC/FAL/CMP/TEST. | DOCUMENTO DE TRABAJO — EN DESARROLLO |

## 12. Criterios de revisión de FT-03 v0.1

La revisión de esta versión deberá comprobar:

1. Que las decisiones FT-01-DEC-001 y FT-01-DEC-002 se reproducen sin ampliar su alcance.
2. Que las cinco operaciones y resultados de FT-02 se conservan sin alterar su semántica.
3. Que FT03-R01..R40 mantienen su identificación y contenido aprobado.
4. Que las decisiones pendientes se presentan como pendientes, sin resolverlas por inferencia.
5. Que las cuatro líneas de trabajo conservan sus identificadores y alcances aprobados.
6. Que las matrices permiten rastrear decisiones, reglas, líneas y documentos receptores.
7. Que no se afirma implementación, integración, despliegue, validación técnica ni ejecución de pruebas.
8. Que DT-BE-04 v0.2 y DT-BE v3.4 permanecen como líneas base inalteradas.

## 13. Relación con los documentos receptores

| Documento | Relación con FT-03 | Tratamiento previsto |
|---|---|---|
| DT-BE-04 | Documento receptor principal del mecanismo de exclusión asociado a la publicación de configuración | Evaluar incorporación de formalizaciones aprobadas en una revisión posterior; no modificar v0.2 durante este trabajo |
| DT-BE-06 | Receptor de formalizaciones de recuperación general y aspectos de trazabilidad que le correspondan | Transferir únicamente contenidos dentro de su responsabilidad y con trazabilidad |
| DT-BE-07 | Receptor de escenarios y pruebas técnicas | Incorporar escenarios y evidencias cuando estén formalizados y aprobados |
| DT-BE integral | Documento rector del diseño integral del Backend | Actualizar solo después de aprobar los documentos receptores y preparar una revisión acumulativa |

---

**Fin de FT-03 v0.1 — Documento de trabajo en desarrollo.**
