# GIAR-ORION

# BE-PEND-003-G1 — Protocolo de Streaming Agente → Backend
## Especificación integrada G1 + Grupo B (G2)

**Código:** BE-PEND-003-G1  
**Versión del documento:** 0.7  
**Fecha:** 17/11/2026  
**Documento de origen:** BE-PEND-003-G1 v0.5, integrado en DT-BE v1.4, §11.29.  
**Documento maestro relacionado:** DT-BE — Diseño Técnico Integral del Backend, v1.4.  
**Ámbito:** FE-03.1 — Backend de la interfaz principal.  
**Estado:** PROPUESTA DE AMPLIACIÓN CUANTITATIVA — PENDIENTE DE REVISIÓN Y APROBACIÓN.  
**Naturaleza:** documento técnico de trabajo; no acredita implementación ni ejecución de pruebas.

> **Control documental y prevalencia:** este documento recupera íntegramente el desarrollo G1 incorporado en DT-BE v1.4, §11.29, y agrega una propuesta cuantitativa integrada para G2. La reproducción de G1 conserva sus decisiones, estados, pendientes, ejemplos y plan de 48 pruebas. El nuevo contenido G2 es PROPUESTA y no modifica por sí mismo las decisiones aprobadas en DT-BE. Hasta que se apruebe y consolide formalmente, DT-BE v1.4 continúa siendo la referencia maestra. La futura consolidación deberá actualizar DT-BE en una única versión, evitando mantener dos fuentes normativas divergentes.

## Control de versiones

| Versión | Fecha | Descripción | Estado |
|---|---|---|---|
| 0.5 | 17/11/2026 | Versión de origen. Protocolo G1 con framing NDJSON, contrato de evento y ACK, endpoint G1-EP-001, control de flujo, desconexiones, recuperación, seguridad, decisiones, pendientes y plan de 48 pruebas. | Integrado en DT-BE v1.4 |
| 0.6 | 17/11/2026 | Recupera el contenido G1 de DT-BE v1.4 §11.29 y agrega la propuesta cuantitativa integrada G2-01 a G2-05: timeouts, reintentos, backoff/jitter, Circuit Breaker, límites de capacidad, parámetros G1, relaciones entre políticas y plan de validación. No convierte propuestas en decisiones aprobadas ni pruebas planificadas en ejecutadas. | PROPUESTA — PENDIENTE DE APROBACIÓN |
| 0.7 | 17/11/2026 | Cierra la búsqueda de fuentes TMO/RET/CB conforme al universo documental confirmado; elimina la dependencia de un cotejo con reglas individuales inexistentes; audita G2 contra PT01-DEC-024, INT-001 e INT-002; resuelve inconsistencias de Retry-After, jerarquía de timeouts, Circuit Breaker, admisión conjunta, límites de buffers y coherencia de tamaños; mantiene G2 como propuesta no aprobada y preserva íntegramente G1. | PROPUESTA — PENDIENTE DE APROBACIÓN |

## Convenciones de estado

- **APROBADA:** decisión aceptada expresamente dentro del alcance indicado.
- **PROPUESTA:** recomendación técnica que requiere aprobación.
- **PENDIENTE:** definición o decisión todavía no resuelta.
- **PLANIFICADA / NO EJECUTADA:** prueba definida sin evidencia de ejecución.
- **RESUELTO EN DISEÑO DOCUMENTAL:** especificación documental cerrada dentro del alcance declarado; no acredita implementación.
- **NO IMPLEMENTADO / NO PROBADO:** no se debe inferir existencia ni conformidad sin evidencia.

## Índice

1. Control documental y alcance.
2. Restricciones y decisiones G1 que se preservan.
3. Modelo integrado G2.
4. Matriz cuantitativa propuesta (incluye auditoría de consistencia).
5. Reglas de interacción y consistencia.
6. Perfiles y jerarquía de configuración.
7. Escenarios de comportamiento.
8. Riesgos, supuestos y límites de la propuesta.
9. Plan de validación integrado.
10. Registro de decisiones propuestas y pendientes.
11. Protocolo G1 v0.5 reproducido desde DT-BE v1.4 §11.29.

---

## 1. Alcance de esta versión

Este documento reúne dos capas:

- **G1:** protocolo de Streaming Agente → Backend, cuyo contenido de origen v0.5 fue incorporado íntegramente en DT-BE v1.4, §11.29.
- **G2:** parametrización cuantitativa integrada de timeouts, reintentos, backoff/jitter, Circuit Breaker y límites operativos, incluyendo los parámetros de control de flujo de G1.

El objetivo es disponer de una especificación técnica coherente para revisar y aprobar como conjunto. El criterio de aislamiento del Circuit Breaker por `agent_id + dependency_id` se conserva como criterio arquitectónico aprobado, dentro de su alcance. Los valores numéricos, umbrales, algoritmos, temporizaciones y políticas operativas que siguen son propuestas, no decisiones aprobadas.

### 1.1 Fuentes normativas y límites de evidencia

La propuesta se apoya en DT-BE v1.4 y, en particular, en:

- PT01-DEC-003: modalidades síncrona y asíncrona.
- PT01-DEC-010: cancelación cooperativa.
- PT01-DEC-011 y A4: idempotencia.
- PT01-DEC-024: familias conceptuales de timeout, reintentos y Circuit Breaker.
- PT01-DEC-025: coordinación con concurrencia, capacidad y carga.
- INT-001: identidad de operación, idempotencia y tratamiento de resultados indeterminados.
- INT-002: estados y reglas del Circuit Breaker.
- INT-003: orden, secuencias y recuperación de eventos.
- G1-D28 y G1-D30 a G1-D34: criterios aprobados del protocolo de streaming.
- R06: catálogo de errores HTTP y `reason_code`, incluyendo las excepciones documentadas para G1-EP-001.
- R08-09 / DT-BE-07: trazabilidad del plan de pruebas G1.

**Cierre de búsqueda documental:** se da por cerrada la búsqueda de fuentes originales. En el conjunto documental existente no hay reglas individuales documentadas TMO-R*, RET-R* ni CB-R*, ni documentos independientes que las contengan. Las familias TMO-*, RET-* y CB-* aparecen como referencias conceptuales en DT-BE v1.4; no se les atribuye contenido individual inexistente ni se crean reglas retrospectivas.

**Restricciones normativas aplicables:**
- PT01-DEC-024 aprueba el nivel conceptual de timeout/retry y los estados `CLOSED`, `OPEN`, `HALF_OPEN`, junto con la existencia de configuración y eventos asociados. No aprueba parámetros, algoritmos ni políticas operativas concretas.
- INT-001-DEC-001 a INT-001-DEC-005 preservan identidad de operación e idempotencia, prohíben el reintento automático de `UNKNOWN` y de operaciones no idempotentes sin evidencia, y no permiten prometer exactly-once.
- INT-002-R01 a R10 regulan el alcance de OPEN/HALF_OPEN, operaciones ya aceptadas, consultas, health checks, reconciliación, aislamiento y auditoría.

La revisión G2 se realiza contra estas restricciones y contra las decisiones G1 expresamente aprobadas. Los parámetros cuantitativos continúan siendo PROPUESTAS hasta aceptación expresa.

---

## 2. Restricciones y decisiones G1 que se preservan

1. HTTP Streaming + NDJSON (`application/x-ndjson`) para Agente → Backend.
2. Lotes acotados y sucesivos; confirmación por lotes.
3. Persistencia previa al ACK.
4. Recuperación mediante consulta de estado y retransmisión de eventos pendientes; nunca implica volver a ejecutar la operación original.
5. SSE exclusivamente Backend → Frontend.
6. No se incorpora un segundo Message Broker.
7. Streaming opcional para los agentes.
8. Se preservan A2, A3, A4, INT-001, INT-002, INT-003 y los controles R03, R04 y R05.
9. `127.0.0.1` no equivale por sí solo a autenticación ni autorización.
10. La atomicidad de procesamiento/persistencia es individual por evento; la aceptación puede ser parcial por lote.
11. La persistencia de un terminal no equivale al cierre confirmado del flujo.
12. Las correcciones son eventos nuevos, con `event_id` y secuencia nuevos; nunca se reutilizan secuencias rechazadas.
13. `application/x-ndjson` se admite como excepción específica para G1-EP-001; no modifica el formato general `application/json` de los demás contratos HTTP.
14. Un Circuit Breaker se aísla por dependencia dentro de cada agente cuando esas dependencias puedan fallar independientemente. Esta regla arquitectónica está APROBADA; su parametrización continúa como propuesta G2.
15. `UNKNOWN` no se reintenta automáticamente; exige consulta/reconciliación conforme a INT-001/A4.
16. Un Circuit Breaker en OPEN bloquea nuevas ejecuciones según INT-002, pero no cancela operaciones ya aceptadas ni impide automáticamente las consultas de estado/reconciliación permitidas por el contrato.

---

## 3. Modelo integrado G2

### 3.1 Componentes lógicos

| Componente lógico | Responsabilidad |
|---|---|
| Timeout / Deadline Manager | Calcular y propagar presupuestos temporales, sin reiniciar el deadline global en cada etapa. |
| Retry Manager | Clasificar fallos, determinar elegibilidad y administrar el presupuesto de intentos. |
| Backoff Controller | Calcular demoras entre intentos y aplicar jitter. |
| Circuit Breaker Manager | Controlar admisión y recuperación por dependencia. |
| Capacity / Admission Controller | Aplicar límites de concurrencia, colas, lotes, streams y memoria pendiente. |
| G1 Stream Handler | Procesar lotes NDJSON, validar, persistir antes del ACK y mantener la semántica de secuencias. |

La separación es lógica y no obliga a crear procesos o paquetes independientes.

### 3.2 Principios de coordinación

- Todo intento pertenece a una misma operación lógica y conserva `operation_id`, `request_id`, `correlation_id`, `agent_id` e identidad de idempotencia que corresponda.
- El deadline global se propaga a todas las etapas.
- Los reintentos consumen el presupuesto temporal de la operación.
- Los reintentos no deben superar un Circuit Breaker OPEN.
- Los fallos contabilizados por un Circuit Breaker se clasifican por dependencia y agente.
- Los límites de capacidad se aplican antes de admitir trabajo nuevo.
- El backpressure no cancela automáticamente una operación ni descarta eventos pendientes.
- La retransmisión de un lote G1 no equivale a reejecutar la operación del agente.
- Un ACK positivo de G1 sólo puede emitirse después de la persistencia acreditada del evento correspondiente.
- Los valores específicos del agente/dependencia pueden reducir los límites globales, pero nunca ampliarlos.

---

## 4. Matriz cuantitativa propuesta

### 4.1 Timeouts y deadlines

Los valores son una línea base inicial para un Backend local con agentes locales o servicios de baja latencia. No son resultados medidos ni valores aprobados.

| Parámetro | Propuesta inicial | Rango configurable propuesto | Ámbito | Justificación / condición |
|---|---:|---:|---|---|
| `connect_timeout` | 2 s | 0,5–5 s | Conexión a dependencia | Evita bloqueos prolongados al abrir una conexión local. Para conexión local se espera latencia baja. |
| `request_timeout` | 15 s | 2–60 s | Intento HTTP/adapter | Presupuesto de una llamada individual, nunca sustituye al deadline global. |
| `queue_timeout` | 30 s | 1–120 s | Espera en cola | Limita acumulación de trabajo obsoleto; configurable por prioridad y agente. |
| `sync_response_timeout` | 30 s | 2–120 s | Solicitud síncrona | Limita cuánto espera el cliente HTTP. Si la operación continúa, debe poder consultarse por `operation_id`; no implica cancelar la operación. |
| `operation_deadline_default` | 900 s | 30–3600 s | Operación asíncrona estándar | Valor inicial para operaciones de agente de duración variable. Debe poder sobrescribirse mediante perfil de capacidad. |
| `execution_timeout_default` | 600 s | 30–3600 s | Ejecución del agente | Subpresupuesto de la operación; el agente puede declarar un límite específico menor o mayor dentro del máximo autorizado. |
| `retry_budget` | 15 s | 0–30 s | Reintentos | Tiempo acumulado máximo dedicado a reintentos; siempre subordinado al deadline restante. |
| `ack_timeout` | 5 s | 1–15 s | ACK de lote G1 | Permite respuesta local de validación y persistencia; si vence, se consulta/reconcilia antes de retransmitir. |
| `stream_idle_timeout` | 60 s | 15–180 s | Inactividad de flujo G1 | Cierra recursos de transporte inactivos; no cancela la operación ni elimina eventos pendientes. |
| `health_check_timeout` | 3 s | 1–10 s | Comprobación de salud | Distingue falta de respuesta de indisponibilidad confirmada; se combina con umbral y ventana de CB. |
| `dependency_call_deadline` | 10 s | 1–60 s | Dependencia individual | Presupuesto total de una invocación a una dependencia, limitado por el deadline global. |

**Reglas de jerarquía temporal propuestas:**
- `operation_deadline` es el límite absoluto de la operación y nunca se reinicia.
- `dependency_call_deadline` es el presupuesto total de una invocación a una dependencia.
- `request_timeout` limita una solicitud HTTP individual dentro de esa invocación; no se suma a `dependency_call_deadline`.
- `connect_timeout` limita únicamente la fase de establecimiento de conexión y está contenido dentro de `request_timeout`.
- El timeout efectivo de cada fase es el menor entre su límite configurado y el tiempo restante del presupuesto superior aplicable.
- `sync_response_timeout` limita cuánto espera el cliente por la respuesta síncrona; no cancela por sí mismo una operación aceptada ni determina su deadline.

La expiración de cualquier timeout no prueba que el agente no haya ejecutado la operación.

