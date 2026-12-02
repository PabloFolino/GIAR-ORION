# FT-03 — Formalización del mecanismo de exclusión interproceso

| Campo | Valor |
|---|---|
| **Código** | FT-03 |
| **Título** | Formalización del mecanismo de exclusión interproceso |
| **Iniciativa** | GIAR-ORION — Backend / FE-03.1 |
| **Versión** | 0.6 |
| **Fecha** | 29/11/2026 |
| **Estado** | **FT03-ACC, FT03-FAL Y FT03-CMP APROBADAS DOCUMENTALMENTE; FT03-TEST EN DESARROLLO PARCIAL** |
| **Documento receptor principal** | DT-BE-04 — Servicio de gestión y validación de configuración |
| **Línea base documental** | DT-BE-04 v0.2 — APROBADO DOCUMENTALMENTE |
| **Referencias** | FT-01; FT-02; FT03-R01 a FT03-R40; DT-BE-04 v0.2, §11.4 y §18 |
| **Ubicación documental prevista** | `GIAR-ORION/Documents/02_DESIGN/M01/FE-03_Backend/` |
| **Artefacto fuente** | Este archivo Markdown (`.md`) |

> **Nota de estado y alcance:** FT-03 v0.6 conserva las aprobaciones documentales de FT03-ACC (ACC-01..ACC-40), FT03-FAL (FAL-01..FAL-20) y FT03-CMP (CMP-01..CMP-14), además de la aprobación de FT03-TEST-01. En FT03-TEST permanecen pendientes de revisión y aprobación TEST-02..TEST-28. Todas estas aprobaciones son exclusivamente documentales: no acreditan ejecución ni validación técnica. DT-BE-04 v0.2 permanece como línea base aprobada e inalterada. La aprobación documental no acredita implementación, integración ejecutable, despliegue, validación técnica ni ejecución satisfactoria de pruebas en Windows 11 o Ubuntu.

## 1. Propósito

Consolidar la formalización documental del mecanismo de exclusión interproceso requerido por DT-BE-04, preservando las decisiones aprobadas, su trazabilidad, las cuestiones técnicas que todavía requieren tratamiento y el estado diferenciado de las cuatro líneas de trabajo: FT03-ACC, FT03-FAL y FT03-CMP aprobadas documentalmente; FT03-TEST en desarrollo parcial.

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

#### 4.1.1 Criterio de selección aprobado — FT-01-DEC-001

La selección debe considerar, como mínimo:

- Exclusión efectiva entre procesos independientes.
- Liberación segura ante terminación inesperada.
- Posibilidad de detectar e investigar operaciones abandonadas.
- Timeout controlado.
- Comportamiento verificable en Windows 11 y Ubuntu.

La compatibilidad de API por sí sola no es suficiente. El criterio no prioriza rendimiento o velocidad de adquisición por encima de la capacidad de controlar y verificar el comportamiento ante terminación inesperada.

#### 4.1.2 Comparación técnica de alternativas

La evaluación original comparó Portalocker y primitivas nativas con foco en procesos independientes que pueden terminar inesperadamente durante una operación de configuración. Se basó en documentación técnica consultada; no constituye una prueba sobre Windows 11 ni Ubuntu.

| Criterio | A. Portalocker | B. Primitivas nativas |
|---|---|---|
| Procesos independientes | Sí, mediante un archivo común | Sí, mediante un objeto del sistema o un archivo bloqueado |
| Windows 11 | `msvcrt` o `LockFileEx` con `pywin32` | Mutex nombrado del sistema operativo |
| Ubuntu | `fcntl.flock` | `flock()` |
| Exclusión mutua | Sí, con diferencias entre plataformas | Sí, con diferencias entre plataformas |
| Timeout controlado | Sí, mediante la API de Portalocker | Debe implementarse en cada adaptador |
| Terminación inesperada | El sistema libera el bloqueo al cerrarse el recurso, pero no proporciona una señal uniforme de abandono | Windows permite detectar un mutex abandonado; Linux libera el bloqueo, pero no ofrece una señal equivalente |
| Identificación del proceso propietario | Posible mediante mecanismos auxiliares, como `PidFileLock` | Requiere instrumentación adicional |
| Homogeneidad multiplataforma | API común, semántica interna diferente | Implementaciones específicas por plataforma |
| Complejidad de mantenimiento | Menor inicialmente | Mayor: dos adaptadores y pruebas específicas |

Fuentes técnicas consignadas en la evaluación: documentación de Portalocker (comportamiento por plataforma y API), Microsoft — Mutex Objects y Linux — `flock(2)`. La mención de estas fuentes registra la base de la evaluación; no equivale a validación experimental del proyecto.

#### 4.1.3 Alternativa A — Portalocker

Portalocker presenta como ventaja una interfaz Python común para bloquear archivos en Windows y POSIX. La evaluación original identificó tres cuestiones relevantes:

**A. Diferencias de comportamiento.** En Ubuntu utiliza bloqueos *advisory*: los procesos participantes deben respetarlos; un proceso que no solicite el bloqueo puede escribir igualmente en el archivo. En Windows utiliza mecanismos diferentes. Las operaciones de bloqueo no tienen exactamente las mismas características en ambas plataformas.

**B. Terminación inesperada.** Si un proceso termina, el sistema operativo libera el bloqueo asociado al recurso abierto. Sin embargo, Portalocker no proporciona una señal multiplataforma equivalente a `WAIT_ABANDONED` de Windows. Por lo tanto, el proceso que adquiere el bloqueo después de una terminación inesperada debe inspeccionar el diario transaccional antes de continuar.

**C. Riesgo de considerar suficiente la abstracción.** La interfaz común simplifica el desarrollo, pero no elimina las diferencias de comportamiento entre Windows y Ubuntu. GIAR-ORION necesita un comportamiento verificable, no solamente una API compatible.

#### 4.1.4 Alternativa B — Primitivas nativas

La alternativa utiliza un adaptador específico para cada plataforma.

**Windows 11 — Mutex nombrado.** Windows permite crear un mutex con nombre compartido entre procesos. En el escenario evaluado, un proceso adquiere el mutex y termina sin liberarlo; otro proceso solicita el mutex y Windows puede devolver `WAIT_ABANDONED`. El nuevo proceso adquiere el mutex, pero recibe una señal de que el recurso protegido podría haber quedado inconsistente. Esta señal permite distinguir una adquisición normal de una adquisición posterior a una terminación inesperada.

La detección del abandono no recupera la transacción. Solamente reconoce una situación que exige inspeccionar el diario.

**Ubuntu — `flock()`.** Permite bloqueos exclusivos y compartidos. Puede utilizarse con espera limitada mediante operaciones no bloqueantes y reintentos. El bloqueo se libera cuando se cierran todos los descriptores asociados a la descripción de archivo abierta. Es *advisory*: los procesos participantes deben respetar el mecanismo. A diferencia del mutex de Windows, `flock()` no proporciona una señal equivalente a `WAIT_ABANDONED`. La detección de una operación interrumpida debe realizarse mediante el diario y los registros de la aplicación.

**Consecuencia arquitectónica.** La alternativa requiere dos implementaciones: `WindowsMutexAdapter` y `LinuxFlockAdapter`. Ambas deben cumplir el mismo contrato funcional definido por GIAR-ORION, aunque utilicen mecanismos diferentes.

#### 4.1.5 Alternativa C — `multiprocessing`

La biblioteca `multiprocessing` de Python proporciona mecanismos de sincronización entre procesos. La evaluación identificó una limitación para este escenario: los objetos de sincronización deben compartirse o transmitirse entre procesos compatibles con el contexto de creación. Esto resulta menos conveniente cuando los procesos de GIAR-ORION se ejecutan independientemente y necesitan coordinarse a través de un recurso persistente.

**Dictamen registrado:** `multiprocessing` no se considera una alternativa principal para FT-01.

#### 4.1.6 Evaluación específica para GIAR-ORION y recomendación

| Aspecto | Portalocker | Primitivas nativas |
|---|---|---|
| Simplicidad inicial | Favorable | Menos favorable |
| Control del comportamiento por plataforma | Parcial | Alto |
| Detección explícita de abandono en Windows | No uniforme | Sí |
| Simetría de comportamiento entre plataformas | Parcial | Requiere contrato común |
| Adecuación al esquema de recuperación del diario | Adecuada con controles adicionales | Muy adecuada |
| Complejidad de pruebas | Media | Alta |

**Recomendación técnica original: alternativa B.** Se recomendó utilizar primitivas nativas con adaptadores por plataforma. El motivo principal no es el rendimiento ni la velocidad de adquisición del bloqueo, sino la posibilidad de controlar explícitamente el comportamiento ante una terminación inesperada. Windows proporciona una señal de abandono integrable con el circuito de recuperación; Ubuntu requiere una estrategia diferente, basada en la inspección del diario. Esa diferencia puede encapsularse en los adaptadores sin alterar el contrato funcional del Backend. La contrapartida es una mayor complejidad de desarrollo y mantenimiento.

#### 4.1.7 Condiciones propuestas para adoptar la alternativa B

