# GIAR-ORION — BE-PEND-007
## Especificación contractual CT-02 — Resultado del establecimiento de contexto controlado

| Campo | Valor |
|---|---|
| **Código** | BE-PEND-007-CT02 |
| **Título** | Especificación contractual CT-02 — Resultado del establecimiento de contexto controlado |
| **Versión** | 2.1 |
| **Fecha** | 29/11/2026 |
| **Estado** | **EN DEFINICIÓN — criterios conceptuales y funcionales CT02-P01 a CT02-P31 aprobados; especificación técnica, implementación, integración y pruebas pendientes** |
| **Iniciativa** | FE-03.1 — Backend / BE-PEND-007 |
| **Documento de referencia principal** | BE-PEND-007 — Supervisión de runtime y contrato de salud funcional de ORION CORE y Message Broker, v1.5 |
| **Referencias relacionadas** | BE07-DT-002 a BE07-DT-016; MCI-005 a MCI-008 |
| **Contrato relacionado** | CT-01 — Solicitud de establecimiento de contexto |
| **Artefacto fuente** | Este archivo Markdown (`.md`) |

> **Nota de estado:** esta versión 2.1 actualiza acumulativamente CT-02 v2.0 e incorpora CT02-P25 a CT02-P31, aprobados expresamente entre el 27/11/2026 y el 29/11/2026. Se conservan los criterios y decisiones aprobados CT02-P01 a CT02-P24, las tablas, los ejemplos JSON conceptuales y los pendientes técnicos anteriores. Se mantiene la estructura documental y el estilo HTML de BE-PEND-007 v1.5. La aprobación de criterios es funcional/documental y no acredita implementación, integración ni ejecución satisfactoria de pruebas.

---

# Control documental

## Historial de versiones

| Versión | Fecha | Descripción | Estado |
|---|---|---|---|
| 0.1 | 26/11/2026 | Primera consolidación documental de CT-02: criterios P01–P05 aprobados, resultados, respuestas progresivas, identificación/correlación, evidencias referenciadas, ejemplos JSON y pendientes técnicos.  | EN DEFINICIÓN |
| 0.2 | 26/11/2026 | Incorporación de CT02-P06 aprobado: tratamiento de errores, rechazos y resultados no concluyentes; compatibilidad con BE07-DT-016; reglas de duplicados, mensajes tardíos y recuperación; actualización del estado y pendientes técnicos.  | EN DEFINICIÓN |
| 0.3 | 26/11/2026 | Incorporación de CT02-P07 aprobado: semántica y evolución de resultados progresivos; tratamiento de `INDETERMINATE` seguido de evidencia recuperada; preservación del historial y delimitación CT-02 frente a CT-06/CT-07; actualización de estado y pendientes técnicos.  | EN DEFINICIÓN |
| 0.4 | 26/11/2026 | Incorporación de CT02-P08 aprobado: validación contractual de identidad de emisor y destinatario, correlación, operación, resultados y referencias a evidencias; regla especial para `ESTABLISHED`; tratamiento de respuestas inválidas, inconsistentes y duplicadas; actualización del estado y pendientes técnicos.  | EN DEFINICIÓN |
| 0.5 | 26/11/2026 | Incorporación de CT02-P09 aprobado: tratamiento conceptual de respuestas CT-02 y eventos CT-06 recibidos fuera de orden o concurrentemente; conservación de ambos flujos, distinción entre resultado histórico e interrupción posterior, límites de inferencia temporal y compatibilidad con BE07-DT-010; actualización del estado y pendientes técnicos.  | EN DEFINICIÓN |
| 0.6 | 26/11/2026 | Incorporación de CT02-P10 aprobado: verificación de correspondencia exacta entre los identificadores de CT-01 y CT-02, con especial atención a `context_id`; tratamiento de respuestas inconsistentes, conservación para diagnóstico y prohibición de habilitar o alterar resultados contractuales válidos ante discrepancias; actualización del estado y pendientes técnicos.  | EN DEFINICIÓN |
| 0.7 | 26/11/2026 | Incorporación de CT02-P11 aprobado: diferenciación entre retransmisión del mismo mensaje, reutilización inconsistente de `message_id` y nueva respuesta progresiva; conservación de trazabilidad y prevención de efectos repetidos; incorporación de CT02-T19 y actualización del estado documental.  | EN DEFINICIÓN |
| 0.8 | 26/11/2026 | Incorporación de CT02-P12 aprobado: tratamiento de respuestas progresivas contradictorias o incompatibles; preservación del resultado histórico y de las evidencias; diferenciación entre resultado progresivo y evento posterior; aclaración de que no se crean transiciones ni se autoriza recuperación no contemplada; incorporación de CT02-T20 y actualización del estado documental.  | EN DEFINICIÓN |
| 0.9 | 26/11/2026 | Incorporación de CT02-P13 aprobado: tratamiento de respuestas CT-02 recibidas durante o después del cierre iniciado mediante CT-09 y confirmado mediante CT-10; preservación del resultado histórico, del cierre confirmado y de la condición terminal de `CERRADO`; prohibición de habilitar, reabrir o reutilizar el contexto por una respuesta tardía; incorporación de CT02-T21 y actualización del estado documental.  | EN DEFINICIÓN |
| 1.0 | 26/11/2026 | Incorporación de CT02-P14 aprobado: tratamiento de respuestas CT-02 después de reinicios de ORION CORE o Message Broker; reconstrucción y verificación del historial contractual, distinción de identidades de instancia, preservación de la trazabilidad, reconciliación sin transferencia de autoridad y prohibición de presumir vigencia de autorizaciones, aislamiento o habilitación; incorporación de CT02-T22 y actualización del estado documental.  | EN DEFINICIÓN |
| 1.1 | 26/11/2026 | Incorporación de CT02-P15 aprobado: tratamiento de pérdida, corrupción, indisponibilidad e inconsistencia de registros históricos y evidencias; conservación de originales, recuperación parcial, evaluación no concluyente cuando la evidencia sea insuficiente y reevaluaciones posteriores sin alterar el historial; incorporación de CT02-T23 y actualización del estado documental.  | EN DEFINICIÓN |
| 1.2 | 26/11/2026 | Incorporación de CT02-P16 aprobado: tratamiento de la indisponibilidad de ORION CORE o Message Broker durante el intercambio CT-01/CT-02; preservación de solicitudes, respuestas y evidencias; distinción entre falta de recepción, falta de respuesta, retransmisión y nueva respuesta progresiva; recuperación de comunicación sin presumir procesamiento ni repetir efectos; incorporación de CT02-T24 y actualización del estado documental.  | EN DEFINICIÓN |
| 1.3 | 26/11/2026 | Incorporación de CT02-P17 aprobado: tratamiento de la decisión interna de CORE de abandonar una solicitud CT-01 antes de recibir CT-02; diferenciación entre abandono, cancelación efectiva y cierre contractual CT-09/CT-10; preservación de trazabilidad, respuestas tardías y autoridades independientes; aclaración de que no se incorpora CT-11 ni una operación de cancelación; incorporación de CT02-T25 para evaluar la necesidad de una operación contractual específica y actualización del estado documental.  | EN DEFINICIÓN |
| 1.4 | 26/11/2026 | Incorporación de CT02-P18 aprobado: diferenciación entre la vigencia de la necesidad funcional de CORE, la eventual vigencia contractual de CT-01 y la expiración de autorizaciones temporales conforme a BE07-DT-005/DT-006; establecimiento de que el mero transcurso del tiempo no produce expiración, rechazo ni cancelación contractual de CT-01 mientras no exista una regla específica aprobada; tratamiento de respuestas posteriores a la obsolescencia de la necesidad; incorporación de CT02-T26 para evaluar si se requiere una vigencia contractual y actualización del estado documental.  | EN DEFINICIÓN |
| 1.5 | 26/11/2026 | Incorporación de CT02-P19 aprobado: tratamiento de solicitudes CT-01 concurrentes para un mismo `context_id` o para contextos diferentes; separación de las identidades de solicitud, operación y contexto; correspondencia independiente de respuestas y evidencias; tratamiento de abandono, cierre y respuestas concurrentes; aclaración de que no se define un mecanismo técnico de bloqueo, exclusión mutua, serialización, prioridad ni procesamiento paralelo; incorporación de CT02-T27 para especificar los requisitos técnicos de concurrencia y consistencia por contexto.  | EN DEFINICIÓN |
| 1.6 | 26/11/2026 | Incorporación de CT02-P20 aprobado: definición del alcance del cierre CT-09 sobre el contexto completo cuando existen solicitudes CT-01 concurrentes; tratamiento de solicitudes pendientes, respuestas tardías, solicitudes en tránsito y nuevas solicitudes recibidas durante o después del cierre; preservación de historiales y responsabilidades independientes; aclaración de que CT-02 no confirma el cierre del contexto; incorporación de CT02-T28 para determinar el resultado contractual aplicable a una nueva CT-01 dirigida a un contexto `CERRADO`, sin asignar automáticamente `REJECTED` ni autorizar reapertura o reutilización.  | EN DEFINICIÓN |
| 1.7 | 26/11/2026 | Incorporación de CT02-P21 aprobado: diferenciación y conservación de evidencias por solicitud/operación, evidencias del ciclo de vida del contexto y evidencias propias del cierre CT-09/CT-10; preservación de procedencia, identidad, referencias y evaluaciones históricas; tratamiento de solicitudes pendientes al momento del cierre, evidencias compartidas justificadas, respuestas tardías y recuperación posterior sin alterar hechos ni resultados anteriores; incorporación de CT02-T29 para especificar técnicamente la relación, procedencia y conservación de evidencias concurrentes y del cierre.  | EN DEFINICIÓN |
| 1.8 | 26/11/2026 | Incorporación de CT02-P22 aprobado: diferenciación entre eventos CT-06 y evidencias, preservación de identidades y procedencias, relación justificable sin asociación automática, tratamiento de evidencias vinculadas a resultados CT-02 y transiciones posteriores, interrupciones posteriores a ESTABLISHED, concurrencia y recepción fuera de orden, responsabilidades de Broker y CORE y escenarios conceptuales; incorporación de CT02-T30 para especificar técnicamente la relación, procedencia y conservación de evidencias asociadas a eventos CT-06. Se actualizan alcance, estado documental y control de cambios; se conserva íntegra la versión 1.7.  | EN DEFINICIÓN |
| 1.9 | 27/11/2026 | Incorporación de CT02-P23 aprobado: evolución y consistencia de las referencias a evidencias entre respuestas progresivas CT-02; independencia de identidades de respuesta y evidencia; conservación de referencias, procedencia y aplicabilidad; correspondencia entre resultados y evidencias; tratamiento de corrección, recuperación, retransmisiones y nuevas respuestas; responsabilidades diferenciadas de Broker y CORE; incorporación de CT02-T31 para especificar técnicamente la trazabilidad y evolución de referencias a evidencias. Se actualizan alcance, estado documental y control de cambios; se conserva íntegra la versión 1.8.  | EN DEFINICIÓN |
| 2.0 | 27/11/2026 | Incorporación de CT02-P24 aprobado: alcance temporal y vigencia probatoria de las evidencias; diferenciación entre valor histórico, aplicabilidad a una evaluación y capacidad para demostrar condiciones posteriores; separación de momentos de hecho, producción, recepción/transmisión y evaluación; tratamiento de evidencias de establecimiento, actuaciones posteriores, reevaluaciones y autorizaciones temporales. Incorporación de CT02-T32 para especificar técnicamente las referencias temporales y la aplicabilidad probatoria. Se adopta la estructura documental y el estilo HTML de BE-PEND-007 v1.5, preservando íntegramente el contenido aprobado anterior y la versión 1.9. | EN DEFINICIÓN |
| 2.1 | 29/11/2026 | Incorporación acumulativa de CT02-P25 a CT02-P31: correspondencia entre evidencias y condiciones; contradicciones entre evidencias; admisibilidad; evidencias parciales o truncadas; rectificación, retirada y sustitución; propagación del impacto sobre evaluaciones dependientes; y concurrencia de modificaciones. Se agregan CT02-T33 a CT02-T39, se actualizan matriz de estado, alcance, índice y referencias internas. Se conserva CT-02 v2.0 como versión anterior. No se definen mecanismos técnicos concretos ni se acredita implementación, integración o pruebas. | EN DEFINICIÓN |

## Convenciones de estado

- **APROBADO:** criterio aceptado expresamente por el usuario en el alcance indicado.
- **PROPUESTA:** solución planteada que todavía requiere aprobación.
- **PENDIENTE:** definición que debe resolverse.
- **NO EVALUADO:** no se ha realizado una evaluación de implementación o integración.
- **NO REALIZADO:** no se han ejecutado las pruebas correspondientes.

## Regla de lectura

La aprobación de los criterios CT02-P01 a CT02-P31 es funcional/documental. No selecciona automáticamente campos, tipos, esquema JSON, endpoints, protocolo, transporte, almacenamiento, formatos temporales, algoritmos ni mecanismos de implementación. Tampoco acredita implementación, integración o pruebas.

---

# Índice