### 4.2 Reintentos

| Parámetro | Propuesta inicial | Rango configurable propuesto | Ámbito | Justificación / condición |
|---|---:|---:|---|---|
| `max_attempts` | 3 intentos totales | 1–4 | Dependencia/operación | Incluye el intento inicial; por defecto permite como máximo dos reintentos. |
| `max_retries` | 2 | 0–3 | Dependencia/operación | Nombre alternativo de configuración; no debe coexistir ambiguamente con `max_attempts`. Se recomienda usar `max_attempts` como nombre canónico. |
| `retry_budget` | 15 s | 0–30 s | Operación | Limita el tiempo total invertido en reintentos. |
| `retry_after_max` | 10 s | 0–30 s | Respuestas HTTP 429/503 con Retry-After | Umbral máximo de espera aceptable para decidir si se abandona el reintento; nunca autoriza acortar el mínimo indicado por el servidor. |
| `retry_on_connect_error` | true | true/false | Transporte | Sólo si no existe evidencia de aceptación de la operación. |
| `retry_on_read_timeout` | false por defecto | true/false por contrato | Respuesta incierta | No repetir una ejecución potencialmente aceptada sin idempotencia/reconciliación. |
| `retry_on_5xx` | condicionado | política por error | Dependencia | Un 5xx no demuestra que no hubo efectos; requiere idempotencia y clasificación R06. |
| `retry_on_429` | true, condicionado | true/false | Capacidad/limitación | Respetar `Retry-After`, backoff y deadline. |
| `retry_on_unknown` | false | No configurable a true | Operación | Restricción de INT-001: requiere reconciliación; no reintento automático. |

**Regla de seguridad:** `UNKNOWN` no es un error transitorio reintentable. Si el resultado es indeterminado, se conserva `UNKNOWN` y se consulta evidencia. Sólo puede repetirse una solicitud cuando se acredita que no fue aceptada o cuando el contrato de idempotencia permite reenvío equivalente sin iniciar una segunda ejecución.

### 4.3 Backoff y jitter

| Parámetro | Propuesta inicial | Rango configurable propuesto | Regla |
|---|---:|---:|---|
| `backoff_algorithm` | Exponencial | Exponencial / fijo | Exponencial como predeterminado. |
| `initial_delay` | 500 ms | 100–2000 ms | Demora antes del primer reintento. |
| `multiplier` | 2 | 1,5–3 | Factor de crecimiento. |
| `max_delay` | 4 s | 1–10 s | Tope de demora calculada. |
| `jitter_mode` | Full Jitter | Full / Equal / None | Full Jitter como propuesta para desincronizar reintentos concurrentes. |
| `jitter_cap` | 100 % del backoff calculado | 0–100 % | En Full Jitter, demora aleatoria uniforme entre 0 y el backoff calculado. |
| `max_retry_elapsed` | 15 s | 0–30 s | No exceder `retry_budget` ni el deadline restante. |

Fórmula base:

`backoff_n = min(max_delay, initial_delay × multiplier^(n-1))`

Con Full Jitter:

`delay_n = random(0, backoff_n)`

La demora efectiva se calcula respetando estas reglas:
- El backoff con jitter determina la demora local propuesta.
- Si existe `Retry-After`, éste es un **mínimo obligatorio** de espera para el reintento correspondiente; la demora efectiva será como mínimo ese valor.
- `max_delay` limita el backoff local, pero no permite reducir `Retry-After`.
- Si `Retry-After` supera `retry_after_max`, el presupuesto de reintentos restante o el deadline restante, se abandona el reintento automático; no se acorta la espera para forzar otro intento.
- Si no existe `Retry-After`, la demora queda limitada por `max_delay`, `retry_budget` restante y deadline restante.
- Antes de reintentar se vuelve a comprobar elegibilidad, idempotencia, estado del circuito y capacidad.

### 4.4 Circuit Breaker

El Circuit Breaker se instancia por combinación `agent_id + dependency_id`, no como un único circuito global del agente cuando existan dependencias independientes.

| Parámetro | Propuesta inicial | Rango configurable propuesto | Regla |
|---|---:|---:|---|
| `failure_window` | 30 s | 10–120 s | Ventana móvil de observación. |
| `minimum_calls` | 10 | 5–30 | No abrir por tasa porcentual con muestra insuficiente. |
| `failure_threshold` | 50 % | 30–80 % | Porcentaje de fallos elegibles en la ventana. |
| `consecutive_failure_threshold` | 5 | 3–10 | Disparador alternativo independiente del porcentaje, útil también con bajo volumen. |
| `open_duration` | 15 s | 5–120 s | Tiempo inicial en OPEN. |
| `half_open_max_calls` | 2 | 1–5 | Máximo de pruebas simultáneas. |
| `half_open_success_threshold` | 3 éxitos consecutivos | 1–5 | Criterio propuesto para volver a CLOSED. |
| `half_open_failure_threshold` | 1 fallo | 1–2 | Un fallo vuelve a OPEN en la propuesta inicial. |
| `open_duration_multiplier` | 2 | 1–3 | Multiplicador de la duración OPEN tras cada reapertura consecutiva. |
| `open_duration_max` | 120 s | 30–600 s | Tope de la duración progresiva de OPEN. |
| `success_reset_window` | 60 s | 15–300 s | Tiempo continuo en CLOSED sin fallos elegibles tras el cual se reinicia el contador de reaperturas. |

**Reglas de evaluación y transición propuestas:**
- El umbral porcentual se evalúa únicamente cuando la ventana contiene al menos `minimum_calls` llamadas elegibles.
- El umbral de fallos consecutivos es un disparador alternativo independiente: si se alcanza, puede abrir el circuito aunque no se haya alcanzado `minimum_calls`.
- Basta con que se active cualquiera de los dos disparadores para pasar de CLOSED a OPEN.
- Las llamadas no elegibles no incrementan ni el numerador ni el denominador de la tasa de fallos.
- En HALF_OPEN sólo se admiten las sondas controladas permitidas por el contrato; no se admiten nuevas ejecuciones ordinarias.
- El circuito vuelve a CLOSED sólo al alcanzar `half_open_success_threshold` éxitos consecutivos de sondas. Cualquier fallo elegible durante HALF_OPEN vuelve a OPEN.
- La duración de OPEN se calcula como `min(open_duration × open_duration_multiplier^reopen_count, open_duration_max)`, donde `reopen_count` aumenta en cada reapertura consecutiva y vuelve a cero después de permanecer en CLOSED durante `success_reset_window` sin fallos elegibles.
- Al vencer la duración OPEN, el circuito pasa a HALF_OPEN; el vencimiento por sí solo no lo cierra.

**Fallos elegibles para CB:**
- conexión rechazada o inaccesible;
- timeout atribuible a la dependencia;
- fallo de transporte;
- respuestas 5xx clasificadas como indisponibilidad de la dependencia;
- fallo de health check cuando se confirma según la política.

**No contabilizar por defecto:**
- errores de validación del usuario;
- errores funcionales de negocio;
- autorización denegada;
- operación cancelada por el usuario;
- `UNKNOWN` como resultado de operación sin atribución demostrada a la dependencia;
- rechazo por límite de capacidad propio del Backend, salvo que se diseñe un circuito separado de admisión local.

Las llamadas de prueba HALF_OPEN deben ser seguras, acotadas y no destructivas. Una operación de usuario no se convierte automáticamente en sonda de recuperación.

### 4.5 Capacidad general del Backend

Los valores siguientes son límites iniciales conservadores de configuración, no capacidades medidas. Deben reducirse si la memoria, CPU, almacenamiento o el agente lo requieren.

| Parámetro | Propuesta inicial | Rango configurable propuesto | Ámbito / regla |
|---|---:|---:|---|
| `max_concurrent_operations_global` | 16 | 4–64 | Operaciones activas en Backend. |
| `max_concurrent_operations_per_agent` | 4 | 1–16 | Nunca superar capacidad declarada por el agente. |
| `max_pending_operations_global` | 500 | 50–2000 | Cola total; al alcanzar el límite, rechazar nuevas admisiones con error R06 aplicable. |
| `max_pending_operations_per_agent` | 100 | 10–500 | Aislamiento de cola por agente. |
| `max_concurrent_dependency_calls` | 8 | 1–32 | Por dependencia; debe respetar el pool real de conexiones. |
| `max_request_body_bytes` | 2 MiB | 256 KiB–8 MiB | Sólo endpoints que admitan payloads ordinarios; G1 usa sus límites específicos. |
| `admission_queue_high_watermark` | 80 % | 70–90 % | Activa señal de presión. |
| `admission_queue_low_watermark` | 60 % | 40–70 % | Reanuda admisión gradual; siempre menor que high watermark. |
| `max_retry_concurrency_per_dependency` | 2 | 1–8 | Evita que los reintentos compitan con tráfico normal. |
| `max_half_open_probes_per_dependency` | 2 | 1–5 | Coordinado con `half_open_max_calls`. |

### 4.6 Parámetros G1 — Streaming Agente → Backend

Los criterios de medición de G1-D28 y G1-D32 se preservan. Los valores numéricos de esta tabla son propuestas G2.

| Parámetro | Propuesta inicial | Rango configurable propuesto | Unidad / medición | Regla de coherencia |
|---|---:|---:|---|---|
| `max_batch_events` | 100 | 10–500 | Registros físicos NDJSON | Incluye vacíos, malformados y no identificables conforme a G1-D32. |
| `max_batch_bytes` | 1 MiB (1.048.576 bytes) | 1–4 MiB | Bytes UTF-8 del cuerpo NDJSON completo, incluidos LF/CRLF | Debe ser como mínimo `max_event_bytes` más el terminador NDJSON aplicable. |
| `max_event_bytes` | 256 KiB (262.144 bytes) | 32–512 KiB | Bytes UTF-8 del objeto JSON serializado, sin terminador | Debe ser menor que `max_batch_bytes`. |
| `max_concurrent_streams` | 8 por agente; 32 globales | 1–16 por agente; 4–64 globales | Flujos simultáneos | El límite global debe ser ≥ suma de admisiones activas y no exceder capacidad del servidor. |
| `max_pending_events` | 1.000 por flujo | 100–5.000 | Eventos pendientes | Se acompaña de límite de bytes para impedir consumo ilimitado. |
| `max_pending_stream_bytes` | 16 MiB por flujo | 2–64 MiB | Bytes pendientes conservados | Límite por flujo; no sustituye persistencia durable y queda subordinado al presupuesto global de buffers. |
| `max_pending_stream_bytes_global` | 128 MiB | 32–512 MiB | Buffer agregado de todos los streams | Cota global de memoria de buffers pendientes; se aplica además del límite por flujo. |
| `max_pending_events_global` | 10.000 | 1.000–50.000 | Eventos pendientes | Debe coordinarse con `max_pending_stream_bytes` y capacidad de almacenamiento. |
| `ack_timeout` | 5 s | 1–15 s | Tiempo hasta ACK | Si vence, consultar estado antes de retransmitir. |
| `stream_idle_timeout` | 60 s | 15–180 s | Inactividad del canal | Cierra canal ocioso; no cancela operación ni elimina pendientes. |
| `max_batch_inflight` | 1 lote por flujo | 1–2 | Lotes sin ACK por flujo | Propuesta inicial de stop-and-wait para simplificar orden, memoria y reconciliación. |
| `stream_reconnect_backoff_initial` | 500 ms | 250 ms–2 s | Demora de reconexión | Usa backoff exponencial y jitter; no crea operación nueva. |
| `stream_reconnect_backoff_max` | 10 s | 2–30 s | Demora máxima de reconexión | Subordinada al estado de la operación y a las políticas de transporte. |

**Reglas de medición y aplicación aprobadas que no cambian:**
- `max_event_bytes`: bytes UTF-8 del objeto JSON serializado, sin el terminador.
- `max_batch_bytes`: bytes UTF-8 del cuerpo NDJSON completo, incluidos terminadores LF/CRLF.
- `max_batch_events`: todos los registros físicos, incluso vacíos, malformados y no identificables.
- Exceso de tamaño de lote o cantidad de registros: HTTP 413 y `CONTENT_TOO_LARGE`, según la integración específica de G1-EP-001 en R06.
- Exceso de concurrencia/límites de solicitudes: HTTP 429 con el `reason_code` R06 aplicable.
- La saturación produce backpressure; no cancela automáticamente la operación.
- Los bytes de recursos externos referenciados por `asset_id` no forman parte de `max_event_bytes`; sus límites de transferencia/almacenamiento siguen pendientes.

### 4.7 Reglas de precedencia y jerarquía

1. El límite global del Backend es la cota superior.
2. Los límites globales, por agente, por dependencia y por flujo se aplican simultáneamente; para cada recurso prevalece el límite más restrictivo que resulte aplicable.
3. La admisión sólo se concede si hay capacidad disponible en **todos** los niveles requeridos: global, agente, dependencia y, para streaming, flujo. No se reserva capacidad por encima de ningún límite local ni global.
4. El perfil de agente puede establecer valores más restrictivos.
5. El perfil de dependencia puede establecer timeouts, concurrencia y Circuit Breaker específicos.
6. La operación puede solicitar un deadline menor, pero no ampliar los máximos autorizados.
7. G1 conserva límites propios de framing/lote; no se sustituye `max_batch_bytes` por el límite general de body HTTP.
8. Para eventos pendientes se aplican simultáneamente `max_pending_events`, `max_pending_stream_bytes` y `max_pending_stream_bytes_global`; prevalece el primer límite que se alcance.
9. Los buffers en memoria de todos los streams no pueden superar `max_pending_stream_bytes_global`. La persistencia durable o spool en disco, si se define posteriormente, tendrá política y cuota separadas; estos límites no implican que ya exista almacenamiento durable.
10. Se debe validar que `max_batch_bytes >= max_event_bytes + terminador NDJSON` para cada configuración efectiva. Con los rangos propuestos, `max_batch_bytes` tiene un mínimo de 1 MiB y `max_event_bytes` un máximo de 512 KiB.
11. La configuración inválida o contradictoria debe rechazarse durante la carga/validación; no se corrige silenciosamente.