Las nueve condiciones propuestas y luego comprendidas en el alcance aprobado son:

1. La exclusión debe funcionar entre procesos independientes.
2. Cada adaptador debe implementar adquisición, liberación y timeout.
3. Ningún proceso puede interpretar la adquisición del bloqueo como prueba de que la operación anterior terminó correctamente.
4. Ante `WAIT_ABANDONED` en Windows, se debe activar la inspección del diario.
5. En Ubuntu, la disponibilidad del bloqueo debe complementarse con la inspección del diario cuando existan indicios de una operación interrumpida.
6. No se permite publicar una configuración nueva mientras el resultado de una operación anterior permanezca indeterminado.
7. La exclusión debe mantenerse durante las fases críticas de publicación y recuperación.
8. Se deben realizar pruebas de concurrencia y terminación forzada en Windows 11 y Ubuntu.
9. Los resultados de las pruebas deben conservarse como evidencia verificable.

#### 4.1.8 Decisiones aprobadas

| ID | Elemento | Decisión aprobada | Estado |
|---|---|---|---|
| FT-01-DEC-001 | Criterio de selección | Exclusión entre procesos independientes, liberación segura ante terminación inesperada, detección/investigación de operaciones abandonadas, timeout controlado y comportamiento verificable en Windows 11 y Ubuntu. La compatibilidad de API por sí sola no alcanza. | APROBADA EN DISEÑO DOCUMENTAL |
| FT-01-DEC-002 | Estrategia | Primitivas nativas con adaptadores por plataforma. | APROBADA EN DISEÑO DOCUMENTAL |
| FT-01-DEC-002 | Windows 11 | Mutex nombrado del sistema operativo. | APROBADA EN DISEÑO DOCUMENTAL |
| FT-01-DEC-002 | Ubuntu | Bloqueo exclusivo mediante `flock()`. | APROBADA EN DISEÑO DOCUMENTAL |
| FT-01-DEC-002 | Interfaz | Contrato funcional común. | APROBADA EN DISEÑO DOCUMENTAL |
| FT-01-DEC-002 | Espera | Timeout controlado. | APROBADA EN DISEÑO DOCUMENTAL |
| FT-01-DEC-002 | Terminación inesperada | Tratamiento específico por plataforma. | APROBADA EN DISEÑO DOCUMENTAL |
| FT-01-DEC-002 | Recuperación | Inspección obligatoria del diario cuando corresponda. | APROBADA EN DISEÑO DOCUMENTAL |
| FT-01-DEC-002 | Validación | Pruebas específicas en Windows 11 y Ubuntu antes de considerar validada la solución. | PENDIENTE DE EJECUCIÓN |

**Estado de FT-01:** APROBADO EN DISEÑO DOCUMENTAL. Implementación y validación técnica pendientes. La decisión no declara compatibilidad efectiva ni resultados de pruebas.

### 4.2 FT-02 — Contrato funcional común

#### 4.2.1 Base de cinco operaciones aprobada

El Backend utiliza un contrato funcional común sin conocer las diferencias internas de las primitivas por plataforma. Las cinco operaciones aprobadas son:

| ID | Operación | Finalidad aprobada |
|---|---|---|
| FT02-OP-01 | `acquire(timeout)` | Solicitar y adquirir la exclusión interproceso dentro del tiempo establecido. |
| FT02-OP-02 | `release()` | Liberar una exclusión previamente adquirida. |
| FT02-OP-03 | `get_acquisition_status()` | Informar si la adquisición fue normal o posterior a un abandono detectado. |
| FT02-OP-04 | `get_owner_context()` | Proporcionar información de identificación y trazabilidad del proceso solicitante. |
| FT02-OP-05 | `is_held()` | Informar si el adaptador mantiene la exclusión en el contexto actual. |

La aprobación corresponde a la base funcional. No implica que estén definidas las firmas técnicas, los tipos de retorno, las excepciones ni todos los comportamientos ante errores.

#### 4.2.2 `acquire(timeout)` — resultados aprobados

| Resultado | Significado aprobado |
|---|---|
| `ACQUIRED` | Exclusión adquirida normalmente. |
| `ACQUIRED_AFTER_ABANDONMENT` | Exclusión adquirida después de detectar abandono en la plataforma. |
| `TIMEOUT` | No se pudo adquirir dentro del tiempo establecido. |
| `ERROR` | Error técnico que impidió completar la adquisición. |

**Regla obligatoria:** `ACQUIRED_AFTER_ABANDONMENT` no autoriza a continuar con una publicación. Obliga a inspeccionar el diario y determinar el estado de la operación anterior. La adquisición de la exclusión no demuestra que la operación anterior haya terminado correctamente.

#### 4.2.3 `release()` — resultados aprobados

| ID | Resultado | Significado aprobado |
|---|---|---|
| FT02-REL-01 | `RELEASED` | Liberación confirmada de la exclusión. |
| FT02-REL-02 | `NOT_HELD` | El adaptador no mantenía una exclusión adquirida. |
| FT02-REL-03 | `ERROR` | No se pudo confirmar la liberación. |

**Regla de seguridad:** si `release()` devuelve `ERROR`, el Backend no debe asumir que la exclusión fue liberada. Debe conservar el estado como indeterminado y evitar continuar como si la operación hubiera finalizado correctamente. Esta condición no implica que el proceso deba intentar liberar repetidamente sin control ni que pueda eliminar el mecanismo físico de exclusión.

#### 4.2.4 `get_acquisition_status()` — estados aprobados

| Estado | Significado aprobado |
|---|---|
| `NORMAL` | Adquisición normal. |
| `ABANDONED` | Se detectó abandono del propietario anterior. |
| `UNKNOWN` | No se puede determinar la condición de adquisición. |
| `NOT_ACQUIRED` | No existe una adquisición vigente en el contexto del adaptador. |

Estos estados informan la condición de adquisición conocida por el adaptador. No representan estados de transacción, no prueban que una transacción esté recuperada y no sustituyen la inspección del diario.

#### 4.2.5 `get_owner_context()` — campos aprobados

| ID | Campo | Significado aprobado |
|---|---|---|
| FT02-OWN-01 | `process_id` | Identificador del proceso solicitante. |
| FT02-OWN-02 | `process_start_time` | Fecha y hora de inicio del proceso. |
| FT02-OWN-03 | `operation_id` | Identificador de la operación de configuración asociada. |
| FT02-OWN-04 | `agent_id` | Identificador del agente solicitante, cuando corresponda. |
| FT02-OWN-05 | `hostname` | Identificación del equipo donde se ejecuta el proceso. |

Reglas aprobadas:

- `operation_id` admite valor nulo cuando todavía no existe una operación asociada.
- `agent_id` admite valor nulo cuando no corresponde identificar un agente.
- El contexto tiene finalidad de identificación y trazabilidad.
- El contexto no constituye por sí mismo prueba de que el proceso siga activo ni de que una operación esté vigente.

#### 4.2.6 `is_held()` — semántica y restricciones aprobadas

| Resultado | Significado aprobado |
|---|---|
| `true` | El adaptador mantiene una exclusión adquirida en el contexto actual. |
| `false` | El adaptador no mantiene una exclusión adquirida en el contexto actual. |

Restricciones aprobadas para la consulta:

1. No adquiere el mecanismo.
2. No renueva el bloqueo.
3. No libera el bloqueo.
4. No determina si la transacción está recuperada.
5. No garantiza que otros procesos hayan dejado de modificar recursos externos.

#### 4.2.7 Estado consolidado de FT-02

| Componente | Alcance aprobado | Estado |
|---|---|---|
| Cinco operaciones FT02-OP-01..OP-05 | Operaciones y finalidades funcionales | APROBADO COMO BASE DEL CONTRATO |
| Resultados de `acquire(timeout)` | `ACQUIRED`, `ACQUIRED_AFTER_ABANDONMENT`, `TIMEOUT`, `ERROR` | APROBADOS |
| Resultados de `release()` | FT02-REL-01..REL-03 | APROBADOS |
| Estados de `get_acquisition_status()` | `NORMAL`, `ABANDONED`, `UNKNOWN`, `NOT_ACQUIRED` | APROBADOS |
| Campos de `get_owner_context()` | FT02-OWN-01..OWN-05 | APROBADOS |
| Semántica de `is_held()` | `true` / `false` y cinco restricciones | APROBADA |
| Firmas y tipos de retorno | Definición técnica exacta | PENDIENTES |
| Excepciones y errores detallados | Taxonomía y tratamiento técnico | PENDIENTES |
| Reglas de consistencia entre operaciones | Contrato completo de interacción | PENDIENTES |