- [1. Propósito](#sec-1)
- [2. Alcance y límites](#sec-2)
- [3. Ubicación de CT-02 en el modelo contractual](#sec-3)
- [4. Base documental y decisiones relacionadas](#sec-4)
- [5. CT02-P01 — Clasificación de los resultados](#sec-5)
- [6. CT02-P02 — Respuestas progresivas y relación con CT-06](#sec-6)
- [7. CT02-P03 — Identificación, correlación y orden de las respuestas](#sec-7)
- [8. CT02-P04 — Evidencias, motivos y referencias](#sec-8)
- [9. CT02-P05 — Requisitos de evidencia según el resultado](#sec-9)
- [10. CT02-P06 — Tratamiento de errores, rechazos y resultados no concluyentes](#sec-10)
- [11. CT02-P07 — Finalidad y evolución de los resultados progresivos](#sec-11)
- [12. CT02-P08 — Validación contractual de las respuestas CT-02](#sec-12)
- [13. CT02-P09 — Tratamiento de respuestas fuera de orden y concurrencia entre CT-02 y CT-06](#sec-13)
- [14. CT02-P10 — Correspondencia entre la respuesta CT-02 y el contexto solicitado](#sec-14)
- [15. CT02-P11 — Tratamiento de respuestas duplicadas y retransmisiones](#sec-15)
- [16. CT02-P12 — Tratamiento de respuestas progresivas contradictorias o incompatibles](#sec-16)
- [17. CT02-P13 — Respuestas CT-02 recibidas durante o después del proceso de cierre del contexto](#sec-17)
- [18. CT02-P14 — Tratamiento de respuestas CT-02 después del reinicio de ORION CORE o Message Broker](#sec-18)
- [19. CT02-P15 — Pérdida, corrupción e inconsistencia de registros históricos y evidencias](#sec-19)
- [20. CT02-P16 — Indisponibilidad de CORE o Message Broker durante el intercambio CT-01/CT-02](#sec-20)
- [21. CT02-P17 — Abandono o cancelación de una solicitud CT-01 antes de recibir CT-02](#sec-21)
- [22. CT02-P18 — Vigencia temporal y expiración de la necesidad de una solicitud CT-01](#sec-22)
- [23. CT02-P19 — Concurrencia de solicitudes CT-01 para un mismo contexto o para contextos diferentes](#sec-23)
- [24. CT02-P20 — Relación entre solicitudes CT-01 concurrentes y el cierre del contexto mediante CT-09](#sec-24)
- [25. CT02-P21 — Relación entre las evidencias de solicitudes CT-01 concurrentes y el cierre del contexto](#sec-25)
- [26. CT02-P22 — Relación entre las evidencias de CT-02 y los eventos del ciclo de vida comunicados mediante CT-06](#sec-26)
- [27. CT02-P23 — Evolución y consistencia de las referencias a evidencias entre respuestas progresivas CT-02](#sec-27)
- [28. CT02-P24 — Alcance temporal y vigencia probatoria de las evidencias asociadas a CT-02](#sec-28)
- [29. CT02-P25 — Correspondencia entre evidencias y condiciones funcionales respaldadas](#sec-29)
- [30. CT02-P26 — Tratamiento de evidencias contradictorias sobre una misma condición funcional](#sec-30)
- [31. CT02-P27 — Admisibilidad de las evidencias para su evaluación funcional](#sec-31)
- [32. CT02-P28 — Tratamiento de evidencias incompletas, parciales o truncadas](#sec-32)
- [33. CT02-P29 — Rectificación, retirada y sustitución de evidencias](#sec-33)
- [34. CT02-P30 — Propagación del impacto de las modificaciones de evidencias sobre las evaluaciones dependientes](#sec-34)
- [35. CT02-P31 — Concurrencia y orden de procesamiento de modificaciones de evidencias](#sec-35)
- [36. Ejemplos JSON conceptuales](#sec-36)
- [37. Estado de CT-02](#sec-37)
- [38. Aspectos pendientes de especificación técnica](#sec-38)

---
<a id="sec-1"></a>
## 1. Propósito

Este documento registra y organiza el trabajo realizado sobre el contrato **CT-02 — Resultado del establecimiento de contexto**, perteneciente a BE-PEND-007.

Incluye los criterios aprobados CT02-P01 a CT02-P31, las tablas de resultados y responsabilidades, ejemplos JSON conceptuales, el tratamiento de evidencias y los aspectos que todavía requieren definición técnica.

Su finalidad es preservar la trazabilidad de las decisiones y servir como base para la posterior especificación técnica del contrato.

<a id="sec-2"></a>
## 2. Alcance y límites

CT-02 es la comunicación de **Message Broker hacia ORION CORE** mediante la cual Broker informa los resultados de la solicitud de establecimiento recibida mediante CT-01.

Este documento:

- registra los criterios conceptuales y funcionales aprobados para CT-02;
- documenta los resultados posibles y su relación con los estados internos del contexto;
- diferencia CT-02 de CT-06;
- documenta la identificación, correlación y secuencia de respuestas progresivas;
- establece criterios para las referencias a evidencias;
- presenta ejemplos JSON ilustrativos compatibles con MCI-005 a MCI-008;
- establece los criterios de validación contractual de las respuestas CT-02 por parte de CORE;
- establece la correspondencia obligatoria entre la identidad del contexto solicitado y la informada en CT-02;
- establece el tratamiento conceptual de retransmisiones, mensajes duplicados y nuevas respuestas progresivas mediante la identidad `message_id`;
- establece criterios para evaluar respuestas progresivas contradictorias o incompatibles dentro de una misma operación;
- establece el tratamiento de respuestas CT-02 recibidas durante o después del proceso de cierre iniciado mediante CT-09 y confirmado mediante CT-10;
- establece el tratamiento de respuestas CT-02 después del reinicio de ORION CORE o Message Broker, preservando identidad de instancias, reconstrucción histórica, reconciliación y vigencia operativa;
- establece el tratamiento conceptual de pérdidas, corrupción, indisponibilidad e inconsistencias de registros históricos y evidencias, incluyendo recuperación parcial y reevaluaciones posteriores;
- establece el tratamiento conceptual de la indisponibilidad de ORION CORE o Message Broker durante el intercambio CT-01/CT-02, la preservación de respuestas y solicitudes, y la recuperación de la comunicación sin presumir recepción, procesamiento ni repetir efectos;
- establece el tratamiento conceptual de la decisión interna de CORE de abandonar una solicitud CT-01 antes de recibir CT-02, diferenciándola de una cancelación efectiva en Broker y del cierre contractual mediante CT-09/CT-10;
- establece la distinción entre la vigencia de la necesidad funcional de CORE, la eventual vigencia contractual de CT-01 y la expiración de las autorizaciones temporales definidas en BE07-DT-005 y DT-006;
- establece criterios para la concurrencia de solicitudes CT-01 que refieren al mismo `context_id` o a contextos diferentes, preservando la identidad independiente de solicitud, operación y contexto, la correspondencia de respuestas y evidencias, y las responsabilidades de CORE y Broker;
- establece la relación entre solicitudes CT-01 concurrentes y el cierre del contexto mediante CT-09/CT-10, incluyendo el alcance del cierre, el tratamiento de solicitudes pendientes, respuestas tardías y solicitudes recibidas durante o después del cierre;
- establece la relación entre las evidencias de solicitudes CT-01 concurrentes y el cierre del contexto, preservando la procedencia y el historial de cada solicitud, las evidencias del ciclo de vida del contexto y las evidencias propias del cierre confirmado mediante CT-10;
- establece la relación entre las evidencias y los eventos CT-06 del ciclo de vida del contexto, preservando sus identidades, procedencia y significados independientes, así como su correspondencia verificable con respuestas CT-02, transiciones posteriores y evidencias relacionadas;
- establece criterios para la evolución y consistencia de las referencias a evidencias entre respuestas progresivas CT-02 de una misma solicitud CT-01, preservando las evidencias originales, su aplicabilidad, la trazabilidad de cada respuesta y las evaluaciones históricas;
- establece el alcance temporal y la vigencia probatoria de las evidencias, diferenciando el hecho respaldado, el momento de producción/recepción/evaluación y la aplicabilidad de una evidencia a condiciones posteriores;
- establece la correspondencia entre cada evidencia y las afirmaciones o condiciones funcionales que pretende respaldar;
- establece el tratamiento de evidencias contradictorias sobre una misma condición funcional;
- diferencia la admisibilidad de una evidencia respecto de su suficiencia para demostrar una condición;
- establece el tratamiento de evidencias incompletas, parciales o truncadas y de la información complementaria posterior;
- establece la rectificación, retirada y sustitución de evidencias sin alterar los registros originales;
- establece cómo se identifica y propaga el impacto de modificaciones de evidencias sobre evaluaciones dependientes;
- establece el tratamiento de modificaciones concurrentes de evidencias y la preservación de su identidad, precedencia y trazabilidad;
- establece el tratamiento conceptual de respuestas fuera de orden y de la concurrencia entre CT-02 y CT-06;
- identifica aspectos técnicos todavía pendientes.

Este documento **no**:

- reemplaza ni modifica BE-PEND-007 v1.5;
- modifica el documento CT-01 v0.1, DES-M20 ni el DT-BE maestro;
- constituye un esquema JSON normativo;
- define endpoints, protocolo, transporte, colas o mecanismo interno de comunicación;
- define el catálogo definitivo de `reason_code` o `evidence_type`;
- selecciona tecnología o estructura física de almacenamiento;
- define el mecanismo técnico de recuperación o validación de evidencias;
- define un algoritmo de orden global entre CT-02 y CT-06, sincronización de relojes o procedimiento técnico de reconciliación;
- define un mecanismo automático de asociación entre eventos CT-06 y evidencias, ni presume que la recepción de un evento implique validación de evidencia o que la existencia de evidencia implique emisión/recepción de un evento;
- define un mecanismo técnico de versionado, sustitución, invalidación o actualización de evidencias entre respuestas progresivas CT-02, ni un algoritmo automático para determinar su aplicabilidad; estos aspectos permanecen pendientes de especificación técnica;
- define formatos de timestamps, sincronización de relojes, plazos de vigencia general, caducidad automática de evidencias, ventanas temporales, tolerancias ni algoritmos para determinar continuidad de condiciones;
- define un algoritmo automático para asociar evidencias con afirmaciones o condiciones funcionales, resolver contradicciones o ponderar la fiabilidad de evidencias;
- define un procedimiento técnico de admisibilidad, un algoritmo de reconstrucción de evidencias parciales/truncadas, ni un mecanismo automático de rectificación, retirada o sustitución;
- define un algoritmo de propagación de impacto, un grafo técnico de dependencias, un mecanismo de concurrencia, bloqueo, serialización o resolución de modificaciones concurrentes de evidencias;
- define mecanismos técnicos de verificación de correspondencia de identificadores, deduplicación, validación automatizada de evolución de resultados, autenticación o integridad;
- define tiempos máximos de espera, cancelaciones automáticas, reintentos de CT-09/CT-10 ni algoritmos técnicos de reconciliación durante el cierre;
- define cómo se generan o cambian los identificadores de instancia tras un reinicio, ni mecanismos técnicos de recuperación de registros, reconstrucción de operaciones pendientes o reconciliación automática;
- define tecnologías de almacenamiento, algoritmos de integridad o autenticidad, detección de corrupción, políticas de backup o retención, procedimientos técnicos de restauración o reparación, ni algoritmos automáticos de reconciliación de registros y evidencias;
- define timeouts, cantidad o intervalo de reintentos, colas de mensajes, mecanismos de confirmación de recepción, expiración de mensajes, políticas de retransmisión ni procedimientos técnicos de recuperación de comunicaciones;
- define una operación contractual de cancelación de CT-01, un eventual CT-11, un mensaje o endpoint de cancelación, ni un mecanismo técnico para interrumpir el procesamiento en Broker; la necesidad de una operación contractual adicional queda pendiente de análisis;
- establece un plazo máximo, timeout o expiración contractual automática para CT-01; mientras no exista una regla contractual específica aprobada, el mero transcurso del tiempo no produce su expiración, rechazo o cancelación; la necesidad de una eventual vigencia contractual queda pendiente de análisis;
- define mecanismos técnicos de concurrencia, bloqueo, exclusión mutua, serialización, prioridad, procesamiento paralelo o detección automática de conflictos entre solicitudes CT-01; estos aspectos permanecen pendientes de especificación técnica;
- declara CT-02 implementado, integrado o probado.

<a id="sec-3"></a>
## 3. Ubicación de CT-02 en el modelo contractual

CT-02 es la segunda operación del modelo contractual conceptual CORE–Broker definido en BE07-DT-009.

| Código | Operación conceptual | Dirección |
|---|---|---|
| CT-01 | Solicitud de establecimiento de contexto | ORION CORE → Message Broker |
| CT-02 | Resultado del establecimiento | Message Broker → ORION CORE |
| CT-03 | Autorización de comienzo | ORION CORE → Message Broker |
| CT-04 | Confirmación de inicio efectivo | Message Broker → ORION CORE |
| CT-05 | Renovación de autorización | ORION CORE → Message Broker |
| CT-06 | Eventos y transiciones | Message Broker → ORION CORE |
| CT-07 | Notificación de interrupción | Message Broker → ORION CORE |
| CT-08 | Notificación de finalización | Message Broker → ORION CORE |
| CT-09 | Solicitud de cierre | ORION CORE → Message Broker |
| CT-10 | Confirmación de cierre | Message Broker → ORION CORE |

CT-02 informa el resultado de la solicitud CT-01. No autoriza el comienzo de las comprobaciones: la transición a `HABILITADO` corresponde a ORION CORE conforme a BE07-DT-003 y BE07-DT-004.

<a id="sec-4"></a>
## 4. Base documental y decisiones relacionadas

El diseño de CT-02 debe mantenerse compatible con:

- **BE07-DT-002:** CORE genera la identidad del contexto; Broker verifica legitimidad, registra el contexto y aplica las restricciones.
- **BE07-DT-003:** diferencia los estados internos `REGISTRADO`, `AISLAMIENTO_CONFIRMADO`, `HABILITADO`, `RECHAZADO`, entre otros.
- **BE07-DT-004:** define las transiciones y autoridades del ciclo de vida; CORE es responsable de la transición a `HABILITADO`.
- **BE07-DT-009:** define CT-02 como resultado del establecimiento y CT-06 como comunicación de eventos y transiciones.
- **BE07-DT-010:** contempla recuperación, reconciliación y tratamiento de duplicados/fuera de orden.
- **BE07-DT-011:** establece principios de seguridad de los contratos.
- **BE07-DT-012:** establece criterios de persistencia y conservación.
- **BE07-DT-014:** diferencia identidad, correlación, secuenciación y marcas temporales.
- **BE07-DT-015:** diferencia eventos, evidencias, evaluaciones y referencias.
- **BE07-DT-016:** diferencia errores, excepciones, resultados y evaluaciones.
- **MCI-005:** `message_id` identifica cada mensaje individual.
- **MCI-006:** `sender` y `recipient` contienen `component_id` e `instance_id`.
- **MCI-007:** diferencia `timestamp`, `emitted_at` y `received_at`.
- **MCI-008:** contempla `sequence` cuando el intercambio requiera reconstrucción de orden lógico.

Las referencias anteriores no amplían por sí solas el alcance aprobado de CT-02. Los detalles de implementación que no estén expresamente aprobados permanecen pendientes.

<a id="sec-5"></a>
## 5. CT02-P01 — Clasificación de los resultados

**Estado: APROBADO**

Se aprueban cuatro resultados para CT-02:

| Resultado | Significado | Criterio |
|---|---|---|
| `ACCEPTED` | Solicitud aceptada y contexto registrado. | El contexto alcanzó `REGISTRADO`; esto no confirma el aislamiento ni habilita el comienzo. |
| `REJECTED` | Solicitud o establecimiento rechazado. | Existe una condición que impide continuar y el contexto alcanza `RECHAZADO`, conforme a las transiciones aplicables. |
| `ESTABLISHED` | Contexto registrado y aislamiento confirmado. | Broker verificó ambas condiciones y el estado informado es `AISLAMIENTO_CONFIRMADO`. |
| `INDETERMINATE` | Resultado no concluyente. | No existe evidencia suficiente para determinar satisfactoriamente el resultado. |

### 5.1. Separación entre resultado y estado interno

El resultado de CT-02 y el estado interno del contexto son conceptos diferentes.

| Resultado CT-02 | Estado interno asociado |
|---|---|
| `ACCEPTED` | `REGISTRADO` |
| `REJECTED` | `RECHAZADO` |
| `ESTABLISHED` | `AISLAMIENTO_CONFIRMADO` |
| `INDETERMINATE` | Último estado verificable, si existe |

`ACCEPTED` no equivale a establecimiento satisfactorio. `ESTABLISHED` requiere registro y confirmación efectiva del aislamiento.

CT-02 no puede informar `HABILITADO`, porque esa transición corresponde a ORION CORE.

<a id="sec-6"></a>
## 6. CT02-P02 — Respuestas progresivas y relación con CT-06

**Estado: APROBADO**

Criterios aprobados:

1. CT-02 puede emitir más de una respuesta para una misma solicitud CT-01.
2. Las respuestas progresivas conservan `request_id`, `operation_id` y `correlation_id`.
3. Cada respuesta tiene un `message_id` propio.
4. `ACCEPTED` informa que la solicitud fue aceptada y el contexto registrado.
5. `ESTABLISHED` informa que el contexto está registrado y el aislamiento fue confirmado.
6. CT-06 mantiene su responsabilidad de comunicar eventos y transiciones.
7. CT-02 y CT-06 conservan responsabilidades diferenciadas y no sustituyen ni duplican sus funciones.
8. `ACCEPTED` no habilita el comienzo de las comprobaciones.

### 6.1. Diferencia funcional CT-02 / CT-06

| Contrato | Responsabilidad |
|---|---|
| CT-02 | Comunicar el resultado de la solicitud de establecimiento. |
| CT-06 | Comunicar eventos y transiciones del ciclo de vida del contexto. |

La recepción de un evento CT-06 no reemplaza la respuesta contractual CT-02. La respuesta CT-02 tampoco sustituye el registro de eventos que corresponda.

<a id="sec-7"></a>
## 7. CT02-P03 — Identificación, correlación y orden de las respuestas

**Estado: APROBADO**

Criterios aprobados:

1. Cada respuesta CT-02 tendrá un `message_id` único.
2. Las respuestas conservarán los identificadores de la solicitud CT-01 original.
3. `context_id` identificará el mismo contexto durante todo el intercambio.
4. `sender` identificará la instancia concreta de Broker que responde.
5. `recipient` identificará la instancia de CORE destinataria.
6. Se utilizará `sequence` cuando sea necesario reconstruir el orden lógico de respuestas progresivas.
7. La secuencia será local al componente y flujo correspondiente, sin establecer un orden global entre CT-02 y CT-06.
8. No se incorporará por ahora un identificador adicional de respuesta.

### 7.1. Comportamiento de los identificadores

| Campo | Comportamiento en CT-02 |
|---|---|
| `message_id` | Nuevo para cada respuesta transmitida. |
| `request_id` | Se conserva desde CT-01. |
| `operation_id` | Se conserva desde CT-01. |
| `correlation_id` | Se conserva desde CT-01. |
| `context_id` | Identifica el mismo contexto solicitado. |
| `sender` | Identifica la instancia concreta de Broker emisora. |
| `recipient` | Identifica la instancia de CORE destinataria. |
| `sequence` | Se utiliza cuando sea necesario reconstruir el orden lógico, según MCI-008. |

La secuencia es local al componente y flujo correspondiente. No implica orden global, sincronización global ni causalidad entre CT-02 y CT-06.

<a id="sec-8"></a>
## 8. CT02-P04 — Evidencias, motivos y referencias

**Estado: APROBADO — ALTERNATIVA B (EVIDENCIAS REFERENCIADAS)**

Criterios aprobados:

1. CT-02 diferenciará resultado, estado interno, motivo y evidencia.
2. `reason` se utilizará cuando corresponda explicar un rechazo o resultado no concluyente.
3. `evidence` identificará la evidencia que respalda el resultado.
4. Las evidencias conservarán su identidad propia mediante `evidence_id`.
5. La evidencia identificará a su productor.
6. CT-02 utilizará referencias a evidencias, sin exigir incorporar su contenido completo.
7. Los códigos de motivos y tipos de evidencia tendrán un catálogo específico pendiente de definición.
8. La referencia no implicará que CORE haya validado automáticamente la evidencia.

### 8.1. Separación conceptual

| Elemento | Función |
|---|---|
| `result` | Comunica el resultado de la operación. |
| `context_state` | Informa el estado interno alcanzado. |
| `reason` | Explica el motivo cuando corresponde. |
| `evidence` | Identifica o referencia la evidencia que respalda el resultado. |

La evidencia referenciada conserva identidad propia. La referencia no equivale a la validación de su integridad, autenticidad o suficiencia por parte de CORE.

<a id="sec-9"></a>
## 9. CT02-P05 — Requisitos de evidencia según el resultado

**Estado: APROBADO**

Criterios aprobados:

1. Todo resultado CT-02 deberá estar respaldado por evidencia identificable.
2. `ESTABLISHED` requiere evidencia de registro y aislamiento confirmado.
3. `REJECTED` requiere evidencia que permita identificar la condición de rechazo.
4. `INDETERMINATE` debe conservar las evidencias disponibles, incluso cuando sean insuficientes para confirmar el establecimiento.
5. `ACCEPTED` requiere evidencia del registro efectivo del contexto.
6. La ausencia de evidencia no podrá sustituirse por una afirmación de cumplimiento.
7. Broker será responsable de producir y conservar las evidencias propias de su actuación.
8. CORE recibirá las referencias y realizará las evaluaciones que correspondan según sus responsabilidades.

### 9.1. Matriz de evidencia por resultado

| Resultado CT-02 | Evidencia requerida |
|---|---|
| `ACCEPTED` | Evidencia de aceptación y registro efectivo del contexto. |
| `ESTABLISHED` | Evidencia de registro y confirmación efectiva del aislamiento. |
| `REJECTED` | Evidencia de la condición que provocó el rechazo. |
| `INDETERMINATE` | Evidencia disponible que permita explicar por qué no pudo determinarse el resultado, aunque sea insuficiente para confirmarlo. |

### 9.2. Responsabilidades sobre las evidencias

- Broker produce y conserva las evidencias propias de su actuación.
- CT-02 comunica referencias a esas evidencias.
- CORE recibe las referencias y realiza las evaluaciones que correspondan.
- La existencia de una referencia no demuestra por sí sola que CORE haya validado la integridad, autenticidad o suficiencia de la evidencia.
- La ausencia de evidencia no puede reemplazarse por una afirmación de cumplimiento.

<a id="sec-10"></a>
## 10. CT02-P06 — Tratamiento de errores, rechazos y resultados no concluyentes

**Estado: APROBADO**

Este criterio se aprueba en compatibilidad con **BE07-DT-016**, que diferencia errores, excepciones, resultados y evaluaciones; respeta la autoridad de cada componente; y establece que un error técnico o la insuficiencia de evidencia no determinan automáticamente una evaluación funcional `NO SATISFACTORIO`.

### 10.1. Separación de conceptos

CT-02 deberá mantener diferenciados los siguientes elementos:

| Elemento | Función | Autoridad / responsabilidad |
|---|---|---|
| `result` | Comunica el resultado de la operación CT-01 (`ACCEPTED`, `ESTABLISHED`, `REJECTED` o `INDETERMINATE`). | Broker informa el resultado de su operación. |
| `error` | Identifica un fallo técnico o contractual que afectó la operación o el intercambio. | El componente que detecta el error lo registra y comunica cuando pueda hacerlo de forma confiable. |
| `reason` | Explica la condición que motiva un rechazo o la imposibilidad de determinar el resultado. | Broker informa el motivo de su resultado. |
| `evidence` | Identifica la evidencia que respalda el resultado, error o motivo comunicado. | Cada componente produce y conserva las evidencias de su propia actuación. |

Estos elementos no son intercambiables. Un error técnico no es, por sí mismo, un resultado de operación ni una evaluación de salud funcional.

### 10.2. Reglas para informar resultados

1. `ACCEPTED` requiere evidencia de aceptación y registro efectivo, conforme a CT02-P05.
2. `ESTABLISHED` requiere evidencia suficiente de registro y aislamiento confirmado. No podrá informarse si el aislamiento no puede verificarse.
3. `REJECTED` requiere una condición comprobada que impida el establecimiento y evidencia identificable que la respalde.
4. `INDETERMINATE` se utilizará cuando no exista evidencia suficiente para determinar el resultado. Broker conservará el último estado interno verificable y las evidencias disponibles.
5. Un error técnico no se convertirá automáticamente en `REJECTED`.
6. La falta o insuficiencia de evidencia no demuestra por sí sola que se haya incumplido un criterio funcional; tampoco permite afirmar que se cumplió.

Ejemplos conceptuales:

- Si Broker comprueba que no puede garantizar el aislamiento, existe una condición comprobada que impide el establecimiento y corresponde informar `REJECTED`, con evidencia.
- Si se pierde la comunicación durante la operación y Broker desconoce si el aislamiento llegó a aplicarse, el resultado es `INDETERMINATE` si puede emitir una respuesta contractual confiable.
- Si Broker confirma el registro, pero no puede verificar o recuperar evidencia suficiente de aislamiento, no puede informar `ESTABLISHED`.

### 10.3. Categorías de errores que deberán distinguirse

El tratamiento deberá permitir diferenciar, como mínimo, errores de las siguientes clases:

| Categoría conceptual | Alcance |
|---|---|
| `CONTRACT_ERROR` | Incumplimiento o inconsistencia del contrato/intercambio. |
| `IDENTITY_ERROR` | Identidad de componente, instancia, solicitud o contexto ausente, inválida o no verificable. |
| `AUTHENTICATION_ERROR` | Fallo al verificar la identidad del emisor. |
| `AUTHORIZATION_ERROR` | Ausencia o invalidez de autorización para la operación. |
| `INTEGRITY_ERROR` | Integridad del mensaje o de la evidencia no verificable. |
| `PERSISTENCE_ERROR` | Fallo al registrar o conservar información necesaria. |
| `COMMUNICATION_ERROR` | Fallo o pérdida de comunicación entre componentes. |
| `INTERNAL_ERROR` | Fallo interno no clasificado en las categorías anteriores. |
| `RECOVERY_ERROR` | Fallo al reconstruir o reconciliar información después de una interrupción o reinicio. |

Los identificadores anteriores son **categorías conceptuales ilustrativas**, no códigos definitivos ni un catálogo normativo aprobado. La taxonomía, codificación, granularidad y estructura técnica quedan pendientes.

### 10.4. Cuándo puede emitirse una respuesta CT-02

No todo error obliga ni permite emitir una respuesta CT-02. Si Broker no puede autenticar al emisor, verificar la integridad del intercambio o establecer una correlación confiable, no deberá emitir una respuesta contractual que aparente validez sobre una solicitud cuya identidad o integridad no pudo verificar.

Cuando Broker sí pueda producir una respuesta confiable, deberá informar el resultado que la evidencia permita sostener. En particular:

- no afirmará `ESTABLISHED` sin evidencia suficiente;
- no convertirá automáticamente una incertidumbre en `REJECTED`;
- utilizará `INDETERMINATE` cuando no pueda determinar el resultado;
- conservará el último estado interno verificable y la evidencia disponible.

### 10.5. Duplicados, respuestas tardías y recuperación

1. Un error no provocará por sí mismo la repetición automática de la operación de establecimiento.
2. El reenvío de una misma solicitud conservará la identidad original de la solicitud y deberá tratarse de forma que no duplique efectos.
3. Si Broker puede recuperar un resultado previo verificable, comunicará ese resultado sin repetir la operación ni sus efectos.
4. Si no puede recuperar el resultado previo, informará `INDETERMINATE` cuando pueda hacerlo mediante una respuesta contractual confiable.
5. Las respuestas tardías, duplicadas o fuera de secuencia no deberán provocar efectos repetidos ni regresiones del estado interno.
6. Los errores, resultados, evidencias y cambios relevantes conservarán trazabilidad histórica, de acuerdo con BE07-DT-010, DT-012, DT-014, DT-015 y DT-016.

### 10.6. Compatibilidad con BE07-DT-016

| Principio de BE07-DT-016 | Aplicación en CT-02 |
|---|---|
| Diferenciar error, excepción, resultado y evaluación. | `error`, `reason`, `result` y evaluación funcional permanecen separados. |
| Respetar autoridad por componente. | Broker informa su operación; CORE evalúa conforme a su responsabilidad; cada componente conserva evidencia propia. |
| Error técnico no implica automáticamente `NO SATISFACTORIO`. | CT-02 informa el resultado operativo y no asigna una evaluación global de salud. |
| Insuficiencia de evidencia no demuestra incumplimiento. | Se informa `INDETERMINATE` cuando no puede determinarse el resultado. |
| Diferenciar clases de error. | Se reconocen las categorías conceptuales de §10.3, pendientes de formalización. |
| Evitar efectos duplicados y regresiones. | Se aplican las reglas de §10.5 para duplicados, mensajes tardíos y recuperación. |
| Conservar historial y trazabilidad. | Se preservan resultados, errores, motivos y evidencias sin sobrescribir el antecedente. |

### 10.7. Criterios aprobados CT02-P06

1. CT-02 diferenciará resultados, errores técnicos, motivos y evidencias.
2. Un error técnico no implicará automáticamente `REJECTED`.
3. `REJECTED` requerirá una condición comprobada que impida el establecimiento.
4. `INDETERMINATE` se utilizará cuando no exista evidencia suficiente para determinar el resultado.
5. Broker conservará el último estado interno verificable.
6. Los errores de comunicación, contrato, identidad, autenticación, autorización, integridad, persistencia y recuperación deberán distinguirse.
7. Los errores que impidan confiar en el intercambio no deberán generar respuestas contractuales que aparenten validez.
8. Los errores y resultados deberán conservar su trazabilidad histórica.
9. Los duplicados y mensajes tardíos no deberán producir efectos repetidos ni regresiones de estado.
10. Los códigos definitivos, las estructuras JSON y las políticas de recuperación quedarán pendientes de especificación técnica.

<a id="sec-11"></a>
## 11. CT02-P07 — Finalidad y evolución de los resultados progresivos

**Estado: APROBADO**

Este criterio precisa la semántica de las respuestas progresivas CT-02 para una misma solicitud CT-01 y su relación con los estados internos del contexto y con CT-06/CT-07. Se mantiene compatible con BE07-DT-003, DT-004, DT-009, DT-010 y DT-016.

### 11.1. Criterios aprobados CT02-P07

1. Las respuestas progresivas CT-02 corresponderán a una misma solicitud CT-01 y a una única operación de establecimiento.
2. `ACCEPTED` tendrá carácter intermedio: acredita la aceptación y el registro del contexto, pero no confirma el aislamiento ni autoriza el comienzo de las comprobaciones.
3. `ESTABLISHED` comunicará que se alcanzó el establecimiento requerido, con registro y aislamiento confirmados mediante evidencia suficiente.
4. `REJECTED` comunicará que se comprobó una condición que impide el establecimiento solicitado. No podrá utilizarse como sustituto de un resultado desconocido.
5. `INDETERMINATE` comunicará que, en ese momento, Broker no dispone de evidencia suficiente para determinar el resultado. No equivaldrá automáticamente a rechazo ni a finalización satisfactoria.
6. Si después de informar `INDETERMINATE` Broker recupera evidencia verificable, podrá comunicar una actualización del resultado correspondiente a la misma operación, sin repetir los efectos del establecimiento.
7. Una respuesta posterior deberá respetar los resultados y estados internos previamente verificados. No podrá producir una regresión injustificada ni contradecir evidencia anterior sin una nueva evidencia que explique la discrepancia.
8. Una vez informado `ESTABLISHED`, una pérdida posterior del aislamiento no se comunicará como una rectificación retroactiva del establecimiento. Deberá tratarse mediante los mecanismos de eventos e interrupción correspondientes, particularmente CT-06 y CT-07.
9. CORE deberá distinguir una respuesta nueva de una retransmisión o duplicado, utilizando los identificadores y reglas de correlación aprobados, sin generar efectos repetidos.
10. La aprobación de estos criterios no definirá tiempos máximos, intervalos de espera, reintentos automáticos ni mecanismos técnicos de recuperación. Esos aspectos permanecerán pendientes de especificación técnica.

### 11.2. Interpretación de los resultados en la evolución progresiva

| Resultado | Carácter dentro de la operación | Alcance comunicado |
|---|---|---|
| `ACCEPTED` | Intermedio | Solicitud aceptada y contexto registrado; no confirma aislamiento ni habilita comprobaciones. |
| `ESTABLISHED` | Confirmación del establecimiento | Registro y aislamiento confirmados mediante evidencia suficiente. |
| `REJECTED` | Resultado de rechazo | Condición comprobada que impide el establecimiento. |
| `INDETERMINATE` | Resultado no concluyente en ese momento | Evidencia insuficiente para determinar el resultado; puede ser seguido por una actualización respaldada por evidencia recuperada. |

La posibilidad de actualizar un resultado `INDETERMINATE` no autoriza a repetir los efectos del establecimiento ni a sobrescribir el historial de respuestas anteriores. Cada respuesta conserva su `message_id` y la correlación con la solicitud y operación originales, conforme a CT02-P02 y CT02-P03.

### 11.3. Ejemplo conceptual de actualización

| Secuencia ilustrativa | Mensaje | Resultado | Interpretación |
|---|---|---|---|
| 1 | CT-02 | `ACCEPTED` | Contexto registrado. |
| 2 | CT-02 | `INDETERMINATE` | En ese momento no pudo verificarse el aislamiento. |
| 3 | CT-02 | `ESTABLISHED` | Se recuperó evidencia verificable que confirma registro y aislamiento. |

Las tres respuestas corresponden a la misma solicitud CT-01 y a una única operación de establecimiento. Cada mensaje tiene identidad propia. El ejemplo no fija formato, secuencia numérica, plazo de recuperación ni mecanismo de consulta.

### 11.4. Límite entre CT-02 y CT-06/CT-07

Una respuesta `ESTABLISHED` describe el resultado del establecimiento en el momento en que fue verificado. Si posteriormente se pierde el aislamiento, no se reescribe retroactivamente ese resultado: la pérdida y la interrupción correspondiente deben comunicarse mediante los mecanismos de eventos y notificación previstos, en particular CT-06 y CT-07, respetando sus respectivas responsabilidades.

CT-02 no comunica por sí mismo una transición posterior del ciclo de vida ni reemplaza los eventos correspondientes. Tampoco define aquí el mecanismo técnico de recuperación o reconciliación.

### 11.5. Límites técnicos pendientes

La aprobación de CT02-P07 no determina:

- plazos máximos para emitir respuestas progresivas;
- intervalos de espera o frecuencia de actualización;
- reintentos automáticos;
- mecanismo técnico para recuperar o consultar evidencias;
- algoritmo de secuenciación ni tratamiento técnico completo de respuestas concurrentes;
- política de recuperación distinta de los principios ya aprobados en BE07-DT-010;
- nuevos campos, identificadores o estructuras JSON.

Estos aspectos permanecen sujetos a especificación técnica y a la compatibilidad con los contratos relacionados.

---

<a id="sec-12"></a>
## 12. CT02-P08 — Validación contractual de las respuestas CT-02

**Estado: APROBADO**

Este criterio establece las verificaciones que ORION CORE debe realizar antes de reconocer una respuesta CT-02 como respuesta contractual válida a una solicitud CT-01. La recepción de un mensaje no equivale por sí sola a su aceptación contractual.

### 12.1. Criterios aprobados CT02-P08

1. CORE deberá verificar que el emisor de CT-02 corresponde a la instancia de Message Broker destinataria de la solicitud CT-01 original.
2. CORE deberá verificar que el destinatario de CT-02 corresponde a la instancia de CORE que originó la solicitud CT-01.
3. CORE deberá verificar la correspondencia entre `request_id`, `operation_id` y `correlation_id` de la respuesta y los identificadores de la solicitud original.
4. CORE deberá verificar que la respuesta corresponde a una operación de establecimiento de contexto CT-01 y no a otra operación contractual.
5. CORE deberá verificar que el resultado comunicado pertenece al conjunto de resultados admitidos por CT-02: `ACCEPTED`, `REJECTED`, `ESTABLISHED` o `INDETERMINATE`.
6. Cuando la respuesta incluya referencias a evidencias, CORE deberá verificar que estas sean identificables y estén vinculadas con la operación correspondiente.
7. CORE no deberá aceptar `ESTABLISHED` si la evidencia disponible no permite verificar el registro del contexto y la confirmación del aislamiento.
8. Una respuesta que no supere las verificaciones contractuales no deberá modificar el resultado previamente reconocido ni habilitar el comienzo de la comprobación funcional.
9. CORE deberá conservar la información necesaria para registrar y diagnosticar respuestas inválidas, inconsistentes, duplicadas o no correspondientes a la operación esperada, sin confundir su recepción con una respuesta contractual válida.
10. La aprobación de estos criterios no definirá algoritmos de autenticación, mecanismos criptográficos, esquemas JSON, validadores técnicos ni políticas de almacenamiento. Esos aspectos permanecerán sujetos a BE07-DT-011, DT-012, DT-014, DT-015 y DT-016 y a su especificación técnica correspondiente.

### 12.2. Verificaciones de correspondencia

| Aspecto | Verificación requerida por CORE | Consecuencia si no se verifica |
|---|---|---|
| Instancia emisora | Debe coincidir con la instancia de Broker destinataria de CT-01. | La respuesta no se reconoce como resultado contractual válido de esa solicitud. |
| Instancia destinataria | Debe coincidir con la instancia de CORE que originó CT-01. | La respuesta no se reconoce como dirigida a la instancia solicitante. |
| Correlación | `request_id`, `operation_id` y `correlation_id` deben corresponder a la solicitud original. | La respuesta no se aplica a la operación esperada. |
| Operación | Debe identificar el establecimiento de contexto solicitado mediante CT-01. | No se procesa como respuesta CT-02 de esa solicitud. |
| Resultado | Debe pertenecer al conjunto aprobado de resultados CT-02. | Se trata como respuesta contractual inválida. |
| Evidencia | Las referencias deben ser identificables y estar vinculadas con la operación. | No se reconoce el resultado que requiera esa evidencia. |

Estas verificaciones se aplican sin introducir nuevos identificadores ni modificar la semántica aprobada de MCI-005 a MCI-008.

### 12.3. Regla especial para `ESTABLISHED`

CORE no reconocerá `ESTABLISHED` como resultado contractual válido si las evidencias disponibles no permiten verificar conjuntamente:

- que el contexto fue registrado por Broker; y
- que el aislamiento correspondiente fue confirmado.

La mera presencia de un valor `result: ESTABLISHED` o de una referencia no verificable no sustituye la evidencia requerida por CT02-P05. Esta regla no transfiere a CORE la autoridad de modificar el estado interno de Broker ni altera las responsabilidades de BE07-DT-002 a DT-004.

### 12.4. Respuestas inválidas, inconsistentes o duplicadas

Una respuesta que no supere las verificaciones de identidad, destinatario, correlación, operación, resultado o evidencia no deberá:

- modificar el último resultado contractual válido reconocido por CORE;
- habilitar el comienzo de las comprobaciones;
- producir efectos sobre el contexto como si la respuesta hubiera sido aceptada;
- sustituir ni borrar respuestas o evidencias previamente conservadas.

CORE deberá conservar información suficiente para diagnóstico y trazabilidad, respetando las responsabilidades y los límites de exposición establecidos en los documentos de seguridad y observabilidad aplicables.

La detección de un duplicado no deberá generar efectos repetidos. La respuesta recibida se distinguirá de la respuesta original mediante los identificadores aprobados. El tratamiento técnico completo de duplicados, respuestas tardías y fuera de secuencia permanece sujeto a BE07-DT-010 y a la especificación técnica.

### 12.5. Límites técnicos pendientes

La aprobación de CT02-P08 no define:

- el mecanismo técnico de autenticación de las instancias;
- algoritmos criptográficos, firmas o validación de integridad;
- el esquema JSON normativo ni las reglas técnicas completas del validador;
- el mecanismo de consulta, recuperación o validación de evidencias;
- políticas de persistencia, retención o exposición de información diagnóstica;
- nuevos identificadores, estados internos o transiciones del contexto.

Estos aspectos deberán especificarse en coordinación con BE07-DT-011, DT-012, DT-014, DT-015 y DT-016, sin contradecir las decisiones aprobadas.

---

<a id="sec-13"></a>
## 13. CT02-P09 — Tratamiento de respuestas fuera de orden y concurrencia entre CT-02 y CT-06

**Estado: APROBADO**

Este criterio establece cómo debe interpretar ORION CORE la recepción de respuestas CT-02 y eventos CT-06 cuando ambos flujos se refieren al mismo `context_id` y pueden recibirse en un orden diferente al de su emisión. Se mantiene compatible con BE07-DT-009, DT-010, DT-014, DT-015 y con MCI-005 a MCI-008.

### 13.1. Criterios aprobados CT02-P09

1. CT-02 y CT-06 son flujos contractuales independientes, aunque sus mensajes puedan referirse al mismo `context_id`.
2. El orden de llegada de los mensajes a CORE no necesariamente coincide con el orden en que Broker produjo los resultados, eventos o transiciones.
3. CORE conservará la identificación y secuencia propia de cada flujo, respetando los criterios de MCI-005 a MCI-008.
4. CORE no establecerá un orden global comparando los valores `sequence` de CT-02 y CT-06, dado que las secuencias son locales al componente y flujo correspondiente.
5. CORE no inferirá causalidad ni orden definitivo únicamente a partir de timestamps, tiempos de recepción o posición de los mensajes en una cola.
6. Si CORE recibe un evento CT-06 de interrupción antes de recibir una respuesta CT-02 `ESTABLISHED`, conservará ambos mensajes. La recepción posterior de `ESTABLISHED` podrá acreditar el resultado histórico del establecimiento, pero no demostrará por sí sola que el aislamiento continúe vigente en el momento de recepción.
7. Si CORE recibe primero CT-02 `ESTABLISHED` y posteriormente un evento CT-06 de interrupción, conservará el resultado histórico del establecimiento y reconocerá separadamente la interrupción. No utilizará el resultado histórico para ignorar el evento de interrupción.
8. Si CT-02 y CT-06 presentan información aparentemente contradictoria y la evidencia disponible no permite reconstruir el orden lógico, CORE conservará ambas comunicaciones y no inferirá cambios de estado ni habilitará operaciones sin fundamento verificable.
9. La reconciliación de mensajes fuera de orden, duplicados o concurrentes respetará las autoridades de CORE y Broker, los registros independientes y los principios establecidos en BE07-DT-010.
10. Estos criterios no definen algoritmos de orden global, sincronización de relojes, transporte, reintentos ni procedimientos técnicos de reconciliación.

### 13.2. Escenarios de recepción

| Escenario | Orden de emisión / ocurrencia | Orden de recepción en CORE | Tratamiento requerido |
|---|---|---|---|
| A — Recepción invertida | Broker emite CT-02 `ESTABLISHED` y posteriormente CT-06 de interrupción. | CORE recibe primero CT-06 y después CT-02. | CORE conserva ambos. El CT-02 posterior puede documentar el establecimiento histórico, pero no acredita que el aislamiento siga vigente después de la interrupción comunicada. |
| B — Recepción en orden | Broker emite CT-02 `ESTABLISHED` y posteriormente CT-06 de interrupción. | CORE recibe primero CT-02 y después CT-06. | CORE conserva el establecimiento y reconoce separadamente la interrupción posterior, sin reescribir retroactivamente el resultado CT-02. |
| C — Orden lógico no reconstruible | La relación temporal entre los mensajes no puede determinarse con evidencia suficiente. | CORE recibe comunicaciones concurrentes, tardías o aparentemente contradictorias. | CORE conserva ambas, no infiere causalidad ni orden definitivo y no presume que el aislamiento continúa vigente basándose únicamente en `ESTABLISHED`. La reconciliación respeta BE07-DT-010. |

### 13.3. Principios de interpretación

- CT-02 informa el resultado de la operación de establecimiento solicitada mediante CT-01.
- CT-06 informa eventos y transiciones del ciclo de vida del contexto.
- `ESTABLISHED` acredita el resultado del establecimiento conforme a la evidencia disponible en el momento correspondiente; no constituye una garantía de aislamiento permanente.
- Una interrupción posterior no invalida retroactivamente el establecimiento previamente acreditado.
- El resultado histórico de CT-02 no puede utilizarse para ignorar un evento CT-06 posterior.
- La ausencia de un evento CT-06 no demuestra que no haya ocurrido una transición.
- El orden de recepción no determina por sí solo el orden de ocurrencia.

### 13.4. Límites y compatibilidad

La aprobación de CT02-P09 no modifica los estados internos definidos en BE07-DT-003, las autoridades y transiciones de BE07-DT-004, las responsabilidades diferenciadas de CT-02 y CT-06, los identificadores comunes MCI-005 a MCI-008 ni los principios de recuperación y reconciliación de BE07-DT-010.

No incorpora nuevos estados internos o globales de Backend, no transfiere autoridad entre CORE y Broker y no define un mecanismo técnico de orden global, sincronización de relojes, transporte, reintentos o reconciliación. Estos aspectos permanecen sujetos a especificación técnica.

---

<a id="sec-14"></a>
## 14. CT02-P10 — Correspondencia entre la respuesta CT-02 y el contexto solicitado

**Estado: APROBADO**

Este criterio establece que una respuesta CT-02 debe corresponder exactamente al contexto identificado por CORE en la solicitud CT-01 original. La coincidencia parcial de identificadores no es suficiente para reconocer la respuesta como resultado válido de esa solicitud.

### 14.1. Criterios aprobados CT02-P10

1. CORE verificará que el `context_id` informado en CT-02 coincida exactamente con el `context_id` enviado en la solicitud CT-01 original.
2. La respuesta deberá corresponder a la misma combinación de `request_id`, `operation_id`, `correlation_id` y `context_id` de la solicitud original.
3. La coincidencia de algunos identificadores no compensará la discrepancia de otro identificador obligatorio.
4. Si existe una discrepancia, CORE no reconocerá la respuesta como resultado válido de la solicitud CT-01 original.
5. Una respuesta inconsistente no podrá habilitar el contexto ni modificar el último resultado contractual válido reconocido por CORE.
6. CORE conservará la comunicación recibida y la información necesaria para su diagnóstico y trazabilidad.
7. Una respuesta inconsistente no autorizará a CORE a modificar la identidad ni el estado interno del contexto registrado por Broker.
8. Estos controles respetarán las responsabilidades y los criterios de seguridad establecidos en BE07-DT-002, DT-009, DT-011 y DT-014.

### 14.2. Ejemplo conceptual de discrepancia de contexto

Solicitud CT-01 emitida por CORE:

```json
{
  "request_id": "req-001",
  "operation_id": "op-001",
  "correlation_id": "corr-001",
  "context_id": "ctx-001"
}
```

Respuesta CT-02 recibida:

```json
{
  "request_id": "req-001",
  "operation_id": "op-001",
  "correlation_id": "corr-001",
  "context_id": "ctx-002",
  "result": "ESTABLISHED"
}
```

Aunque coincidan `request_id`, `operation_id` y `correlation_id`, el `context_id` de la respuesta no corresponde al contexto solicitado. CORE no aceptará esta respuesta como confirmación del establecimiento de `ctx-001`.

### 14.3. Límites y compatibilidad

CT02-P10 no incorpora nuevos identificadores, estados internos, transiciones ni campos JSON normativos. Tampoco define mecanismos criptográficos, validadores técnicos o estructuras de almacenamiento. La aprobación no transfiere a CORE autoridad para modificar la identidad o el estado interno administrado por Broker.

---

<a id="sec-15"></a>
## 15. CT02-P11 — Tratamiento de respuestas duplicadas y retransmisiones

**Estado: APROBADO**

CT02-P11 diferencia la retransmisión de un mismo mensaje CT-02 de la emisión de una nueva respuesta para la misma solicitud CT-01. La identidad del mensaje se rige por MCI-005; la evolución de resultados continúa sujeta a CT02-P02 y CT02-P07.

### 15.1. Criterios aprobados CT02-P11

1. CORE utilizará `message_id`, conforme a MCI-005, para identificar cada mensaje CT-02 recibido.
2. Una retransmisión del mismo mensaje conservará el `message_id` original. Su recepción repetida no generará una nueva respuesta progresiva ni repetirá efectos sobre el contexto.
3. Si CORE recibe nuevamente un mensaje con un `message_id` ya procesado y su contenido coincide con el mensaje original, lo reconocerá como retransmisión y conservará la trazabilidad de la recepción repetida.
4. Si CORE recibe un mensaje con un `message_id` ya utilizado, pero con contenido diferente, lo tratará como inconsistencia contractual. No aceptará el contenido alternativo ni modificará el resultado válido previamente reconocido.
5. Una respuesta con un `message_id` nuevo no será considerada automáticamente una retransmisión, aunque comparta `request_id`, `operation_id`, `correlation_id` y `context_id` con una respuesta anterior.
6. Una respuesta con `message_id` nuevo podrá constituir una nueva respuesta progresiva para la misma operación, siempre que respete CT02-P02 y CT02-P07 y supere las validaciones contractuales aplicables.
7. La coincidencia de resultados o contenidos entre dos mensajes con distintos `message_id` no será prueba suficiente para clasificar uno como retransmisión del otro.
8. CORE conservará la distinción entre mensajes recibidos, retransmisiones identificadas y nuevas respuestas progresivas, manteniendo la trazabilidad correspondiente.
9. La recepción duplicada de un mensaje no deberá repetir efectos sobre el contexto, modificar el estado interno administrado por Broker, reemplazar una respuesta progresiva posterior ni alterar el último resultado contractual válido reconocido por CORE.
10. El tratamiento de duplicados y retransmisiones respetará MCI-005 a MCI-008 y los principios de BE07-DT-010, DT-014 y DT-016.

### 15.2. Escenarios de comprobación conceptual

| Escenario | Situación | Comportamiento esperado de CORE |
|---|---|---|
| A — Retransmisión idéntica | CORE recibe dos veces el mismo `message_id` y el mismo contenido. | Reconoce la recepción posterior como retransmisión, conserva su trazabilidad y no repite efectos. |
| B — Identidad reutilizada con contenido diferente | CORE recibe un `message_id` ya utilizado, pero cambia `result` u otro contenido del mensaje. | Identifica una inconsistencia contractual. No acepta el contenido alternativo ni modifica el resultado válido previamente reconocido. |
| C — Nueva respuesta progresiva | CORE recibe otro `message_id`, con los mismos identificadores de solicitud y operación, pero un resultado posterior. | La evalúa como nuevo mensaje y aplica CT02-P07 y las validaciones correspondientes. |
| D — Contenido coincidente, identidad diferente | CORE recibe dos mensajes con distinto `message_id`, pero con contenido igual o equivalente. | No los clasifica automáticamente como retransmisión. Conserva sus identidades diferenciadas y aplica las reglas de validación. |

### 15.3. Reglas de interpretación

- La retransmisión conserva la identidad del mensaje original; no crea una nueva respuesta progresiva.
- Una nueva respuesta progresiva tiene un `message_id` propio, aunque corresponda a la misma solicitud y operación.
- La identidad de mensaje no sustituye la validación de `request_id`, `operation_id`, `correlation_id` y `context_id` definida en CT02-P08 y CT02-P10.
- La detección de una retransmisión no modifica la autoridad de Broker sobre el estado interno del contexto ni la autoridad de CORE sobre sus propias decisiones.
- La recepción repetida de un mensaje no implica que deba repetirse el procesamiento funcional que ya produjo efectos.

### 15.4. Límites técnicos pendientes

La aprobación de CT02-P11 no define el algoritmo de deduplicación, la comparación técnica de contenido, la persistencia del registro de mensajes procesados, los plazos de conservación de `message_id`, las políticas de reintento o retransmisión ni los mecanismos de concurrencia para evitar efectos repetidos. Estos aspectos permanecen sujetos a especificación técnica y deberán respetar MCI-005 a MCI-008 y BE07-DT-010, DT-012, DT-014 y DT-016.

<a id="sec-16"></a>
## 16. CT02-P12 — Tratamiento de respuestas progresivas contradictorias o incompatibles

**Estado: APROBADO**

CT02-P12 establece cómo debe evaluar CORE una nueva respuesta CT-02 que, aun teniendo un `message_id` propio, resulte contradictoria o incompatible con respuestas previamente reconocidas para la misma operación. La evaluación se realiza sobre el historial contractual y las evidencias disponibles, sin modificar las autoridades ni las transiciones definidas en BE07-DT-003 y BE07-DT-004.

### 16.1. Criterios aprobados CT02-P12

1. CORE evaluará cada nueva respuesta CT-02 considerando el historial de respuestas contractuales previamente reconocidas para la misma combinación de `request_id`, `operation_id`, `correlation_id` y `context_id`.
2. La existencia de un `message_id` nuevo no será suficiente para considerar válida una nueva respuesta progresiva. También deberá cumplir los criterios de evolución establecidos en CT02-P02 y CT02-P07.
3. Una respuesta posterior no podrá producir una regresión injustificada respecto del resultado previamente reconocido.
4. Una respuesta `ACCEPTED` posterior a una respuesta `ESTABLISHED` no sustituirá ni degradará el resultado histórico de establecimiento previamente reconocido.
5. Una respuesta `INDETERMINATE` posterior a `ESTABLISHED` tampoco invalidará retroactivamente el establecimiento previamente acreditado.
6. Una respuesta `REJECTED` posterior a `ESTABLISHED` será considerada aparentemente contradictoria. No modificará el resultado histórico ni se interpretará como notificación de pérdida posterior del aislamiento.
7. Una respuesta `ESTABLISHED` posterior a `REJECTED` no será aceptada automáticamente. CORE deberá verificar que exista evidencia nueva y suficiente que explique la situación y que la evolución sea compatible con los estados y transiciones autorizados por BE07-DT-003 y BE07-DT-004. Este criterio no crea una transición, no declara recuperable un estado ni autoriza una recuperación no contemplada en dichas decisiones.
8. Cuando una respuesta posterior contradiga información previamente reconocida, Broker deberá aportar evidencia nueva que permita explicar la discrepancia. La mera emisión de un nuevo mensaje no será suficiente.
9. CORE conservará tanto la respuesta anterior como la nueva comunicación. No sobrescribirá el historial ni descartará evidencia para hacer compatibles artificialmente los resultados.
10. Una respuesta aparentemente contradictoria que no pueda justificarse con evidencia verificable no modificará el último resultado contractual válido reconocido por CORE ni habilitará operaciones.
11. La pérdida posterior del aislamiento, una vez informado `ESTABLISHED`, continuará tratándose mediante los mecanismos de eventos y notificaciones correspondientes, especialmente CT-06 y CT-07, y no mediante una rectificación retroactiva de CT-02.
12. El tratamiento de estas situaciones respetará las autoridades de CORE y Broker, las transiciones de BE07-DT-003 y DT-004 y los criterios de evidencia, identidad y recuperación ya aprobados.

### 16.2. Escenarios de comprobación conceptual

| Escenario | Secuencia recibida | Comportamiento esperado de CORE |
|---|---|---|
| A — Evolución coherente | `ACCEPTED` → `ESTABLISHED` | Reconoce la evolución si ambas respuestas cumplen sus criterios de evidencia y validación. |
| B — Regresión | `ESTABLISHED` → `ACCEPTED` | No sustituye ni degrada el resultado de establecimiento previamente reconocido. |
| C — Incertidumbre posterior | `ESTABLISHED` → `INDETERMINATE` | No invalida retroactivamente el establecimiento. |
| D — Rechazo posterior | `ESTABLISHED` → `REJECTED` | Conserva la nueva comunicación como aparentemente contradictoria; no modifica el resultado histórico. |
| E — Recuperación aparentemente incompatible | `REJECTED` → `ESTABLISHED` | Requiere evidencia nueva y suficiente, además de compatibilidad con estados y transiciones autorizados; no autoriza por sí misma una recuperación. |
| F — Contradicción sin evidencia explicativa | Cualquier resultado → resultado incompatible | Conserva ambas comunicaciones y no modifica el último resultado contractual válido ni habilita operaciones. |

### 16.3. Distinción funcional

CORE deberá mantener separados los siguientes conceptos:

- **Resultado histórico:** resultado que Broker pudo acreditar en una etapa anterior de la operación.
- **Resultado progresivo:** nueva comunicación válida que refleja la evolución de la misma operación y satisface CT02-P02 y CT02-P07.
- **Evento posterior:** modificación del ciclo de vida del contexto que debe comunicarse mediante CT-06 o CT-07, según corresponda.

Esta distinción impide interpretar una pérdida posterior del aislamiento como si el establecimiento nunca hubiera ocurrido. Asimismo, impide que una respuesta CT-02 posterior sustituya un resultado histórico válido sin evidencia nueva y sin compatibilidad con las transiciones autorizadas.

### 16.4. Límites técnicos pendientes

La aprobación de CT02-P12 no define un algoritmo técnico de comparación de resultados, un mecanismo de reconciliación automática, nuevos estados internos, nuevas transiciones, nuevos identificadores, campos JSON normativos ni un procedimiento de recuperación. La validación técnica deberá respetar BE07-DT-003, DT-004 y DT-010, así como los criterios de evidencia, identidad y evolución aprobados para CT-02.

<a id="sec-17"></a>
## 17. CT02-P13 — Respuestas CT-02 recibidas durante o después del proceso de cierre del contexto

**Estado: APROBADO**

CT02-P13 establece cómo debe tratar CORE las respuestas CT-02 que recibe después de haber iniciado el cierre del contexto mediante CT-09, así como las que recibe después de que Broker confirmó el cierre mediante CT-10. El criterio preserva la diferencia entre el resultado de establecimiento comunicado por CT-02, la solicitud de cierre emitida por CORE y la confirmación de cierre emitida por Broker.

### 17.1. Criterios aprobados CT02-P13

1. CORE deberá considerar si existe una solicitud CT-09 emitida para el mismo `context_id` al evaluar una respuesta CT-02 recibida tardíamente.
2. La recepción de una respuesta CT-02 posterior al envío de CT-09 no cancelará ni revertirá automáticamente el proceso de cierre iniciado por CORE.
3. Una respuesta `ESTABLISHED` recibida después del envío de CT-09 podrá conservar valor como evidencia histórica del resultado de establecimiento, pero no autorizará el comienzo de las comprobaciones.
4. Una respuesta `ACCEPTED` recibida durante el proceso de cierre tampoco habilitará el contexto ni interrumpirá el cierre solicitado.
5. Las respuestas `REJECTED` e `INDETERMINATE` recibidas durante el cierre deberán conservarse y evaluarse conforme a los criterios aprobados, sin modificar unilateralmente el proceso de cierre.
6. Si CORE ya recibió CT-10 con confirmación de cierre y el contexto alcanzó `CERRADO`, ninguna respuesta CT-02 posterior podrá reabrirlo, habilitarlo ni modificar retroactivamente ese estado terminal.
7. Una respuesta CT-02 recibida después de CT-10 podrá conservarse como comunicación tardía para trazabilidad y diagnóstico, pero no tendrá autoridad para modificar el cierre confirmado.
8. CORE deberá conservar la relación entre CT-01, CT-02, CT-09 y CT-10, respetando sus respectivas identidades, correlaciones y responsabilidades contractuales.
9. La recepción de CT-02 durante o después del cierre no autorizará a CORE a modificar directamente el estado interno administrado por Broker.
10. Si las comunicaciones recibidas presentan inconsistencias entre el resultado de establecimiento y el proceso de cierre, CORE conservará las evidencias y aplicará los principios de reconciliación de BE07-DT-010, sin inferir transiciones no verificadas.
11. La evaluación deberá respetar las autoridades y transiciones establecidas en BE07-DT-003 y BE07-DT-004. En particular, no se permitirá recuperar ni reutilizar un contexto que haya alcanzado `CERRADO`.

### 17.2. Escenarios de comprobación conceptual

| Escenario | Secuencia | Comportamiento esperado |
|---|---|---|
| A — CT-02 durante el cierre | CT-01 → CT-09 → CT-02 `ESTABLISHED` | Se conserva el resultado histórico, pero no se habilita el contexto. |
| B — CT-02 después del cierre | CT-01 → CT-09 → CT-10 → CT-02 `ESTABLISHED` | Se registra como comunicación tardía. No se reabre el contexto. |
| C — Aceptación tardía | CT-01 → CT-09 → CT-02 `ACCEPTED` | No se interrumpe el cierre ni se habilita el contexto. |
| D — Rechazo tardío | CT-01 → CT-09 → CT-02 `REJECTED` | Se conserva el resultado y su evidencia, sin alterar el cierre. |
| E — Resultado no concluyente | CT-01 → CT-09 → CT-02 `INDETERMINATE` | Se conserva la incertidumbre sin modificar el proceso de cierre. |
| F — Respuesta posterior a `CERRADO` | CT-01 → CT-09 → CT-10 → CT-02 | No se permite reabrir ni reutilizar el contexto. |

### 17.3. Distinción funcional

Deben preservarse tres hechos diferentes:

- **Resultado de establecimiento:** lo que Broker informa mediante CT-02.
- **Solicitud de cierre:** la decisión de CORE comunicada mediante CT-09.
- **Cierre confirmado:** la confirmación de Broker mediante CT-10.

Una respuesta tardía de CT-02 no tiene autoridad para cancelar una solicitud de cierre ni para revertir un cierre confirmado. La confirmación de cierre `CERRADO` es terminal y el contexto no puede reabrirse ni reutilizarse.

### 17.4. Límites técnicos pendientes

La aprobación de CT02-P13 no define tiempos máximos de espera para CT-02, políticas automáticas de cancelación, reintentos de CT-09 o CT-10, algoritmos de reconciliación, nuevos estados internos, nuevas transiciones ni mecanismos técnicos de persistencia. Estos aspectos deberán especificarse respetando BE07-DT-003, DT-004 y DT-010, sin alterar la autoridad de CORE ni la de Broker.

<a id="sec-18"></a>
## 18. CT02-P14 — Tratamiento de respuestas CT-02 después del reinicio de ORION CORE o Message Broker

**Estado: APROBADO**

CT02-P14 establece cómo deben tratarse las respuestas CT-02 cuando ORION CORE o Message Broker se reinician mientras existen solicitudes, operaciones o comunicaciones pendientes. El criterio distingue la continuidad de ejecución del componente, la reconstrucción del historial, la reconciliación de operaciones y la vigencia operativa de autorizaciones y condiciones de aislamiento.

### 18.1. Criterios aprobados CT02-P14

1. Después de un reinicio, CORE no deberá presumir que una solicitud CT-01 pendiente fue completada, rechazada o cancelada si no dispone de evidencia verificable.
2. CORE deberá reconstruir, a partir de los registros disponibles, la relación entre CT-01, las respuestas CT-02 recibidas y los eventos CT-06 relacionados con el mismo contexto.
3. CORE no podrá considerar válida una respuesta CT-02 únicamente porque contenga identificadores de solicitud y operación coincidentes. También deberá verificar la identidad de las instancias involucradas, conforme a MCI-006 y CT02-P08.
4. Si CORE se reinicia, deberá recuperar y verificar el historial contractual antes de utilizar una respuesta CT-02 para tomar decisiones sobre el contexto.
5. Si Broker se reinicia, no deberá presumirse que los contextos anteriormente habilitados continúan habilitados ni que las autorizaciones temporales conservan su vigencia.
6. Una respuesta CT-02 emitida después del reinicio de Broker deberá respaldarse en evidencia verificable del estado y de las operaciones efectivamente recuperadas por Broker.
7. Si cambia la identidad de instancia de Broker, CORE deberá distinguir la nueva instancia de aquella que recibió originalmente CT-01. No podrá atribuir automáticamente a la nueva instancia la identidad ni las actuaciones de la anterior.
8. Si cambia la identidad de instancia de CORE, Broker y CORE deberán preservar la trazabilidad de las comunicaciones anteriores y distinguir la instancia que originó CT-01 de la instancia que recibe posteriormente las comunicaciones.
9. La recuperación de una comunicación pendiente no autoriza por sí misma la repetición de los efectos de la operación original ni la creación de una nueva operación de establecimiento.
10. Si después del reinicio no es posible reconstruir de manera confiable la situación de una solicitud o contexto, la información deberá conservarse como no reconciliada o no concluyente, sin inferir que el establecimiento fue satisfactorio.
11. Una respuesta CT-02 recibida después del reinicio deberá continuar sometida a todos los criterios aprobados: identidad, correlación, evidencia, evolución de resultados, duplicados, concurrencia y cierre.
12. El reinicio de cualquiera de los componentes no podrá reabrir un contexto que haya alcanzado `CERRADO`, ni permitir la reutilización de su identidad.
13. La reconstrucción y reconciliación deberán respetar BE07-DT-010, sin copiar estados de un componente a otro ni atribuir a CORE autoridad sobre los estados internos de Broker.
14. La recuperación de información histórica no implica recuperar automáticamente la autorización temporal, el aislamiento o la habilitación que existían antes del reinicio.

### 18.2. Escenarios de comprobación conceptual

| Escenario | Situación | Comportamiento esperado |
|---|---|---|
| A — Reinicio de CORE con CT-02 pendiente | CORE se reinicia mientras espera una respuesta CT-02. | Reconstruye y verifica el historial antes de reconocer una respuesta posterior. |
| B — Reinicio de Broker con CT-01 recibido | Broker se reinicia después de recibir CT-01. | Recupera y verifica su situación antes de informar un resultado. |
| C — Nueva instancia de Broker | Broker reinicia y cambia su identidad de instancia. | CORE distingue la nueva instancia de aquella que recibió CT-01. |
| D — Nueva instancia de CORE | CORE reinicia y cambia su identidad de instancia. | Se conserva la trazabilidad de la instancia que originó CT-01 y de la que recibe las respuestas. |
| E — Estado no reconstruible | Broker no puede reconstruir el estado del contexto. | No informa `ESTABLISHED` sin evidencia suficiente. |
| F — Respuesta pendiente recuperada | Se recibe una respuesta pendiente después del reinicio. | Se valida conforme al historial, la identidad y los criterios CT-02 aprobados. |
| G — Contexto cerrado antes del reinicio | El contexto alcanzó `CERRADO` antes del reinicio. | No se permite reabrirlo ni reutilizarlo. |
| H — Autorización previa al reinicio | Existía una autorización temporal antes del reinicio. | No se presume que continúa vigente. |

### 18.3. Distinciones fundamentales

| Concepto | Significado | Implicación |
|---|---|---|
| Continuidad del componente | ORION CORE o Broker vuelve a ejecutarse. | No demuestra continuidad de las operaciones anteriores. |
| Reconstrucción histórica | Recuperación de registros y evidencias anteriores. | Permite recuperar información, pero no restablece por sí sola condiciones operativas. |
| Reconciliación | Determinación de qué operaciones y situaciones pueden verificarse después del reinicio. | Debe respetar registros y autoridades independientes de CORE y Broker. |
| Vigencia operativa | Determinación de si una autorización o condición de ejecución continúa siendo válida. | No se presume por la mera recuperación del historial. |

Que un componente vuelva a ejecutarse no demuestra que sus operaciones anteriores sigan activas. La recuperación de información histórica no equivale a recuperar aislamiento, habilitación ni autorización temporal.

### 18.4. Límites técnicos pendientes

La aprobación de CT02-P14 no define cómo se generan los identificadores de instancia ni si se reutilizan o cambian después de un reinicio; tampoco define el mecanismo técnico de recuperación de registros, reconstrucción de operaciones pendientes, persistencia y recuperación de mensajes, reconciliación automática, tiempos de espera, reintentos ni restauración de autorizaciones temporales. Estos aspectos deberán especificarse respetando BE07-DT-010, DT-012 y DT-014.

---

<a id="sec-19"></a>
## 19. CT02-P15 — Pérdida, corrupción e inconsistencia de registros históricos y evidencias

**Estado: APROBADO**

CT02-P15 establece el tratamiento conceptual cuando CORE o Broker detectan que los registros históricos o las evidencias necesarios para reconstruir una operación están ausentes, incompletos, dañados, no son recuperables o presentan información contradictoria. La pérdida o corrupción de información no demuestra que la operación no haya ocurrido; tampoco permite considerarla satisfactoria sin evidencia suficiente.

### 19.1. Criterios aprobados CT02-P15

1. CORE y Broker deberán distinguir entre registros históricos, mensajes contractuales y evidencias. La pérdida o corrupción de uno de estos elementos no permitirá presumir automáticamente la pérdida de los otros.
2. Cada componente será responsable de conservar y verificar los registros y evidencias correspondientes a su propia actuación, respetando BE07-DT-012 y las autoridades independientes definidas en BE07-DT-010.
3. Si CORE detecta que sus registros históricos están incompletos o dañados, no deberá considerar automáticamente válidas las respuestas CT-02 cuya correspondencia o evolución no pueda reconstruir de manera confiable.
4. Si Broker detecta que sus registros o evidencias están incompletos o dañados, no deberá informar `ESTABLISHED` cuando no pueda demostrar el registro efectivo y la confirmación del aislamiento.
5. Si Broker no puede determinar de manera confiable el resultado de una operación, deberá comunicar `INDETERMINATE`, siempre que pueda emitir una respuesta contractual confiable y respaldada por la evidencia disponible.
6. La pérdida de un registro no permitirá inferir que la operación no ocurrió. Del mismo modo, la existencia de un registro parcial no permitirá inferir que la operación se completó satisfactoriamente.
7. Cuando una referencia de CT-02 apunte a una evidencia que no pueda recuperarse, CORE deberá conservar la referencia y registrar la imposibilidad de verificarla. No podrá sustituirla por una afirmación de cumplimiento.
8. Cuando una evidencia esté dañada o no pueda verificarse su integridad o autenticidad, no deberá utilizarse como fundamento suficiente para reconocer un resultado que dependa de ella.
9. Si existen registros o evidencias contradictorios, el componente que detecte la discrepancia deberá conservar los elementos disponibles y registrar la inconsistencia. No podrá sobrescribir, descartar o modificar los registros originales para producir artificialmente una reconstrucción coherente.
10. La existencia de evidencias contradictorias no autorizará a CORE a modificar los estados internos administrados por Broker ni a Broker a modificar las evaluaciones que corresponden a CORE.
11. Cuando la información disponible resulte insuficiente para reconstruir una operación, la situación deberá mantenerse como no reconciliada o no concluyente, sin presumir que el establecimiento fue satisfactorio.
12. La recuperación posterior de registros o evidencias podrá permitir una nueva evaluación de la información disponible, pero no deberá modificar retroactivamente los hechos históricos ni eliminar las evaluaciones anteriores.
13. La recuperación de registros o evidencias no restablecerá automáticamente autorizaciones temporales, aislamiento, habilitación ni condiciones operativas anteriores al fallo.
14. Si la información recuperada corresponde a un contexto que alcanzó `CERRADO`, se mantendrá su carácter terminal. La recuperación documental no permitirá reabrirlo ni reutilizarlo.
15. El tratamiento de estas situaciones deberá respetar BE07-DT-010, DT-012, DT-014, DT-015 y DT-016, además de los criterios CT02-P05, P06, P08, P14 y los demás criterios aprobados.

### 19.2. Escenarios de comprobación conceptual

| Escenario | Situación | Comportamiento esperado |
|---|---|---|
| A — Registro histórico perdido en CORE | CORE no encuentra el registro de una solicitud CT-01. | No presume que la operación fue completada o cancelada. |
| B — Registro dañado en Broker | Broker no puede verificar el resultado de establecimiento. | No informa `ESTABLISHED` sin evidencia suficiente. |
| C — Evidencia no recuperable | CT-02 contiene una referencia que CORE no puede resolver. | Conserva la referencia y registra la imposibilidad de verificarla. |
| D — Evidencia corrupta | Se recupera un registro cuyo contenido no supera la verificación de integridad. | No se utiliza como evidencia suficiente. |
| E — Registros contradictorios | Dos registros presentan resultados incompatibles. | Se conservan ambos y se registra la discrepancia. |
| F — Recuperación parcial | Solo se recupera una parte del historial. | No se completan los datos faltantes mediante inferencias. |
| G — Evidencia recuperada posteriormente | Aparece una evidencia que antes no estaba disponible. | Puede realizarse una nueva evaluación, preservando las anteriores. |
| H — Contexto cerrado | Se recuperan registros de un contexto que ya alcanzó `CERRADO`. | Se conserva el cierre terminal; no se reabre el contexto. |

### 19.3. Distinciones fundamentales

| Concepto | Significado |
|---|---|
| Pérdida de registro | No se dispone de determinada información histórica. |
| Corrupción de registro | La información existe, pero no puede considerarse íntegra o confiable. |
| Evidencia no recuperable | Existe una referencia, pero no puede obtenerse el contenido correspondiente. |
| Evidencia no verificable | El contenido está disponible, pero no puede verificarse su integridad o autenticidad. |
| Inconsistencia histórica | Dos o más registros presentan información incompatible. |
| Recuperación parcial | Se recupera solamente una parte de los registros o evidencias. |
| Reconciliación | Se determina qué información puede considerarse verificable sin inventar hechos faltantes. |

La ausencia de evidencia no demuestra que una operación no haya ocurrido. Sin embargo, tampoco permite reconocerla como satisfactoria. La evaluación deberá limitarse a lo que pueda verificarse con la información disponible.

### 19.4. Límites técnicos pendientes

La aprobación de CT02-P15 no define tecnologías de almacenamiento, algoritmos de integridad o autenticidad, mecanismos de detección de corrupción, políticas de backup o retención, procedimientos técnicos de restauración o reparación, ni algoritmos automáticos de reconciliación. Estos aspectos deberán especificarse respetando BE07-DT-010, DT-012, DT-014, DT-015 y DT-016.

---


<a id="sec-20"></a>
## 20. CT02-P16 — Indisponibilidad de CORE o Message Broker durante el intercambio CT-01/CT-02

**Estado: APROBADO**

Se aprueban los siguientes criterios:

### 20.1. Indisponibilidad de ORION CORE

1. Si Broker recibe y procesa CT-01, pero CORE no está disponible para recibir CT-02, Broker deberá preservar el resultado producido y las evidencias correspondientes.
2. La imposibilidad de entregar CT-02 a CORE no autoriza a Broker a modificar el resultado de la operación ni a repetir sus efectos.
3. Cuando CORE vuelva a estar disponible, Broker podrá transmitir nuevamente la respuesta pendiente, respetando la identidad y el contenido original del mensaje cuando se trate de una retransmisión.
4. Una retransmisión deberá conservar el mismo `message_id` y el mismo contenido contractual, conforme a CT02-P11.
5. Si Broker produce una nueva respuesta progresiva como consecuencia de una evolución real de la operación, deberá utilizar un nuevo `message_id` y cumplir los criterios CT02-P02 y P07.

### 20.2. Indisponibilidad de Message Broker

6. Si CORE no puede establecer comunicación con Broker para transmitir CT-01, no deberá presumir que Broker recibió o procesó la solicitud.
7. La falta de respuesta de Broker no podrá interpretarse automáticamente como `REJECTED`, `INDETERMINATE`, `ACCEPTED` ni `ESTABLISHED`.
8. CORE deberá conservar la solicitud CT-01 y la información de comunicación disponible, distinguiendo entre una solicitud cuya recepción está confirmada y otra cuya recepción no puede determinarse.
9. Si la comunicación se restablece, la recuperación de la solicitud deberá respetar su identidad y correlación originales.
10. La recuperación de la comunicación no autoriza a crear una nueva operación de establecimiento ni a repetir efectos de una operación que Broker pudiera haber procesado previamente.

### 20.3. Interrupción después de procesar CT-01

11. Si Broker recibió CT-01 y procesó total o parcialmente la operación, pero CORE no recibió CT-02, ambos componentes deberán preservar sus registros independientes.
12. CORE no podrá inferir que la operación no ocurrió por el solo hecho de no disponer de CT-02.
13. Broker no podrá informar `ESTABLISHED` si no conserva evidencia suficiente del registro efectivo y de la confirmación del aislamiento.
14. Cuando Broker recupere la comunicación, deberá informar el resultado que pueda respaldar mediante evidencias verificables, respetando la evolución de resultados aprobada.
15. Si Broker no puede reconstruir el resultado de la operación, deberá aplicar los criterios de `INDETERMINATE`, siempre que pueda emitir una respuesta contractual confiable.

### 20.4. Integridad y trazabilidad de la comunicación

16. La indisponibilidad de un componente no deberá provocar la pérdida deliberada de los mensajes y evidencias que el otro componente haya producido y conservado.
17. Los mensajes pendientes, retransmitidos o recuperados deberán mantener la identidad, correlación y trazabilidad definidas por MCI-005 a MCI-008.
18. CORE deberá distinguir entre:
    - mensaje no recibido;
    - mensaje recibido y procesado;
    - mensaje emitido pero cuya recepción no pudo confirmarse;
    - mensaje retransmitido;
    - nueva respuesta progresiva.
19. La recepción de una respuesta recuperada deberá someterse nuevamente a los controles contractuales de identidad, correlación, evidencia, duplicación, evolución de resultados y cierre.
20. Los errores de comunicación deberán mantenerse diferenciados de los resultados funcionales de la operación. Una interrupción de comunicación no equivale por sí misma a un rechazo ni a un resultado funcional no satisfactorio.
21. La recuperación de la comunicación no restablecerá automáticamente autorizaciones temporales, aislamiento ni habilitación que pudieran haber existido antes de la interrupción.
22. Si durante la indisponibilidad se produjo una solicitud CT-09 o el contexto alcanzó `CERRADO`, deberán respetarse íntegramente los criterios CT02-P13. La recuperación de CT-02 no podrá reabrir el contexto.

### 20.5. Escenarios de comprobación conceptual

| Escenario | Situación | Comportamiento esperado |
|---|---|---|
| A — CORE indisponible | Broker procesa CT-01, pero CORE no recibe CT-02. | Broker conserva la respuesta y su evidencia. |
| B — Recuperación de CORE | CORE vuelve a estar disponible. | Se recupera la comunicación sin repetir efectos. |
| C — Broker indisponible | CORE intenta enviar CT-01, pero no puede confirmar su recepción. | CORE no presume que Broker recibió la solicitud. |
| D — Interrupción después de recibir CT-01 | Broker procesó la solicitud, pero CORE no recibió respuesta. | Se conservan registros independientes. |
| E — Retransmisión | Broker vuelve a transmitir la misma respuesta. | Conserva `message_id` y contenido original. |
| F — Nueva respuesta progresiva | Broker produce una nueva respuesta por evolución de la operación. | Utiliza un nuevo `message_id` y cumple P07. |
| G — Resultado no reconstruible | Broker no puede determinar qué ocurrió. | No informa `ESTABLISHED` sin evidencia suficiente. |
| H — Contexto cerrado durante la interrupción | CORE envió CT-09 y Broker confirmó CT-10. | La respuesta recuperada no reabre el contexto. |

### 20.6. Distinciones fundamentales

| Concepto | Significado |
|---|---|
| Indisponibilidad | Un componente no puede participar temporalmente en el intercambio. |
| Falta de recepción confirmada | No existe evidencia suficiente para afirmar que el destinatario recibió el mensaje. |
| Falta de respuesta | No se recibió una respuesta, pero eso no demuestra que la operación no haya ocurrido. |
| Resultado pendiente de comunicación | Broker produjo un resultado, pero CORE todavía no lo recibió. |
| Retransmisión | Se vuelve a transmitir el mismo mensaje, conservando identidad y contenido. |
| Nueva respuesta progresiva | Broker produce una nueva comunicación que refleja una evolución de la operación. |
| Recuperación de comunicación | Se restablece el intercambio, sin que ello implique recuperar automáticamente condiciones operativas anteriores. |

No recibir CT-02 no significa que Broker no haya procesado CT-01. No poder entregar CT-01 no significa que Broker la haya rechazado. La falta de comunicación no demuestra que la operación no haya ocurrido ni que haya concluido satisfactoriamente.

### 20.7. Límites técnicos pendientes

La aprobación de CT02-P16 no define timeouts de CT-01 y CT-02, cantidad o intervalo de reintentos, colas de mensajes pendientes, mecanismos de confirmación de recepción, políticas de expiración, tecnología de almacenamiento, procedimientos técnicos de recuperación, algoritmos de deduplicación ni mecanismos de consulta de operaciones pendientes. Estos aspectos deberán especificarse respetando BE07-DT-009, DT-010, DT-012, DT-014 y DT-016, además de los pendientes técnicos ya identificados en este documento.

<a id="sec-21"></a>
## 21. CT02-P17 — Abandono o cancelación de una solicitud CT-01 antes de recibir CT-02

**Estado: APROBADO**

CT02-P17 establece cómo debe tratarse la decisión de CORE de abandonar una solicitud CT-01 cuando todavía no recibió la respuesta CT-02, o cuando no puede determinar si Broker recibió o procesó la solicitud. La decisión interna de abandono de CORE no demuestra que Broker haya recibido una instrucción de cancelación ni que haya detenido el procesamiento.

### 21.1. Decisión de abandono de CORE

Criterios aprobados:

1. CORE podrá decidir que ya no desea continuar con una solicitud CT-01 pendiente, independientemente de que haya recibido o no CT-02.
2. La decisión de abandono será inicialmente una decisión de CORE. No demostrará por sí misma que Broker recibió una instrucción de cancelación ni que detuvo el procesamiento.
3. CORE conservará la relación entre la decisión de abandono y la solicitud CT-01 original, manteniendo sus identificadores y trazabilidad.
4. El abandono de una solicitud no modificará retroactivamente los hechos ni las operaciones que Broker ya haya realizado.

### 21.2. Tratamiento de respuestas CT-02 posteriores al abandono

5. Si CORE recibe `ACCEPTED` después de haber decidido abandonar la solicitud, conservará la respuesta y su evidencia, pero no utilizará ese resultado para autorizar el comienzo de las comprobaciones.
6. Si CORE recibe `ESTABLISHED` después del abandono, conservará el resultado histórico y sus evidencias, pero no habilitará el contexto.
7. Si recibe `REJECTED` o `INDETERMINATE`, conservará y evaluará la respuesta conforme a los criterios aprobados, sin modificar retroactivamente la decisión de abandono.
8. Una respuesta CT-02 posterior al abandono no cancelará automáticamente la decisión de CORE ni permitirá reactivar la solicitud.

### 21.3. Relación con el cierre del contexto

9. Si Broker informa que el contexto alcanzó `REGISTRADO` o `AISLAMIENTO_CONFIRMADO`, CORE evaluará el cierre mediante CT-09 cuando corresponda, respetando las transiciones y autoridades establecidas en BE07-DT-003 y DT-004.
10. La solicitud de cierre mediante CT-09 y su confirmación mediante CT-10 conservarán sus responsabilidades propias. No se confundirán con la decisión inicial de abandono de CORE.
11. Si el contexto alcanza `CERRADO`, se aplicarán íntegramente los criterios CT02-P13: no podrá reabrirse ni reutilizarse.
12. El abandono no autorizará a CORE a modificar directamente los estados internos administrados por Broker.

### 21.4. Solicitudes cuya recepción no está confirmada

13. Si CORE decide abandonar CT-01 cuando todavía no puede determinar si Broker la recibió, conservará esa incertidumbre.
14. CORE no presumirá que Broker canceló, rechazó o dejó de procesar la solicitud.
15. Si posteriormente se restablece la comunicación, la recuperación respetará la identidad y correlación originales, sin generar automáticamente una nueva operación ni repetir efectos.
16. Si Broker informa posteriormente que procesó la solicitud, CORE evaluará el resultado conforme a P08, P10, P12, P13 y los demás criterios aplicables, sin perder de vista la decisión de abandono previamente registrada.

### 21.5. Autoridades y trazabilidad

17. CORE será responsable de decidir si continúa necesitando el establecimiento y de no habilitar una solicitud abandonada.
18. Broker conservará la autoridad sobre sus operaciones y estados internos, e informará los resultados que pueda respaldar mediante evidencias verificables.
19. Ambos componentes conservarán sus registros independientes, permitiendo reconstruir la secuencia de solicitud, abandono, procesamiento, respuestas y eventual cierre.
20. La decisión de abandono no se confundirá con un resultado `REJECTED`, `INDETERMINATE` ni con una evaluación funcional `NO SATISFACTORIO`.

### 21.6. Escenarios de comprobación conceptual

| Escenario | Situación | Comportamiento esperado |
|---|---|---|
| A — Abandono antes de recibir CT-02 | CORE envía CT-01 y decide abandonarla. | Registra su decisión y no habilita el contexto. |
| B — Aceptación tardía | Broker informa `ACCEPTED`. | CORE conserva la respuesta, pero no continúa con el establecimiento. |
| C — Establecimiento tardío | Broker informa `ESTABLISHED`. | CORE no habilita el contexto y evalúa el cierre cuando corresponda. |
| D — Rechazo tardío | Broker informa `REJECTED`. | Se conserva el resultado sin confundirlo con la decisión de abandono. |
| E — Broker no recibió CT-01 | CORE no puede confirmar la recepción y abandona. | No presume que Broker canceló o rechazó la solicitud. |
| F — Broker procesó CT-01 durante la interrupción | CORE recupera comunicación y recibe CT-02. | Reconstruye la situación y mantiene la decisión de abandono. |
| G — Cierre confirmado | Broker confirma CT-10. | El contexto permanece `CERRADO` y no puede reutilizarse. |

### 21.7. Distinción funcional y límites

Se mantienen diferenciados:

- **Abandono:** decisión interna de CORE de no continuar necesitando el establecimiento solicitado.
- **Cancelación efectiva:** hecho que requeriría evidencia de que Broker recibió y ejecutó una instrucción con ese efecto; no está definido por este criterio.
- **Cierre:** operación contractual diferenciada mediante CT-09 y CT-10, aplicable según el estado y las transiciones autorizadas.

La aprobación de P17 no incorpora CT-11 ni otra operación contractual nueva. Tampoco define un mensaje o endpoint de cancelación, un mecanismo técnico para interrumpir el procesamiento de CT-01, tiempos máximos, reintentos, confirmaciones de cancelación, nuevas transiciones o recuperación automática. La necesidad de una operación contractual adicional deberá analizarse expresamente, en compatibilidad con BE07-DT-009 y el resto de la arquitectura.

<a id="sec-22"></a>
## 22. CT02-P18 — Vigencia temporal y expiración de la necesidad de una solicitud CT-01

**Estado: APROBADO**

CT02-P18 diferencia la vigencia de la necesidad funcional de CORE, la eventual vigencia contractual de CT-01, la ausencia de respuesta y la expiración de las autorizaciones temporales definidas en BE07-DT-005 y DT-006. La aprobación no establece un plazo contractual ni una expiración automática para CT-01.

### 22.1. Vigencia de la necesidad de CORE

Criterios aprobados:

1. CORE podrá determinar que la necesidad funcional que motivó una solicitud CT-01 dejó de existir, independientemente del tiempo transcurrido desde su emisión.
2. La decisión de CORE de considerar vencida u obsoleta esa necesidad será una decisión interna del componente.
3. Cuando CORE determine que ya no necesita el establecimiento, aplicará los criterios de abandono aprobados en CT02-P17.
4. La expiración de la necesidad de CORE no demostrará que Broker recibió una instrucción de cancelación ni que detuvo el procesamiento.

### 22.2. Vigencia contractual de CT-01

5. El transcurso del tiempo desde la emisión de CT-01 no producirá automáticamente su rechazo, cancelación ni expiración contractual.
6. Mientras no exista una regla contractual de expiración expresamente definida y aprobada, CORE y Broker no presumirán que una solicitud CT-01 pierde validez por el mero transcurso del tiempo.
7. Broker no considerará cancelada o expirada una solicitud únicamente porque haya transcurrido un período desde su recepción.
8. La ausencia de respuesta CT-02 dentro de un período determinado no equivaldrá a `REJECTED`, `INDETERMINATE` ni `ESTABLISHED`.
9. La eventual incorporación de una vigencia contractual para CT-01 requerirá una decisión específica que establezca, como mínimo:
   - autoridad para establecer la vigencia;
   - momento desde el cual comienza a computarse;
   - condiciones de expiración;
   - consecuencias sobre solicitudes recibidas y no recibidas;
   - tratamiento de operaciones que Broker ya comenzó a procesar;
   - evidencia necesaria para demostrar la expiración;
   - compatibilidad con CT-09 y CT-10.

### 22.3. Respuestas recibidas después de que CORE considera obsoleta la solicitud

10. Si CORE considera obsoleta una solicitud CT-01, una respuesta `ACCEPTED` recibida posteriormente no habilitará el contexto.
11. Una respuesta `ESTABLISHED` recibida después de esa decisión conservará su valor histórico y sus evidencias, pero no autorizará el comienzo de las comprobaciones.
12. Las respuestas `REJECTED` e `INDETERMINATE` se conservarán y evaluarán conforme a los criterios aprobados, sin modificar retroactivamente la decisión de CORE.
13. Una respuesta posterior no reactivará automáticamente una solicitud cuya necesidad CORE ya declaró obsoleta.
14. Si Broker efectivamente registró el contexto, CORE evaluará su cierre mediante CT-09, respetando las autoridades y transiciones establecidas en BE07-DT-003 y DT-004.

### 22.4. Diferencia con las autorizaciones temporales

15. La expiración de la necesidad de CORE o la eventual expiración contractual de CT-01 no se confundirá con la expiración de una autorización temporal definida en BE07-DT-005 y DT-006.
16. La expiración de una autorización temporal tendrá las consecuencias establecidas en esas decisiones, pero no demostrará por sí misma que CT-01 expiró ni que el contexto alcanzó `CERRADO`.
17. La recuperación de una solicitud o comunicación pendiente no restablecerá automáticamente una autorización temporal vencida.
18. CORE y Broker preservarán la trazabilidad de las solicitudes, decisiones de abandono, respuestas y eventuales operaciones de cierre.

### 22.5. Escenarios de comprobación conceptual

| Escenario | Situación | Comportamiento esperado |
|---|---|---|
| A — Necesidad vigente | CORE todavía necesita el establecimiento. | La solicitud continúa bajo las reglas contractuales existentes. |
| B — Necesidad obsoleta | CORE determina que ya no necesita el contexto. | Aplica P17; no presume cancelación efectiva en Broker. |
| C — Demora prolongada | No llega CT-02 durante un período extenso. | No se presume rechazo ni expiración contractual. |
| D — Respuesta tardía | Broker informa `ESTABLISHED` después del abandono. | Se conserva el resultado, pero no se habilita el contexto. |
| E — Solicitud no recibida | CORE no puede determinar si Broker recibió CT-01. | No presume recepción, rechazo ni cancelación. |
| F — Autorización temporal vencida | Expira una autorización conforme a DT-005/DT-006. | Se aplican esas reglas, sin confundirlas con la expiración de CT-01. |
| G — Contexto registrado | Broker registró el contexto y CORE ya no lo necesita. | CORE evalúa el cierre mediante CT-09/CT-10. |
| H — Comunicación recuperada | Se restablece la comunicación después de un período prolongado. | Se recupera la trazabilidad sin reactivar automáticamente la necesidad original. |

### 22.6. Distinciones fundamentales

| Concepto | Responsable / naturaleza | Consecuencia |
|---|---|---|
| Expiración de la necesidad | CORE | Decisión interna de abandonar la solicitud, conforme a P17. |
| Expiración contractual de CT-01 | Pendiente de decisión específica | No existe actualmente una regla aprobada; el mero transcurso del tiempo no expira CT-01. |
| Falta de respuesta | CORE observa la ausencia | No determina el resultado de la operación. |
| Expiración de autorización temporal | Conforme a BE07-DT-005/DT-006 | Se aplican las reglas de autorización, sin inferir expiración de CT-01 ni cierre. |
| Cierre del contexto | CORE solicita; Broker confirma | Se materializa mediante CT-09/CT-10, según las transiciones aplicables. |

### 22.7. Límites técnicos y contractuales

La aprobación de P18 no define un tiempo máximo de vigencia para CT-01, timeout contractual, plazo de procesamiento de Broker, expiración automática, nuevo resultado CT-02, nuevo estado interno, operación contractual de cancelación, mecanismo automático de cierre ni modificación de BE07-DT-005 o DT-006. Una eventual vigencia contractual deberá someterse a una decisión específica y no se considerará aprobada por este criterio.

<a id="sec-23"></a>
## 23. CT02-P19 — Concurrencia de solicitudes CT-01 para un mismo contexto o para contextos diferentes

**Estado: APROBADO**

CT02-P19 establece criterios para mantener la independencia contractual de solicitudes CT-01 concurrentes, tanto cuando refieren al mismo `context_id` como cuando corresponden a contextos diferentes. La coincidencia de contexto no convierte solicitudes u operaciones distintas en una misma operación.

### 23.1. Identidad y separación de solicitudes

1. Cada solicitud CT-01 conservará su propia identidad mediante `request_id`, `operation_id` y `correlation_id`.
2. Cada solicitud mantendrá su correspondiente `context_id`, independientemente de que existan otras solicitudes simultáneas.
3. CORE mantendrá diferenciadas las solicitudes concurrentes, sin confundir la identidad de una solicitud con la identidad del contexto.
4. La coincidencia de `context_id` entre dos solicitudes no demostrará que ambas representan la misma operación.
5. La coincidencia de contenido entre dos solicitudes tampoco permitirá considerarlas automáticamente retransmisiones. Se aplicarán los criterios de identidad y deduplicación establecidos en CT02-P11.

### 23.2. Varias solicitudes para un mismo contexto

6. Si Broker recibe solicitudes CT-01 diferentes que hacen referencia al mismo `context_id`, reconocerá que pertenecen a solicitudes contractualmente distintas, aunque compartan la identidad del contexto.
7. Broker no creará ni registrará automáticamente contextos duplicados por el solo hecho de recibir más de una solicitud para el mismo `context_id`.
8. Broker evaluará cada solicitud respetando el estado interno verificable del contexto y las transiciones autorizadas por BE07-DT-003 y DT-004.
9. La existencia de una solicitud anterior para el mismo contexto no autorizará a Broker a considerar satisfecha automáticamente una nueva solicitud.
10. Broker no atribuirá a una solicitud nueva las evidencias de otra operación sin demostrar que dichas evidencias son aplicables a la solicitud y al contexto correspondientes.
11. Si las solicitudes concurrentes presentan condiciones incompatibles con el estado o las transiciones del contexto, Broker conservará la evidencia de la situación y comunicará un resultado respaldado, sin inventar estados ni transiciones.
12. CORE no interpretará una respuesta CT-02 correspondiente a una solicitud como confirmación automática de todas las demás solicitudes que compartan el mismo `context_id`.

### 23.3. Solicitudes para contextos diferentes

13. Las solicitudes CT-01 correspondientes a distintos `context_id` conservarán su independencia contractual.
14. Broker mantendrá la correspondencia entre cada solicitud recibida, su operación, su contexto y las evidencias producidas.
15. El procesamiento concurrente de distintos contextos no provocará asociaciones cruzadas de identificadores, respuestas o evidencias.
16. Una respuesta CT-02 correspondiente a un contexto no podrá utilizarse para satisfacer, habilitar o modificar otro contexto.
17. La concurrencia entre contextos no establecerá por sí misma un orden global de procesamiento ni una prioridad entre solicitudes.

### 23.4. Respuestas CT-02 concurrentes

18. Cada respuesta CT-02 se evaluará contra la solicitud original a la que corresponde, verificando los identificadores exigidos por P08 y P10.
19. CORE conservará la independencia de los historiales de respuestas progresivas correspondientes a cada operación.
20. Una respuesta progresiva de una operación no modificará el resultado histórico de otra operación, aunque ambas compartan `context_id`.
21. Las respuestas recibidas fuera de orden se tratarán conforme a P09, sin inferir causalidad u orden global por el momento de recepción.
22. Los mensajes duplicados, retransmisiones y nuevas respuestas se tratarán conforme a P11.
23. Las respuestas contradictorias se evaluarán conforme a P12, conservando la separación entre operaciones y evidencias.

### 23.5. Cierre, abandono y concurrencia

24. El abandono de una solicitud por CORE, conforme a P17, no implicará automáticamente el abandono de otras solicitudes que compartan el mismo `context_id`.
25. Si CORE solicita el cierre del contexto mediante CT-09, se respetará el alcance del cierre sobre el contexto, no solamente sobre una solicitud individual.
26. Ninguna respuesta CT-02 concurrente o tardía podrá reabrir un contexto que haya alcanzado `CERRADO`.
27. Las decisiones de abandono y cierre conservarán su trazabilidad y respetarán las autoridades independientes de CORE y Broker.

### 23.6. Evidencias y responsabilidades

28. Broker será responsable de conservar la correspondencia entre las solicitudes procesadas, los contextos involucrados y las evidencias producidas.
29. CORE será responsable de evaluar cada respuesta en relación con la solicitud y operación correspondientes.
30. La concurrencia no permitirá duplicar efectos, reutilizar identidades ni modificar registros históricos para producir una reconstrucción artificialmente coherente.

### 23.7. Escenarios de comprobación conceptual

| Escenario | Situación | Comportamiento esperado |
|---|---|---|
| A — Mismo contexto, misma solicitud retransmitida | Se recibe nuevamente la misma CT-01. | Se aplican las reglas de idempotencia y deduplicación. |
| B — Mismo contexto, solicitudes diferentes | Dos CT-01 con distintos identificadores y el mismo `context_id`. | Se mantienen diferenciadas; no se duplican automáticamente los contextos. |
| C — Contextos diferentes | Dos CT-01 simultáneas con distintos `context_id`. | Cada operación conserva su independencia. |
| D — Respuesta cruzada | CT-02 de una solicitud contiene identificadores de otra. | CORE rechaza la correspondencia contractual. |
| E — Respuestas progresivas concurrentes | Dos operaciones reciben respuestas en momentos diferentes. | Cada historial se evalúa independientemente. |
| F — Evidencias compartidas o coincidentes | Dos solicitudes presentan referencias a evidencias relacionadas. | Se verifica su aplicabilidad; no se presume equivalencia. |
| G — Abandono de una solicitud | CORE abandona una de dos solicitudes para el mismo contexto. | No se presume el abandono de la otra. |
| H — Cierre del contexto | CORE envía CT-09 para un contexto con solicitudes concurrentes. | Se respeta el cierre del contexto y no se habilitan solicitudes pendientes. |
| I — Conflicto de procesamiento | Dos solicitudes diferentes intentan producir efectos incompatibles sobre el mismo contexto. | Broker respeta las transiciones autorizadas y conserva evidencia del conflicto. |

### 23.8. Distinción de niveles de identidad

| Nivel | Identificador | Qué representa |
|---|---|---|
| Solicitud | `request_id` | Una solicitud contractual CT-01. |
| Operación | `operation_id` | La operación asociada a esa solicitud. |
| Contexto | `context_id` | El contexto controlado sobre el que se solicita actuar. |

Dos solicitudes pueden referirse al mismo contexto sin ser la misma solicitud ni la misma operación. A su vez, dos contextos diferentes pueden procesarse concurrentemente sin compartir sus resultados contractuales.

### 23.9. Límites técnicos

P19 no define un mecanismo técnico de bloqueo de contextos, política de exclusión mutua, algoritmo de serialización, prioridad entre solicitudes, mecanismo de detección de conflictos, política de concurrencia en Broker, estrategia de procesamiento paralelo ni nueva operación contractual o transición de estado. Estos aspectos quedan pendientes de especificación técnica, respetando BE07-DT-003, DT-004, DT-009, DT-010, DT-012 y DT-014.

<a id="sec-24"></a>
## 24. CT02-P20 — Relación entre solicitudes CT-01 concurrentes y el cierre del contexto mediante CT-09

**Estado: APROBADO**

CT02-P20 establece cómo debe interpretarse el cierre de un contexto cuando existen varias solicitudes CT-01 asociadas al mismo `context_id`. El cierre mediante CT-09 tiene alcance sobre el contexto y no solamente sobre una solicitud individual. Las identidades y los historiales de las solicitudes y operaciones relacionadas se mantienen diferenciados.

### 24.1. Alcance del cierre

1. CORE identificará mediante CT-09 el `context_id` sobre el cual solicita el cierre.
2. CT-09 tendrá alcance sobre el contexto identificado, no solamente sobre una solicitud CT-01 particular.
3. Cuando existan varias solicitudes CT-01 asociadas al mismo `context_id`, CORE y Broker conservarán la correspondencia individual de cada solicitud y operación, sin confundirlas con la identidad del contexto.
4. El cierre del contexto contemplará todas las solicitudes CT-01 conocidas que hagan referencia al mismo `context_id`, independientemente de que se encuentren aceptadas, pendientes o con respuestas todavía no recibidas.
5. El abandono individual de una solicitud CT-01 no equivaldrá al cierre del contexto ni implicará automáticamente el abandono de las demás solicitudes.

### 24.2. Efectos de CT-09 sobre solicitudes pendientes

6. Una vez que CORE haya emitido CT-09 para un contexto, ninguna solicitud CT-01 pendiente o concurrente asociada a ese contexto podrá utilizarse para habilitarlo.
7. Una respuesta `ACCEPTED` recibida durante el proceso de cierre no podrá interrumpirlo ni habilitar el contexto.
8. Una respuesta `ESTABLISHED` recibida durante el proceso de cierre podrá conservar su valor histórico y sus evidencias, pero no autorizará el comienzo de las comprobaciones.
9. La emisión de CT-09 no demostrará por sí misma que Broker haya detenido todas las operaciones pendientes asociadas al contexto.
10. Broker evaluará las solicitudes pendientes y el estado verificable del contexto respetando las transiciones autorizadas por BE07-DT-003 y DT-004.
11. CORE no interpretará la confirmación de cierre de una solicitud individual como confirmación de cierre del contexto completo.

### 24.3. Confirmación del cierre mediante CT-10

12. Cuando CORE reciba CT-10 y el contexto alcance `CERRADO`, ninguna solicitud CT-01 anterior, pendiente o concurrente podrá reabrirlo.
13. Ninguna respuesta CT-02 posterior podrá habilitar un contexto que haya alcanzado `CERRADO`.
14. Las respuestas tardías conservarán su valor documental e histórico, pero no modificarán el estado terminal ni permitirán reutilizar la identidad del contexto.
15. La confirmación CT-10 se interpretará respecto del contexto correspondiente, preservando la trazabilidad de las solicitudes CT-01 relacionadas.

### 24.4. Solicitudes recibidas durante o después del cierre

16. Si Broker recibe una solicitud CT-01 para un contexto cuyo cierre ya fue solicitado, deberá evaluarla considerando la situación verificable del contexto y el proceso de cierre en curso.
17. Broker no tratará automáticamente esa solicitud como autorización para iniciar un nuevo establecimiento ni para duplicar el contexto.
18. Si el contexto ya alcanzó `CERRADO`, Broker no podrá reabrirlo ni reutilizarlo para satisfacer una nueva solicitud CT-01.
19. CORE evitará generar nuevas solicitudes de establecimiento destinadas a reactivar un contexto cuyo cierre ya fue confirmado.
20. Si existen solicitudes en tránsito o cuya recepción no pudo determinarse, se conservará esa incertidumbre y se aplicarán los criterios de P09, P14 y P16.

### 24.5. Evidencias, respuestas y responsabilidades

21. Broker conservará la correspondencia entre el cierre solicitado, el contexto afectado, las solicitudes CT-01 relacionadas y las operaciones efectivamente procesadas.
22. CORE evaluará cada respuesta CT-02 respecto de su solicitud original y del historial de cierre del contexto.
23. Una respuesta CT-02 correspondiente a una solicitud no podrá utilizarse como confirmación del cierre de las demás solicitudes ni del contexto completo.
24. La concurrencia entre CT-01 y CT-09 no autorizará a modificar registros históricos, eliminar evidencias ni atribuir a una operación los resultados de otra.
25. La reconciliación de respuestas y eventos fuera de orden respetará BE07-DT-010 y los criterios P09, P11, P12 y P14.
26. Las responsabilidades de CORE y Broker sobre sus respectivos estados y registros permanecerán independientes.

### 24.6. Escenarios de comprobación conceptual

| Escenario | Situación | Comportamiento esperado |
|---|---|---|
| A — Dos solicitudes pendientes | Dos CT-01 para el mismo contexto. CORE envía CT-09. | El cierre tiene alcance sobre el contexto completo. |
| B — Una aceptada y otra pendiente | Una solicitud recibió `ACCEPTED`; la otra no tiene respuesta. | Ninguna podrá habilitar el contexto durante el cierre. |
| C — `ESTABLISHED` tardío | Broker informa establecimiento después de CT-09. | Se conserva el resultado histórico, pero no se habilita el contexto. |
| D — CT-02 recibida fuera de orden | Broker emitió CT-02 antes de CT-09, pero CORE la recibe después. | Se conserva la evidencia y se respeta el cierre iniciado. |
| E — Solicitud en tránsito | CORE envió CT-01, pero no puede confirmar su recepción. Después envía CT-09. | Se mantiene la incertidumbre; no se presume cancelación en Broker. |
| F — CT-10 confirmado | El contexto alcanza `CERRADO`. | Ninguna solicitud anterior puede reabrirlo. |
| G — Nueva CT-01 después de `CERRADO` | Llega una nueva solicitud para el mismo `context_id`. | Broker no puede reabrir ni reutilizar el contexto. |
| H — Abandono individual | CORE abandona una solicitud, pero mantiene otra para el mismo contexto. | El abandono individual no implica cierre global. |
| I — Respuestas concurrentes | Llegan respuestas CT-02 de varias operaciones durante el cierre. | Se evalúan individualmente, sin habilitar el contexto. |

### 24.7. Distinción de alcance

| Elemento | Alcance |
|---|---|
| Solicitud CT-01 | Una solicitud contractual individual. |
| Operación asociada | La operación correspondiente a esa solicitud. |
| `context_id` | El contexto sobre el cual pueden existir una o varias solicitudes. |
| CT-09 | Solicitud de cierre del contexto identificado. |
| CT-10 | Confirmación de cierre del contexto por Broker. |
| CT-02 | Resultado de una solicitud CT-01 particular; no confirma el cierre de otras solicitudes ni del contexto completo. |

El resultado de una solicitud CT-01 no prevalece sobre el cierre confirmado del contexto al que pertenece. El cierre no elimina la identidad ni el historial individual de las solicitudes relacionadas.

### 24.8. Límites y cuestión pendiente

P20 no define un contrato CT-11, mecanismo técnico de cancelación de solicitudes pendientes, bloqueo o exclusión mutua, serialización de operaciones, algoritmo de coordinación CT-01/CT-09, reintentos, timeouts, nueva transición, resultado CT-02 adicional, reapertura de contextos ni política de reutilización de `context_id`.

Si Broker recibe una nueva CT-01 para un contexto que ya alcanzó `CERRADO`, queda pendiente determinar qué resultado contractual CT-02 corresponde comunicar. P20 no asigna automáticamente `REJECTED`, porque la relación de ese resultado con el estado interno `RECHAZADO` no permite presumir esa correspondencia cuando el contexto ya se encuentra en `CERRADO`. La cuestión requiere una decisión específica compatible con BE07-DT-003, DT-004 y DT-016.

### 24.9. Compatibilidad con decisiones anteriores

P20 complementa CT02-P09, P11, P12, P13, P17 y P19. Respeta BE07-DT-003, DT-004, DT-009, DT-010, DT-012 y DT-014. No modifica estados internos, transiciones ni autoridades aprobadas.

<a id="sec-25"></a>
## 25. CT02-P21 — Relación entre las evidencias de solicitudes CT-01 concurrentes y el cierre del contexto

CT02-P21 establece cómo deben conservarse, relacionarse y evaluarse las evidencias de distintas solicitudes CT-01 asociadas a un mismo contexto cuando posteriormente se solicita y confirma su cierre. Las evidencias de cada solicitud mantienen su procedencia e identidad; las evidencias del contexto y las propias del cierre constituyen referencias relacionadas, pero no intercambiables.

### 25.1. Independencia de las evidencias por solicitud

1. Cada solicitud CT-01 deberá conservar su propia relación con las evidencias producidas durante su procesamiento.
2. Las evidencias deberán mantener la correspondencia con los identificadores de solicitud, operación y contexto correspondientes.
3. La coincidencia de `context_id` entre varias solicitudes no permitirá considerar que todas comparten automáticamente las mismas evidencias.
4. Broker deberá preservar la procedencia de cada evidencia, identificando la actuación o componente que la produjo.
5. Una evidencia generada durante una operación no podrá atribuirse automáticamente a otra operación diferente.
6. Si una evidencia resulta aplicable a más de una operación, deberá conservarse la relación que permita justificar esa aplicabilidad, sin duplicar ni modificar artificialmente su identidad.

### 25.2. Evidencias de las distintas etapas del contexto

7. Broker deberá mantener diferenciadas las evidencias correspondientes a:
   - Registro del contexto.
   - Confirmación del aislamiento.
   - Operaciones de establecimiento asociadas a las solicitudes CT-01.
   - Eventos y transiciones posteriores.
   - Proceso de cierre del contexto.
8. Las evidencias de establecimiento conservarán su significado histórico, aunque posteriormente el contexto alcance `CERRADO`.
9. La evidencia de cierre deberá corresponder a la actuación efectiva de Broker y no podrá sustituirse por las evidencias de establecimiento de una solicitud CT-01.
10. La confirmación de cierre mediante CT-10 deberá conservar su identidad y trazabilidad respecto del contexto al que corresponde.
11. Las evidencias de cierre no modificarán retroactivamente los resultados informados mediante CT-02.

### 25.3. Solicitudes pendientes al momento del cierre

12. Si existen solicitudes CT-01 pendientes cuando CORE emite CT-09, Broker deberá conservar la situación verificable de cada operación.
13. El cierre del contexto no permitirá asignar automáticamente un resultado `REJECTED` a las solicitudes pendientes.
14. Tampoco permitirá considerar que las solicitudes pendientes alcanzaron `ESTABLISHED` por el solo hecho de que el contexto hubiera alcanzado anteriormente `AISLAMIENTO_CONFIRMADO`.
15. Si una operación no puede reconstruirse de manera confiable, se conservará esa incertidumbre conforme a los criterios P06, P14 y P15.
16. Las respuestas CT-02 que se produzcan posteriormente conservarán su relación con la solicitud original, pero no podrán utilizarse para habilitar ni reabrir el contexto cerrado.

### 25.4. Relación entre CT-02 y CT-10

17. CT-02 continuará informando exclusivamente el resultado de una solicitud CT-01 particular.
18. CT-02 no podrá utilizarse para comunicar implícitamente el resultado global del cierre del contexto.
19. CT-10 conservará su función específica de confirmar el cierre del contexto, independientemente de los resultados históricos de las solicitudes CT-01.
20. La recepción de CT-10 no implicará que CORE deba modificar o eliminar los resultados históricos de CT-02.
21. CORE deberá poder distinguir las evidencias asociadas a cada operación de las evidencias correspondientes al cierre del contexto.
22. La ausencia de una respuesta CT-02 para una solicitud no invalidará por sí misma la confirmación de cierre CT-10, siempre que Broker pueda respaldar el cierre conforme a sus responsabilidades y transiciones autorizadas.

### 25.5. Conservación y trazabilidad histórica

23. Broker deberá conservar la relación entre:
   - Identidad del contexto.
   - Solicitudes CT-01 asociadas.
   - Operaciones correspondientes.
   - Respuestas CT-02 emitidas.
   - Evidencias producidas.
   - Eventos y transiciones relacionados.
   - Solicitud CT-09.
   - Confirmación CT-10.
24. CORE deberá preservar las referencias y evaluaciones de las evidencias recibidas, manteniendo la distinción entre información histórica y condición operativa actual.
25. La conservación de evidencias no autorizará a modificar los registros originales ni a reemplazar resultados anteriores.
26. La recuperación posterior de evidencias podrá permitir nuevas evaluaciones, pero no alterará retroactivamente los hechos históricos ni eliminará evaluaciones anteriores.
27. La pérdida, corrupción o inconsistencia de alguna evidencia deberá tratarse conforme a CT02-P15 y BE07-DT-010, DT-012 y DT-015.

### 25.6. Escenarios de comprobación conceptual

| Escenario | Situación | Comportamiento esperado |
|---|---|---|
| A — Varias solicitudes con resultados diferentes | Una solicitud `ACCEPTED`, otra `ESTABLISHED` y otra pendiente. | Cada una conserva su propio historial y evidencias. |
| B — Cierre del contexto | Broker confirma CT-10. | Se conservan las evidencias individuales y las del cierre. |
| C — Solicitud sin respuesta | Una CT-01 no recibió CT-02 antes del cierre. | No se inventa un resultado para esa operación. |
| D — Evidencia compartida | Dos operaciones se relacionan con una misma evidencia. | Se conserva la identidad original y se justifica su aplicabilidad. |
| E — Respuesta tardía | Llega CT-02 después de CT-10. | Se conserva como información histórica, sin reabrir el contexto. |
| F — Evidencia de cierre | Broker produce evidencia del cierre efectivo. | Se relaciona con CT-10 y con el contexto, no se confunde con una evidencia de establecimiento. |
| G — Evidencia perdida | No puede recuperarse una evidencia de una operación anterior. | Se conserva la referencia y se registra la imposibilidad de verificarla. |
| H — Recuperación posterior | Se recupera una evidencia que antes estaba ausente. | Puede realizarse una nueva evaluación sin modificar el historial anterior. |

### 25.7. Distinción entre niveles de evidencia

| Nivel | Objeto | Finalidad |
|---|---|---|
| Evidencia de solicitud | Una operación CT-01 particular. | Respaldar el resultado comunicado mediante CT-02. |
| Evidencia del contexto | El ciclo de vida del contexto. | Respaldar los estados y transiciones correspondientes. |
| Evidencia de cierre | La operación de cierre solicitada mediante CT-09. | Respaldar la confirmación comunicada mediante CT-10. |

Estos niveles están relacionados, pero no son intercambiables. Una evidencia de `ESTABLISHED` no demuestra que el contexto continúe habilitado después del cierre.

### 25.8. Límites técnicos pendientes

Esta decisión no define un contrato adicional, una estructura JSON normativa, un esquema de evidencias, un mecanismo físico de almacenamiento, un algoritmo de vinculación de evidencias, una política de retención, un mecanismo de consulta histórica, un procedimiento técnico de auditoría, un nuevo resultado CT-02 ni una modificación de CT-10. Estos aspectos permanecen pendientes de especificación técnica.

### 25.9. Compatibilidad con decisiones anteriores

CT02-P21 complementa P04, P05, P08, P15, P19 y P20, y respeta BE07-DT-003, DT-004, DT-009, DT-010, DT-012, DT-014 y DT-015. No modifica las autoridades de CORE y Broker, los estados internos ni las transiciones aprobadas.

<a id="sec-26"></a>
## 26. CT02-P22 — Relación entre las evidencias de CT-02 y los eventos del ciclo de vida comunicados mediante CT-06

**Estado: APROBADO**

CT02-P22 establece cómo se relacionan, cuando corresponda, las evidencias asociadas a respuestas CT-02 con los eventos CT-06 que comunican actuaciones o transiciones del ciclo de vida del contexto. Mantiene diferenciadas la identidad, procedencia y función de cada elemento; no presume asociaciones automáticas ni altera resultados históricos.

### 26.1. Separación entre evento y evidencia

1. Un evento CT-06 y una evidencia son elementos conceptualmente diferentes.
2. El evento comunica que se produjo una determinada actuación, incidencia o transición dentro del ciclo de vida del contexto.
3. La evidencia permite respaldar, verificar o analizar una actuación o condición determinada.
4. La existencia de un evento CT-06 no implica automáticamente que exista una evidencia asociada.
5. La existencia de una evidencia tampoco implica automáticamente que se haya emitido un evento CT-06.
6. Cuando exista una relación entre ambos elementos, deberá poder identificarse y justificarse sin confundir sus identidades ni sus funciones.

### 26.2. Identidad y procedencia

7. Cada evento CT-06 conservará su propia identidad, diferenciada de la identidad de las evidencias relacionadas.
8. Cada evidencia conservará su `evidence_id` y la identificación de su productor.
9. Broker deberá preservar la correspondencia entre los eventos que produce, las actuaciones que representan y las evidencias que permitan respaldarlos, cuando estas existan.
10. La asociación de una evidencia con un evento no modificará su identidad ni su procedencia original.
11. Una misma evidencia podrá estar relacionada con más de un evento cuando su aplicabilidad esté justificada.
12. No se presumirá que dos eventos diferentes comparten evidencias por el solo hecho de corresponder al mismo `context_id`.

### 26.3. Relación con los resultados CT-02

13. Las evidencias referenciadas en CT-02 conservarán su relación con la solicitud CT-01 y la operación que originó la respuesta.
14. Si una evidencia de CT-02 también respalda un evento CT-06 posterior, se conservará esa relación sin modificar retroactivamente el resultado de CT-02.
15. Un evento CT-06 posterior no sustituirá ni invalidará por sí mismo las evidencias que respaldaron una respuesta CT-02 anterior.
16. Si el evento comunica una interrupción posterior a un resultado `ESTABLISHED`, se conservarán ambos elementos:
    - El resultado histórico de establecimiento comunicado mediante CT-02.
    - El evento posterior de interrupción comunicado mediante CT-06.
17. El resultado `ESTABLISHED` no permitirá inferir que el aislamiento continúa vigente después de una interrupción posterior.
18. La evidencia de una transición posterior no permitirá modificar retroactivamente el significado del resultado CT-02 que fue válido cuando se emitió.

### 26.4. Relación con el ciclo de vida del contexto

19. Las evidencias relacionadas con eventos CT-06 deberán conservar su correspondencia con el contexto al que pertenecen.
20. Cuando un evento represente una transición, deberá poder distinguirse la evidencia de esa transición de las evidencias correspondientes a etapas anteriores del contexto.
21. Las evidencias de registro y aislamiento no se considerarán automáticamente evidencias de interrupción, finalización o cierre.
22. Las evidencias de una interrupción o finalización no sustituirán las evidencias históricas de establecimiento.
23. Las evidencias relacionadas con el cierre mediante CT-09/CT-10 mantendrán el tratamiento específico establecido en P20 y P21.

### 26.5. Recepción concurrente y fuera de orden

24. CORE conservará separadamente los mensajes CT-02 y CT-06, aunque hagan referencia al mismo contexto y a operaciones relacionadas.
25. La recepción de un evento CT-06 antes de una respuesta CT-02 no permitirá inferir que la solicitud CT-01 no fue procesada.
26. La recepción de una respuesta CT-02 después de un evento CT-06 no permitirá ignorar ni reemplazar el evento recibido.
27. CORE evaluará las evidencias y los eventos respetando sus identidades, procedencia, secuenciación local y relaciones verificables.
28. No se establecerá un orden global entre CT-02 y CT-06 mediante el orden de recepción o la comparación directa de sus secuencias.
29. Una relación temporal entre un evento y una evidencia no demostrará por sí sola causalidad.

### 26.6. Responsabilidades

30. Broker será responsable de producir y conservar los eventos CT-06 correspondientes a sus actuaciones y transiciones, así como las evidencias propias que los respalden cuando existan.
31. Broker preservará la identidad y procedencia de las evidencias relacionadas con esos eventos.
32. CORE conservará los eventos recibidos y las referencias a sus evidencias, manteniendo diferenciadas ambas clases de información.
33. CORE evaluará la información conforme a sus responsabilidades, sin modificar los eventos ni las evidencias originales producidos por Broker.
34. La recepción de un evento no equivaldrá automáticamente a una evaluación satisfactoria de la evidencia relacionada.
35. La falta de una evidencia recuperable no permitirá inventar una confirmación ni modificar el contenido original del evento.

### 26.7. Escenarios de comprobación conceptual

| Escenario | Situación | Comportamiento esperado |
|---|---|---|
| A — Evento con evidencia | Broker comunica una transición CT-06 y dispone de evidencia asociada. | Se conservan el evento y la evidencia con identidades diferenciadas. |
| B — Evento sin evidencia recuperable | Se recibe CT-06, pero no puede recuperarse una evidencia asociada. | Se conserva el evento y se registra la limitación de verificación. |
| C — Evidencia sin evento | Existe evidencia de una actuación, pero no se recibió un evento CT-06 relacionado. | Se conserva la evidencia sin inferir que el evento fue emitido o recibido. |
| D — Interrupción posterior a ESTABLISHED | CT-02 informó `ESTABLISHED` y posteriormente CT-06 comunica una interrupción. | Se conservan ambos hechos; la interrupción no modifica retroactivamente CT-02. |
| E — Evidencia compartida | Una evidencia respalda más de un evento del mismo contexto. | Se conserva su identidad original y se justifica su aplicabilidad a cada evento. |
| F — Mensajes fuera de orden | CORE recibe CT-06 antes que CT-02. | Se conservan ambos flujos sin inferir orden global ni descartar información. |
| G — Evidencias de etapas diferentes | Existen evidencias de establecimiento, interrupción y finalización. | Cada evidencia mantiene su significado y etapa correspondiente. |
| H — Cierre del contexto | Se reciben eventos relacionados con el cierre y CT-10. | Se conserva la relación con el contexto y se respetan P20 y P21. |

### 26.8. Límites técnicos

Esta decisión no define:

- Un nuevo contrato o una nueva operación.
- Cambios en la estructura de CT-02 o CT-06.
- Campos JSON, nombres de atributos o esquemas normativos.
- Un identificador adicional de evento o evidencia.
- Un algoritmo de vinculación automática entre eventos y evidencias.
- Un orden global entre CT-02 y CT-06.
- Un mecanismo de almacenamiento, consulta o recuperación.
- Una modificación de las responsabilidades o autoridades establecidas para CORE y Broker.

Estos aspectos permanecerán pendientes de especificación técnica.

### 26.9. Compatibilidad con decisiones anteriores

CT02-P22 complementa P02, P04, P05, P09, P15 y P21. También respeta BE07-DT-009, DT-010, DT-012, DT-014 y DT-015. No modifica las operaciones contractuales, los estados internos, las transiciones ni las autoridades aprobadas.

<a id="sec-27"></a>
## 27. CT02-P23 — Evolución y consistencia de las referencias a evidencias entre respuestas progresivas CT-02

**Estado: APROBADO**

CT02-P23 establece cómo deben conservarse y evaluarse las referencias a evidencias cuando Broker emite varias respuestas progresivas CT-02 para una misma solicitud CT-01. La evolución del resultado no modifica, elimina ni reemplaza silenciosamente las evidencias originales ni las evaluaciones históricas.

### 27.1. Independencia de las respuestas y sus evidencias

1. Cada respuesta CT-02 conservará su propia identidad mediante `message_id`.
2. Las evidencias conservarán sus identidades originales mediante `evidence_id`.
3. La identidad de una respuesta no se confundirá con la identidad de las evidencias que referencia.
4. Cada respuesta CT-02 deberá permitir identificar qué evidencias respaldan específicamente el resultado comunicado.
5. Las evidencias relacionadas con una respuesta deberán conservar su procedencia y su productor original.
6. La emisión de una nueva respuesta CT-02 no modificará las evidencias asociadas a respuestas anteriores.

### 27.2. Evolución de las evidencias entre respuestas progresivas

7. Cuando Broker emita varias respuestas CT-02 para una misma CT-01, las evidencias se evaluarán considerando el historial completo de la operación.
8. Una respuesta posterior podrá incorporar referencias a nuevas evidencias que respalden una evolución del resultado.
9. Una respuesta posterior podrá mantener referencias a evidencias previamente producidas cuando sigan siendo aplicables.
10. La reutilización de una referencia no implicará duplicación ni modificación de la evidencia original.
11. La incorporación de nuevas evidencias no eliminará ni sustituirá automáticamente las anteriores.
12. La ausencia de una referencia en una respuesta posterior no significará por sí sola que la evidencia anterior haya sido retirada, invalidada o considerada inexistente.
13. Si una evidencia anterior deja de ser aplicable a una evaluación posterior, deberá poder distinguirse esa circunstancia sin modificar su significado histórico.
14. Una respuesta posterior no podrá atribuir a una evidencia un alcance distinto del que realmente respalda.

### 27.3. Correspondencia entre resultado y evidencia

15. Una respuesta `ACCEPTED` deberá conservar evidencia que respalde el registro efectivo de la solicitud.
16. Una respuesta `ESTABLISHED` deberá disponer de evidencia que respalde tanto el registro como la confirmación del aislamiento.
17. Una respuesta `REJECTED` deberá disponer de evidencia que respalde la condición concreta que impidió continuar.
18. Una respuesta `INDETERMINATE` deberá conservar las evidencias disponibles, identificando que no resultan suficientes para determinar el resultado.
19. Una evidencia que respalde un resultado anterior no será automáticamente suficiente para respaldar un resultado posterior.
20. La evaluación de cada resultado deberá respetar los criterios específicos aprobados para ese resultado.

### 27.4. Corrección, sustitución y recuperación de evidencias

21. Una evidencia original no podrá modificarse para adaptarla a una respuesta posterior.
22. Si una evidencia se considera incorrecta, incompleta o no verificable, se conservará su referencia histórica y se documentará la limitación correspondiente.
23. Si se produce una nueva evidencia que permite corregir o completar una evaluación anterior, se conservará como evidencia diferenciada.
24. La nueva evidencia no eliminará la evidencia original ni alterará el hecho histórico de su producción.
25. La recuperación de una evidencia anteriormente inaccesible permitirá una nueva evaluación, sin modificar las evaluaciones históricas ya realizadas.
26. La modificación de una evaluación deberá poder distinguirse de la modificación de una evidencia.
27. La pérdida de acceso a una evidencia no permitirá reemplazarla por una afirmación sin respaldo verificable.

### 27.5. Retransmisiones y respuestas nuevas

28. Una retransmisión de una respuesta CT-02 conservará el mismo `message_id` y el mismo contenido contractual, incluidas sus referencias a evidencias.
29. Una respuesta progresiva nueva utilizará una identidad de mensaje propia.
30. Una respuesta nueva no será considerada retransmisión por el solo hecho de contener referencias a las mismas evidencias.
31. La recepción duplicada de una respuesta no producirá nuevas asociaciones ni efectos sobre las evidencias.
32. Una respuesta con el mismo `message_id` y referencias o contenido diferentes se tratará como inconsistencia contractual, conforme a P11.

### 27.6. Responsabilidades de Broker y CORE

33. Broker será responsable de producir y conservar las evidencias originales de sus actuaciones.
34. Broker será responsable de mantener la correspondencia entre cada respuesta CT-02 y las evidencias que la respaldan.
35. CORE conservará las referencias recibidas y su relación con cada respuesta CT-02.
36. CORE mantendrá diferenciadas las evidencias originales, las referencias recibidas y las evaluaciones realizadas.
37. CORE no modificará ni sustituirá las evidencias originales producidas por Broker.
38. CORE podrá realizar nuevas evaluaciones cuando disponga de información adicional verificable.
39. Una nueva evaluación no eliminará las evaluaciones históricas ni modificará retroactivamente el contenido de las respuestas originales.

### 27.7. Escenarios de comprobación conceptual

| Escenario | Situación | Comportamiento esperado |
|---|---|---|
| A — Evolución normal | `ACCEPTED` seguido de `ESTABLISHED`. | Se conservan las evidencias de registro y se incorporan las de aislamiento. |
| B — Evidencia compartida | Dos respuestas referencian una misma evidencia. | Se mantiene una única identidad original y se conserva su relación con ambas respuestas. |
| C — Referencia omitida | Una respuesta posterior no incluye una evidencia anterior. | No se interpreta automáticamente como retirada o invalidación. |
| D — Evidencia adicional | Una respuesta posterior incorpora una evidencia nueva. | Se conserva la evidencia anterior y se incorpora la nueva relación. |
| E — Evidencia no verificable | Una referencia anterior deja de ser recuperable. | Se conserva la referencia histórica y se registra la limitación. |
| F — Evidencia recuperada | Una evidencia vuelve a estar disponible. | Puede realizarse una nueva evaluación sin borrar las anteriores. |
| G — Respuesta contradictoria | Una respuesta posterior presenta un resultado incompatible con el historial. | Se aplica P12 y se exige fundamento verificable. |
| H — Retransmisión | Broker vuelve a transmitir la misma respuesta. | Se conserva la identidad y el contenido originales, sin duplicar asociaciones. |
| I — Evidencia corregida | Se produce una nueva evidencia que corrige una anterior. | Ambas permanecen diferenciadas y trazables. |

### 27.8. Límites técnicos

Esta decisión no define:

- Nuevos campos JSON.
- Un esquema normativo de evidencias.
- Un identificador adicional para las respuestas.
- Un mecanismo de versionado de evidencias.
- Un algoritmo de sustitución o invalidación.
- Una política técnica de almacenamiento o retención.
- Endpoints, protocolos, transporte o mecanismos de recuperación.
- Una modificación de las operaciones CT-01 a CT-10.

Estos aspectos permanecerán pendientes de especificación técnica.

### 27.9. Compatibilidad con decisiones anteriores

CT02-P23 complementa P04, P05, P07, P11, P12, P15, P21 y P22. También respeta BE07-DT-010, DT-012, DT-014, DT-015 y DT-016. No modifica las identidades originales, los resultados históricos, las operaciones contractuales ni las autoridades aprobadas.

<a id="sec-28"></a>
## 28. CT02-P24 — Alcance temporal y vigencia probatoria de las evidencias asociadas a CT-02

**Estado: APROBADO**

CT02-P24 establece que una evidencia conserva su valor como registro histórico, pero su utilización para demostrar una condición posterior depende de que su alcance temporal permita respaldar esa condición. La evidencia de un hecho ocurrido en un momento determinado no constituye, por sí sola, una confirmación permanente de la continuidad de ese hecho o condición.

### 28.1. Alcance temporal de una evidencia

1. Cada evidencia conservará el alcance temporal correspondiente al hecho, actuación o condición que respalda.
2. Una evidencia podrá respaldar una condición observada en un momento determinado sin demostrar que esa condición continúa vigente.
3. La validez de una evidencia como registro histórico se distinguirá de su aplicabilidad para evaluar una condición posterior.
4. La conservación de una evidencia no implicará que su contenido represente necesariamente la situación actual del contexto.
5. La evaluación de una evidencia deberá respetar el alcance temporal que realmente puede demostrar.

### 28.2. Evidencias de establecimiento

6. Las evidencias que respaldan el resultado `ESTABLISHED` demostrarán las condiciones de registro y aislamiento confirmadas por Broker en el momento correspondiente.
7. La evidencia de aislamiento confirmado no demostrará por sí sola que el aislamiento continúa vigente indefinidamente.
8. Una respuesta `ESTABLISHED` conservará su significado histórico aunque posteriormente se produzcan interrupciones, finalizaciones o cierre del contexto.
9. La continuidad del aislamiento deberá estar respaldada por información posterior cuando resulte necesario determinar su vigencia.
10. No se presumirá continuidad de una condición únicamente porque no se haya recibido un evento que informe su interrupción.

### 28.3. Evidencias de actuaciones posteriores

11. Las evidencias de interrupción, finalización y cierre respaldarán las actuaciones o transiciones correspondientes al momento en que se produjeron.
12. Una evidencia posterior no modificará retroactivamente el alcance temporal de una evidencia anterior.
13. Las evidencias de etapas diferentes conservarán su significado y relación con la etapa correspondiente.
14. Una evidencia de finalización no demostrará por sí sola que el contexto fue cerrado.
15. Una evidencia de cierre deberá respaldar la actuación efectiva de Broker correspondiente a CT-10, conforme a los criterios ya aprobados.
16. La ausencia de una evidencia posterior no permitirá inferir automáticamente que la condición anterior continúa vigente.

### 28.4. Diferenciación de referencias temporales

17. Se distinguirán conceptualmente:
    - El momento en que ocurrió el hecho o actuación.
    - El momento en que se produjo la evidencia.
    - El momento en que se recibió o transmitió la información.
    - El momento en que CORE realizó su evaluación.
18. Estas referencias temporales no se considerarán equivalentes.
19. La recepción posterior de una evidencia no modificará el momento histórico del hecho que respalda.
20. La diferencia entre momentos temporales no demostrará por sí sola que exista una inconsistencia.
21. Los timestamps no permitirán inferir causalidad ni establecer un orden global entre CT-02 y CT-06 sin fundamento adicional.
22. Se respetarán las distinciones establecidas en BE07-DT-014.

### 28.5. Aplicabilidad temporal y reevaluaciones

23. Una misma evidencia podrá seguir siendo aplicable a una evaluación histórica aunque ya no resulte suficiente para evaluar una condición posterior.
24. CORE distinguirá entre:
    - Evidencia válida como registro histórico.
    - Evidencia aplicable a una evaluación determinada.
    - Evidencia insuficiente para determinar una condición posterior.
25. Una nueva evaluación podrá utilizar evidencias posteriores sin eliminar ni modificar las evaluaciones históricas.
26. La falta de evidencia reciente no permitirá inventar una confirmación ni transformar automáticamente un resultado anterior.
27. La recuperación de una evidencia permitirá reevaluar su alcance temporal y aplicabilidad sin alterar su contenido original.

### 28.6. Diferencia respecto de las autorizaciones temporales

28. El alcance temporal de una evidencia no se confundirá con la vigencia de las autorizaciones temporales definidas en BE07-DT-005 y DT-006.
29. La expiración de una autorización no invalidará automáticamente las evidencias históricas que respaldaron actuaciones anteriores.
30. Una evidencia histórica de aislamiento confirmado no restablecerá una autorización vencida.
31. La vigencia de una evidencia como registro histórico no autorizará la reanudación de un contexto interrumpido o cerrado.

### 28.7. Responsabilidades

32. Broker será responsable de conservar la información temporal asociada a las actuaciones y evidencias que produce, dentro de las capacidades y responsabilidades definidas.
33. CORE conservará las referencias temporales recibidas y las considerará al evaluar las evidencias.
34. CORE no ampliará por inferencia el alcance temporal de una evidencia.
35. CORE diferenciará la evaluación histórica de una condición de la evaluación de su vigencia posterior.
36. Ninguno de estos criterios permitirá a CORE modificar los hechos, eventos o evidencias originales producidos por Broker.

### 28.8. Escenarios de comprobación conceptual

| Escenario | Situación | Comportamiento esperado |
|---|---|---|
| A — Establecimiento puntual | Broker confirma aislamiento y emite `ESTABLISHED`. | La evidencia respalda el establecimiento en el momento correspondiente. |
| B — Interrupción posterior | Después de `ESTABLISHED`, CT-06 comunica una interrupción. | Se conserva el establecimiento histórico y se registra la interrupción posterior. |
| C — Ausencia de interrupción | No se recibe ningún evento posterior. | No se presume por ese solo hecho que el aislamiento continúa vigente. |
| D — Evidencia recibida tarde | Una evidencia llega a CORE después del hecho que respalda. | Se conserva el momento del hecho y el de recepción como referencias distintas. |
| E — Evidencia histórica | Una evidencia anterior sigue disponible, pero corresponde a una etapa ya finalizada. | Se conserva como evidencia histórica sin atribuirle vigencia actual. |
| F — Evidencia posterior | Se recibe una evidencia nueva de una actuación posterior. | Se incorpora sin modificar la evidencia anterior. |
| G — Autorización vencida | Existe evidencia histórica de aislamiento confirmado, pero la autorización temporal venció. | La evidencia no restablece la autorización ni habilita el contexto. |
| H — Cierre del contexto | Se dispone de evidencias de establecimiento y de cierre. | Ambas conservan sus respectivos alcances temporales y significados. |
| I — Reevaluación | Se recupera una evidencia anteriormente inaccesible. | Se permite una nueva evaluación sin modificar las anteriores. |

### 28.9. Límites técnicos

Esta decisión no define:

- Formatos de timestamps.
- Una política de sincronización de relojes.
- Un plazo de vigencia general para las evidencias.
- Una caducidad automática de evidencias.
- Umbrales temporales o ventanas de tolerancia.
- Un algoritmo para determinar continuidad de condiciones.
- Nuevos estados internos o resultados CT-02.
- Campos JSON, endpoints, mecanismos de almacenamiento o transporte.

Estos aspectos permanecerán pendientes de especificación técnica.

### 28.10. Compatibilidad con decisiones anteriores

CT02-P24 complementa P04, P05, P07, P09, P14, P15, P18, P21, P22 y P23. También respeta BE07-DT-005, DT-006, DT-010, DT-014 y DT-015. No modifica los resultados históricos, las identidades originales, las autorizaciones temporales ni las autoridades aprobadas.

<a id="sec-29"></a>
## 29. CT02-P25 — Correspondencia entre evidencias y condiciones funcionales respaldadas

**Estado: APROBADO.**

CT02-P25 establece que la relación entre una evidencia y la condición funcional que pretende respaldar debe justificarse por el contenido, la procedencia y el alcance de la evidencia. La mera asociación de una evidencia con una respuesta CT-02 no demuestra que respalde todas las condiciones necesarias para el resultado comunicado.

### 36.1. Criterios aprobados CT02-P25

1. Cada evidencia deberá poder relacionarse con la afirmación, actuación o condición funcional que pretende respaldar.
2. La relación entre una evidencia y una condición deberá estar justificada por su contenido, procedencia y alcance; no podrá presumirse por el mero hecho de estar asociada a una respuesta CT-02.
3. Una evidencia que respalde una condición no se considerará automáticamente suficiente para demostrar otras condiciones relacionadas.
4. Cuando un resultado requiera acreditar varias condiciones, deberá existir evidencia suficiente para cada una de ellas.
5. Una evidencia podrá respaldar más de una condición únicamente cuando su contenido y alcance permitan justificar expresamente cada correspondencia.
6. La existencia de evidencias relacionadas con una operación no implica que todas las condiciones necesarias para el resultado comunicado estén acreditadas.
7. Si una evidencia respalda solo parcialmente una condición, esa limitación deberá conservarse en la evaluación de CORE.
8. La ausencia de evidencia para una condición no demuestra automáticamente que esa condición haya sido incumplida.
9. CORE será responsable de evaluar si las evidencias respaldan las condiciones funcionales correspondientes. Broker será responsable de producir y conservar las evidencias de sus propias actuaciones.
10. La evaluación de CORE no podrá ampliar el significado de una evidencia ni atribuirle afirmaciones que su contenido no permita sostener.

### 36.2. Ejemplo conceptual de correspondencia

Para comunicar `ESTABLISHED`, deberán acreditarse, como mínimo, las condiciones diferenciadas de registro efectivo del contexto y confirmación del aislamiento.

| Condición funcional | Evidencia que debe respaldarla | Límite de la afirmación |
|---|---|---|
| Registro efectivo del contexto | Evidencia que respalde el registro realizado por Broker. | No demuestra por sí sola que el aislamiento haya sido confirmado. |
| Aislamiento confirmado | Evidencia que respalde la verificación y confirmación efectiva del aislamiento. | No se presume a partir de la sola evidencia de registro. |

Si solo existe evidencia del registro, no podrá considerarse acreditado el establecimiento completo. La evaluación deberá aplicar las reglas de P06, sin convertir automáticamente la insuficiencia de evidencia en un rechazo.

### 36.3. Límites y compatibilidad

CT02-P25 no define estructuras JSON, campos, identificadores técnicos de criterios, algoritmos de evaluación, reglas técnicas de validación ni mecanismos de almacenamiento. Complementa P04, P05, P08 y P21 a P24, y respeta BE07-DT-009, DT-010, DT-014, DT-015 y DT-016.

<a id="sec-30"></a>
## 30. CT02-P26 — Tratamiento de evidencias contradictorias sobre una misma condición funcional

**Estado: APROBADO.**

CT02-P26 regula las contradicciones entre evidencias que pretenden respaldar una misma condición funcional. Se diferencia de P12, que trata contradicciones entre respuestas progresivas CT-02.

### 30.1. Criterios aprobados CT02-P26

1. CORE deberá detectar cuando dos o más evidencias aporten afirmaciones incompatibles sobre una misma condición funcional.
2. La contradicción deberá evaluarse teniendo en cuenta la identidad, procedencia, productor y alcance temporal de cada evidencia.
3. Dos evidencias no se considerarán contradictorias únicamente porque se refieran a momentos diferentes: deberá distinguirse entre cambios reales de condición y afirmaciones incompatibles sobre un mismo periodo o hecho.
4. Una evidencia posterior no invalidará automáticamente una evidencia histórica anterior.
5. La mayor actualidad de una evidencia no será, por sí sola, motivo suficiente para considerarla más fiable.
6. CORE no podrá resolver contradicciones seleccionando arbitrariamente una evidencia ni descartando silenciosamente las restantes.
7. Cuando la información disponible no permita resolver la contradicción, la evaluación deberá conservar esa incertidumbre y aplicar las reglas de clasificación ya aprobadas.
8. Si se obtiene nueva información que permite resolver una contradicción, CORE podrá realizar una nueva evaluación, preservando las evidencias y evaluaciones anteriores.
9. Broker conservará la responsabilidad sobre la producción y procedencia de sus evidencias; CORE será responsable de detectar y evaluar las contradicciones.
10. La contradicción entre evidencias no modificará por sí misma los estados internos del contexto ni autorizará transiciones.

### 30.2. Distinción entre evolución temporal y contradicción

| Situación | Interpretación esperada |
|---|---|
| Dos evidencias describen condiciones diferentes en momentos distintos y compatibles con una evolución real. | No se clasifican como contradictorias por esa sola diferencia temporal. |
| Dos evidencias realizan afirmaciones incompatibles sobre la misma condición y el mismo alcance temporal. | CORE identifica una contradicción que requiere evaluación. |
| Una evidencia posterior describe una interrupción después de un establecimiento previamente acreditado. | Se conserva el establecimiento histórico y se registra la actuación posterior; no hay invalidación retroactiva automática. |
| La información disponible no permite determinar cuál afirmación corresponde. | Se conserva la incertidumbre y se aplica la clasificación pertinente, sin selección arbitraria. |

### 30.3. Límites y compatibilidad

No se definen algoritmos de resolución, ponderaciones de confianza, jerarquías automáticas de productores ni formatos técnicos. P26 complementa P12, P21 a P25 y respeta BE07-DT-010, DT-014, DT-015 y DT-016.

<a id="sec-31"></a>
## 31. CT02-P27 — Admisibilidad de las evidencias para su evaluación funcional

**Estado: APROBADO.**

CT02-P27 diferencia la información recibida de la evidencia que CORE puede admitir como elemento de una evaluación funcional. La admisibilidad no equivale a suficiencia probatoria.

### 31.1. Criterios aprobados CT02-P27

1. CORE deberá distinguir entre información recibida y evidencia admitida para evaluación funcional.
2. Antes de utilizar una evidencia, CORE deberá verificar que pueda identificarse su productor y su procedencia conforme a la información disponible.
3. Deberá poder determinarse a qué componente, comprobación, solicitud o contexto se refiere la evidencia, cuando corresponda.
4. CORE deberá verificar que la evidencia conserve una relación identificable con el intercambio contractual del que procede.
5. Una evidencia cuya integridad esté comprometida no podrá utilizarse como si su contenido estuviera plenamente acreditado.
6. Una evidencia cuya procedencia o identidad no pueda determinarse suficientemente deberá quedar identificada como no admisible o insuficientemente verificable, según corresponda.
7. La falta de información necesaria para admitir una evidencia no demostrará por sí misma que la condición funcional evaluada haya sido incumplida.
8. CORE deberá conservar la información recibida y dejar constancia de las limitaciones que impidan admitirla para una evaluación concreta.
9. La posterior recuperación de información que permita verificar una evidencia podrá habilitar una nueva evaluación, sin modificar ni eliminar los registros históricos.
10. La admisibilidad de una evidencia no implica que sea suficiente para demostrar una condición funcional. Ambas evaluaciones deberán mantenerse diferenciadas.
11. Broker será responsable de producir y preservar las evidencias de sus actuaciones. CORE será responsable de determinar si la información recibida puede admitirse y utilizarse en su evaluación.
12. La admisibilidad no podrá establecerse únicamente por el hecho de que una evidencia haya sido recibida mediante un intercambio contractual válido.

### 31.2. Distinciones de evaluación

| Concepto | Qué determina |
|---|---|
| Validez del intercambio | Si la respuesta CT-02 cumple las condiciones contractuales. |
| Admisibilidad de la evidencia | Si la evidencia puede utilizarse como elemento de evaluación. |
| Correspondencia (P25) | Qué condición funcional pretende respaldar. |
| Suficiencia | Si permite demostrar esa condición. |
| Consistencia (P26) | Si existen contradicciones con otras evidencias. |
| Alcance temporal (P24) | Qué periodo o momento permite respaldar. |

### 31.3. Límites y compatibilidad

P27 no define algoritmos criptográficos, firmas digitales, certificados, estructuras JSON, campos técnicos, mecanismos de autenticación ni reglas concretas de almacenamiento. Complementa P04, P05, P08, P15, P21 a P26 y respeta BE07-DT-011, DT-012, DT-014 y DT-015.

<a id="sec-32"></a>
## 32. CT02-P28 — Tratamiento de evidencias incompletas, parciales o truncadas

**Estado: APROBADO.**

CT02-P28 regula la utilización limitada de evidencias cuyo contenido se encuentra disponible solo parcialmente o presenta una interrupción, pérdida o alteración verificable que impide considerarlo completo.

### 32.1. Criterios aprobados CT02-P28

1. CORE deberá distinguir entre evidencia completa, evidencia parcial y evidencia truncada, de acuerdo con las características verificables de la información recibida.
2. Se considerará parcial una evidencia que contiene información identificable y utilizable sobre una parte de una actuación o condición, pero que no cubre íntegramente el alcance que pretende respaldar.
3. Se considerará truncada una evidencia cuyo contenido se encuentre incompleto como consecuencia de una interrupción, pérdida o alteración de la transmisión o conservación, cuando esa circunstancia pueda determinarse.
4. La condición de parcial o truncada no implicará automáticamente que toda la información recibida carezca de valor probatorio.
5. CORE podrá utilizar la parte verificable de una evidencia parcial cuando su contenido, procedencia, integridad y alcance permitan justificar su utilización para una evaluación concreta.
6. Una evidencia truncada no podrá utilizarse para respaldar afirmaciones que dependan de la parte ausente o cuya integridad no pueda verificarse.
7. La utilización de una parte verificable no permitirá extender sus conclusiones a etapas, condiciones o periodos que no estén cubiertos por la información disponible.
8. CORE deberá identificar las limitaciones que presenta la evidencia y conservarlas como parte de la evaluación correspondiente.
9. La insuficiencia de una evidencia parcial o truncada no demostrará por sí misma el incumplimiento de la condición funcional evaluada.
10. Cuando una evidencia incompleta impida determinar si una condición se cumple o no, CORE deberá aplicar la clasificación `NO CONCLUYENTE`, conforme a las reglas generales aprobadas.
11. Si se recibe posteriormente información complementaria que permite completar o verificar una evidencia, CORE podrá realizar una nueva evaluación sin eliminar ni modificar la evidencia originalmente recibida ni su evaluación histórica.
12. La información complementaria deberá conservar su propia identidad y procedencia, y mantener una relación trazable con la evidencia que complementa.
13. La recepción de información complementaria no permitirá presumir que ambas partes pertenecen a una misma evidencia si no existe correspondencia verificable.
14. CORE deberá distinguir entre una evidencia incompleta y una evidencia contradictoria. La primera presenta una limitación de cobertura o integridad; la segunda contiene afirmaciones incompatibles con otras evidencias.
15. La condición de evidencia parcial o truncada no modificará por sí misma los estados internos del contexto ni autorizará transiciones.
16. Broker será responsable de producir y conservar las evidencias de sus actuaciones y de informar las limitaciones que conozca sobre ellas. CORE será responsable de evaluar su utilización y suficiencia.

### 32.2. Ejemplo conceptual

| Etapa | Información esperada | Información recibida | Evaluación permitida |
|---|---|---|---|
| Registro | Identificación del contexto registrado. | Información verificable de registro. | Puede acreditarse el registro dentro del alcance recibido. |
| Aislamiento | Confirmación de las restricciones aplicadas. | No se recibe información suficiente. | No se considera acreditado el aislamiento. |
| Resultado | Resultado de la operación de establecimiento. | Información parcial o truncada. | No se extiende la conclusión a la parte ausente; se aplica `NO CONCLUYENTE` si no puede determinarse el cumplimiento. |

### 32.3. Límites y compatibilidad

P28 no define tamaños máximos, algoritmos de fragmentación o reconstrucción, protocolos de transmisión, mecanismos concretos de checksum/hash, reintentos ni estrategias de almacenamiento. Complementa P05, P15, P21, P23 a P27 y respeta BE07-DT-010, DT-012, DT-014, DT-015 y DT-016.

<a id="sec-33"></a>
## 33. CT02-P29 — Rectificación, retirada y sustitución de evidencias

**Estado: APROBADO.**

CT02-P29 establece cómo gestionar información correctiva o cambios de aplicabilidad de una evidencia ya producida, preservando la evidencia original y su historial.

### 33.1. Criterios aprobados CT02-P29

1. Una evidencia producida y registrada no podrá modificarse silenciosamente.
2. Toda rectificación deberá generar una nueva evidencia o información correctiva identificable.
3. La nueva evidencia deberá mantener una relación trazable con la evidencia que rectifica.
4. Deberá poder distinguirse entre rectificación, retirada y sustitución de una evidencia.
5. La rectificación corregirá información previamente comunicada, sin eliminar el registro original.
6. La retirada indicará que una evidencia no debe seguir utilizándose como respaldo de nuevas evaluaciones, sin borrar su existencia histórica.
7. La sustitución identificará qué evidencia nueva pasa a ser la referencia aplicable, cuando corresponda.
8. La comunicación de una rectificación, retirada o sustitución deberá identificar su productor y procedencia.
9. CORE deberá evaluar el efecto de la modificación sobre las condiciones funcionales que dependían de la evidencia afectada.
10. La rectificación o retirada no modificará automáticamente todas las evaluaciones históricas anteriores.
11. CORE podrá generar una nueva evaluación cuando la información correctiva cambie las conclusiones que pueden sostenerse.
12. Las evaluaciones anteriores deberán conservarse para mantener la trazabilidad histórica.
13. La evidencia original y la información correctiva deberán permanecer diferenciadas.
14. Una evidencia sustituida no podrá utilizarse como respaldo vigente de nuevas evaluaciones cuando su sustitución haya sido aceptada.
15. La ausencia de una rectificación o retirada no demostrará que una evidencia sea correcta.
16. Broker será responsable de comunicar las rectificaciones, retiradas o sustituciones de evidencias que haya producido. CORE será responsable de evaluar sus consecuencias.
17. Una rectificación o retirada no modificará por sí misma los estados internos del contexto ni autorizará transiciones.

### 33.2. Distinciones conceptuales

| Acción | Significado | Tratamiento histórico |
|---|---|---|
| Rectificación | Corrige información previamente comunicada. | Se conserva la evidencia original y se registra la información correctiva. |
| Retirada | Indica que la evidencia no debe respaldar nuevas evaluaciones. | La evidencia permanece como registro histórico. |
| Sustitución | Identifica una nueva evidencia como referencia aplicable en lugar de otra. | Se conservan ambas identidades y su relación. |

### 33.3. Límites y compatibilidad

P29 no define estructuras JSON, mecanismos técnicos de versionado, algoritmos de integridad, endpoints ni procedimientos de almacenamiento. Complementa P23 a P28 y respeta BE07-DT-010, DT-011, DT-012, DT-014, DT-015 y DT-016.

<a id="sec-34"></a>
## 34. CT02-P30 — Propagación del impacto de las modificaciones de evidencias sobre las evaluaciones dependientes

**Estado: APROBADO.**

CT02-P30 establece cómo CORE identifica evaluaciones y condiciones que pueden verse afectadas por una rectificación, retirada o sustitución de evidencia, evitando reevaluaciones indiscriminadas y preservando el historial.

### 34.1. Criterios aprobados CT02-P30

1. CORE deberá poder identificar las evaluaciones que utilizaron una evidencia posteriormente rectificada, retirada o sustituida.
2. Deberá identificar las condiciones funcionales y los resultados CT-02 que dependían de ella.
3. La modificación de una evidencia no provocará automáticamente la reevaluación de todas las solicitudes o contextos.
4. La reevaluación deberá limitarse a las condiciones y evaluaciones cuya fundamentación pueda verse afectada.
5. CORE deberá determinar si la modificación cambia la suficiencia, admisibilidad, correspondencia o alcance temporal de la evidencia.
6. Una modificación que no afecte a una conclusión anterior no exigirá modificarla.
7. Cuando una conclusión pueda verse afectada, CORE deberá generar una nueva evaluación identificable.
8. La nueva evaluación deberá conservar la referencia a la evaluación anterior y explicar la relación entre ambas.
9. Las respuestas CT-02 ya comunicadas no se modificarán retroactivamente.
10. Si corresponde comunicar un resultado actualizado, deberá tratarse como una nueva comunicación contractual, respetando las reglas de respuestas progresivas.
11. La reevaluación no podrá modificar por sí misma estados internos del contexto ni revertir estados terminales.
12. La ausencia de información suficiente para determinar el impacto deberá conservarse como incertidumbre, sin presumir que la evaluación anterior sigue siendo plenamente aplicable.
13. CORE deberá conservar la trazabilidad entre evidencia original, modificación, evaluaciones afectadas y nuevas conclusiones.
14. Broker será responsable de comunicar las modificaciones de las evidencias que produjo; CORE será responsable de identificar y evaluar sus consecuencias.

### 34.2. Relación de dependencia y reevaluación

| Elemento | Tratamiento esperado |
|---|---|
| Evidencia modificada | Se conserva su identidad original y la relación con la modificación comunicada. |
| Condición respaldada | CORE identifica si su fundamentación depende de la evidencia afectada. |
| Evaluación anterior | Se conserva sin modificación retroactiva. |
| Nueva evaluación | Se genera cuando la modificación puede cambiar la conclusión y queda vinculada con la evaluación anterior. |
| Resultado CT-02 ya comunicado | No se reescribe; una actualización, si corresponde, se comunica como nueva respuesta contractual conforme a las reglas aprobadas. |

### 34.3. Límites y compatibilidad

P30 no define algoritmos de propagación, mecanismos de notificación, estructuras JSON, endpoints ni procedimientos técnicos de persistencia. Complementa P23 a P29 y respeta BE07-DT-009, DT-010, DT-012, DT-014, DT-015 y DT-016.

<a id="sec-35"></a>
## 35. CT02-P31 — Concurrencia y orden de procesamiento de modificaciones de evidencias

**Estado: APROBADO.**

CT02-P31 establece cómo CORE trata varias modificaciones de evidencias relacionadas cuando se reciben concurrentemente o mientras existen evaluaciones en curso o pendientes.

### 35.1. Criterios aprobados CT02-P31

1. CORE deberá poder distinguir las modificaciones de evidencias recibidas para una misma evidencia y para evidencias diferentes.
2. La recepción concurrente de modificaciones no deberá provocar la pérdida de ninguna de ellas.
3. CORE deberá conservar la identidad y procedencia individual de cada modificación.
4. No deberá presumirse un orden global de aplicación basándose únicamente en el orden de recepción.
5. Cuando exista información suficiente, CORE deberá determinar las relaciones de precedencia entre modificaciones.
6. Si no puede establecerse cuál modificación resulta aplicable, CORE no deberá seleccionar arbitrariamente una de ellas.
7. Las modificaciones concurrentes deberán evaluarse teniendo en cuenta sus relaciones de dependencia y las evaluaciones afectadas.
8. Una evaluación en curso no podrá ignorar silenciosamente una modificación que pueda alterar sus evidencias de respaldo.
9. CORE deberá poder determinar si una evaluación debe completarse con la información disponible o quedar pendiente de una nueva evaluación.
10. Las evaluaciones deberán conservar referencias identificables al conjunto de evidencias utilizado en cada caso.
11. La llegada de una modificación posterior no podrá alterar silenciosamente el conjunto de evidencias de una evaluación ya finalizada.
12. Cuando las modificaciones se procesen en momentos diferentes, CORE deberá conservar la secuencia de recepción y evaluación sin confundirla con el orden real de los acontecimientos.
13. Si la concurrencia impide determinar una conclusión suficientemente respaldada, CORE deberá conservar la incertidumbre y aplicar las clasificaciones ya aprobadas.
14. La resolución de modificaciones concurrentes no podrá modificar por sí misma los estados internos del contexto ni autorizar transiciones.
15. CORE será responsable de coordinar el tratamiento concurrente y preservar la coherencia de sus evaluaciones; cada productor conservará la responsabilidad sobre sus propias evidencias y modificaciones.

### 35.2. Escenarios conceptuales

| Escenario | Situación | Comportamiento esperado |
|---|---|---|
| Modificaciones de una misma evidencia | CORE recibe dos modificaciones asociadas a una misma evidencia. | Conserva ambas identidades y determina su relación sin presumir precedencia por recepción. |
| Modificaciones de evidencias diferentes | Se modifican evidencias que respaldan condiciones distintas o relacionadas. | Se evalúan sus dependencias y el impacto en las condiciones correspondientes. |
| Evaluación en curso | Llega una modificación que puede afectar las evidencias utilizadas. | CORE no la ignora silenciosamente y determina si puede concluir o debe reevaluar. |
| Orden no determinable | No existe información suficiente para establecer cuál modificación es aplicable. | No se selecciona arbitrariamente; se conserva la incertidumbre. |
| Evaluación finalizada | Llega una modificación después de finalizar una evaluación. | Se conserva el conjunto de evidencias histórico y, si corresponde, se genera una nueva evaluación. |

### 35.3. Límites y compatibilidad

P31 no define algoritmos de concurrencia, bloqueos, transacciones, mecanismos de sincronización, estructuras JSON ni políticas técnicas de ordenamiento. Complementa P14, P23, P26, P29 y P30 y respeta BE07-DT-010, DT-012, DT-014, DT-015 y DT-016.

<a id="sec-36"></a>
## 36. Ejemplos JSON conceptuales

Los siguientes ejemplos son ilustrativos. No constituyen un esquema JSON normativo ni definen tipos, obligatoriedad, formatos o validaciones técnicas definitivas.

### 36.1. Respuesta `ACCEPTED`

```json
{
  "message_id": "msg-000002",
  "message_type": "RESPONSE",
  "sender": {
    "component_id": "MESSAGE_BROKER",
    "instance_id": "broker-instance-001"
  },
  "recipient": {
    "component_id": "ORION_CORE",
    "instance_id": "core-instance-001"
  },
  "request_id": "req-000001",
  "operation_id": "op-000001",
  "correlation_id": "corr-000001",
  "timestamp": "2026-11-26T15:30:02Z",
  "emitted_at": "2026-11-26T15:30:02Z",
  "payload": {
    "operation": "ESTABLISH_CONTEXT",
    "context_id": "ctx-000001",
    "result": "ACCEPTED",
    "context_state": "REGISTRADO",
    "evidence": {
      "evidence_id": "ev-000001",
      "producer": "MESSAGE_BROKER",
      "evidence_type": "CONTEXT_REGISTRATION"
    }
  }
}
```

### 36.2. Respuesta `ESTABLISHED`

```json
{
  "message_id": "msg-000003",
  "message_type": "RESPONSE",
  "sender": {
    "component_id": "MESSAGE_BROKER",
    "instance_id": "broker-instance-001"
  },
  "recipient": {
    "component_id": "ORION_CORE",
    "instance_id": "core-instance-001"
  },
  "request_id": "req-000001",
  "operation_id": "op-000001",
  "correlation_id": "corr-000001",
  "timestamp": "2026-11-26T15:30:04Z",
  "emitted_at": "2026-11-26T15:30:04Z",
  "payload": {
    "operation": "ESTABLISH_CONTEXT",
    "context_id": "ctx-000001",
    "result": "ESTABLISHED",
    "context_state": "AISLAMIENTO_CONFIRMADO",
    "evidence": {
      "evidence_id": "ev-000002",
      "producer": "MESSAGE_BROKER",
      "evidence_type": "ISOLATION_CONFIRMATION"
    }
  }
}
```

### 36.3. Respuesta `REJECTED`

```json
{
  "message_id": "msg-000004",
  "message_type": "RESPONSE",
  "sender": {
    "component_id": "MESSAGE_BROKER",
    "instance_id": "broker-instance-001"
  },
  "recipient": {
    "component_id": "ORION_CORE",
    "instance_id": "core-instance-001"
  },
  "request_id": "req-000002",
  "operation_id": "op-000002",
  "correlation_id": "corr-000002",
  "payload": {
    "operation": "ESTABLISH_CONTEXT",
    "context_id": "ctx-000002",
    "result": "REJECTED",
    "context_state": "RECHAZADO",
    "reason": {
      "reason_code": "ISOLATION_NOT_GUARANTEED",
      "description": "No fue posible garantizar el aislamiento."
    },
    "evidence": {
      "evidence_id": "ev-000003",
      "producer": "MESSAGE_BROKER",
      "evidence_type": "ISOLATION_FAILURE"
    }
  }
}
```

### 36.4. Respuesta `INDETERMINATE`

```json
{
  "message_id": "msg-000005",
  "message_type": "RESPONSE",
  "sender": {
    "component_id": "MESSAGE_BROKER",
    "instance_id": "broker-instance-001"
  },
  "recipient": {
    "component_id": "ORION_CORE",
    "instance_id": "core-instance-001"
  },
  "request_id": "req-000003",
  "operation_id": "op-000003",
  "correlation_id": "corr-000003",
  "payload": {
    "operation": "ESTABLISH_CONTEXT",
    "context_id": "ctx-000003",
    "result": "INDETERMINATE",
    "context_state": "REGISTRADO",
    "reason": {
      "reason_code": "ISOLATION_STATUS_UNVERIFIABLE",
      "description": "No fue posible determinar si el aislamiento quedó confirmado."
    },
    "evidence": {
      "evidence_id": "ev-000004",
      "producer": "MESSAGE_BROKER",
      "evidence_type": "PARTIAL_ESTABLISHMENT_EVIDENCE"
    }
  }
}
```

Los nombres `reason_code` y `evidence_type`, así como las estructuras internas de `reason` y `evidence`, son ejemplos ilustrativos. Sus catálogos y esquemas definitivos permanecen pendientes.

<a id="sec-37"></a>
## 37. Estado de CT-02

| Nivel | Estado |
|---|---|
| Definición conceptual general | APROBADA |
| CT02-P01 — Clasificación de resultados | APROBADO |
| CT02-P02 — Respuestas progresivas y relación con CT-06 | APROBADO |
| CT02-P03 — Identificación, correlación y secuencia | APROBADO |
| CT02-P04 — Evidencias, motivos y referencias | APROBADO |
| CT02-P05 — Requisitos de evidencia por resultado | APROBADO |
| CT02-P06 — Errores, rechazos y resultados no concluyentes | APROBADO |
| CT02-P07 — Finalidad y evolución de los resultados progresivos | APROBADO |
| CT02-P08 — Validación contractual de las respuestas CT-02 | APROBADO |
| CT02-P09 — Respuestas fuera de orden y concurrencia CT-02/CT-06 | APROBADO |
| CT02-P10 — Correspondencia entre respuesta CT-02 y contexto solicitado | APROBADO |
| CT02-P11 — Tratamiento de respuestas duplicadas y retransmisiones | APROBADO |
| CT02-P12 — Tratamiento de respuestas progresivas contradictorias o incompatibles | APROBADO |
| CT02-P13 — Respuestas CT-02 recibidas durante o después del proceso de cierre del contexto | APROBADO |
| CT02-P14 — Respuestas CT-02 después del reinicio de ORION CORE o Message Broker | APROBADO |
| CT02-P15 — Pérdida, corrupción e inconsistencia de registros históricos y evidencias | APROBADO |
| CT02-P16 — Indisponibilidad de CORE o Message Broker durante el intercambio CT-01/CT-02 | APROBADO |
| CT02-P17 — Abandono o cancelación de una solicitud CT-01 antes de recibir CT-02 | APROBADO |
| CT02-P18 — Vigencia temporal y expiración de la necesidad de una solicitud CT-01 | APROBADO |
| CT02-P19 — Concurrencia de solicitudes CT-01 para un mismo contexto o para contextos diferentes | APROBADO |
| CT02-P20 — Relación entre solicitudes CT-01 concurrentes y el cierre del contexto mediante CT-09 | APROBADO |
| CT02-P21 — Relación entre las evidencias de solicitudes CT-01 concurrentes y el cierre del contexto | APROBADO |
| CT02-P22 — Relación entre las evidencias de CT-02 y los eventos del ciclo de vida comunicados mediante CT-06 | APROBADO |
| CT02-P23 — Evolución y consistencia de las referencias a evidencias entre respuestas progresivas CT-02 | APROBADO |
| CT02-P24 — Alcance temporal y vigencia probatoria de las evidencias asociadas a CT-02 | APROBADO |
| CT02-P25 — Correspondencia entre evidencias y condiciones funcionales respaldadas | APROBADO |
| CT02-P26 — Tratamiento de evidencias contradictorias sobre una misma condición funcional | APROBADO |
| CT02-P27 — Admisibilidad de las evidencias para su evaluación funcional | APROBADO |
| CT02-P28 — Tratamiento de evidencias incompletas, parciales o truncadas | APROBADO |
| CT02-P29 — Rectificación, retirada y sustitución de evidencias | APROBADO |
| CT02-P30 — Propagación del impacto de las modificaciones sobre evaluaciones dependientes | APROBADO |
| CT02-P31 — Concurrencia y orden de procesamiento de modificaciones de evidencias | APROBADO |
| Modelo JSON conceptual | DOCUMENTADO; NO NORMATIVO |
| Esquema JSON normativo | PENDIENTE |
| Catálogo definitivo de motivos y tipos de evidencia | PENDIENTE |
| Recuperación y validación técnica de evidencias | PENDIENTE |
| Especificación técnica implementable | PENDIENTE |
| Implementación | NO EVALUADA |
| Integración | NO EVALUADA |
| Pruebas funcionales | NO REALIZADAS / NO EVALUADAS |

La aprobación de P01 a P31 no implica que CT-02 esté implementado, integrado o probado.

<a id="sec-38"></a>
## 38. Aspectos pendientes de especificación técnica

| ID | Aspecto pendiente | Observación |
|---|---|---|
| CT02-T01 | Esquema JSON normativo | Definir estructura, tipos, obligatoriedad, restricciones y versionado. |
| CT02-T02 | Catálogo de resultados | Formalizar valores y reglas de transición, manteniendo los criterios aprobados. |
| CT02-T03 | Catálogo de motivos | Definir `reason_code`, descripciones y clasificación. |
| CT02-T04 | Catálogo de tipos de evidencia | Definir `evidence_type` y sus criterios. |
| CT02-T05 | Estructura de referencias | Definir cómo se representa y resuelve una referencia a evidencia. |
| CT02-T06 | Recuperación de evidencias | Definir cómo CORE obtiene el contenido referenciado. |
| CT02-T07 | Integridad y autenticidad | Definir mecanismos técnicos de verificación conforme a BE07-DT-011, DT-012 y DT-015. |
| CT02-T08 | Respuestas progresivas y orden entre flujos | Precisar reglas técnicas de emisión, secuenciación local, duplicados, concurrencia y recepción fuera de orden, sin presumir un orden global CT-02/CT-06. |
| CT02-T09 | Relación con CT-06 | Precisar técnicamente la correlación, recepción concurrente y reconciliación de mensajes tardíos o fuera de orden, manteniendo la independencia de ambos flujos y sus responsabilidades. |
| CT02-T10 | Errores y excepciones | Definir estructuras y códigos conforme a BE07-DT-016. |
| CT02-T11 | Catálogo de categorías de error | Formalizar categorías, códigos, granularidad y descripciones. |
| CT02-T12 | Emisión de respuestas ante errores | Precisar condiciones técnicas para responder cuando identidad, integridad o correlación no sean verificables. |
| CT02-T13 | Idempotencia y recuperación | Especificar técnicamente reenvíos, consulta de resultados previos, duplicados y respuestas tardías sin repetir efectos. |
| CT02-T14 | Actualización de resultados progresivos | Especificar condiciones y mecanismo técnico para comunicar una actualización posterior de `INDETERMINATE`, sin repetir efectos ni sobrescribir el historial. |
| CT02-T15 | Validación contractual por CORE | Especificar validadores técnicos para identidad de instancias, destinatario, correlación, operación, resultados y referencias a evidencias. |
| CT02-T16 | Tratamiento técnico de respuestas inválidas | Definir registro, diagnóstico, deduplicación y tratamiento de respuestas inválidas, inconsistentes, tardías o fuera de secuencia, sin alterar resultados válidos previos. |
| CT02-T17 | Reconciliación de CT-02 y CT-06 | Especificar el procedimiento técnico de reconciliación de evidencias y mensajes concurrentes o fuera de orden, conforme a BE07-DT-010 y sin crear un orden global basado únicamente en secuencias o timestamps. |
| CT02-T18 | Validación técnica de correspondencia de identificadores | Especificar los mecanismos técnicos para verificar la correspondencia exacta entre `request_id`, `operation_id`, `correlation_id` y `context_id` de CT-01 y CT-02, registrar discrepancias y preservar el último resultado contractual válido, conforme a BE07-DT-002, DT-009, DT-011 y DT-014. |
| CT02-T19 | Identidad de mensaje, retransmisiones y deduplicación | Especificar la comparación técnica de mensajes que reutilicen `message_id`, la detección de contenido inconsistente, la persistencia y conservación del registro de mensajes procesados, la concurrencia y la prevención de efectos repetidos, conforme a MCI-005 a MCI-008 y BE07-DT-010, DT-012, DT-014 y DT-016. |
| CT02-T20 | Validación técnica de evolución y compatibilidad de resultados progresivos | Especificar cómo CORE contrasta una nueva respuesta con el historial de la misma operación, evalúa regresiones o contradicciones, exige evidencia nueva cuando corresponda y conserva resultados históricos, sin crear estados o transiciones ni autorizar recuperaciones no contempladas en BE07-DT-003, DT-004 y DT-010. |
| CT02-T21 | Tratamiento técnico de respuestas CT-02 durante y después del cierre | Especificar la correlación y el tratamiento técnico de respuestas CT-02 recibidas después de CT-09 o CT-10, preservando la autoridad de CORE y Broker, el carácter terminal de `CERRADO`, la trazabilidad y la prohibición de reabrir o reutilizar el contexto, conforme a BE07-DT-003, DT-004 y DT-010. |
| CT02-T22 | Recuperación y reconciliación después de reinicios | Especificar técnicamente la reconstrucción del historial CT-01/CT-02/CT-06, la verificación de identidades de instancia, la recuperación de operaciones pendientes, la conservación de trazabilidad entre instancias y la determinación de condiciones operativas vigentes después de reinicios de CORE o Broker, sin presumir continuidad de autorizaciones, aislamiento o habilitación, conforme a BE07-DT-010, DT-012 y DT-014. |
| CT02-T23 | Integridad, recuperación y reconciliación de registros y evidencias | Especificar técnicamente la detección y tratamiento de registros ausentes, incompletos, corruptos o contradictorios; la verificación de integridad y autenticidad; la resolución de referencias a evidencias; la recuperación parcial y las reevaluaciones posteriores, preservando los originales y las evaluaciones históricas, conforme a BE07-DT-010, DT-012, DT-014, DT-015 y DT-016. |
| CT02-T24 | Indisponibilidad y recuperación de la comunicación CT-01/CT-02 | Especificar técnicamente la confirmación de recepción y procesamiento, conservación y recuperación de solicitudes y respuestas pendientes, retransmisiones, coordinación con idempotencia y deduplicación, y prevención de repetición de efectos cuando CORE o Broker estén indisponibles. Deberá coordinarse con CT02-T08, T09, T13, T19 y T22, sin duplicar sus alcances; los timeouts, reintentos, colas, expiración y transporte se definirán únicamente en la especificación técnica, conforme a BE07-DT-009, DT-010, DT-012, DT-014 y DT-016. |
| CT02-T25 | Evaluación de la necesidad de una operación contractual para comunicar la cancelación de CT-01 | Analizar si el abandono decidido por CORE requiere una operación contractual específica para comunicar a Broker una solicitud de cancelación, y bajo qué condiciones podría confirmarse su recepción y efecto. El análisis deberá distinguir esa eventual operación del cierre CT-09/CT-10, respetar las autoridades y transiciones de BE07-DT-003, DT-004 y DT-009, y no presumir ni aprobar anticipadamente un CT-11, endpoint, mensaje, mecanismo de interrupción o nueva transición. |
| CT02-T26 | Evaluación de la necesidad de una vigencia contractual para CT-01 | Analizar si resulta necesario establecer una vigencia contractual para las solicitudes CT-01 y, de ser así, proponer una decisión específica que determine autoridad, inicio del cómputo, condiciones y evidencia de expiración, tratamiento de solicitudes recibidas/no recibidas y operaciones ya iniciadas por Broker, y compatibilidad con CT-09/CT-10 y BE07-DT-003/DT-004. No definir plazos ni expiración automática por inferencia; hasta una aprobación expresa, el mero transcurso del tiempo no expira CT-01. Distinguir esta cuestión de la vigencia de la necesidad de CORE y de las autorizaciones temporales de BE07-DT-005/DT-006. |
| CT02-T27 | Concurrencia de solicitudes CT-01 y consistencia por contexto | Especificar técnicamente cómo Broker y CORE mantienen la separación entre solicitudes, operaciones y contextos cuando existen solicitudes concurrentes para un mismo `context_id` o para `context_id` diferentes; definir la correspondencia de respuestas y evidencias, la prevención de efectos duplicados y el tratamiento de condiciones incompatibles con el estado o las transiciones del contexto. Analizar los requisitos de coordinación, serialización, exclusión mutua o procesamiento paralelo sin presuponer ni aprobar anticipadamente un mecanismo concreto. Precisar el alcance del cierre CT-09 cuando existan solicitudes concurrentes para un mismo contexto, respetando las autoridades y transiciones de BE07-DT-003/DT-004 y los principios de BE07-DT-009, DT-010, DT-012 y DT-014. |
| CT02-T28 | Resultado contractual ante una nueva CT-01 para un contexto `CERRADO` | Determinar qué resultado CT-02 corresponde comunicar cuando Broker recibe una nueva solicitud CT-01 cuyo `context_id` ya alcanzó `CERRADO`. Analizar la compatibilidad entre los resultados contractuales y los estados internos definidos en BE07-DT-003/DT-004, así como los requisitos de evidencia y tratamiento de errores de BE07-DT-016. No asignar automáticamente `REJECTED`, no crear un nuevo resultado ni autorizar reapertura o reutilización del contexto sin una decisión expresa. |
| CT02-T29 | Relación, procedencia y conservación de evidencias de solicitudes concurrentes y del cierre del contexto | Especificar técnicamente cómo se conserva y representa la procedencia y relación entre evidencias de cada solicitud CT-01, evidencias del ciclo de vida del contexto y evidencias del cierre CT-09/CT-10. Definir cómo se justifican referencias compartidas o aplicables a más de una operación sin duplicar ni alterar la identidad original; cómo se mantienen las relaciones entre solicitudes, operaciones, contexto, respuestas CT-02, eventos/transiciones y cierre; y cómo CORE conserva referencias y evaluaciones sin modificar originales ni resultados históricos. Coordinar con CT02-T04, T05, T06, T07, T23 y los principios BE07-DT-010, DT-012, DT-014 y DT-015. No definir en este pendiente una tecnología de almacenamiento, política de retención ni esquema JSON normativo. |
| CT02-T30 | Relación, procedencia y conservación de evidencias asociadas a eventos CT-06 | Especificar técnicamente cómo se preservan las identidades y procedencias independientes de eventos CT-06 y evidencias relacionadas; cómo se representan y justifican las asociaciones entre eventos, actuaciones, evidencias, respuestas CT-02 y contexto; cómo se tratan evidencias compartidas, ausentes o no recuperables; y cómo CORE conserva y evalúa eventos y referencias sin modificar los originales ni alterar resultados históricos. Coordinar con CT02-T04, T05, T06, T07, T09, T17, T23 y T29, y con BE07-DT-009, DT-010, DT-012, DT-014 y DT-015. No definir un algoritmo automático de vinculación, un orden global CT-02/CT-06, tecnología de almacenamiento ni esquema JSON normativo. |
| CT02-T31 | Evolución, consistencia y trazabilidad de referencias a evidencias entre respuestas progresivas CT-02 | Especificar técnicamente cómo se conserva la relación entre cada respuesta progresiva CT-02 y las evidencias que respaldan su resultado; cómo se mantienen identidades, procedencia y aplicabilidad de evidencias compartidas entre respuestas; cómo se representa la ausencia, pérdida de acceso, recuperación, corrección o falta de aplicabilidad de una evidencia sin modificar el original; y cómo CORE distingue referencias recibidas, evidencias originales y evaluaciones sucesivas, preservando el historial. Coordinar con CT02-T04, T05, T06, T07, T08, T14, T19, T20, T23, T29 y T30, y con BE07-DT-010, DT-012, DT-014, DT-015 y DT-016. No definir un mecanismo de versionado, sustitución o invalidación automática, almacenamiento ni esquema JSON normativo. |
| CT02-T32 | Alcance temporal, referencias temporales y aplicabilidad probatoria de evidencias | Especificar técnicamente cómo se representan y conservan las referencias temporales diferenciadas del hecho o actuación, la producción de la evidencia, su transmisión/recepción y la evaluación por CORE; cómo se determina y registra la aplicabilidad de una evidencia a una evaluación concreta sin ampliar su alcance por inferencia; y cómo se preservan las evaluaciones históricas y se realizan reevaluaciones cuando se recupera información posterior o anteriormente inaccesible. Coordinar con CT02-T04, T05, T06, T07, T23, T29, T30 y T31, y con BE07-DT-005, DT-006, DT-010, DT-012, DT-014 y DT-015. No definir formatos de timestamps, sincronización de relojes, plazos generales de vigencia, caducidad automática, ventanas de tolerancia, algoritmo de continuidad, almacenamiento ni esquema JSON normativo. |

| CT02-T33 | Correspondencia técnica entre evidencias y condiciones funcionales | Especificar cómo se representa y conserva la relación justificable entre cada evidencia, la afirmación o condición funcional que pretende respaldar, la solicitud/operación/contexto y la evaluación concreta de CORE; cómo se distingue una evidencia aplicable a una condición de otra que solo guarda relación general con la operación; y cómo se registra cobertura parcial o soporte de varias condiciones sin ampliar el significado de la evidencia. Coordinar con CT02-T04, T05, T06, T07, T23, T29, T30, T31 y T32, y con BE07-DT-009, DT-014, DT-015 y DT-016. No definir campos JSON normativos, identificadores técnicos de criterios ni algoritmo de evaluación. |
| CT02-T34 | Detección y tratamiento técnico de contradicciones entre evidencias | Especificar cómo CORE identifica evidencias incompatibles respecto de una misma condición y alcance temporal; cómo representa las relaciones de identidad, productor, procedencia y temporalidad; cómo distingue contradicción de evolución real de una condición; y cómo conserva contradicciones no resueltas y reevaluaciones posteriores. Coordinar con CT02-T08, T16, T17, T20, T23, T30, T32 y T33, y con BE07-DT-010, DT-014, DT-015 y DT-016. No definir ponderaciones de confianza, jerarquías automáticas de productores ni algoritmo de resolución. |
| CT02-T35 | Admisibilidad técnica de evidencias para evaluación funcional | Especificar verificaciones técnicas de identidad, productor, procedencia, relación con el intercambio contractual e integridad que permitan a CORE determinar la admisibilidad de una evidencia; representar la diferencia entre información recibida, evidencia admisible y evidencia suficiente; y conservar limitaciones, rechazo de admisibilidad y reevaluaciones tras recuperación de información. Coordinar con CT02-T04, T05, T06, T07, T15, T23, T33 y T34, y con BE07-DT-011, DT-012, DT-014 y DT-015. No seleccionar criptografía, certificados, mecanismo de autenticación ni esquema JSON. |
| CT02-T36 | Representación, integridad y recuperación de evidencias parciales o truncadas | Especificar cómo se identifica técnicamente el alcance disponible de una evidencia parcial o truncada; cómo se verifica integridad de contenido recibido; cómo se relaciona información complementaria con una evidencia original sin presumir correspondencia; y cómo se conservan las partes recibidas, limitaciones y reevaluaciones posteriores. Coordinar con CT02-T04, T05, T06, T07, T23, T33 y T35, y con BE07-DT-010, DT-011, DT-012, DT-014, DT-015 y DT-016. No definir tamaños máximos, fragmentación, protocolo, checksum/hash concreto, reintentos ni almacenamiento. |
| CT02-T37 | Ciclo técnico de rectificación, retirada y sustitución de evidencias | Especificar cómo se identifican y relacionan técnicamente una evidencia original, la rectificación, retirada o sustitución y la nueva evidencia aplicable; cómo se preserva la inmutabilidad histórica y se determina qué evidencia puede respaldar nuevas evaluaciones; y cómo se evita invalidar o sustituir referencias históricas de manera silenciosa. Coordinar con CT02-T04, T05, T06, T07, T23, T31, T33, T34 y T36, y con BE07-DT-010, DT-011, DT-012, DT-014, DT-015 y DT-016. No definir versionado técnico concreto, invalidación automática, almacenamiento ni esquema JSON normativo. |
| CT02-T38 | Dependencias y propagación técnica del impacto sobre evaluaciones | Especificar cómo CORE conserva las dependencias entre evidencias, condiciones funcionales, evaluaciones y resultados CT-02; cómo identifica el subconjunto de evaluaciones potencialmente afectadas por una modificación; cómo genera una nueva evaluación trazable sin reescribir las anteriores; y cómo determina el tratamiento de resultados actualizados respetando respuestas progresivas. Coordinar con CT02-T20, T23, T29, T30, T31, T33, T34, T35 y T37, y con BE07-DT-009, DT-010, DT-012, DT-014, DT-015 y DT-016. No definir algoritmo de propagación, grafo físico, notificaciones, endpoints ni procedimiento de persistencia. |
| CT02-T39 | Concurrencia y coordinación técnica de modificaciones de evidencias | Especificar cómo CORE conserva y procesa modificaciones concurrentes de una misma evidencia o de evidencias relacionadas; cómo representa secuencias de recepción y evaluación y relaciones de precedencia justificadas sin presumir orden global; cómo protege la coherencia del conjunto de evidencias utilizado por evaluaciones en curso y finalizadas; y cómo trata modificaciones cuyo orden o aplicabilidad no puede determinarse. Coordinar con CT02-T17, T19, T23, T31, T33 a T38 y con BE07-DT-010, DT-012, DT-014, DT-015 y DT-016. No seleccionar bloqueos, transacciones, exclusión mutua, serialización, sincronización ni algoritmo técnico de ordenamiento. |

**Fin del documento.**