---

### 4.8 Cierre de auditoría de consistencia G2

La revisión integral de G2 contra PT01-DEC-024, INT-001 e INT-002 y las decisiones G1 aplicables deja resueltos documentalmente los siguientes puntos:

| Hallazgo | Corrección incorporada en v0.7 | Estado |
|---|---|---|
| Búsqueda de TMO/RET/CB | Se cierra la búsqueda; se registra la ausencia de reglas individuales en el conjunto existente. | CERRADO DOCUMENTALMENTE |
| `Retry-After` | Se define como espera mínima; nunca se trunca. Si no cabe en los presupuestos, no se reintenta. | RESUELTO EN PROPUESTA |
| Rangos de tamaño G1 | El mínimo propuesto de `max_batch_bytes` pasa a 1 MiB para admitir `max_event_bytes` máximo de 512 KiB más framing. | RESUELTO EN PROPUESTA |
| Umbrales CB | Tasa porcentual con mínimo de muestras y fallos consecutivos quedan definidos como disparadores alternativos; cualquiera puede abrir el circuito. | RESUELTO EN PROPUESTA |
| Progresión OPEN | Se explicita fórmula, incremento por reapertura y reinicio tras recuperación sostenida. | RESUELTO EN PROPUESTA |
| Límites de eventos/bytes | Se aplican simultáneamente por flujo y globalmente; prevalece el primero alcanzado. | RESUELTO EN PROPUESTA |
| Admisión de capacidad | Se exige disponibilidad simultánea en límites globales, por agente, dependencia y flujo. | RESUELTO EN PROPUESTA |
| Jerarquía de timeouts | `connect_timeout` está contenido en `request_timeout`; éste en `dependency_call_deadline`, todos limitados por deadline global. No se suman. | RESUELTO EN PROPUESTA |
| Presupuesto de buffers | Se incorpora límite agregado propuesto de 128 MiB; no se presume persistencia durable ni spool en disco. | RESUELTO EN PROPUESTA |
| Backpressure/429 | Se evita el retry agresivo y se respeta la espera mínima indicada por servidor. | RESUELTO EN PROPUESTA |
| HALF_OPEN | Se restringe a sondas seguras, acotadas y controladas; éxitos consecutivos cierran; fallo elegible reabre. | RESUELTO EN PROPUESTA |

Estas correcciones no aprueban los parámetros: sólo dejan la propuesta internamente consistente para su evaluación. La aprobación de PT01-DEC-024, INT-001 e INT-002 permanece intacta y no se amplía por inferencia.

---

## 5. Reglas de interacción y consistencia

### 5.1 Deadline, etapas y reintentos

El presupuesto total de una operación debe satisfacer:

`T_queue + T_execution + T_dependency + T_retry_delays + T_response <= T_operation_deadline`

La expresión representa presupuestos máximos y no implica que todas las etapas deban consumirlos por completo. Cada llamada recibe como timeout efectivo:

`effective_timeout = min(configured_stage_timeout, remaining_operation_deadline)`

No se reinicia el deadline al reintentar.

### 5.2 Timeout y estado de operación

- El timeout de espera síncrona no cancela la operación asíncrona.
- El vencimiento de `execution_timeout` solicita la política de cancelación cooperativa correspondiente; no afirma que los efectos previos hayan sido revertidos.
- Si se desconoce si el agente ejecutó la operación, se mantiene `UNKNOWN`.
- La consulta de estado y la reconciliación siguen permitidas conforme a permisos y contrato, incluso cuando el circuito de ejecución está OPEN.

### 5.3 Retry y Circuit Breaker

Orden obligatorio propuesto para una nueva tentativa:

1. Comprobar que el deadline y `retry_budget` permiten otro intento.
2. Comprobar elegibilidad del error y seguridad de repetición.
3. Comprobar identidad/idempotencia y reconciliar cualquier estado indeterminado.
4. Consultar estado del Circuit Breaker de la dependencia.
5. Si está OPEN, no emitir la llamada; esperar únicamente si la política de la operación lo permite, de lo contrario devolver/referenciar indisponibilidad transitoria.
6. Aplicar backoff/jitter antes del siguiente intento.
7. Revalidar deadline, capacidad y estado del circuito antes de enviar.

Los reintentos automáticos no deben aumentar la concurrencia por encima del límite. Se propone que consuman un cupo de reintentos separado y limitado. Una respuesta 429 o una señal de backpressure no debe provocar un ciclo de reintentos agresivos: se respeta `Retry-After` cuando exista y se abandona el reintento automático si la espera no cabe en el deadline o presupuesto restante.

### 5.4 Circuit Breaker por dependencia

Clave lógica de aislamiento:

`circuit_key = (agent_id, dependency_id)`

Ejemplos: agente + modelo local; agente + servicio de embeddings; agente + almacenamiento vectorial; agente + servicio de archivos.

El fallo del almacenamiento vectorial no abre automáticamente el circuito del modelo local. Si el agente no puede funcionar sin esa dependencia para una capacidad concreta, la capacidad puede degradarse o quedar no disponible sin declarar indisponible al agente completo.

### 5.5 ACK, retransmisión y `UNKNOWN` en G1

- `ack_timeout` vencido significa falta de confirmación recibida, no prueba de falta de persistencia.
- Antes de retransmitir, el agente consulta el estado del stream/secuencia cuando el contrato lo permita.
- Si retransmite, conserva identidad y secuencia originales; el Backend deduplica conforme a A4/A3.
- Nunca se crea una operación nueva para reparar una transmisión incierta.
- Nunca se reutilizan secuencias rechazadas o salteadas.
- La persistencia física, retención, cursor y recuperación durable continúan pendientes de cierre en A3/A4; los valores propuestos no resuelven esas decisiones.

### 5.6 Capacidad y backpressure

- La admisión se controla antes de iniciar una operación o aceptar un nuevo lote.
- Si se supera `max_batch_bytes` o `max_batch_events`, se rechaza el lote completo antes de procesar registros, conforme a G1.
- Si se alcanza el límite de concurrencia o tasa, se aplica HTTP 429/R06 donde corresponda.
- Si cualquiera de los límites de eventos o bytes pendientes por flujo o global se alcanza, el agente pausa el envío y conserva localmente los eventos no confirmados.
- La reanudación se hace gradualmente cuando las métricas relevantes caen por debajo del watermark bajo y la admisión confirma disponibilidad en todos los niveles.
- La memoria máxima agregada de buffers pendientes queda limitada por `max_pending_stream_bytes_global`; el límite por flujo no se multiplica sin cota por la cantidad de streams.
- El buffer local del agente y su recuperación tras reinicio siguen siendo una definición pendiente; no se presume persistencia local durable.
- No se descartan eventos silenciosamente ni se cancela automáticamente la operación por saturación.

---

## 6. Perfiles y jerarquía de configuración

Se propone separar valores por perfil, evitando una configuración global rígida para todos los agentes.

| Perfil | Uso | `operation_deadline_default` | `max_concurrent_operations_per_agent` | `max_concurrent_streams` |
|---|---|---:|---:|---:|
| `LOCAL_INTERACTIVE` | Solicitudes interactivas cortas | 120 s | 2 | 2 |
| `LOCAL_STANDARD` | Agentes locales de uso general | 900 s | 4 | 8 |
| `LOCAL_LONG_RUNNING` | Robótica, simulación y procesos prolongados | 3600 s | 2 | 4 |
| `REMOTE_DEPENDENCY` | Dependencias remotas o de mayor latencia | 900 s | 4 | 8 |

Todos los perfiles quedan subordinados a los límites globales y a las capacidades declaradas por el agente. Los perfiles son propuestas y deben contrastarse con la carga real, la memoria disponible, la latencia de modelos y el modo de ejecución.

Ejemplo demostrativo de configuración:

```yaml
backend:
  timeout:
    connect_timeout_ms: 2000
    request_timeout_ms: 15000
    dependency_call_deadline_ms: 10000
    queue_timeout_ms: 30000
    sync_response_timeout_ms: 30000
    operation_deadline_default_ms: 900000
    execution_timeout_default_ms: 600000
    retry_budget_ms: 15000
    ack_timeout_ms: 5000
    stream_idle_timeout_ms: 60000

  retry:
    max_attempts: 3
    backoff_algorithm: exponential
    initial_delay_ms: 500
    multiplier: 2
    max_delay_ms: 4000
    jitter_mode: full
    retry_budget_ms: 15000
    retry_after_max_ms: 10000

  circuit_breaker:
    scope: agent_dependency
    failure_window_ms: 30000
    minimum_calls: 10
    failure_threshold_percent: 50
    consecutive_failure_threshold: 5
    open_duration_ms: 15000
    half_open_max_calls: 2
    half_open_success_threshold: 3
    half_open_failure_threshold: 1
    open_duration_multiplier: 2
    open_duration_max_ms: 120000

  capacity:
    max_concurrent_operations_global: 16
    max_concurrent_operations_per_agent: 4
    max_pending_operations_global: 500
    max_pending_operations_per_agent: 100
    admission_queue_high_watermark_percent: 80
    admission_queue_low_watermark_percent: 60

  streaming_g1:
    max_batch_events: 100
    max_batch_bytes: 1048576
    max_event_bytes: 262144
    max_concurrent_streams_per_agent: 8
    max_concurrent_streams_global: 32
    max_pending_events_per_stream: 1000
    max_pending_stream_bytes: 16777216
    max_pending_stream_bytes_global: 134217728
    max_pending_events_global: 10000
    ack_timeout_ms: 5000
    stream_idle_timeout_ms: 60000
    max_batch_inflight: 1
    reconnect_backoff_initial_ms: 500
    reconnect_backoff_max_ms: 10000
```

El YAML es ilustrativo y no constituye contrato ejecutable. Los nombres definitivos deberán armonizarse con DT-BE-02/03/04 y el esquema real de configuración antes de implementación.

---

## 7. Escenarios de comportamiento

| Escenario | Resultado esperado | Regla aplicada |
|---|---|---|
| Conexión falla antes de enviar la solicitud | Reintento permitido si queda presupuesto | Retry + backoff |
| Timeout luego de enviar solicitud | Consultar operación; no duplicar ejecución | INT-001/A4 |
| Operación pasa a `UNKNOWN` | Reconciliar; no reintentar automáticamente | INT-001 |
| Dependencia alcanza umbral de fallos | Circuito de esa dependencia pasa a OPEN | CB aislado |
| Otra dependencia del mismo agente funciona | Puede continuar operando | Aislamiento agent/dependency |
| Circuito OPEN | Bloquear nuevas ejecuciones de esa dependencia | INT-002 |
| Circuito HALF_OPEN | Ejecutar sondas limitadas | `half_open_max_calls` |
| ACK G1 no llega | Consultar secuencias/estado antes de retransmitir | G1/A3/A4 |
| Se supera tamaño de lote | Rechazar lote completo con HTTP 413 | G1-D28/G1-D34/R06 |
| Se supera concurrencia | Rechazar o diferir según contrato y R06 | Capacity |
| Se alcanza watermark alto | Activar backpressure | G1-005 |
| Se reinicia Backend | No declarar persistencia o recuperación sin evidencia | A3/A4 pendientes |

---

## 8. Riesgos, supuestos y límites

1. Los valores son una línea base propuesta, no están medidos en el entorno objetivo.
2. Los valores de capacidad dependen de memoria, CPU, almacenamiento, cantidad de agentes y tamaño de payloads.
3. No se debe asumir que un agente local responde en 15 segundos: el timeout es configurable por dependencia y capacidad.
4. Las operaciones de robótica, simulación o aprendizaje pueden requerir perfiles de larga duración y ejecución asíncrona.
5. Los límites de streaming no resuelven el almacenamiento durable ni la recuperación después de reinicios.
6. Los límites de `asset_id`, archivos externos y transferencia multimodal siguen pendientes.
7. El Circuit Breaker no debe confundir error funcional con indisponibilidad técnica.
8. Un timeout no prueba que una operación no haya producido efectos.
9. Los 48 casos de prueba G1 continúan PLANIFICADOS / NO EJECUTADOS.
10. La validación numérica requiere pruebas de carga, latencia, memoria, concurrencia, fallos y recuperación en Windows 11 y Ubuntu.

---

## 9. Plan de validación integrado

Todos los casos siguientes se encuentran PLANIFICADOS; ninguno se considera ejecutado.