**Estado de FT-02:** base funcional aprobada. La aprobación no completa las firmas, tipos de datos, excepciones, errores detallados ni reglas de consistencia entre operaciones.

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
| PEND-FT03-08 | Fallos durante adquisición/liberación y resultado indeterminado | Las 20 familias FAL-01..FAL-20 y sus respuestas seguras fueron formalizadas y aprobadas documentalmente en FT-03 v0.4. | Mantener trazabilidad; completar la formalización receptora que corresponda y diseñar/ejecutar verificaciones con evidencia. | FT03-FAL; DT-BE-04 / DT-BE-06 / DT-BE-07 según responsabilidad | RESUELTO EN DISEÑO DOCUMENTAL — VALIDACIÓN Y EJECUCIÓN PENDIENTES |
| PEND-FT03-09 | Registro, retención y rotación | Se aprobaron eventos y protección; retención y rotación se dejaron expresamente para definición. | Determinar política y responsabilidades receptoras sin confundir registro con diario. | FT03-FAL / DT-BE-06 | PENDIENTE |
| PEND-FT03-10 | Consistencia temporal y duplicados | Se aprobaron los requisitos; faltan mecanismos concretos y criterios verificables. | Definir estrategia de secuencia temporal, correlación e idempotencia de eventos. | FT03-ACC / FT03-TEST | PENDIENTE |
| PEND-FT03-11 | Capacidades y evidencia por plataforma | Se aprobó verificar capacidades al inicializar y rechazar condiciones no verificadas. | Determinar capacidades obligatorias y formato de evidencia por adaptador. | FT03-CMP / FT03-ACC / FT03-TEST | PENDIENTE |
| PEND-FT03-12 | Validación Windows 11 / Ubuntu | La selección de primitivas está aprobada documentalmente; no se han acreditado pruebas en ambas plataformas. | Diseñar y ejecutar pruebas separadas, conservar evidencias y registrar limitaciones. | FT03-CMP / FT03-TEST | NO EJECUTADO |
| PEND-FT03-13 | Criterios de aceptación | Los 40 criterios ACC-01..ACC-40 fueron formalizados y aprobados documentalmente en FT-03 v0.4. | Mantener trazabilidad y ejecutar verificaciones con evidencia cuando corresponda. | FT03-ACC | RESUELTO EN DISEÑO DOCUMENTAL — EJECUCIÓN PENDIENTE |
| PEND-FT03-14 | Escenarios y evidencias | No se ha completado el catálogo de pruebas FT-03. | Definir escenarios, precondiciones, pasos, resultados esperados y evidencias, sin declarar ejecución. | FT03-TEST / DT-BE-07 | PENDIENTE |

## 8. Organización del trabajo posterior

Se aprobó desarrollar las cuatro líneas en paralelo. La identificación A–D es organizativa y no establece precedencia ni dependencia secuencial. Cada línea puede avanzar simultáneamente sobre la misma línea base FT03-R01..R40; las dependencias de contenido se registran y gestionan sin bloquear el trabajo independiente. La integración y auditoría cruzada sí serán posteriores al desarrollo de los bloques.

| Línea | Identificador | Alcance | Producto documental esperado | Dependencias principales | Estado inicial |
|---|---|---|---|---|---|
| A | **FT03-ACC** | Criterios de aceptación funcional | Matriz de 40 criterios aprobados, trazados a FT03-R01..R40 y FT-02 | Reglas FT-03, contrato FT-02 | APROBADA DOCUMENTALMENTE — NO EJECUTADA |
| B | **FT03-FAL** | Matriz de fallos, consecuencias y recuperación | 20 familias FAL-01..FAL-20, respuestas seguras y límites de recuperación | FT03-R01..R40; FT-01 / FT-02; DT-BE-04; DT-BE-06 | APROBADA DOCUMENTALMENTE — NO EJECUTADA |
| C | **FT03-CMP** | Compatibilidad Windows 11 / Ubuntu | Matriz comparativa de capacidades, diferencias semánticas, límites y evidencias requeridas | FT-01-DEC-002; FT03-R05..R12 y R20, R22, R30, R34..R38 | APROBADA DOCUMENTALMENTE — NO VALIDADA TÉCNICAMENTE |
| D | **FT03-TEST** | Escenarios de prueba y evidencias | Catálogo de escenarios con precondiciones, pasos, resultados esperados y evidencia | FT03-R01..R40; matrices ACC/FAL/CMP como referencias coordinadas | TEST-01 APROBADO DOCUMENTALMENTE; TEST-02..TEST-28 EN REVISIÓN |

### 8.1 FT03-ACC — Criterios de aceptación funcional

Los 40 criterios fueron formalizados y aprobados documentalmente. Cada criterio se vincula con su regla fuente y conserva su estado de aprobación separado del estado de ejecución. La definición y aprobación no significan que haya sido ejecutado.

### 8.2 FT03-FAL — Matriz de fallos, consecuencias y recuperación

Las 20 familias FAL-01..FAL-20 y sus formalizaciones fueron aprobadas documentalmente. La aprobación establece condiciones, riesgos, respuestas seguras y límites; no selecciona un algoritmo de recuperación ni reemplaza las formalizaciones receptoras de DT-BE-06. La matriz permanece NO EJECUTADA y requiere validación técnica y escenarios de prueba con evidencia.

### 8.3 FT03-CMP — Compatibilidad Windows 11 / Ubuntu

Los 14 criterios CMP-01..CMP-14 fueron aprobados documentalmente. La aprobación confirma la matriz comparativa y sus criterios de equivalencia funcional como diseño, pero no acredita compatibilidad efectiva, ejecución de pruebas ni validación técnica en Windows 11 o Ubuntu. La identidad concreta de recursos, permisos, namespace y demás parámetros pendientes siguen sujetos a formalización.

### 8.4 FT03-TEST — Escenarios de prueba y evidencias

Definirá escenarios reproducibles con identificador, objetivo, plataforma, precondiciones, configuración, pasos, resultado esperado, evidencia a conservar y estado de ejecución. TEST-01 fue aprobado documentalmente; TEST-02..TEST-28 continúan en revisión. Los estados de ejecución deberán distinguir al menos NO EJECUTADO, EJECUTADO CONFORME, EJECUTADO NO CONFORME y BLOQUEADO, con evidencia asociada.

## 9. Modalidad de ejecución paralela

Las cuatro líneas se desarrollan en paralelo. La numeración A–D identifica cada frente y no representa un orden secuencial.

| Línea | Identificador | Modalidad | Puede avanzar con | Coordinación requerida |
|---|---|---|---|---|
| A | FT03-ACC | Paralela | FT03-R01..R40 y contrato FT-02 | Comunicar criterios que requieran precisión adicional o ampliación de contrato |
| B | FT03-FAL | Paralela | FT03-R01..R40, DT-BE-04 v0.2 y límites de recuperación conocidos | No inventar algoritmo de recuperación; elevar dependencias a DT-BE-06 |
| C | FT03-CMP | Paralela | FT-01-DEC-002, FT-02 y reglas aplicables | Separar decisión de diseño, semántica documentada de plataforma y evidencia empírica |
| D | FT03-TEST | Paralela | Reglas aprobadas y matrices en desarrollo como referencias coordinadas | Puede definir escenarios preliminares; marcar dependencias aún no resueltas sin bloquear su elaboración |

### 9.1 Reglas de coordinación

1. Ninguna línea modifica FT03-R01..R40 ni las decisiones FT-01/FT-02 aprobadas.
2. Cada línea conserva identificadores propios, trazabilidad, estado y evidencia esperada.
3. Si se detecta una contradicción, insuficiencia o dependencia, se registra como hallazgo; no se corrige unilateralmente.
4. Las decisiones que afecten a más de una línea se revisan conjuntamente y requieren aprobación expresa.
5. FT03-TEST puede preparar escenarios usando resultados esperados provisionales claramente identificados, sin esperar el cierre total de ACC, FAL o CMP.
6. La auditoría cruzada y la consolidación son posteriores al desarrollo paralelo; no son requisitos para iniciar cada línea.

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
| 0.1 | 29/11/2026 | Primera consolidación documental de FT-01, FT-02, FT03-R01..R40, matriz de trazabilidad, decisiones por tratar y organización FT03-ACC/FAL/CMP/TEST. | DOCUMENTO DE TRABAJO — ANTECEDENTE |
| 0.2 | 29/11/2026 | Corrección de la modalidad de trabajo a ejecución paralela e incorporación de matrices iniciales coordinadas FT03-ACC, FT03-FAL, FT03-CMP y FT03-TEST. | DOCUMENTO DE TRABAJO — PROPUESTAS PARA REVISIÓN |
| 0.3 | 29/11/2026 | Registro de aprobación documental expresa de ACC-01 a ACC-40; actualización del estado de FT03-ACC. | FT03-ACC APROBADA DOCUMENTALMENTE |
| 0.4 | 29/11/2026 | Registro de aprobación documental expresa de FAL-01 a FAL-20; incorporación de las formalizaciones aprobadas, actualización de PEND-FT03-08 y sincronización de estados. FT03-CMP y FT03-TEST continúan en desarrollo. | FT03-ACC Y FT03-FAL APROBADAS DOCUMENTALMENTE |
| 0.5 | 29/11/2026 | Registro de aprobación documental de CMP-01..CMP-14 y TEST-01; actualización de estados, incorporación de la formalización detallada de TEST-01 y conservación de TEST-02..TEST-28 como pendientes de revisión. | FT03-ACC, FT03-FAL Y FT03-CMP APROBADAS; TEST-01 APROBADO DOCUMENTALMENTE |
| 0.6 | 29/11/2026 | Recuperación e incorporación detallada de la evaluación completa de FT-01 (alternativas A/B/C, comparación, recomendación, condiciones y registro de decisión) y de la base aprobada de FT-02 (IDs de operaciones, resultados, estados, campos, restricciones y estado consolidado), a partir del historial fuente. Sin modificar las decisiones aprobadas ni las matrices FT03-ACC/FAL/CMP/TEST. | ACTUALIZACIÓN DOCUMENTAL — PENDIENTE DE REVISIÓN/APROBACIÓN DE ESTA VERSIÓN |