| ID propuesto | Área | Verificación |
|---|---|---|
| G2-TEST-001 | Deadline | Ninguna etapa excede el deadline global. |
| G2-TEST-002 | Deadline | El timeout síncrono no cancela operación asíncrona. |
| G2-TEST-003 | Retry | Máximo de intentos respetado. |
| G2-TEST-004 | Retry | `UNKNOWN` no se reintenta automáticamente. |
| G2-TEST-005 | Retry | Reintento conserva identidad e idempotencia. |
| G2-TEST-006 | Backoff | Demoras exponenciales y cap correctos. |
| G2-TEST-007 | Jitter | Reintentos concurrentes quedan desincronizados. |
| G2-TEST-008 | Retry/CB | No se envía una nueva tentativa con circuito OPEN. |
| G2-TEST-009 | CB | Umbral mínimo de muestras respetado. |
| G2-TEST-010 | CB | Circuito aislado por agente/dependencia. |
| G2-TEST-011 | CB | HALF_OPEN limita sondas concurrentes. |
| G2-TEST-012 | CB | Recuperación requiere éxitos configurados. |
| G2-TEST-013 | Capacidad | Límite global de operaciones respetado. |
| G2-TEST-014 | Capacidad | Límite por agente respetado. |
| G2-TEST-015 | Capacidad | Watermarks alto/bajo producen backpressure/reanudación. |
| G2-TEST-016 | G1 | `max_batch_events` cuenta registros físicos. |
| G2-TEST-017 | G1 | `max_batch_bytes` cuenta UTF-8 y terminadores. |
| G2-TEST-018 | G1 | `max_event_bytes` excluye terminador. |
| G2-TEST-019 | G1 | `ack_timeout` vencido exige reconciliación previa a retransmisión. |
| G2-TEST-020 | G1 | `stream_idle_timeout` no cancela la operación. |
| G2-TEST-021 | G1 | Límite de streams global y por agente. |
| G2-TEST-022 | G1 | Límite de eventos/bytes pendientes. |
| G2-TEST-023 | G1 | Saturación no descarta eventos ni cancela operación. |
| G2-TEST-024 | Integración | Combinación de timeout, retry, CB y backpressure no produce ciclos ni duplicados. |
| G2-TEST-025 | Multiplataforma | Repetición de pruebas relevantes en Windows 11 y Ubuntu. |

Los 48 casos `G1-TEST-001` a `G1-TEST-048` del protocolo G1 se mantienen sin cambios y deberán ejecutarse conforme a DT-BE-07/R08-09. Los nuevos casos G2 no reemplazan ni renumeran los casos G1.

---

## 10. Registro de decisiones propuestas y pendientes

| ID editorial | Tema | Propuesta | Estado |
|---|---|---|---|
| G2-PROP-001 | Deadline jerárquico | Deadline global propagado a cada etapa; no reiniciar en reintentos. | PROPUESTA |
| G2-PROP-002 | Timeouts base | Valores de §4.1. | PROPUESTA |
| G2-PROP-003 | Reintentos | Tres intentos totales como máximo, condicionados a elegibilidad e idempotencia. | PROPUESTA |
| G2-PROP-004 | Backoff/jitter | Exponencial con Full Jitter, base 500 ms, máximo 4 s. | PROPUESTA |
| G2-PROP-005 | Circuit Breaker | Umbral 50 % con mínimo 10 llamadas, ventana 30 s; 5 fallos consecutivos como umbral alternativo. | PROPUESTA |
| G2-PROP-006 | Aislamiento CB | Por `agent_id + dependency_id`. | CRITERIO ARQUITECTÓNICO APROBADO; parámetros PROPUESTOS |
| G2-PROP-007 | Capacidad Backend | Límites globales y por agente de §4.5. | PROPUESTA |
| G2-PROP-008 | Parámetros G1 | Valores cuantitativos de §4.6. | PROPUESTA |
| G2-PROP-009 | Backpressure | Watermarks 80 % / 60 % y pausa sin cancelar ni descartar. | PROPUESTA; compatible con principios G1 aprobados |
| G2-PROP-010 | Perfiles | Perfiles LOCAL_INTERACTIVE, LOCAL_STANDARD, LOCAL_LONG_RUNNING y REMOTE_DEPENDENCY. | PROPUESTA |
| G2-PROP-011 | Validación | 25 casos G2 más 48 casos G1 existentes, todos pendientes de ejecución. | PROPUESTA DE PLAN |

### 10.1 Pendientes que no quedan resueltos por esta propuesta

- Aprobación expresa de las nuevas propuestas G2; las familias conceptuales existentes no se convierten por esta revisión en reglas individuales aprobadas.
- Validación de los valores propuestos mediante pruebas reproducibles.
- Persistencia física, retención, cursor y recuperación durable de A3.
- Fingerprint, unicidad y concurrencia real de A4.
- Persistencia local del buffer del agente y recuperación tras reinicio.
- Límites de transferencia/almacenamiento de recursos externos y `asset_id`.
- Aprobación de endpoints G1 restantes.
- Integración de los nuevos nombres de configuración con DT-BE-02/03/04.
- Ejecución de los 48 casos G1 y los casos G2 propuestos.

### 10.2 Estado resultante propuesto

| Elemento | Estado |
|---|---|
| Protocolo G1 v0.5 | Contenido reproducido desde DT-BE v1.4 §11.29 |
| Decisiones G1-D30 a G1-D34 | APROBADAS en sus alcances originales |
| Criterio de aislamiento CB por dependencia | APROBADO |
| Valores cuantitativos G2 | PROPUESTOS; pendientes de aprobación |
| Coherencia lógica de parámetros | Revisada y corregida a nivel de diseño; requiere validación experimental |
| Persistencia física A3/A4 | PENDIENTE |
| Implementación | NO ACREDITADA |
| Pruebas G1 | PLANIFICADAS / NO EJECUTADAS |
| Pruebas G2 | PROPUESTAS / NO EJECUTADAS |

---

## 11. Protocolo G1 v0.5 reproducido desde DT-BE v1.4 §11.29

El apartado siguiente reproduce el contenido G1 integrado en DT-BE v1.4. Se preservan sus decisiones, propuestas, pendientes, ejemplos, anexos y estados. Las propuestas cuantitativas G2 de este documento no alteran retroactivamente el estado de las decisiones G1.

---

### 11.29 BE-PEND-003-G1 — Protocolo integral de Streaming Agente → Backend

**Versión de origen:** 0.5 — 17/11/2026.  
**Tratamiento documental:** el protocolo que anteriormente circulaba como documento temporal de trabajo queda incorporado íntegramente en este apartado. Su archivo independiente puede conservarse únicamente como soporte temporal/histórico; DT-BE es la referencia consolidada para lectura y consulta futura.  
**Alcance:** se conserva el contenido normativo, las propuestas, los pendientes, los ejemplos y los anexos, manteniendo diferenciados sus estados. La integración no transforma propuestas en decisiones aprobadas ni pruebas planificadas en pruebas ejecutadas.

**Regla de lectura:** los apartados §11.27.2.1, §11.27.3.1, §12.8.8 y §12.10 contienen las integraciones transversales de A2, A3, R06 y R08. Este §11.29 conserva el desarrollo completo del protocolo G1. Ambos niveles deben leerse conjuntamente; cualquier discrepancia se resuelve mediante el registro de decisiones aprobado y su alcance explícito, sin ampliar una aprobación por inferencia.

**Proyecto:** GIAR-ORION  
**Versión:** 0.5  
**Fecha:** 17/11/2026  
**Estado en DT-BE:** contenido integrado íntegramente; especificación de diseño documental. No acredita implementación ni ejecución de pruebas.

###### 11.29.0.1 Historial de versiones

| Versión | Fecha | Descripción |
|---|---|---|
| 0.1 | 16/11/2026 | Primera consolidación del protocolo de streaming Agente → Backend; decisiones G1-D01 a G1-D19 y pendientes iniciales. |
| 0.2 | 17/11/2026 | Incorpora las decisiones aprobadas G1-D20 a G1-D26: atomicidad individual, aceptación parcial, tratamiento de eventos terminales y resolución del cierre, corrección trazable de eventos rechazados con nueva identidad y secuencia, y conservación del vínculo con el evento original. Actualiza reglas, ejemplos, pruebas y pendientes relacionados. No declara implementación ni pruebas ejecutadas. |
| 0.3 | 17/11/2026 | Consolida la aprobación del endpoint de recepción G1-EP-001; formaliza framing NDJSON, identificación física/lógica, validación y tratamiento de registros no interpretables; incorpora los criterios aprobados de medición de límites y la excepción acotada de `application/x-ndjson`. Mantiene pendientes las definiciones dependientes de A2/A3/A4, la concreción del ACK, los valores numéricos y la alineación normativa pendiente con R06. No declara implementación ni pruebas ejecutadas. |
| 0.4 | 17/11/2026 | Cierra G1-PEND-002 y G1-PEND-003 en el alcance del contrato de recepción: concreta el esquema serializado del evento conforme a A2; define el ACK, los resultados individuales y globales, `record_errors`, `record_index` base 1 y el estado de secuencia; precisa el tratamiento del cuerpo vacío y el cómputo de registros para `max_batch_events`; incorpora decisiones G1-D30 a G1-D34 y pruebas de conformidad. Mantiene pendientes los valores numéricos, las definiciones físicas de A3/A4 y la alineación posterior de R06/DT-BE. No declara implementación ni pruebas ejecutadas. |
| 0.5 | 17/11/2026 | Alinea el protocolo con DT-BE v1.4: corrige el encabezado; homogeneiza la semántica normativa de `success`; actualiza G1-PEND-017 y G1-PEND-018 como resueltos en diseño documental por su integración en R06/A2; actualiza la trazabilidad de G1-D30 a G1-D34 y de G1-TEST-001 a G1-TEST-048 mediante R08-09/DT-BE-07. Mantiene pendientes los aspectos físicos de A3/A4, parámetros numéricos, endpoints restantes y pruebas de ejecución. No declara implementación ni pruebas ejecutadas. |

##### 11.29.0 Control documental

Este anexo consolida las definiciones acordadas para BE-PEND-003, Grupo 1. Los estados significan:

- **APROBADA:** aceptada expresamente o por conformidad con la recomendación integral aceptada.
- **PROPUESTA:** requiere aprobación.
- **PENDIENTE:** requiere especificación o decisión.
- **NO EJECUTADA:** prueba definida, todavía no realizada.

La aprobación de diseño no implica implementación ni validación experimental.

###### 11.29.0.2 Restricciones que deben preservarse

1. HTTP Streaming + NDJSON (`application/x-ndjson`) para Agente → Backend.
2. Lotes acotados y sucesivos; confirmación por lotes.
3. Persistencia previa al ACK.
4. Recuperación mediante consulta de estado y retransmisión de eventos pendientes; nunca implica volver a ejecutar la operación original.
5. SSE exclusivamente Backend → Frontend.
6. No se incorpora un segundo Message Broker.
7. Streaming opcional para los agentes.
8. Se preservan A2, A3, A4, INT-001, INT-002, INT-003 y los controles R03, R04 y R05.
9. `127.0.0.1` no equivale por sí solo a autenticación ni autorización.
10. La atomicidad de procesamiento/persistencia es individual por evento; la aceptación puede ser parcial por lote.
11. La persistencia de un terminal no equivale al cierre confirmado del flujo.
12. Las correcciones son eventos nuevos, con `event_id` y secuencia nuevos; nunca se reutilizan secuencias rechazadas.
13. `application/x-ndjson` se admite como excepción específica para el endpoint G1-EP-001; no modifica el formato general `application/json` de los demás contratos HTTP.

---

#### 11.29.1 Objetivo y arquitectura

Definir un protocolo común para transmitir progresivamente eventos y contenidos producidos durante una operación previamente admitida.

| Canal | Dirección | Tecnología | Estado |
|---|---|---|---|
| Streaming de eventos | Agente → Backend | HTTP Streaming + NDJSON | APROBADO |
| Distribución incremental | Backend → Frontend | SSE | APROBADO |

El Backend autentica, autoriza, valida, deduplica, persiste y distribuye. El agente genera eventos, conserva los pendientes de confirmación y colabora en la recuperación.

```mermaid
flowchart TB
    A["AGENTE<br/>Generación<br/>Identidad y secuencia<br/>Buffer de eventos"]
    B["BACKEND<br/>Autenticación/autorización<br/>Validación y deduplicación<br/>Control de secuencia<br/>Persistencia y ACK"]
    C["FRONTEND<br/>Recepción SSE<br/>Presentación incremental"]
    A -->|"HTTP Streaming + NDJSON<br/>lotes sucesivos"| B
    B -->|"ACK JSON por lote"| A
    B -->|"SSE"| C
    A -.->|"Consulta de estado<br/>y recuperación"| B
```

El ACK Agente → Backend no equivale a entrega o visualización en el Frontend.

#### 11.29.2 G1-002 — Endpoints y métodos HTTP

El endpoint de recepción G1-EP-001 está aprobado. Los endpoints de consulta y recuperación permanecen como propuestas:

| ID | Método y ruta | Responsabilidad | Estado |
|---|---|---|---|
| G1-EP-001 | `POST /internal/v1/operations/{operation_id}/events` | Recepción de lotes NDJSON | APROBADA |
| G1-EP-002 | `GET /internal/v1/operations/{operation_id}/stream-state` | Consulta del estado del flujo | PROPUESTA |
| G1-EP-003 | `GET /internal/v1/operations/{operation_id}/events/recovery` | Consulta de información de recuperación | PROPUESTA |
| G1-EP-004 | Reutiliza G1-EP-001 | Retransmisión de eventos pendientes | PROPUESTA |

Cabeceras ilustrativas del endpoint de recepción:

```http
POST /internal/v1/operations/{operation_id}/events
Content-Type: application/x-ndjson
Accept: application/json
```

El `operation_id` debe corresponder a una operación previamente admitida. El endpoint no crea operaciones nuevas. La autenticación concreta se integra con R03/R05; no se fija aquí un mecanismo criptográfico nuevo.

Los endpoints son parte del contrato interno Agente ↔ Backend y no sustituyen el catálogo REST público Frontend ↔ Backend de DT-BE-03.

**Alcance de la aprobación:** G1-D05 aprueba exclusivamente G1-EP-001. No aprueba G1-EP-002, G1-EP-003 ni una definición adicional de G1-EP-004. La retransmisión utiliza el endpoint de recepción aprobado, pero su semántica completa continúa sujeta a las reglas de recuperación y deduplicación pendientes.