## 12. Criterios de control y revisión de FT-03 v0.6

La revisión de esta versión deberá comprobar:

1. Que las decisiones FT-01-DEC-001 y FT-01-DEC-002 se reproducen sin ampliar su alcance.
2. Que las cinco operaciones y resultados de FT-02 se conservan sin alterar su semántica.
3. Que FT03-R01..R40 mantienen su identificación y contenido aprobado.
4. Que las decisiones pendientes se presentan como pendientes, sin resolverlas por inferencia.
5. Que las cuatro líneas de trabajo conservan sus identificadores, alcances y modalidad paralela aprobada.
6. Que los criterios y fallos aprobados, la comparativa y los escenarios tienen trazabilidad hacia FT03-R01..R40.
7. Que FT03-FAL-01..FAL-20 figuran aprobados documentalmente y NO EJECUTADOS, sin inferir implementación ni validación.
8. Que los estados de las matrices no se confunden con ejecución o validación técnica.
9. Que las matrices permiten rastrear decisiones, reglas, líneas y documentos receptores.
10. Que no se afirma implementación, integración, despliegue, validación técnica ni ejecución de pruebas.
11. Que DT-BE-04 v0.2 y DT-BE v3.4 permanecen como líneas base inalteradas.

## 13. FT03-ACC — Matriz de criterios de aceptación funcional

**Estado:** APROBADA DOCUMENTALMENTE. Los 40 criterios ACC-01 a ACC-40 fueron aprobados expresamente por el usuario el 29/11/2026. La aprobación corresponde al contenido funcional en el plano documental. No significa que los criterios hayan sido ejecutados ni que exista evidencia técnica de conformidad. Las evidencias indicadas son evidencias requeridas para futuras verificaciones, no evidencias ya obtenidas.

| ID | Regla fuente | Criterio de aceptación propuesto | Evidencia esperada | Estado |
|---|---|---|---|---|
| ACC-01 | FT03-R01 | La liberación solicitada por un contexto no propietario es rechazada y no altera la exclusión mantenida por el propietario. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-02 | FT03-R02 | La exclusión no se libera para habilitar una publicación incompatible o cuyo resultado permanezca sin resolver. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-03 | FT03-R03 | Ante error de liberación, el adaptador informa ERROR/indeterminado y no afirma liberación ni permanencia. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-04 | FT03-R04 | Si adquisición, propiedad o liberación no pueden determinarse, la operación protegida no entra ni continúa en publicación. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-05 | FT03-R05 | Dos ámbitos independientes no se bloquean entre sí; operaciones del mismo ámbito compiten por la misma exclusión. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-06 | FT03-R06 | Procesos independientes que representan el mismo ámbito obtienen la misma identidad funcional de exclusión. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-07 | FT03-R07 | Cambiar operation_id no crea una exclusión distinta para el mismo ámbito protegido. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-08 | FT03-R08 | La misma definición de ámbito produce identidad funcional equivalente en Windows 11 y Ubuntu. | Resultado por plataforma, versión/configuración del adaptador, registro y artefactos reproducibles. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-09 | FT03-R09 | Dos ámbitos distintos no comparten exclusión por colisión no detectada; colisión detectada produce rechazo/diagnóstico. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-10 | FT03-R10 | Tras reinicio o nueva instancia, el ámbito se resuelve con la misma identidad estable definida. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-11 | FT03-R11 | Un actor no autorizado no puede alterar/suplantar el recurso de identificación sin que la validación lo detecte o rechace. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-12 | FT03-R12 | Antes de adquirir/usar, se verifica que el recurso corresponde al ámbito y satisface condiciones obligatorias. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-13 | FT03-R13 | Si falla inicialización, adaptador queda no operativo y no acepta operaciones protegidas. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-14 | FT03-R14 | ERROR de adquisición nunca se interpreta como ACQUIRED ni habilita sección crítica. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-15 | FT03-R15 | Al vencer timeout se devuelve TIMEOUT y no se habilita sección crítica. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-16 | FT03-R16 | Los reintentos respetan política explícita, límite y trazabilidad; no hay bucle indefinido ni ocultamiento del error. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-17 | FT03-R17 | La cancelación detiene espera de forma controlada y se distingue de TIMEOUT/ERROR; ampliación de resultado queda pendiente de aprobación. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-18 | FT03-R18 | La cancelación no transfiere ni pierde inadvertidamente propiedad y ejecuta tratamiento seguro antes de liberar. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-19 | FT03-R19 | Repetir liberación distingue ya liberado de nunca adquirido y nunca libera recurso ajeno. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-20 | FT03-R20 | Tras terminación, siguiente adquisición respeta señal disponible; si hay abandono informado inspecciona diario antes de publicar. | Resultado por plataforma, versión/configuración del adaptador, registro y artefactos reproducibles. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-21 | FT03-R21 | Backend reiniciado adquiere exclusión antes de inspeccionar/intervenir y consulta diario sin presumir finalización. | Diario/estado antes y después, IDs correlacionados y evidencias preservadas. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-22 | FT03-R22 | Tras reinicio se reconstruye identidad, inicializa adaptador, adquiere exclusión e inspecciona diario antes de continuar. | Resultado por plataforma, versión/configuración del adaptador, registro y artefactos reproducibles. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-23 | FT03-R23 | La recuperación interrumpida se inspecciona y determina antes de reanudar; no se reinicia a ciegas. | Diario/estado antes y después, IDs correlacionados y evidencias preservadas. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-24 | FT03-R24 | Cada intento queda correlacionado y verifica estado persistido conforme a política explícita. | Diario/estado antes y después, IDs correlacionados y evidencias preservadas. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-25 | FT03-R25 | Evidencias conservan origen, integridad, temporalidad y vínculo; no se reemplazan silenciosamente. | Diario/estado antes y después, IDs correlacionados y evidencias preservadas. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-26 | FT03-R26 | Se puede relacionar ámbito, adquisición, operación, proceso, intento de recuperación y liberación sin confundir IDs. | Diario/estado antes y después, IDs correlacionados y evidencias preservadas. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-27 | FT03-R27 | Se registran los eventos obligatorios definidos y se distingue registro operativo del diario transaccional. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-28 | FT03-R28 | Los registros están protegidos frente a modificación/eliminación no autorizada; retención/rotación se rigen por política explícita pendiente. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-29 | FT03-R29 | Si falla registro obligatorio, no se declara trazabilidad completa ni se publica ignorando controles requeridos. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-30 | FT03-R30 | La secuencia de eventos puede reconstruirse sin depender exclusivamente de reloj local no confiable. | Resultado por plataforma, versión/configuración del adaptador, registro y artefactos reproducibles. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-31 | FT03-R31 | Duplicados se identifican sin borrar eventos legítimos ni alterar historia. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-32 | FT03-R32 | Eventos de procesos distintos se correlacionan sin confundir identidades ni transferir propiedad. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-33 | FT03-R33 | Fallo Backend-adaptador deja resultado indeterminado; solicitud enviada no se toma como adquisición/liberación confirmada. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-34 | FT03-R34 | Reinicializar no libera inadvertidamente ni pierde estado; si estado no determinable, se aplica indeterminación. | Resultado por plataforma, versión/configuración del adaptador, registro y artefactos reproducibles. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-35 | FT03-R35 | Cada adaptador satisface el mismo contrato funcional aprobado; diferencias quedan encapsuladas. | Resultado por plataforma, versión/configuración del adaptador, registro y artefactos reproducibles. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-36 | FT03-R36 | Si adaptador no cumple contrato en plataforma, informa incompatibilidad y no simula ni degrada cumplimiento. | Resultado por plataforma, versión/configuración del adaptador, registro y artefactos reproducibles. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-37 | FT03-R37 | Capacidades obligatorias se verifican en inicialización; ausencia/no verificabilidad deja adaptador no operativo. | Resultado por plataforma, versión/configuración del adaptador, registro y artefactos reproducibles. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-38 | FT03-R38 | Se conserva evidencia reproducible con plataforma, versión de adaptador y contexto de inicialización. | Resultado por plataforma, versión/configuración del adaptador, registro y artefactos reproducibles. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-39 | FT03-R39 | Condición necesaria no verificable produce rechazo comunicado, no continuidad por ausencia de error. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| ACC-40 | FT03-R40 | Rechazo registra ámbito, operación, condición y evidencia disponible, diferenciado de timeout/error/cancelación. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE — NO EJECUTADO |

### 14.1 Cobertura y límites de FT03-ACC

- La matriz cubre individualmente FT03-R01..R40; no introduce reglas nuevas.
- Los parámetros concretos de timeout, reintentos, retención, rotación y formatos de evidencia permanecen pendientes donde corresponda.
- FT03-R17 no autoriza agregar por inferencia un quinto resultado a `acquire(timeout)`; cualquier ampliación requiere decisión identificada y aprobación.
- Un criterio puede estar documentalmente aprobado y continuar NO EJECUTADO; ambos estados deben mantenerse separados.

### 13.1 Registro de aprobación documental

| Elemento | Registro |
|---|---|
| Alcance aprobado | ACC-01 a ACC-40, íntegramente como línea FT03-ACC |
| Fecha | 29/11/2026 |
| Autoridad de aprobación | Usuario / responsable del proyecto |
| Estado | APROBADO DOCUMENTALMENTE |
| Ejecución técnica | NO EJECUTADA / NO ACREDITADA |
| Evidencias de prueba | Pendientes de obtención |
| Efecto sobre otras líneas | Ninguno; FT03-FAL queda aprobada documentalmente y FT03-CMP / FT03-TEST conservan sus estados pendientes |

La aprobación comprende los cuarenta criterios de aceptación funcional y sus formulaciones revisadas durante el intercambio de trabajo. No amplía ni modifica FT-02, FT03-R01..R40, ni las decisiones pendientes identificadas en este documento. En particular, la aprobación de ACC-17 no aprueba la incorporación de un resultado `CANCELLED` a `acquire(timeout)`; esa cuestión contractual permanece pendiente de decisión expresa.

### 13.2 Trazabilidad de las formalizaciones individuales recuperadas

El registro conversacional incorporado como antecedente contiene el desarrollo completo de los criterios ACC-03, ACC-04, ACC-07, ACC-08, ACC-17, ACC-28, ACC-29, ACC-35, ACC-36 y ACC-40, además de las confirmaciones de aprobación de otros criterios. La matriz principal conserva los cuarenta criterios y su trazabilidad. Cuando el detalle individual de nueve campos no está reproducido en el archivo fuente v0.2 ni en el extracto conversacional recuperado, no se reconstruye como cita literal ni se presenta como una nueva decisión: prevalece la aprobación registrada del criterio, y la formalización detallada debe consultarse en el historial de trabajo correspondiente.

## 14. FT03-FAL — Matriz de fallos, consecuencias y recuperación

**Estado:** APROBADA DOCUMENTALMENTE — NO EJECUTADA. Las 20 familias FAL-01..FAL-20 y sus formalizaciones fueron aprobadas expresamente el 29/11/2026. La matriz describe condiciones, indicios, riesgos y respuestas seguras derivadas de reglas aprobadas. No selecciona algoritmo de recuperación ni reemplaza las formalizaciones receptoras de DT-BE-06.

| ID | Condición / fallo | Reglas | Detección o indicio | Consecuencia / riesgo | Respuesta segura requerida | Relación con recuperación | Estado |
|---|---|---|---|---|---|---|---|
| FAL-01 | Inicialización del adaptador falla | R13, R37, R38 | Error de inicialización o capacidad no verificable | Adaptador aparenta estar disponible sin garantías | Marcar no operativo; rechazar operación y registrar motivo | No iniciar recuperación/publicación sin adaptador operativo  | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| FAL-02 | Recurso de exclusión inválido o de ámbito incorrecto | R06, R09, R11, R12 | Validación de identidad, namespace o recurso falla | Bloqueo cruzado, suplantación o ausencia de exclusión | Rechazar adquisición/operación; conservar diagnóstico | Inspección posterior antes de reintentar  | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| FAL-03 | Adquisición devuelve ERROR | R04, R14 | Resultado `ERROR` | Sección crítica ejecutada sin exclusión | No entrar en sección crítica; tratar estado según resultado disponible | Determinar estado antes de nueva operación  | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| FAL-04 | Adquisición vence timeout | R15, R16 | Resultado `TIMEOUT` | Espera indefinida o entrada sin bloqueo | Informar timeout; no entrar; aplicar política acotada de reintentos | No constituye por sí mismo recuperación  | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| FAL-05 | Cancelación durante espera | R17 | Señal de cancelación durante acquire | Confusión con timeout o adquisición completada | Detener espera controladamente; resultado diferenciado pendiente de formalización | Verificar si la adquisición llegó a producirse antes de continuar  | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| FAL-06 | Cancelación después de adquirir | R18 | Cancelación con exclusión mantenida | Pérdida de propiedad o liberación prematura | Completar tratamiento seguro bajo propiedad; liberar solo según resultado protegido | No abandonar estado transaccional pendiente  | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| FAL-07 | Liberación devuelve ERROR | R03, R04 | Resultado `ERROR` | Suposición falsa de liberación o permanencia | Marcar indeterminado; impedir publicación incompatible y acciones que presuman estado | Inspeccionar diario/estado antes de continuar  | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| FAL-08 | Liberación solicitada por no propietario | R01, R19 | Contexto no coincide con propietario | Liberación de bloqueo ajeno | Rechazar; no modificar exclusión del propietario | No corresponde recuperar propiedad por transferencia  | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| FAL-09 | Terminación inesperada del propietario | R20 | Señal de abandono si plataforma la ofrece; cierre inesperado | Operación interrumpida y estado persistido incierto | Nuevo proceso adquiere según semántica y examina diario antes de publicar | Aplicar matriz de recuperación receptora; no equiparar desbloqueo con recuperación  | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| FAL-10 | Reinicio de Backend durante operación | R21 | Arranque con operación/diario previo | Reanudación sobre estado parcial | Adquirir exclusión antes de inspeccionar o intervenir | Consultar diario y determinar resultado  | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| FAL-11 | Reinicio del equipo | R10, R22 | Inicio posterior al reinicio | Identidad perdida o transacción inconclusa | Reconstruir identidad, inicializar, adquirir y revisar diario | No continuar antes de determinar coherencia  | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| FAL-12 | Reinicio durante recuperación | R23 | Diario indica recuperación previa no concluida | Repetición ciega o corrupción adicional | Adquirir exclusión e inspeccionar procedimiento interrumpido | Determinar punto alcanzado antes de reanudar  | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| FAL-13 | Intentos sucesivos de recuperación | R24, R25, R26 | Más de un intento sobre misma operación afectada | Pérdida de historia o repetición no controlada | Identificar cada intento, preservar evidencia y verificar estado persistido | Aplicar política explícita; algoritmo permanece fuera de esta matriz  | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| FAL-14 | Falla el registro obligatorio | R27, R28, R29 | Error de escritura/confirmación del registro | Trazabilidad incompleta | No declarar trazabilidad completa ni publicar ignorando controles requeridos | Preservar información disponible y registrar incidente por mecanismo definido  | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| FAL-15 | Eventos con orden temporal incierto | R30 | Relojes divergentes o marcas temporales no confiables | Reconstrucción errónea de secuencia | No ordenar exclusivamente por reloj local; conservar datos temporales disponibles | Correlacionar con secuencias/IDs si se formalizan  | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| FAL-16 | Eventos duplicados o concurrentes | R31, R32 | Mismo evento aparente o eventos de varios procesos | Borrado de eventos legítimos o asociación incorrecta | Identificar duplicidad sin alterar historia; preservar identidad del proceso | No transferir propiedad por correlación  | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| FAL-17 | Comunicación Backend-adaptador se interrumpe | R33 | Timeout/error de canal o respuesta ausente | Solicitud enviada confundida con resultado ejecutado | Declarar indeterminado; no asumir adquisición ni liberación | Reconciliar estado con adaptador/recurso y diario antes de seguir  | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| FAL-18 | Reinicialización del adaptador | R34 | Reinicio de componente con operación en curso | Liberación accidental o pérdida de estado local | No reinicializar de modo que pierda propiedad; estado incierto se trata como indeterminado | Inspección protegida antes de continuar  | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| FAL-19 | Adaptador incompatible con contrato | R35, R36 | Criterio de contrato no satisfecho | Comportamiento divergente entre plataformas | Informar incompatibilidad; dejar adaptador no operativo | No hay recuperación que convierta incompatibilidad en conformidad  | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| FAL-20 | Capacidad obligatoria no verificable | R37, R38, R39, R40 | Prueba de capacidad ausente/falla/no reproducible | Falsa declaración de disponibilidad | Rechazar operación, registrar condición, plataforma y evidencia disponible | Corregir causa y repetir validación; no asumir éxito por ausencia de error  | APROBADO DOCUMENTALMENTE — NO EJECUTADO |

### 14.1 Registro de aprobación documental de FT03-FAL

| Elemento | Registro |
|---|---|
| Alcance aprobado | FAL-01 a FAL-20, con sus condiciones, detecciones, consecuencias, respuestas seguras y relaciones con recuperación |
| Fecha | 29/11/2026 |
| Autoridad de aprobación | Usuario / responsable del proyecto |
| Estado documental | APROBADO DOCUMENTALMENTE |
| Ejecución técnica | NO EJECUTADA / NO ACREDITADA |
| Evidencias de prueba | Pendientes de obtención |
| Efecto sobre otras líneas | No modifica FT03-ACC, FT03-CMP ni FT03-TEST; no altera FT-01, FT-02 ni FT03-R01..R40 |