#### 11.29.3 G1-003 — Framing NDJSON y contrato de evento

##### 11.29.3.1 Framing NDJSON — reglas aprobadas

Cada registro representa un evento y contiene un objeto JSON independiente. El cuerpo se codifica en UTF-8 y los registros se separan mediante LF (`\n`). Se admite CRLF (`\r\n`) como terminador equivalente.

```text
{evento JSON 1}\n
{evento JSON 2}\r\n
{evento JSON 3}
```

Reglas aprobadas:

1. Cada registro físico representa como máximo un evento.
2. Cada registro interpretable debe contener un objeto JSON completo y válido; un valor JSON que no sea un objeto no constituye un evento del protocolo.
3. Se admite que el último registro del cuerpo no termine en LF, siempre que contenga un objeto JSON completo y válido.
4. Un registro vacío se considera un registro no interpretable y no se descarta silenciosamente.
5. Un registro incompleto o malformado no constituye un evento válido.
6. No se admiten objetos JSON distribuidos en varias líneas físicas.
7. Los saltos de línea que formen parte de cadenas o contenido textual deben representarse mediante escapes JSON (por ejemplo, `\n`); no pueden introducir saltos físicos dentro de un registro.
8. La decodificación UTF-8 es estricta. No se permite sustituir silenciosamente secuencias de bytes inválidas.
9. LF y CRLF son terminadores; el terminador no forma parte del objeto JSON medido para `max_event_bytes`.
10. Un CR aislado no se considera delimitador de registro.
11. El framing físico no modifica la secuencia lógica del evento. El tamaño del fragmento de transporte puede variar sin alterar la identidad ni el orden lógico.

El índice físico `record_index` identifica la posición del registro dentro del cuerpo de la petición. Su base numérica y la convención de conteo se establecen en la sección 3.1.1 y en G1-D32.

**G1-FR-008 — APROBADA:** los registros que no puedan interpretarse como eventos válidos se identifican mediante `record_index`, correspondiente a su posición física dentro del cuerpo de la petición. No se inventan `event_id` ni `sequence` para registros malformados. El ACK diferencia los resultados de eventos identificables (`events`) y los errores de registros no interpretables (`record_errors`) mediante estructuras independientes. Los errores de registros no interpretables no invalidan automáticamente los demás registros válidos del lote. El catálogo de `reason_code` y la estructura del ACK se cierran en las secciones 4.4 y 4.4.1 mediante G1-D31; las reglas específicas de corrección/retransmisión de registros malformados permanecen pendientes.

El cuerpo completamente vacío se trata como error de admisión HTTP 400. La base de `record_index`, el conteo físico y las reglas de nulabilidad y serialización se especifican en las secciones 3.1.1 y 3.2.1. La especificación concreta complementa el modelo conceptual A2 integrado en DT-BE v1.4 (§11.27.2.1); no modifica retroactivamente los anexos históricos.

##### 11.29.3.1.1 Identificación física y lógica

`record_index` y `sequence` expresan conceptos diferentes:

- `record_index`: posición física del registro dentro del cuerpo NDJSON de una petición. Su base es **1**: el primer registro físico es `record_index = 1`.
- `sequence`: posición lógica del evento dentro de la operación/flujo, conforme a A2 e INT-003. Comienza en 1 y no se reutiliza dentro del flujo.

La posición física no determina ni sustituye la secuencia lógica. Un registro malformado puede ocupar una posición física sin disponer de `event_id` ni `sequence` válidos.

Reglas de conteo físico:

1. Cada registro delimitado ocupa una posición, incluso si está vacío o contiene JSON malformado.
2. Dos terminadores consecutivos representan un registro vacío intermedio, que se informa en `record_errors`.
3. Un terminador LF/CRLF finaliza el último registro, pero no crea por sí mismo un registro vacío adicional.
4. Un cuerpo de cero bytes no contiene registros y se rechaza como error de admisión HTTP 400 (`INVALID_REQUEST`).
5. Un cuerpo que contiene uno o más terminadores, pero ningún objeto válido, no es un cuerpo de cero bytes: sus registros físicos se informan individualmente.
6. Todos los registros físicos, incluidos vacíos, malformados y no identificables, cuentan para `max_batch_events`. Si se supera el límite, se rechaza el lote completo antes de procesar sus registros mediante HTTP 413 (`CONTENT_TOO_LARGE`).

La contabilización no implica que un registro vacío o malformado sea un evento válido; sólo determina su posición física y el consumo del límite del lote.

##### 11.29.3.1.2 Validación e identificación de registros

El procesamiento de cada registro sigue este orden conceptual:

1. Delimitar el registro físico y aplicar la decodificación UTF-8 estricta.
2. Interpretar el contenido como JSON.
3. Verificar que el valor raíz sea un objeto JSON.
4. Determinar si pueden extraerse una identidad de evento (`event_id` string no vacío) y una secuencia (`sequence` entero positivo).
5. Si no se puede identificar inequívocamente el evento, registrar un error en `record_errors` usando `record_index`; no crear identificadores ni secuencias artificiales.
6. Si el evento es identificable, validar los campos y restricciones de A2, la correspondencia con la operación de la ruta, la identidad del agente, el tipo de evento, la secuencia y el contenido.
7. Si un evento identificable incumple una validación estructural o semántica, informar su resultado en `events` como `REJECTED`, con `reason_code` cuando corresponda.

La disponibilidad de `event_id` y `sequence` permite identificar el registro como evento, pero no significa que haya superado las validaciones restantes ni que deba persistirse.

##### 11.29.3.2 Modelo conceptual de evento

```json
{
  "event_id": "evt-000001",
  "event_type": "STREAM_CHUNK",
  "request_id": "req-000001",
  "correlation_id": "corr-000001",
  "operation_id": "op-000001",
  "agent_id": "ORION-ROBOTICS",
  "sequence": 1,
  "timestamp": "2026-11-17T10:30:00Z",
  "content": {
    "type": "text",
    "data": "Iniciando análisis..."
  }
}
```

Ejemplo de evento conforme al esquema de esta versión.

###### 11.29.3.2.1 Esquema de serialización del evento — G1-D30

La siguiente especificación concreta el modelo conceptual de la Tabla A2-02 de DT-BE v1.4 (§11.27.2), sin alterar sus campos ni sus tipos conceptuales.

| Campo | Tipo JSON | Presencia y restricciones |
|---|---|---|
| `event_id` | string | Obligatorio, no vacío. Identificador único del evento. |
| `event_type` | string | Obligatorio. Uno de los seis valores del catálogo A2. |
| `request_id` | string | Obligatorio, no vacío. |
| `correlation_id` | string | Obligatorio, no vacío. |
| `operation_id` | string | Obligatorio, no vacío; debe coincidir con la operación de la ruta. |
| `agent_id` | string | Obligatorio, no vacío; debe corresponder a la identidad autenticada del agente. |
| `sequence` | integer | Obligatorio, entero positivo; comienza en 1 y no se reutiliza dentro del flujo. No se acepta booleano ni valor decimal. |
| `timestamp` | string date-time | Obligatorio; debe incluir zona horaria. |
| `content` | object | Condicional, conforme a la matriz por tipo de evento y a las modalidades A2. |
| `progress` | object | Condicional; requerido para `STREAM_PROGRESS`. |
| `error` | object | Condicional; requerido para `STREAM_FAILED`. |
| `metadata` | object | Opcional; si se incluye, debe ser un objeto JSON. |

Reglas de nulabilidad y estructura:

- Los campos obligatorios no admiten `null`.
- Los campos condicionales se omiten cuando no corresponden; no se utiliza `null` como sustituto de un campo ausente.
- Los campos opcionales pueden omitirse.
- `content`, `progress`, `error` y `metadata`, cuando estén presentes, deben ser objetos JSON y respetar sus respectivos modelos conceptuales A2.
- El objeto `content` conserva las modalidades `text`, `image`, `audio`, `video`, `file`, `archive` y `structured_data`; esta decisión no redefine sus cargas internas ni los mecanismos de transferencia binaria.
- `error` conserva el modelo conceptual A2 (`code`, `description`, `component`, `retryable`). No debe confundirse `error.code` dentro del evento con `error.reason_code` del envoltorio de error HTTP R06.
- Los campos no definidos por el contrato se rechazan como incumplimiento de esquema. La incorporación de campos nuevos requiere evolución explícita del contrato.

**Matriz de presencia por tipo de evento:**

| `event_type` | `content` | `progress` | `error` |
|---|---|---|---|
| `STREAM_STARTED` | Ausente | Ausente | Ausente |
| `STREAM_CHUNK` | Obligatorio | Ausente | Ausente |
| `STREAM_PROGRESS` | Ausente | Obligatorio | Ausente |
| `STREAM_COMPLETED` | Opcional | Ausente | Ausente |
| `STREAM_FAILED` | Ausente | Ausente | Obligatorio |
| `STREAM_CANCELLED` | Ausente | Ausente | Opcional |

`metadata` puede estar presente en cualquiera de los seis tipos. Los tres eventos terminales siguen siendo mutuamente excluyentes por flujo. La matriz no altera la definición de terminales de A2.

**G1-D30 — APROBADA:** se cierra el esquema de serialización del evento en el alcance de esta sección: obligatoriedad, nulabilidad, tipos JSON, restricciones de identidad/secuencia/timestamp, tratamiento de campos desconocidos y matriz de presencia condicional por `event_type`. La estructura interna detallada de contenidos multimodales y la selección de mecanismos de transferencia permanecen sujetas a sus pendientes específicos.
##### 11.29.3.3 Catálogo de eventos A2

| `event_type` | Función |
|---|---|
| `STREAM_STARTED` | Inicio del flujo |
| `STREAM_CHUNK` | Fragmento de contenido |
| `STREAM_PROGRESS` | Información de progreso |
| `STREAM_COMPLETED` | Finalización correcta |
| `STREAM_FAILED` | Finalización con error |
| `STREAM_CANCELLED` | Finalización por cancelación |

Los tres eventos terminales son mutuamente excluyentes.

##### 11.29.3.4 Contenido multimodal

| Tipo | Alcance |
|---|---|
| `text` | Texto y contenido textual |
| `image` | Imágenes |
| `audio` | Audio |
| `video` | Vídeo |
| `file` | Archivos individuales de formatos admitidos |
| `archive` | Archivos comprimidos y contenedores: ZIP, 7z, TAR, GZIP y otros admitidos |
| `structured_data` | Datos estructurados: JSON, XML, CSV y otros definidos |

**G1-D10 — APROBADA:** `archive` es un tipo independiente de `file`.

Los archivos comprimidos tendrán controles específicos de formato, tamaño, integridad y seguridad. La extracción no será automática ni implícita. La representación de archivos grandes y contenido multimodal fragmentado queda pendiente. No se impone Base64 para todos los binarios.

#### 11.29.4 G1-004 — Confirmaciones, estados y ACK

##### 11.29.4.1 Principios aprobados

- Confirmación por lotes acotados y sucesivos.
- Persistencia obligatoria antes del ACK.
- El ACK no significa que la operación haya terminado ni que el Frontend haya recibido o mostrado el contenido.
- Se permite aceptación parcial y el ACK debe identificar inequívocamente el resultado de cada evento.

##### 11.29.4.2 Estados individuales y ciclo de vida

DT-BE A3 define los estados conceptuales del ciclo de evento: `GENERATED`, `RECEIVED`, `VALIDATED`, `PERSISTED`, `DISTRIBUTED`, `ACKNOWLEDGED` y `RECONCILED`. G1 utiliza además resultados de procesamiento para informar al agente. No deben confundirse ambos planos.

| Resultado individual informado en ACK | Significado | ¿Acredita persistencia? |
|---|---|---:|
| `PERSISTED` | Evento persistido correctamente. | Sí |
| `DUPLICATE` | Evento equivalente ya persistido, reconocido sin una segunda persistencia lógica. | Sí, respecto del original |
| `REJECTED` | Evento identificable que no fue aceptado. | No |
| `PENDING` | No existe todavía un resultado definitivo verificable. | No |

`RECEIVED` y `VALIDATED` se conservan como estados del ciclo de vida A3 y etapas internas de procesamiento; no se presentan como confirmaciones finales de aceptación en el ACK normal. `DISTRIBUTED`, `ACKNOWLEDGED` y `RECONCILED` continúan representando etapas distintas del ciclo A3 y no se sustituyen por los resultados anteriores.

La confirmación positiva de recepción del evento en el ACK sólo se emite una vez acreditada su persistencia, conforme al principio aprobado en G1-004. `PENDING` no confirma persistencia y debe conservar la incertidumbre hasta que exista evidencia suficiente. `DUPLICATE` sólo se reconoce cuando la identidad y equivalencia del evento pueden acreditarse conforme a A4; no define aquí el fingerprint ni su persistencia física.

**G1-D20 — APROBADA:** la unidad de atomicidad de procesamiento y persistencia es el evento individual. La aceptación parcial se aplica al lote: el rechazo de un evento no rechaza automáticamente los demás. No se utiliza una única transacción lógica que confirme o revierta necesariamente el lote completo. Cada evento recibe un resultado individual en el ACK. La implementación física de esta atomicidad debe coordinarse con A3 y no selecciona por sí sola un motor de almacenamiento.

##### 11.29.4.3 Identificación del lote

**G1-D13 — APROBADA:** cada lote se identifica mediante `batch_id`.

Campos conceptuales: `batch_id`, `operation_id`, `agent_id`, `first_sequence`, `last_sequence`. Cada evento conserva `event_id` y `sequence`.

La regla de reutilización de `batch_id` al retransmitir un lote equivalente continúa pendiente.