La aprobación comprende las veinte familias y las formalizaciones tratadas individualmente durante el intercambio de trabajo. No incorpora nuevos resultados al contrato FT-02, no modifica las reglas FT03-R01..R40 y no selecciona un algoritmo de recuperación. En particular, FAL-05 no agrega `CANCELLED` a `acquire(timeout)`; FAL-09 conserva la diferencia entre `WAIT_ABANDONED` en Windows y la ausencia de señal equivalente en `flock()`; FAL-14 no presume persistencia de un mecanismo alternativo de registro; y FAL-19 no convierte incompatibilidad en conformidad.

### 14.2 Síntesis de las formalizaciones aprobadas

| ID | Formalización aprobada | Límite conservado |
|---|---|---|
| FAL-01 | Si falla la inicialización, el adaptador queda no operativo; se rechaza la operación y se conserva el motivo. | No se define política automática de reintentos ni procedimiento de reinicialización. |
| FAL-02 | Si no puede validarse identidad, namespace o correspondencia del recurso con el ámbito, se rechaza adquisición/operación y se conserva diagnóstico. | No se corrige silenciosamente la identidad ni se sustituye el recurso por uno supuesto equivalente. |
| FAL-03 | Ante `ERROR` de adquisición, no se ingresa en sección crítica; se conserva diagnóstico y se determina el estado antes de un nuevo intento. | `ERROR` no se interpreta como adquisición ni como prueba de que el recurso esté libre. |
| FAL-04 | Ante `TIMEOUT`, se termina la espera sin ingresar en sección crítica y solo se reintenta conforme a política explícita y acotada. | No se fijan valores, cantidad de reintentos ni intervalos; timeout no es recuperación. |
| FAL-05 | La cancelación durante espera se trata controladamente; antes de continuar se determina si la adquisición llegó a concretarse. | No se incorpora `CANCELLED` a los resultados de `acquire(timeout)`. |
| FAL-06 | Tras cancelar luego de adquirir, se conserva la propiedad mientras se completa el tratamiento seguro; se libera solo al alcanzar condición segura y determinable. | No se define procedimiento general de cancelación ni nuevos estados del diario. |
| FAL-07 | Si `release()` devuelve `ERROR`, el estado de exclusión queda indeterminado y se bloquean acciones que presupongan adquisición o liberación confirmada. | No se presume liberación ni permanencia; no se establece segunda liberación automática. |
| FAL-08 | Una solicitud de liberación de un no propietario se rechaza sin modificar el recurso ni el estado del propietario legítimo. | No se transfiere propiedad ni se amplía el contrato de `release()`. |
| FAL-09 | El nuevo proceso adquiere según la semántica de plataforma e inspecciona el diario antes de publicar; la ausencia de señal de abandono no demuestra finalización correcta. | `WAIT_ABANDONED` es específico de Windows; `flock()` no ofrece señal equivalente. |
| FAL-10 | Tras reinicio del Backend, se adquiere exclusión antes de inspeccionar/intervenir; se consulta el diario y se determina el resultado de la operación interrumpida. | No se define el procedimiento completo de arranque ni el algoritmo de recuperación. |
| FAL-11 | Tras reinicio del equipo, se reconstruye identidad, se inicializa el adaptador, se adquiere exclusión y se revisa el diario antes de continuar. | La ausencia de propietario activo no prueba que la transacción concluyera correctamente. |
| FAL-12 | Ante recuperación interrumpida, se adquiere exclusión y se determina el punto alcanzado antes de reanudar. | No se repiten acciones a ciegas ni se define algoritmo de completar/revertir. |
| FAL-13 | Cada intento sucesivo se identifica y vincula con la operación original; antes de otro intento se verifica estado persistido y se preservan evidencias. | No se fijan cantidad máxima, intervalos ni algoritmo. |
| FAL-14 | Si falla un registro obligatorio, no se declara trazabilidad completa ni se publica ignorando controles; se conserva información disponible. | Un mecanismo alternativo tampoco se considera persistido sin confirmación; no se define logging/retención. |
| FAL-15 | Se conservan marcas temporales y procedencia; no se impone orden exclusivamente por relojes locales no confiables. | Se distinguen órdenes confirmados e indeterminados; no se selecciona sincronización de relojes. |
| FAL-16 | Eventos aparentemente duplicados/concurrentes se conservan con identidad de proceso y procedencia; deduplicación requiere criterios verificables. | No se eliminan/fusionan registros ambiguos ni se transfiere propiedad por correlación. |
| FAL-17 | Si se pierde respuesta Backend-adaptador, el resultado queda indeterminado; se reconcilian adaptador, recurso y diario antes de continuar. | La ausencia de respuesta no demuestra que la solicitud no se ejecutó; no se define protocolo/reintento. |
| FAL-18 | La reinicialización no puede provocar pérdida inadvertida de propiedad; si el estado no puede determinarse, se trata como indeterminado y se inspecciona bajo protección confirmada. | No se define reinicialización en caliente ni transferencia automática de propiedad. |
| FAL-19 | Si el adaptador incumple criterios obligatorios FT-02, se registra incompatibilidad y permanece no operativo para operaciones dependientes. | No se simulan resultados ni se declara conformidad parcial como integral. |
| FAL-20 | Si una capacidad obligatoria está ausente, falla o no es reproducible, se rechaza operación y se registra capacidad, plataforma, condición y evidencia. | La ausencia de error no sustituye prueba satisfactoria; debe repetirse validación tras corregir causa. |

### 15.1 Reglas de interpretación de la matriz FT03-FAL

1. La liberación física del mecanismo no implica que la transacción esté recuperada.
2. `WAIT_ABANDONED` es una señal específica de Windows; no se atribuye una señal equivalente a `flock()`.
3. La falta de señal de abandono no prueba finalización correcta.
4. Los resultados indeterminados bloquean la continuación que dependa de exclusión confirmada.
5. La matriz no define completar/revertir, formato del diario, retención general ni algoritmo de recuperación; esas materias conservan sus asignaciones receptoras.

## 15. FT03-CMP — Matriz de compatibilidad Windows 11 / Ubuntu

**Estado:** APROBADA DOCUMENTALMENTE — NO VALIDADA TÉCNICAMENTE. Los 14 criterios CMP-01..CMP-14 fueron aprobados expresamente por el usuario. La aprobación confirma el contenido de diseño y los criterios de equivalencia funcional; no acredita pruebas ni compatibilidad efectiva.

| ID | Capacidad / aspecto | Windows 11 — diseño adoptado | Ubuntu — diseño adoptado | Criterio de equivalencia funcional | Evidencia requerida | Estado técnico |
|---|---|---|---|---|---|---|
| CMP-01 | Primitiva base | Mutex nombrado | `flock()` exclusivo | Ambos deben serializar procesos independientes para el mismo ámbito lógico | Prueba multi-proceso concurrente y registro de adquisición | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-02 | Contrato funcional | Adaptador Windows expone FT-02 | Adaptador Ubuntu expone FT-02 | Mismas operaciones y semántica observable aprobada | Suite contractual común por plataforma | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-03 | Timeout | Espera acotada sobre mutex | Espera acotada implementada sobre mecanismo compatible con flock | Resultado común `TIMEOUT`; detalles API específicos encapsulados | Medición, tolerancia y evidencia de timeout | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-04 | Terminación inesperada | Puede informarse `WAIT_ABANDONED` | Cierre de descriptores libera flock; sin señal equivalente de abandono | No exigir igualdad de señal; ambos deben forzar inspección segura según contexto | Terminación forzada y revisión de diario en ambas plataformas | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-05 | Liberación | Liberación conforme a propiedad del mutex | Liberación conforme al descriptor/lock propietario | No liberar desde contexto ajeno; resultado indeterminado ante error | Pruebas de propietario/no propietario y error de liberación | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-06 | Identidad del ámbito | Nombre estable del mutex, estrategia exacta pendiente | Identidad estable del recurso/archivo de bloqueo, estrategia exacta pendiente | Mismo ámbito lógico converge; ámbitos distintos permanecen aislados | Pruebas de igualdad, separación y reinicio | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-07 | Namespace y permisos | Nombre/namespace y ACL/permisos por precisar | Ruta/archivo y permisos del sistema por precisar | Protección contra interferencia/suplantación equivalente en objetivo | Pruebas de acceso autorizado/no autorizado | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-08 | Reinicio del proceso | Recurso puede señalar abandono al adquirir | Lock se libera al cerrarse descriptor; no indica por sí solo causa | Inspección del diario en ambos; no inferir recuperación desde liberación | Reinicio/terminación con diario en estados relevantes | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-09 | Reinicio del equipo | Reconstrucción del nombre y recurso | Reconstrucción de identidad y recurso | Identidad funcional persistente y recuperación protegida | Prueba de reinicio de equipo o entorno controlado equivalente | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-10 | Reinicialización adaptador | Conservar/consultar propiedad y estado de mutex | Conservar/consultar descriptor y estado de flock | No liberar inadvertidamente ni perder estado; indeterminado si no verificable | Pruebas de reinicialización en ciclo de vida | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-11 | Capacidades al iniciar | Verificar disponibilidad de primitivas y permisos necesarios | Verificar disponibilidad de flock y permisos necesarios | No operativo si capacidad obligatoria no disponible/no verificable | Informe de capacidades por plataforma y versión | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-12 | Tiempo y registros | Fuente temporal y secuenciación por formalizar | Fuente temporal y secuenciación por formalizar | No depender exclusivamente de reloj local no confiable | Pruebas de secuencia, correlación y cambios de reloj | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-13 | Comunicación con Backend | Canal local y errores por formalizar | Canal local y errores por formalizar | Solicitud enviada no prueba resultado; error produce indeterminado | Inyección de fallos de comunicación | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-14 | Rechazo seguro | Mismo contrato de rechazo | Mismo contrato de rechazo | Condición no verificable no habilita operación en ninguna plataforma | Evidencia estructurada de rechazo en ambas | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |

### 15.1 Registro de aprobación documental de FT03-CMP

CMP-01..CMP-14 fueron aprobados documentalmente en su totalidad. La aprobación no modifica FT-01 ni FT-02, no selecciona parámetros técnicos pendientes, no acredita implementación y no constituye evidencia de compatibilidad real. Cada criterio conserva su plataforma, condición y evidencia requerida para una futura validación.

### 15.2 Diferencias que no deben ocultarse

- `WAIT_ABANDONED` no debe convertirse en requisito literal para Ubuntu.
- La liberación automática de `flock()` al cerrarse descriptores no demuestra que la operación protegida haya terminado correctamente.
- Las primitivas son diferentes; la equivalencia se evalúa por contrato funcional y resultados seguros, no por identidad de API.
- La estrategia exacta de identidad del recurso, permisos, namespace, timeout y adaptación de errores continúa pendiente de formalización.

## 16. FT03-TEST — Catálogo de escenarios y evidencias

**Estado:** EN DESARROLLO. TEST-01 APROBADO DOCUMENTALMENTE — NO EJECUTADO; TEST-02..TEST-28 PROPUESTOS PARA REVISIÓN — NO EJECUTADOS. La aprobación de TEST-01 valida únicamente su plan documental, no su ejecución ni conformidad técnica.

| ID | Objetivo | Plataforma | Reglas / criterio | Precondiciones y estímulo | Resultado esperado | Evidencia a conservar | Estado |
|---|---|---|---|---|---|---|---|
| TEST-01 | Exclusión entre dos procesos sobre mismo ámbito | Ambas | R05-R08 / ACC-05..08 / CMP-01..CMP-03 | Dos procesos independientes solicitan simultáneamente mismo ámbito | Solo uno mantiene exclusión a la vez; el segundo espera o vence timeout | IDs de proceso, ámbito, tiempos y resultados | APROBADO DOCUMENTALMENTE — NO EJECUTADO |
| TEST-02 | Independencia de operation_id | Ambas | R07 / ACC-07 | Dos operaciones distintas sobre mismo ámbito | Compiten por la misma exclusión | operation_id, identidad de ámbito y resultados | NO EJECUTADO |
| TEST-03 | Aislamiento de ámbitos distintos | Ambas | R05, R09 / ACC-05,09 | Dos procesos solicitan ámbitos independientes | No se bloquean entre sí por colisión accidental | Identidades y cronología de adquisición | NO EJECUTADO |
| TEST-04 | Liberación por propietario | Ambas | R01, R19 / ACC-01,19 | Proceso A adquiere; proceso B intenta liberar | B no libera recurso de A | Contextos propietarios y resultados de release | NO EJECUTADO |
| TEST-05 | Liberación repetida | Ambas | R19 / ACC-19 | Adquirir y solicitar release repetidamente | Se distingue liberado previamente de nunca adquirido; no afecta a otro propietario | Resultados de cada llamada y estado | NO EJECUTADO |
| TEST-06 | Error de liberación | Ambas | R03-R04 / ACC-03,04 | Provocar condición controlada de error de liberación | Estado indeterminado; no se presume liberación ni permanencia | Error, contexto, estado posterior y diario | NO EJECUTADO |
| TEST-07 | Timeout de adquisición | Ambas | R15-R16 / ACC-15,16 | A mantiene lock; B adquiere con timeout finito | B devuelve TIMEOUT y no entra en sección crítica | Duración, timeout configurado y resultado | NO EJECUTADO |
| TEST-08 | Cancelación durante espera | Ambas | R17 / ACC-17 | B espera lock retenido por A y recibe cancelación | Espera termina controladamente; resultado distinguible; ampliación API pendiente | Señal, tiempos y resultado observado | NO EJECUTADO |
| TEST-09 | Cancelación después de adquirir | Ambas | R18 / ACC-18 | Proceso adquiere y luego recibe cancelación | No pierde propiedad inadvertidamente; operación sigue tratamiento seguro | Secuencia de cancelación y liberación | NO EJECUTADO |
| TEST-10 | Fallo de inicialización | Ambas | R13, R37 / ACC-13,37 | Retirar permiso/capacidad requerida o inducir fallo controlado | Adaptador no operativo; operación rechazada | Diagnóstico de inicialización y capacidades | NO EJECUTADO |
| TEST-11 | Recurso de ámbito inválido | Ambas | R11-R12 / ACC-11,12 | Presentar recurso que no corresponda al ámbito esperado | Validación rechaza operación | Identidad esperada/observada y motivo | NO EJECUTADO |
| TEST-12 | Colisión de identidad | Ambas | R09 / ACC-09 | Simular dos ámbitos con identificador candidato colisionante | Colisión detectada/prevenida; no comparten lock inadvertidamente | Entradas, identidad resultante y rechazo | NO EJECUTADO |
| TEST-13 | Terminación inesperada con mutex abandonado | Windows 11 | R20 / ACC-20 | Proceso propietario termina abruptamente manteniendo mutex; segundo proceso adquiere | Se reconoce resultado de abandono según API y se inspecciona diario antes de publicar | Código/resultado WAIT_ABANDONED, diario y trazas | NO EJECUTADO |
| TEST-14 | Terminación inesperada con flock | Ubuntu | R20 / ACC-20 | Proceso propietario termina abruptamente con descriptor abierto; segundo proceso solicita lock | Lock puede liberarse al cerrar descriptor; no se infiere causa/recuperación; se inspecciona diario | PID, descriptor, resultado adquisición y diario | NO EJECUTADO |
| TEST-15 | Reinicio de Backend con operación pendiente | Ambas | R21 / ACC-21 | Dejar estado transaccional no terminal y reiniciar Backend | Adquiere exclusión antes de inspección; no presume finalización | Estado diario antes/después y secuencia de arranque | NO EJECUTADO |
| TEST-16 | Reinicio de equipo | Ambas | R10, R22 / ACC-10,22 | Preparar estado previo y reiniciar entorno | Reconstruye identidad, inicializa, adquiere e inspecciona diario | Identidad pre/post, diario y registros | NO EJECUTADO |
| TEST-17 | Reinicio durante recuperación | Ambas | R23 / ACC-23 | Interrumpir procedimiento de recuperación en punto controlado y reiniciar | Determina estado alcanzado antes de reanudar; no reinicia a ciegas | Diario, checkpoint y trazas de reanudación | NO EJECUTADO |
| TEST-18 | Recuperaciones sucesivas | Ambas | R24-R26 / ACC-24..26 | Ejecutar más de un intento autorizado sobre misma operación afectada | Cada intento se identifica, correlaciona y verifica estado persistido | IDs de intentos, diario y evidencias preservadas | NO EJECUTADO |
| TEST-19 | Fallo de registro obligatorio | Ambas | R27-R29 / ACC-27..29 | Inducir fallo controlado del sistema de registro | No se declara trazabilidad completa ni se publica ignorando control requerido | Error de registro y decisión operativa | NO EJECUTADO |
| TEST-20 | Orden temporal con relojes divergentes | Ambas | R30 / ACC-30 | Simular desfase/cambio de reloj entre procesos | Secuencia reconstruible sin depender exclusivamente de reloj local | Marcas temporales, secuencias y correlación | NO EJECUTADO |
| TEST-21 | Eventos duplicados | Ambas | R31 / ACC-31 | Reproducir mismo evento aparente y eventos legítimos repetidos | Duplicados identificables sin borrar historia legítima | IDs/eventos originales y clasificación | NO EJECUTADO |
| TEST-22 | Correlación entre procesos | Ambas | R26, R32 / ACC-26,32 | Ejecutar adquisición/recuperación/liberación con varios procesos | Eventos correlacionados sin transferencia de propiedad | IDs de proceso, operación, ámbito y recuperación | NO EJECUTADO |
| TEST-23 | Fallo de comunicación Backend-adaptador | Ambas | R33 / ACC-33 | Interrumpir comunicación en solicitud de acquire/release | Resultado indeterminado; solicitud enviada no se toma como éxito | Logs de ambos extremos y estado reconciliado | NO EJECUTADO |
| TEST-24 | Reinicialización del adaptador | Ambas | R34 / ACC-34 | Solicitar reinicialización con y sin exclusión mantenida | No libera inadvertidamente; si no determina estado, rechaza continuación | Estado antes/después y registros | NO EJECUTADO |
| TEST-25 | Contrato común en ambas plataformas | Ambas | R35-R36 / ACC-35,36 | Ejecutar suite contractual equivalente en Windows y Ubuntu | Resultados funcionales compatibles; incompatibilidad explícita si falla | Resultados completos por plataforma y versión | NO EJECUTADO |
| TEST-26 | Capacidad obligatoria no disponible | Ambas | R37-R40 / ACC-37..40 | Deshabilitar o impedir verificar capacidad necesaria | Adaptador no operativo; rechazo documentado | Informe de capacidades y evento de rechazo | NO EJECUTADO |
| TEST-27 | Evidencia reproducible de capacidades | Ambas | R38 / ACC-38 | Inicializar adaptador en entorno identificado | Evidencia identifica plataforma, versión y contexto | Informe íntegro, hash/identificador y configuración | NO EJECUTADO |
| TEST-28 | Rechazo seguro por condición no verificable | Ambas | R39-R40 / ACC-39,40 | Introducir condición necesaria desconocida/no verificable | Operación rechazada y diferenciada de timeout/error/cancelación | Ámbito, operación, condición y motivo | NO EJECUTADO |

### 16.1 FT03-TEST-01 — Exclusión entre dos procesos sobre un mismo ámbito

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar, en cada plataforma por separado, que dos procesos independientes que solicitan la exclusión sobre el mismo ámbito lógico no puedan mantenerla simultáneamente.

**Plataformas y mecanismos**

- Windows 11: adaptador basado en Mutex nombrado.
- Ubuntu: adaptador basado en `flock()` exclusivo.
- La prueba debe ejecutarse de forma independiente en cada plataforma; no se presume equivalencia técnica por compartir el mismo objetivo funcional.

**Reglas y criterios relacionados**

- FT03-R05..R08.
- ACC-05..ACC-08.
- CMP-01..CMP-03.

**Precondiciones**

1. Existen dos procesos independientes, identificados como A y B, con contextos de proceso diferenciables.
2. Ambos utilizan exactamente el mismo ámbito lógico y la misma configuración del adaptador correspondiente.
3. El mecanismo de exclusión está inicializado y sus capacidades requeridas han sido verificadas para el entorno de prueba.
4. Se dispone de registro temporal y de resultados de adquisición/liberación de ambos procesos.
5. Existe un mecanismo de coordinación del estímulo que permita solicitar la adquisición de ambos procesos de forma concurrente o prácticamente simultánea, sin introducir una transferencia de propiedad.

**Procedimiento**

1. Iniciar los procesos A y B y registrar sus identificadores y el ámbito lógico solicitado.
2. Coordinar ambos procesos para que soliciten `acquire(timeout)` sobre el mismo ámbito con una ventana temporal concurrente.
3. Registrar cuál de los procesos obtiene la exclusión y el resultado devuelto por `acquire(timeout)`.
4. Mantener la exclusión en el proceso propietario durante un intervalo controlado, mientras el otro proceso permanece esperando o concluye por timeout.
5. Verificar que el proceso no propietario no ingresa en la sección crítica ni registra una adquisición exitosa mientras el primero mantiene la exclusión.
6. Solicitar `release()` desde el contexto propietario y registrar el resultado.
7. Si la solicitud del segundo proceso continúa vigente y su timeout no venció, verificar que puede adquirir la exclusión después de la liberación; si el timeout venció, verificar el resultado `TIMEOUT` y no exigir una adquisición posterior.
8. Repetir la prueba variando el orden de inicio y el proceso que obtiene inicialmente la exclusión.
9. Repetir el procedimiento completo de forma independiente en Windows 11 y Ubuntu.

**Resultado esperado**

- En ningún momento ambos procesos mantienen simultáneamente la exclusión del mismo ámbito.
- El segundo proceso no ingresa en la sección crítica mientras el primero conserva la exclusión.
- Tras una liberación confirmada, el segundo proceso puede adquirirla únicamente si su espera continúa vigente y no venció su timeout.
- Si vence el timeout, `acquire(timeout)` devuelve `TIMEOUT` y el proceso no ingresa en la sección crítica.
- Los resultados observados son compatibles con el contrato FT-02 y no requieren introducir resultados nuevos.
- La secuencia registrada permite reconstruir el orden de solicitud, adquisición, espera, liberación y eventual adquisición posterior.

**Evidencia requerida**

- Plataforma, versión del sistema operativo y versión/identificación del adaptador probado.
- Identificadores de proceso A y B y sus contextos de propietario disponibles.
- Identidad del ámbito lógico utilizado.
- Marcas temporales y secuencia de eventos de solicitud, adquisición, espera, liberación y resultado final.
- Valores de timeout configurados y resultados exactos de `acquire(timeout)` y `release()`.
- Evidencia que permita verificar la ausencia de solapamiento de períodos de propiedad.
- Registros originales y configuración necesaria para reproducir el escenario.

**Límites de cobertura**

Este escenario no acredita equidad, prioridad ni orden de atención entre procesos; tampoco sustituye TEST-03 (aislamiento de ámbitos distintos), TEST-07 (timeout), TEST-13/14 (terminación inesperada), ni las pruebas de error de liberación. No valida por sí solo la estrategia concreta de identidad del recurso, permisos o namespace.

La ejecución de TEST-01 debe registrarse posteriormente con uno de los estados definidos en §16.2 y con evidencia revisable. La aprobación documental aquí registrada no cambia su estado de ejecución: permanece NO EJECUTADO.

### 16.2 Estados de ejecución

| Estado | Significado | Condición de uso |
|---|---|---|
| NO EJECUTADO | No existe ejecución acreditada | Estado inicial de los escenarios no ejecutados; la aprobación documental no modifica el estado de ejecución |
| EJECUTADO CONFORME | Ejecución completada con resultado esperado | Requiere evidencia revisable y entorno identificado |
| EJECUTADO NO CONFORME | Ejecución completada con desviación | Requiere registrar resultado observado y hallazgo |
| BLOQUEADO | No pudo ejecutarse por dependencia o condición | Registrar causa, plataforma y dependencia |

Ningún escenario de la matriz se considera ejecutado por el hecho de haber sido definido.

## 17. Estado de las matrices en FT-03 v0.6

| Línea | Cobertura incorporada | Estado | Qué falta para cierre documental |
|---|---|---|---|
| FT03-ACC | 40 criterios ACC-01..ACC-40, trazados a FT03-R01..R40 | APROBADA DOCUMENTALMENTE — NO EJECUTADA | La aprobación documental está registrada; resta implementar y ejecutar las verificaciones y conservar evidencias |
| FT03-FAL | 20 familias FAL-01..FAL-20, formalizaciones y respuestas seguras | APROBADA DOCUMENTALMENTE — NO EJECUTADA | Validar técnicamente, definir escenarios/evidencias y completar formalizaciones receptoras que correspondan; no seleccionar algoritmo de recuperación aquí |
| FT03-CMP | 14 aspectos comparativos Windows 11 / Ubuntu | APROBADA DOCUMENTALMENTE — NO VALIDADA TÉCNICAMENTE | Validar técnicamente cada capacidad en ambas plataformas y conservar evidencia |
| FT03-TEST | 28 escenarios; TEST-01 aprobado y TEST-02..TEST-28 pendientes | TEST-01 APROBADO DOCUMENTALMENTE — NO EJECUTADO; RESTO EN REVISIÓN | Formalizar y aprobar TEST-02..TEST-28; luego ejecutar con evidencia |

FT03-ACC, FT03-FAL y FT03-CMP cuentan con aprobación documental. En FT03-TEST, únicamente TEST-01 está aprobado documentalmente; TEST-02..TEST-28 continúan en revisión. Ninguna de estas aprobaciones acredita ejecución o validación técnica. La auditoría cruzada integral y la validación técnica de las matrices aprobadas permanecen pendientes.

## 18. Relación con los documentos receptores

| Documento | Relación con FT-03 | Tratamiento previsto |
|---|---|---|
| DT-BE-04 | Documento receptor principal del mecanismo de exclusión asociado a la publicación de configuración | Evaluar incorporación de formalizaciones aprobadas en una revisión posterior; no modificar v0.2 durante este trabajo |
| DT-BE-06 | Receptor de formalizaciones de recuperación general y aspectos de trazabilidad que le correspondan | Transferir únicamente contenidos dentro de su responsabilidad y con trazabilidad |
| DT-BE-07 | Receptor de escenarios y pruebas técnicas | Incorporar escenarios y evidencias cuando estén formalizados y aprobados |
| DT-BE integral | Documento rector del diseño integral del Backend | Actualizar solo después de aprobar los documentos receptores y preparar una revisión acumulativa |

---

**Fin de FT-03 v0.6 — FT03-ACC, FT03-FAL y FT03-CMP aprobadas documentalmente; TEST-01 aprobado documentalmente; TEST-02..TEST-28 en revisión. No se acredita ejecución ni validación técnica.**