##### 11.29.4.4 Esquema normativo del ACK — G1-D31

El ACK JSON de G1-EP-001 contiene los campos comunes de correlación y tres estructuras diferenciadas: resultados de eventos identificables (`events`), errores de registros no interpretables (`record_errors`) y estado de secuencia (`sequence_state`).

| Campo | Tipo JSON | Presencia | Regla |
|---|---|---|---|
| `success` | boolean | Obligatorio | `true` indica que la petición fue admitida y que Backend pudo emitir un ACK de procesamiento estructuralmente válido; no significa aceptación total. |
| `request_id` | string | Obligatorio | Identificador de la solicitud. |
| `correlation_id` | string | Obligatorio | Correlación del flujo. |
| `timestamp` | string date-time | Obligatorio | Instante de emisión, con zona horaria. |
| `operation_id` | string | Obligatorio | Operación a la que pertenece el lote. |
| `agent_id` | string | Obligatorio | Agente emisor autenticado. |
| `batch_id` | string | Obligatorio | Identificador del lote. |
| `batch_status` | string enum | Obligatorio | Uno de los cinco estados globales definidos en 4.5. |
| `events` | array | Obligatorio | Un resultado por cada evento identificable del lote. Puede ser vacío. |
| `record_errors` | array | Obligatorio | Un resultado por cada registro no interpretable. Puede ser vacío. |
| `sequence_state` | object | Obligatorio | Estado de secuencia conocido para la operación/flujo. |

Cada elemento de `events` contiene `event_id` (string no vacío), `sequence` (integer positivo) y `status` (`PERSISTED`, `DUPLICATE`, `REJECTED` o `PENDING`). `reason_code` se incluye cuando el resultado requiere explicar un rechazo o una condición pendiente; se omite cuando no corresponde. Para `REJECTED` se debe informar `reason_code`.

Cada elemento de `record_errors` contiene `record_index` (integer positivo, base 1), `reason_code` (código del catálogo R06) y `message` (descripción breve, no utilizable como clave de decisión). No se incluyen `event_id` ni `sequence` cuando no pudieron identificarse.

El ACK puede contener simultáneamente `events` y `record_errors`. El error de un registro no invalida automáticamente los demás. Los errores de admisión HTTP no utilizan este ACK: emplean el envoltorio común R06 con `success: false`, `error.reason_code`, `message`, `details` y `retryable`.

**Semántica normativa de `success`:** en un ACK de procesamiento estructuralmente válido, `success` es `true` e indica exclusivamente que la petición fue admitida para procesamiento y que Backend pudo emitir ese ACK. No expresa aceptación total del lote, persistencia de todos los eventos ni finalización de la operación. Los resultados efectivos se determinan mediante `batch_status`, `events`, `record_errors` y `sequence_state`. Los errores de admisión HTTP se responden mediante el envoltorio R06 con `success: false`; no constituyen ACK de procesamiento.

**Códigos aplicables:** se reutiliza el catálogo R06 aprobado, sin crear códigos nuevos. Como criterio de aplicación: `INVALID_REQUEST` para registros malformados, vacíos o con raíz no objeto; `VALIDATION_FAILED` para eventos identificables que incumplen A2; `CONTENT_TOO_LARGE` para exceso de tamaño individual o límites globales. La asignación concreta depende del contexto y no crea una equivalencia HTTP universal.

Ejemplo ilustrativo del ACK:

```json
{
  "success": true,
  "request_id": "req-000001",
  "correlation_id": "corr-000001",
  "timestamp": "2026-11-17T10:30:00Z",
  "operation_id": "op-000001",
  "agent_id": "ORION-ROBOTICS",
  "batch_id": "batch-000001",
  "batch_status": "PARTIAL_SUCCESS",
  "events": [
    {"event_id": "evt-001", "sequence": 1, "status": "PERSISTED"},
    {"event_id": "evt-002", "sequence": 2, "status": "REJECTED", "reason_code": "VALIDATION_FAILED"},
    {"event_id": "evt-003", "sequence": 3, "status": "PERSISTED"}
  ],
  "record_errors": [
    {"record_index": 4, "reason_code": "INVALID_REQUEST", "message": "El registro no contiene un objeto JSON válido."}
  ],
  "sequence_state": {
    "highest_received_sequence": 3,
    "highest_persisted_sequence": 3,
    "highest_contiguous_sequence": 1,
    "missing_sequences": [],
    "rejected_sequences": [2],
    "next_expected_sequence": 4
  }
}
```

El ejemplo no afirma que la secuencia 4 haya sido emitida ni que esté faltando: `next_expected_sequence` indica la próxima secuencia nueva que corresponde asignar según el mayor número observado.

##### 11.29.4.4.1 Resultado de registros no interpretables

Conforme a G1-FR-008, `record_errors` informa registros que no pudieron identificarse inequívocamente como eventos. Se incluyen JSON malformado, registro vacío, raíz JSON distinta de objeto y objeto sin identidad suficiente (`event_id` no vacío y `sequence` entero positivo). La posición se informa mediante `record_index`; no se inventan identidades ni secuencias.

Un objeto que sí permite identificar `event_id` y `sequence`, pero incumple otra validación estructural o semántica, se informa en `events` con `status: REJECTED`.

El catálogo de `reason_code` es el aprobado por DT-BE v1.4 §12.8.5 (20 códigos). No se agregan equivalencias uno-a-uno obligatorias entre códigos y estados HTTP.

##### 11.29.4.4.2 Estado de secuencia

`sequence_state` contiene:

| Campo | Significado |
|---|---|
| `highest_received_sequence` | Mayor secuencia de un evento identificable recibido para la operación, incluso si su resultado individual es `REJECTED`. |
| `highest_persisted_sequence` | Mayor secuencia cuyo evento está acreditado como persistido. |
| `highest_contiguous_sequence` | Mayor secuencia del prefijo continuo, desde 1, cuyos eventos están acreditados como persistidos; una secuencia rechazada o no recibida interrumpe la continuidad. |
| `missing_sequences` | Secuencias sin evento identificable recibido dentro del rango observado hasta `highest_received_sequence`; no incluye secuencias recibidas y rechazadas. |
| `rejected_sequences` | Secuencias recibidas e identificadas cuyos eventos fueron rechazados. |
| `next_expected_sequence` | Próxima secuencia nueva que debe asignarse, igual al mayor número de secuencia observado/registrado más uno. No autoriza reutilizar huecos ni secuencias rechazadas. |

Los campos describen el estado conocido de la operación, no sólo el lote actual. La detección de huecos debe respetar A2, A3 e INT-003: el Backend no renumera ni fabrica eventos; conserva las discontinuidades para recuperación y reconciliación. Un número ausente dentro del rango observado es una discontinuidad conocida, pero su causa y recuperación pueden requerir evidencia adicional. Los detalles físicos de cursor, retención y recuperación permanecen sujetos a A3-PEND-001..005.

**G1-D31 — APROBADA:** se cierra el esquema normativo del ACK, sus resultados por evento, `record_errors`, el uso del catálogo R06 y la separación entre resultado de lote y resultado normalizado de operación.

##### 11.29.4.5 Estados globales del lote

| Estado | Condición normativa |
|---|---|
| `SUCCESS` | Todos los eventos identificables están `PERSISTED` o `DUPLICATE` y no existen `record_errors`. |
| `PARTIAL_SUCCESS` | Existe al menos un evento `PERSISTED`/`DUPLICATE` y también algún evento `REJECTED`/`PENDING` o `record_error`. |
| `REJECTED` | No existe ningún evento aceptado; todos los eventos identificables están `REJECTED` y los restantes registros, si los hay, están informados en `record_errors`; no hay resultado pendiente ni incertidumbre sistémica. |
| `FAILED` | Un fallo conocido del procesamiento impidió completar el lote y el resultado no puede representarse como una combinación ordinaria de resultados individuales. |
| `UNKNOWN` | La evidencia disponible no permite determinar con suficiente certeza el resultado del lote o de uno o más eventos, y no puede resolverse como `PARTIAL_SUCCESS` con resultados individuales conocidos. |

Un cuerpo completamente vacío no produce un `batch_status`: es un error de admisión HTTP 400. Un cuerpo con registros físicos pero sin eventos identificables puede recibir `REJECTED`, con los errores en `record_errors`. `PARTIAL_SUCCESS` no significa que la operación haya finalizado parcialmente.

**G1-D16 — APROBADA:** los estados globales del lote se mantienen diferenciados del resultado normalizado de ejecución de la operación. No sustituyen los seis resultados de ejecución de PT01-DEC-012.

**G1-D12 — APROBADA:** aceptación parcial con resultado individual inequívoco por evento en el ACK.

Reglas: un lote puede contener eventos persistidos, duplicados y rechazados; cada evento se identifica por `event_id` y `sequence`; los rechazos informan `reason_code`; los rechazados no se consideran persistidos; los duplicados sólo se reconocen si identidad y contenido son equivalentes; no se alteran ni renumeran secuencias.

**G1-D32 — APROBADA:** `record_index` utiliza base 1; el cuerpo de cero bytes se rechaza con HTTP 400; los registros vacíos intermedios se informan en `record_errors`; el terminador final no crea un registro adicional; todos los registros físicos, incluidos vacíos, malformados y no identificables, se contabilizan para `max_batch_events`.

**G1-D33 — APROBADA:** el estado de secuencia del ACK distingue secuencias recibidas y rechazadas de secuencias no recibidas, conserva la continuidad persistida y no permite reutilizar secuencias asignadas, rechazadas o salteadas.

#### 11.29.5 G1-005 — Control de flujo y backpressure

Parámetros configurables, sin valores numéricos aprobados:

| Parámetro | Función | Criterio de medición aprobado |
|---|---|---|
| `max_batch_events` | Máximo de registros físicos por lote | Cantidad de registros físicos, incluidos vacíos, malformados y no identificables, independientemente de su aceptación o rechazo. |
| `max_batch_bytes` | Tamaño máximo del lote | Bytes UTF-8 del cuerpo NDJSON completo, incluidos los terminadores LF/CRLF. |
| `max_event_bytes` | Tamaño máximo de evento | Bytes UTF-8 del objeto JSON serializado, sin incluir el terminador LF/CRLF. |
| `max_concurrent_streams` | Flujos simultáneos máximos | Valor cuantitativo pendiente. |
| `max_pending_events` | Eventos pendientes máximos | Valor cuantitativo pendiente. |
| `ack_timeout` | Espera máxima del ACK | Valor cuantitativo pendiente. |
| `stream_idle_timeout` | Inactividad máxima del flujo | Valor cuantitativo pendiente. |

**G1-D28 — APROBADA:** los límites se miden en bytes UTF-8 con los criterios indicados. `max_event_bytes` se aplica al objeto JSON del evento sin su terminador; `max_batch_bytes` se aplica al cuerpo NDJSON completo, incluidos los terminadores; `max_batch_events` cuenta todos los registros físicos del cuerpo NDJSON, incluidos vacíos, malformados y no identificables, conforme a la precisión aprobada en G1-D32. Los valores numéricos no quedan aprobados por esta decisión.

Reglas de aplicación aprobadas:

- Si un evento supera `max_event_bytes` y puede identificarse, se rechaza individualmente y se informa en `events`.
- Si el cuerpo completo supera `max_batch_bytes`, se rechaza la petición completa antes de procesar sus registros.
- Si el lote supera `max_batch_events`, se rechaza la petición completa antes de procesar sus registros; se contabilizan todos los registros físicos conforme a G1-D32.
- Los bytes de contenido binario incluido directamente en el objeto JSON forman parte de `max_event_bytes`. Cuando se utiliza `asset_id`, los bytes del recurso externo no forman parte del tamaño del objeto evento; sus límites de transferencia y almacenamiento permanecen pendientes.
- Los valores de los límites y su validación experimental continúan pendientes del Grupo B.

Ante saturación: Backend informa límite/capacidad; agente detiene temporalmente el envío; conserva eventos pendientes; reanuda cuando haya capacidad. La saturación no cancela automáticamente la operación.

Para exceder `max_batch_bytes` o `max_batch_events` se utiliza HTTP 413 con `error.reason_code: CONTENT_TOO_LARGE`; para concurrencia o límites de solicitudes se utiliza HTTP 429 con el código R06 aplicable (`RATE_LIMITED`). No se crean códigos nuevos. DT-BE v1.4 incorpora expresamente ambas aplicaciones en R06 para G1-EP-001 (§12.8.8), sin ampliar la excepción a otros endpoints.

#### 11.29.6 G1-006 — Desconexiones y reconexiones

| Escenario | Tratamiento propuesto |
|---|---|
| Desconexión antes de transmitir | Evento pendiente en el agente |
| Desconexión durante una línea NDJSON | Registro incompleto no válido ni confirmado |
| Recepción sin persistencia | No hay confirmación de persistencia |
| Persistencia sin ACK recibido | Retransmisión posible; deduplicar |
| Desconexión después del ACK | Continuar con eventos pendientes |

La desconexión del canal no cancela la operación. Se conservan `operation_id`, `request_id`, `correlation_id` y `agent_id`. No se crea una operación nueva.

Al reconectarse, el agente consulta el estado antes de decidir qué retransmitir. El Backend informa lo que puede acreditar como persistido. La conservación local de eventos pendientes y su comportamiento tras reinicio del agente requieren especificación.

#### 11.29.7 G1-007 — Duplicados, secuencias y recuperación

##### 11.29.7.1 Identidad y secuencia

Cada evento tiene `event_id`, `operation_id`, `agent_id` y `sequence`. La secuencia comienza en 1 y no se reutiliza dentro de una operación/flujo, conforme a A2/INT-003.

##### 11.29.7.2 Duplicados

Si el evento ya está persistido con el mismo `event_id` y contenido equivalente: no se genera una segunda persistencia lógica ni una nueva distribución como evento; se reconoce el original.

Si el mismo `event_id` aparece con contenido diferente, se propone rechazarlo por conflicto de integridad y auditarlo. Esta regla requiere aprobación específica.

##### 11.29.7.3 Discontinuidades

Ejemplo:

| Evento | Secuencia | Resultado |
|---|---:|---|
| EVT-001 | 1 | PERSISTED |
| EVT-002 | 2 | PERSISTED |
| EVT-003 | 3 | REJECTED |
| EVT-004 | 4 | PERSISTED |
| EVT-005 | 5 | PERSISTED |

No se renumeran eventos. Se distingue la mayor secuencia persistida de la mayor secuencia contigua. Una secuencia rechazada pero recibida y registrada es una posición conocida, aunque su contenido no haya sido aceptado ni persistido como evento válido; el registro del rechazo permite reconciliarla sin tratarla como una secuencia nunca recibida. La persistencia de eventos posteriores a discontinuidades debe respetar las condiciones de integridad y recuperación de A3.

##### 11.29.7.4 Recuperación

1. El agente se reconecta.
2. Consulta estado del flujo/operación.
3. Backend informa secuencias y eventos que puede acreditar.
4. Informa discontinuidades conocidas y evidencia disponible.
5. Agente retransmite eventos pendientes que conserva.
6. Backend valida, deduplica y persiste.
7. Backend confirma por evento y lote.

La recuperación no genera otra ejecución. Si la evidencia es insuficiente, se conserva `UNKNOWN`.

#### 11.29.8 G1-008 — Seguridad y validación

| Referencia | Responsabilidad |
|---|---|
| R03 | Autenticación del agente |
| R04 | Autorización para operación y transmisión |
| R05 | Protección criptográfica del canal local |
| DEC-006 | Correlación y trazabilidad |
| DEC-007 | Validación y rechazo de mensajes inválidos |
| DEC-008 | Auditoría |

Validaciones mínimas: identidad autenticada; registro/estado del agente; autorización sobre operación; correspondencia `agent_id`/`operation_id`; operación existente y admisible; framing y decodificación del registro; sintaxis JSON; objeto raíz; identidad y secuencia cuando puedan extraerse; esquema A2; tipo; integridad del contenido; límites de tamaño y capacidad. Los registros no interpretables se informan mediante `record_errors` según G1-FR-008; los eventos identificables que incumplen validaciones se informan individualmente como `REJECTED`.

Los errores HTTP usan la envoltura R06-DEC-003 y `error.reason_code`; no se reintroduce `error.code`. La auditoría conserva trazabilidad y excluye secretos y datos sensibles innecesarios.

#### 11.29.9 G1-009 — Integración normativa

| Referencia | Relación con G1 |
|---|---|
| A2 | Contrato lógico, identidad, secuencia y catálogo de eventos |
| A3-PER | Persistencia |
| A3-ORD | Orden, duplicados y discontinuidades |
| A3-REC | Recuperación vinculada a operación original |
| A3-ACK | Recepción, persistencia, distribución y confirmación |
| A4-IDEM | Idempotencia de solicitudes/operaciones |
| A4-CONC | Concurrencia |
| INT-001 | Reintentos seguros y conservación de identidad |
| INT-002 | Circuit Breaker |
| INT-003 | Identidad de evento, secuencia, duplicados y reconciliación |
| R03/R04/R05 | Autenticación, autorización y protección del canal |

Idempotencia de operación y deduplicación de eventos son mecanismos complementarios, pero diferentes. `idempotency_key` no sustituye `event_id`, ni viceversa.

##### 11.29.9.1 Compatibilidad con R06 — tipo de contenido

**G1-D29 — APROBADA:** el endpoint G1-EP-001 admite `Content-Type: application/x-ndjson` y responde con `Accept: application/json`/ACK JSON. Esta es una excepción específica del canal de recepción incremental Agente → Backend; no modifica el requisito general `application/json` de los demás cuerpos HTTP internos ni los contratos REST Frontend ↔ Backend.

**G1-D34 — APROBADA:** el exceso de `max_batch_events` en G1-EP-001 rechaza el lote completo antes de procesarlo mediante HTTP 413 y `error.reason_code: CONTENT_TOO_LARGE`. Esta regla específica quedó incorporada en R06 y DT-BE v1.4, §12.8.8; la integración documental no acredita implementación ni pruebas.

DT-BE v1.4 incorpora expresamente la excepción `application/x-ndjson` para G1-EP-001 y su respuesta ACK JSON, y alinea R06-HTTP-415 sin alterar el requisito general `application/json` de los demás endpoints. También incorpora HTTP 413 (`CONTENT_TOO_LARGE`) para el exceso de `max_batch_events` en G1-EP-001 (§12.8.8). La integración es documental y no acredita implementación ni pruebas.

Si el estado es `UNKNOWN`, no se renumera el evento, no se crea una operación sustituta y no se repite automáticamente la ejecución. Se consulta y reconcilia la evidencia.

INT-002 debe respetarse: OPEN bloquea nuevas ejecuciones según las reglas aprobadas, pero no cancela operaciones aceptadas; consultas/health/reconciliación podrán permitirse si el canal y las reglas de seguridad lo permiten; HALF_OPEN utiliza pruebas controladas; aislamiento y auditoría se conservan. Los parámetros numéricos siguen pendientes del Grupo B.

#### 11.29.10 G1-010 — Plan de pruebas de conformidad

Los 48 casos son **PLANIFICADOS / NO EJECUTADOS**. Su trazabilidad con el plan DT-BE-07 se establece mediante R08-09 en DT-BE v1.4. La incorporación a la matriz no constituye ejecución ni resultado.

| ID | Prueba | Resultado esperado |
|---|---|---|
| G1-TEST-001 | Transmisión normal | Recepción, validación y persistencia |
| G1-TEST-002 | Múltiples lotes | Orden lógico conservado |
| G1-TEST-003 | JSON inválido | Rechazo controlado |
| G1-TEST-004 | Duplicado equivalente | Sin duplicación lógica |
| G1-TEST-005 | Mismo `event_id`, contenido distinto | Rechazo/auditoría si se aprueba la regla |
| G1-TEST-006 | Secuencia discontinua | Detección sin renumeración |
| G1-TEST-007 | Desconexión durante registro | Registro incompleto no confirmado |
| G1-TEST-008 | Persistencia sin ACK recibido | Recuperación por deduplicación |
| G1-TEST-009 | Reinicio Backend | Recuperación según evidencia persistida |
| G1-TEST-010 | Reinicio agente | Continuidad si conserva pendientes; política pendiente |
| G1-TEST-011 | Saturación Backend | Backpressure y rechazo controlado |
| G1-TEST-012 | Evento no autorizado | Rechazo de seguridad |
| G1-TEST-013 | Contenido multimodal | Validación de tipo, metadatos y contenido |
| G1-TEST-014 | Evento terminal | Exclusividad y validación de cierre |
| G1-TEST-015 | Resultado UNKNOWN | No repetir ejecución automáticamente |
| G1-TEST-016 | Circuit Breaker OPEN | Bloqueo de nuevas ejecuciones conforme INT-002 |
| G1-TEST-017 | Aceptación parcial | ACK individual inequívoco |
| G1-TEST-018 | Lote retransmitido | Reconocimiento de eventos persistidos |
| G1-TEST-019 | Archivo comprimido | Validación `archive` y controles específicos |
| G1-TEST-020 | Terminal con discontinuidad previa | No declarar flujo íntegro hasta reconciliar |
| G1-TEST-021 | Lote con un evento inválido y otros válidos | Procesamiento atómico por evento y aceptación parcial |
| G1-TEST-022 | Terminal persistido con secuencias previas pendientes | `terminal_resolution_status=PENDING_RECONCILIATION`; no confirmar cierre |
| G1-TEST-023 | Corrección de evento rechazado | Nuevo `event_id`, nueva secuencia y `supersedes_event_id` correcto |
| G1-TEST-024 | Intento de reutilizar secuencia rechazada | Rechazo por conflicto de secuencia; conservar registro original |
| G1-TEST-025 | Auditoría de evento original y corrección | Ambos registros y su relación permanecen trazables |
| G1-TEST-026 | Registro final sin LF | Se acepta si contiene un objeto JSON completo y válido |
| G1-TEST-027 | Terminador CRLF | Se interpreta como terminador válido, sin incorporar CR al objeto |
| G1-TEST-028 | Registro vacío | Se informa como registro no interpretable mediante `record_index` |
| G1-TEST-029 | JSON válido cuyo valor raíz no es objeto | Se informa en `record_errors` |
| G1-TEST-030 | UTF-8 inválido | No se sustituye silenciosamente; se informa el registro no interpretable |
| G1-TEST-031 | Salto de línea escapado dentro de cadena JSON | Se procesa como parte del contenido del mismo registro |
| G1-TEST-032 | Evento identificable con campo A2 inválido | Se informa en `events` con `REJECTED` |
| G1-TEST-033 | Registro sin `event_id` o `sequence` identificables | Se informa en `record_errors`, sin inventar identidad ni secuencia |
| G1-TEST-034 | Lote con eventos válidos y registros malformados | Se procesan independientemente y el ACK separa `events` de `record_errors` |
| G1-TEST-035 | Exceso de `max_event_bytes` | Rechazo individual cuando el evento puede identificarse |
| G1-TEST-036 | Exceso de `max_batch_bytes` | Rechazo completo de la petición antes de procesar registros |
| G1-TEST-037 | Exceso de `max_batch_events` | Rechazo completo de la petición antes de procesar registros |
| G1-TEST-038 | Recepción con `application/x-ndjson` en G1-EP-001 | Se admite el tipo de contenido específico del endpoint |
| G1-TEST-039 | Campo obligatorio ausente o `null` | Evento identificable rechazado por incumplimiento de esquema |
| G1-TEST-040 | Campo desconocido | Evento rechazado por incumplimiento de esquema |
| G1-TEST-041 | Matriz `event_type`/campos condicionales | Se exige únicamente el contenido condicional definido para cada tipo |
| G1-TEST-042 | `record_index` | Base 1 y correspondencia con la posición física |
| G1-TEST-043 | Cuerpo NDJSON de cero bytes | HTTP 400 con envoltorio común R06; no se genera ACK de lote |
| G1-TEST-044 | Registros vacíos intermedios y terminador final | Los vacíos intermedios generan `record_errors`; el terminador final no agrega registro |
| G1-TEST-045 | `max_batch_events` con registros vacíos/malformados | Todos los registros físicos cuentan; exceso produce HTTP 413 antes del procesamiento |
| G1-TEST-046 | ACK con evento persistido y registro malformado | `events` y `record_errors` independientes; `batch_status=PARTIAL_SUCCESS` |
| G1-TEST-047 | Evento rechazado y secuencia no recibida | `rejected_sequences` y `missing_sequences` no se confunden |
| G1-TEST-048 | `success` del ACK | `true` indica ACK emitido, no aceptación total de eventos |

#### 11.29.11 Eventos terminales y cierre de flujo

Eventos terminales: `STREAM_COMPLETED`, `STREAM_FAILED`, `STREAM_CANCELLED`. Son mutuamente excluyentes conforme A2.

Reglas propuestas:

1. Un terminal válido cierra la emisión lógica del flujo.
2. No se admiten eventos posteriores a un terminal válido.
3. Si hay discontinuidades previas, el cierre queda pendiente de reconciliación.
4. La desconexión no equivale a un evento terminal.
5. No se infiere `STREAM_COMPLETED` por ausencia de actividad.
6. La corrección de eventos rechazados debe preservar trazabilidad y no alterar silenciosamente su identidad.

**G1-D21 — APROBADA:** la persistencia de un evento terminal y el cierre definitivo del flujo son hechos distintos. La persistencia del terminal no acredita por sí sola que el flujo esté reconciliado ni cerrado.

**G1-D22 — APROBADA:** el cierre del flujo incorpora el estado conceptual `terminal_resolution_status`, con los siguientes valores:

| Estado | Significado |
|---|---|
| `NOT_RECEIVED` | No se ha recibido un evento terminal. |
| `RECEIVED` | Se recibió un terminal, pero aún no se completó su resolución. |
| `PENDING_RECONCILIATION` | El terminal está registrado, pero existen discontinuidades o evidencia pendiente de reconciliación. |
| `CONFIRMED` | El Backend verificó la continuidad y confirmó el cierre del flujo. |
| `INVALID` | El terminal o su cierre no supera las validaciones contractuales. |

Estos estados describen la resolución del cierre; no sustituyen el estado individual del evento ni el resultado normalizado de la operación. Un terminal puede persistirse aunque existan discontinuidades previas, pero el flujo permanece sin cierre confirmado hasta reconciliarlas. Mientras la resolución esté pendiente no se admiten nuevos eventos ordinarios; sí se permiten las consultas y retransmisiones de recuperación autorizadas. Una desconexión nunca equivale a un terminal.

**G1-D23 — APROBADA:** corregir un evento rechazado requiere generar un evento nuevo, con `event_id` nuevo y secuencia nueva. No se reutiliza la secuencia del evento rechazado.

**G1-D24 — APROBADA:** el evento corregido incorpora `supersedes_event_id`, que referencia el `event_id` del evento rechazado al que corrige.

**G1-D25 — APROBADA:** una secuencia asignada a un evento no puede reutilizarse, aunque el evento original haya sido rechazado. El rechazo registrado consume esa posición secuencial.

**G1-D26 — APROBADA:** Backend conserva el registro del rechazo original y la relación de corrección para auditoría y reconciliación. El evento original no se modifica ni elimina; la corrección no lo convierte retrospectivamente en aceptado.

Ejemplo conceptual de corrección:

```json
{
  "event_id": "evt-004-correction",
  "supersedes_event_id": "evt-003",
  "sequence": 4,
  "event_type": "STREAM_CHUNK",
  "correction_reason": "CONTENT_VALIDATION_CORRECTION",
  "content": {
    "type": "text",
    "data": "Contenido corregido"
  }
}
```

El ejemplo presupone que `evt-003` fue recibido y registrado con secuencia 3 y resultado `REJECTED`. La corrección se transmite como evento nuevo en la siguiente secuencia disponible y debe superar las validaciones ordinarias. `supersedes_event_id` establece una relación de trazabilidad; no reemplaza la identidad ni el registro histórico del evento original.

#### 11.29.12 Registro consolidado de decisiones

##### 11.29.12.1 Aprobadas

| ID | Decisión | Estado |
|---|---|---|
| G1-001 / PROP-001 | HTTP Streaming + NDJSON para Agente → Backend | APROBADA |
| G1-D01 | Confirmación por lotes acotados | APROBADA |
| G1-D02 | Lotes sucesivos en flujo incremental | APROBADA |
| G1-D03 | Recuperación por consulta de estado y retransmisión | APROBADA |
| G1-D04 | Persistencia antes del ACK | APROBADA |
| G1-D05 | Aprobar exclusivamente el endpoint de recepción G1-EP-001 | APROBADA |
| G1-D10 | `archive` independiente de `file` | APROBADA |
| G1-D12 | Aceptación parcial con resultado individual por evento | APROBADA |
| G1-D13 | Identificar lote mediante `batch_id` | APROBADA POR CONFORMIDAD CON RECOMENDACIÓN INTEGRAL |
| G1-D14 | Estados individuales explícitos de eventos | APROBADA POR CONFORMIDAD CON RECOMENDACIÓN INTEGRAL |
| G1-D15 | Diferenciar mayor secuencia persistida y contigua | APROBADA POR CONFORMIDAD CON RECOMENDACIÓN INTEGRAL |
| G1-D16 | Estados globales del lote diferenciados del resultado de operación | APROBADA POR CONFORMIDAD CON RECOMENDACIÓN INTEGRAL |
| G1-D20 | Atomicidad individual por evento y aceptación parcial por lote | APROBADA |
| G1-D21 | Diferenciar persistencia del terminal y cierre definitivo del flujo | APROBADA |
| G1-D22 | Estados de resolución del cierre terminal | APROBADA |
| G1-D23 | Corregir un evento rechazado mediante nuevo `event_id` y nueva secuencia | APROBADA |
| G1-D24 | Incorporar `supersedes_event_id` para vincular la corrección con el original | APROBADA |
| G1-D25 | La secuencia de un evento rechazado no puede reutilizarse | APROBADA |
| G1-D26 | Conservar el rechazo original y la relación de corrección para auditoría y reconciliación | APROBADA |
| G1-D27 | Framing NDJSON, identificación física/lógica y clasificación de registros no interpretables | APROBADA |
| G1-D28 | Criterios de medición y aplicación de límites de evento y lote | APROBADA; valores numéricos pendientes |
| G1-D29 | Excepción `application/x-ndjson` acotada a G1-EP-001 | APROBADA; alineada en R06/DT-BE v1.4 |
| G1-D30 | Esquema de serialización del evento: obligatoriedad, nulabilidad, restricciones y matriz por `event_type` | APROBADA; integrada en DT-BE v1.4 §11.27.2.1 |
| G1-D31 | Esquema normativo del ACK, resultados individuales, `record_errors` y estados globales | APROBADA |
| G1-D32 | Base 1 de `record_index`, cuerpo vacío, registros físicos y cómputo de `max_batch_events` | APROBADA |
| G1-D33 | Estado de secuencia: recibidas, persistidas, contiguas, faltantes, rechazadas y próxima secuencia | APROBADA; detalles físicos de recuperación sujetos a A3 |
| G1-D34 | Aplicación de HTTP 413 al exceso de `max_batch_events` con `CONTENT_TOO_LARGE` | APROBADA para G1-EP-001; alineada en R06/DT-BE v1.4 |
| G1-FR-008 | Registros no interpretables identificados por `record_index` y separados de eventos en el ACK | APROBADA |

###### 11.29.12.1.1 Alcance de las decisiones G1-D30 a G1-D34

- **G1-D30:** concreta el esquema JSON del evento sin modificar los campos conceptuales de A2; la estructura interna de cargas multimodales y su transporte siguen pendientes.
- **G1-D31:** fija el contrato del ACK Agente → Backend y separa los resultados de eventos identificables de los errores de registros no interpretables. No selecciona tecnología de persistencia ni altera los resultados normalizados PT01-DEC-012.
- **G1-D32:** fija `record_index` base 1, el tratamiento de cuerpo vacío y registros vacíos, y el conteo físico para `max_batch_events`.
- **G1-D33:** concreta la representación del estado de secuencia sin renumerar, fabricar ni reutilizar eventos; la recuperación física y los cursores siguen sujetos a A3.
- **G1-D34:** aplica HTTP 413 al exceso de cantidad de registros de G1-EP-001, con `CONTENT_TOO_LARGE`; su incorporación en R06/DT-BE v1.4 quedó documentada en §12.8.8.

##### 11.29.12.2 Propuestas pendientes

| ID | Definición | Estado |
|---|---|---|
| G1-D06 | ACK detallado por evento | PROPUESTA |
| G1-D07 | Límites configurables de transmisión/concurrencia | PROPUESTA |
| G1-D08 | Reglas concretas de deduplicación y secuencia | PROPUESTA DE CONCRECIÓN |
| G1-D09 | Rechazo por mismo `event_id` con contenido diferente | PROPUESTA |
| G1-D11 | Plan de pruebas específico G1 | PROPUESTA |
| G1-D17 | Persistencia de eventos posteriores a discontinuidad bajo condiciones | PROPUESTA |
| G1-D18 | Conservar `batch_id` en retransmisión equivalente | PROPUESTA |
| G1-D19 | Diferenciar errores de admisión, rechazo individual y UNKNOWN | PROPUESTA |

La numeración es la utilizada durante el trabajo. No renumerar ni reutilizar identificadores sin revisión documental expresa. G1-D05 aprueba exclusivamente G1-EP-001; los demás endpoints permanecen propuestos. G1-D12 se asignó a aceptación parcial. G1-D13 a G1-D16 se consideran aprobadas por conformidad con la recomendación integral aceptada. G1-D17 a G1-D19 permanecen propuestas. G1-D20 a G1-D34 fueron aprobadas en el alcance indicado en cada definición. G1-FR-008 es un requisito funcional aprobado y no debe confundirse con un identificador G1-D.

#### 11.29.13 Cuestiones pendientes

| ID | Cuestión | Dependencia |
|---|---|---|
| G1-PEND-001 | Aprobar los endpoints restantes y sus métodos; G1-EP-001 ya está aprobado | DT-BE-03 / BE-PEND-002 |
| G1-PEND-002 | Cerrar esquema JSON, nulabilidad y restricciones de serialización | RESUELTO EN DISEÑO DOCUMENTAL — G1-D30; integrado en A2/DT-BE v1.4 §11.27.2.1 |
| G1-PEND-003 | Cerrar esquema normativo del ACK, estados, `record_errors`, base de `record_index` y catálogo de `reason_code` aplicable | RESUELTO EN DISEÑO DOCUMENTAL — G1-D31 a G1-D33; alineado con R06/DT-BE v1.4 |
| G1-PEND-004 | Atomicidad individual por evento y aceptación parcial por lote: principio resuelto; límites cuantitativos y coordinación física de persistencia siguen pendientes | A3 / A4 |
| G1-PEND-005 | Persistencia, almacenamiento y retención | A3-PEND-001..005 |
| G1-PEND-006 | Buffer local y recuperación tras reinicio de agente | A3 / adaptadores |
| G1-PEND-007 | Cursores, rangos faltantes y recuperación | A3 |
| G1-PEND-008 | Fingerprint/equivalencia para deduplicación | A4 |
| G1-PEND-009 | Concurrencia de lotes y solicitudes equivalentes | A4 |
| G1-PEND-010 | Transferencia multimodal de archivos grandes | A2 / seguridad |
| G1-PEND-011 | Valores numéricos de límites y timeouts | Grupo B |
| G1-PEND-012 | Reglas de terminales y discontinuidades: distinción entre persistencia y cierre, y estados de resolución aprobados; quedan pendientes detalles operativos de reconciliación | A2 / A3 / INT-003 |
| G1-PEND-013 | Corrección trazable de eventos rechazados: identidad nueva, secuencia nueva y `supersedes_event_id` aprobados; quedan pendientes validación e integración detallada en A2/A3/INT-003 | A2 / A3 / INT-003 |
| G1-PEND-014 | Seguridad de endpoints nuevos | R03 / R04 / R05 |
| G1-PEND-015 | Ejecutar pruebas de conformidad | DT-BE-07 |
| G1-PEND-016 | Definir base numérica de `record_index`, tratamiento del cuerpo completamente vacío y cómputo de registros no identificables para `max_batch_events` | RESUELTO EN DISEÑO DOCUMENTAL — G1-D32 |
| G1-PEND-017 | Incorporar en R06 la excepción `application/x-ndjson` para G1-EP-001 y alinear el uso de HTTP 413 para exceso de cantidad de registros | RESUELTO EN DISEÑO DOCUMENTAL — DT-BE v1.4 §12.8.8; la implementación y las pruebas siguen pendientes |
| G1-PEND-018 | Integrar en A2/DT-BE la concreción de nulabilidad, serialización y matriz de campos condicionales aprobada en G1-D30 | RESUELTO EN DISEÑO DOCUMENTAL — DT-BE v1.4 §11.27.2.1; la implementación y las pruebas siguen pendientes |

#### 11.29.14 Criterios de cierre de G1

G1 podrá declararse **RESUELTO EN DISEÑO DOCUMENTAL** cuando estén aprobados los endpoints restantes; framing y validaciones estén completamente trazados; duplicados, secuencias y terminales tengan reglas completas; persistencia y recuperación estén coordinadas con A3; idempotencia y concurrencia con A4; contenido multimodal incluido `archive` esté especificado; seguridad esté integrada con R03/R04/R05; parámetros del Grupo B estén coordinados; y matriz de trazabilidad y pruebas estén completas. La integración de A2 y la alineación R06/NDJSON/HTTP 413 ya constan en DT-BE v1.4, pero no bastan para cerrar G1.

Este estado no implica implementación ni pruebas ejecutadas. Se registrarán por separado.

---

#### 11.29.A — Procesamiento y confirmación

```mermaid
flowchart TD
    A["Agente prepara lote NDJSON"] --> B["Backend recibe lote"]
    B --> C["Autenticación y autorización"]
    C --> D{"¿Lote admitido?"}
    D -- "No" --> E["Error HTTP de admisión"]
    D -- "Sí" --> F["Validar cada evento"]
    F --> G["Comprobar event_id y sequence"]
    G --> H["Clasificar cada evento"]
    H --> I["Persistir eventos aceptados"]
    I --> J["Construir ACK por evento"]
    J --> K["Calcular estado global del lote"]
    K --> L["Emitir ACK"]
    L --> M{"¿Hay rechazos o incertidumbre?"}
    M -- "Sí" --> N["Consultar estado y reconciliar"]
    M -- "No" --> O["Continuar con siguiente lote"]
    N --> O
```

#### 11.29.B — Recuperación

```mermaid
sequenceDiagram
    participant A as Agente
    participant B as Backend
    participant P as Persistencia
    A->>B: POST lote NDJSON
    B->>B: Validación y deduplicación
    B->>P: Persistir eventos aceptados
    P-->>B: Resultado de persistencia
    Note over A,B: Interrupción antes del ACK
    A->>B: GET stream-state
    B->>P: Consultar evidencia persistida
    P-->>B: Eventos/secuencias persistidas
    B-->>A: Estado reconciliable
    A->>B: POST retransmisión de pendientes
    B->>B: Deduplicar y validar
    B->>P: Persistir eventos faltantes
    P-->>B: Confirmación
    B-->>A: ACK individual por evento
```

#### 11.29.C — Aceptación parcial

```mermaid
flowchart LR
    A["Lote de 5 eventos"] --> B["EVT-001<br/>PERSISTED"]
    A --> C["EVT-002<br/>DUPLICATE"]
    A --> D["EVT-003<br/>REJECTED"]
    A --> E["EVT-004<br/>PERSISTED"]
    A --> F["EVT-005<br/>PERSISTED"]
    B --> G["ACK: PARTIAL_SUCCESS"]
    C --> G
    D --> G
    E --> G
    F --> G
```

El ejemplo es ilustrativo. La persistencia de eventos posteriores a una secuencia rechazada queda pendiente de aprobación y de las reglas A3.

---

**Fin del anexo BE-PEND-003-G1 v0.5.**

---

## Nota final de control

Esta versión 0.7 constituye una propuesta de trabajo integrada G1 + G2. La búsqueda de fuentes originales TMO/RET/CB queda cerrada conforme al conjunto documental existente; la revisión G2 se apoya en las restricciones conceptuales aprobadas y no crea reglas retrospectivas. No reemplaza DT-BE v1.4 hasta que el contenido sea revisado, las propuestas aprobadas y la consolidación incorporada formalmente al documento maestro. La futura integración deberá mantener una sola referencia normativa vigente y conservar los estados diferenciados de decisiones, pendientes, implementación y pruebas.
