# BE07-DT-020 — Modelo temporal, timeouts y modalidades de supervisión

**Proyecto:** GIAR-ORION  
**Documento de origen:** BE-PEND-007 — Supervisión Runtime y Contrato de Salud Funcional de ORION CORE y Message Broker  
**Versión:** 0.2  
**Estado:** APROBADO — DISEÑO TÉCNICO CONCEPTUAL  
**Fecha de elaboración:** 29/11/2026

## Control documental

| Campo | Valor |
|---|---|
| Identificador | BE07-DT-020 |
| Título | Modelo temporal, timeouts y modalidades de supervisión |
| Versión | 0.2 |
| Documento rector | BE-PEND-007 |
| Ámbito | BP7-P-005 — parámetros temporales, timeouts y periodicidad de supervisión |
| Naturaleza | Diseño técnico conceptual |
| Estado | APROBADO — DISEÑO TÉCNICO CONCEPTUAL |
| Dependencias principales | BE07-DT-005/006; CT02-P16/P18/P24; BE05-DEC-005; BE07-DT-014/015 |

## Historial de versiones

| Versión | Descripción | Estado |
|---|---|---|
| 0.2 | La versión 0.2 registra la aprobación expresa de BP7-P-005 y precisa que su alcance es exclusivamente P005; identidad, correlación y secuenciación conceptual de P004 se formalizan en BE07-DT-019. No incorpora valores cuantitativos ni mecanismos ejecutables. | APROBADO — DISEÑO TÉCNICO CONCEPTUAL |
| 0.1 | Primera consolidación de las reglas aprobadas para el bloque BP7-P-005. | Para validación documental |

## 1. Propósito

Formalizar las reglas temporales conceptuales de la autorización del contexto, su renovación y vencimiento, los tiempos de espera de los intercambios contractuales y las modalidades de comprobación funcional bajo demanda y periódica. Mantiene diferenciados los fenómenos temporales que tienen autoridades y efectos distintos.

## 2. Alcance

Incluye la separación entre vigencia de autorización, tiempo de espera de comunicación, tiempo de procesamiento, vigencia de solicitud si alguna vez se aprobara, temporalidad de evidencia y modalidad de supervisión funcional.

No fija duraciones, frecuencias, anticipaciones, tolerancias, timeouts, ventanas ni políticas ejecutables de reintento.

## 3. Referencias de base

| Referencia | Aplicación |
|---|---|
| BE07-DT-005 | Autorización temporal renovable, verificación local por Broker y ausencia de continuidad si no puede verificarse aislamiento. |
| BE07-DT-006 | Inicio de vigencia, renovación efectiva, idempotencia, vencimiento, ausencia de gracia, referencia monotónica y reinicio. |
| CT02-P16 | Indisponibilidad, conservación, retransmisión y recuperación sin presumir recepción/procesamiento ni repetir efectos. |
| CT02-P18 | Diferencia entre necesidad funcional de CORE, eventual vigencia contractual de CT-01 y autorización temporal. El mero transcurso del tiempo no expira CT-01. |
| CT02-P24 | Alcance temporal y vigencia probatoria de evidencias. |
| CT02-T24/T26/T32 | Transferencias técnicas de comunicación, eventual vigencia CT-01 y referencias temporales/evidencias. |
| BE05-DEC-005 | Separación entre supervisión de ejecución de procesos y supervisión funcional de ORION por Backend. |

## 4. Separación de dimensiones temporales

| Dimensión | Qué regula | Autoridad/ámbito | Qué no debe confundirse con |
|---|---|---|---|
| Autorización del contexto | Vigencia de la autorización aceptada y registrada por Broker. | CORE emite/renueva; Broker valida localmente. | Timeout de comunicación o vigencia de CT-01. |
| Comunicación | Espera de recepción o respuesta de un intercambio. | Contrato y componentes comunicantes. | Rechazo, resultado funcional o vencimiento de autorización. |
| Procesamiento | Tiempo que una operación puede permanecer sin confirmación de finalización. | Operación y productor responsable. | Ausencia de respuesta o expiración automática de CT-01. |
| Necesidad funcional de CORE | Si CORE continúa necesitando la operación solicitada. | ORION CORE. | Vigencia contractual o autorización del contexto. |
| Vigencia contractual CT-01 | Plazo contractual eventual de la solicitud. | No aprobado actualmente. | No puede inferirse del timeout ni del paso del tiempo. |
| Aplicabilidad probatoria | Alcance temporal en que una evidencia puede respaldar una evaluación. | Según CT02-P24 y evaluación de CORE/Backend. | Autorización vigente o habilitación del contexto. |
| Supervisión funcional | Ejecución de comprobaciones bajo demanda o periódicas. | Backend mediante el adaptador correspondiente. | Supervisión de procesos por gestor o renovación de autorización. |

## 5. Autorización temporal, renovación y vencimiento

Se mantienen íntegramente las reglas aprobadas en BE07-DT-005 y DT-006:

1. La vigencia comienza cuando Broker acepta y registra la autorización.
2. CORE emite y renueva autorizaciones.
3. Cada autorización pertenece a un único contexto.
4. La renovación debe producirse antes del vencimiento.
5. La renovación solo es efectiva después de su validación y registro por Broker.
6. Las renovaciones son idempotentes.
7. Una renovación tardía no recupera una autorización vencida.
8. El vencimiento provoca interrupción.
9. No existe período de gracia.
10. Broker utiliza una referencia temporal monotónica para controlar vencimientos.
11. Ante pérdida de comunicación, la continuidad solo se permite con autorización vigente y aislamiento verificable.
12. Tras un reinicio no se presume autorización vigente; debe verificarse satisfactoriamente.

La duración, frecuencia, anticipación, tiempo de procesamiento, tolerancia de comunicación, sincronización temporal y recuperación posterior al reinicio permanecen sin valor cuantitativo aprobado.

## 6. Timeouts de comunicación y procesamiento

Se diferencian como mínimo:

- espera de confirmación de recepción;
- espera de respuesta contractual;
- espera de finalización o evolución de procesamiento;
- espera asociada a recuperación de comunicación.

La especificación técnica deberá establecer a qué operación y etapa se aplica cada límite, qué evidencia permite afirmar que comenzó o concluyó el cómputo y qué conducta corresponde al vencimiento. No se presume que todos estos tiempos deban compartir un único valor.

El vencimiento de un tiempo de espera es una condición de comunicación o procesamiento, no una prueba de que la operación fue rechazada, cancelada, no recibida o no ejecutada.

## 7. Tratamiento de ausencia de respuesta y recuperación

1. La falta de respuesta no demuestra que Broker no haya recibido o procesado CT-01.
2. La falta de recepción confirmada no equivale a rechazo.
3. CORE conserva la solicitud y la información disponible, distinguiendo recepción confirmada de recepción indeterminada.
4. La recuperación conserva las identidades y correlaciones originales.
5. La recuperación no crea una nueva operación de establecimiento ni repite efectos de una operación que Broker pudiera haber procesado.
6. Las retransmisiones y respuestas progresivas respetan las reglas diferenciadas de CT02-P16.
7. La recuperación de comunicación no restablece automáticamente autorización, aislamiento ni habilitación anteriores.
8. La respuesta tardía se somete a los controles contractuales de identidad, correlación, duplicación, evolución y cierre.

Un timeout no produce automáticamente `REJECTED`, `INDETERMINATE`, `ESTABLISHED` ni una evaluación funcional `NO SATISFACTORIO`. La clasificación dependerá de la respuesta y de la evidencia disponible, conforme al contrato.

## 8. Vigencia de CT-01 y necesidad funcional

CT02-P18 distingue la vigencia de la necesidad funcional de CORE, la eventual vigencia contractual de CT-01, la ausencia de respuesta y la expiración de la autorización temporal.

Hasta una decisión específica posterior, el mero transcurso del tiempo no expira CT-01. Este documento no crea una vigencia contractual, cancelación automática ni un nuevo resultado CT-02. Si se propusiera una vigencia contractual, deberá resolverse mediante la tarea CT02-T26 y decisión específica, incluyendo autoridad, inicio, condiciones, evidencia y tratamiento de operaciones ya iniciadas.

## 9. Modalidades de comprobación funcional

Se contemplan dos modalidades conceptuales:

| Modalidad | Descripción | Límite |
|---|---|---|
| Bajo demanda | Comprobación iniciada ante una solicitud o necesidad concreta. | No implica por sí misma periodicidad ni renovación de autorización. |
| Periódica | Comprobaciones recurrentes destinadas a observar la condición funcional a lo largo del tiempo. | No implica una frecuencia, intervalo ni umbral aprobado. |

La supervisión funcional de ORION corresponde al Backend mediante el adaptador. La supervisión de ejecución de procesos corresponde al gestor conforme a BE05-DEC-005. Ninguno de estos niveles sustituye al otro.

Una comprobación periódica no renueva por sí misma la autorización del contexto. Una renovación de autorización tampoco demuestra que una comprobación funcional haya resultado satisfactoria. Los resultados de comprobación y los estados operativos globales continúan separados.

## 10. Temporalidad y aplicabilidad de evidencias

1. El momento del acontecimiento, producción de evidencia, transmisión, recepción y evaluación se mantienen diferenciados.
2. La evidencia histórica no adquiere vigencia actual por permanecer conservada.
3. La aplicabilidad probatoria se determina respecto de una evaluación concreta, sin ampliar su alcance por inferencia.
4. La evaluación histórica y la evaluación de vigencia posterior se distinguen.
5. Una evidencia anterior no autoriza reanudar un contexto interrumpido o cerrado.
6. La representación técnica de referencias temporales y su conservación se transfiere a las especificaciones correspondientes, sin fijar formatos ni sincronización aquí.

## 11. Reglas aprobadas para BP7-P-005

| ID | Regla | Estado |
|---|---|---|
| P005-R01 | Mantener separada la vigencia de la autorización del contexto de los timeouts de las operaciones contractuales. | Aprobada |
| P005-R02 | Diferenciar timeout de comunicación, timeout de procesamiento y vencimiento de autorización. | Aprobada |
| P005-R03 | El vencimiento de un timeout no implica por sí mismo rechazo, cancelación ni resultado funcional no satisfactorio. | Aprobada |
| P005-R04 | La recuperación de comunicación conserva identidades y correlaciones originales y no repite efectos. | Aprobada |
| P005-R05 | La renovación sigue las reglas aprobadas en BE07-DT-005/006. | Aprobada |
| P005-R06 | No existe período de gracia para autorizaciones vencidas. | Aprobada |
| P005-R07 | Se distinguen comprobaciones bajo demanda y periódicas. | Aprobada |
| P005-R08 | La ejecución periódica no sustituye la renovación ni modifica el ciclo de vida del contexto. | Aprobada |
| P005-R09 | Intervalos, duraciones, anticipaciones, tolerancias y timeouts cuantitativos se definirán en especificaciones técnicas posteriores. | Aprobada |
| P005-R10 | La falta de respuesta o evidencia suficiente conserva su condición de incertidumbre y no se transforma automáticamente en incumplimiento funcional. | Aprobada |

## 12. Transferencias y límites

| Pendiente/documento | Transferencia |
|---|---|
| BP7-P-004 / BE07-DT-019 | Identidades, correlación, secuenciación y semántica de acontecimientos temporales. |
| BP7-P-006 / DT-BE-03/06 | Catálogo técnico de errores, reason codes, estructuras de respuesta y políticas técnicas de recuperación/reintento. |
| BP7-P-007 / DT-BE-06 | Conservación de registros temporales, autorizaciones, solicitudes, respuestas y evidencias. |
| BP7-P-009 / DT-BE-07 | Casos de prueba para vencimientos, renovación, pérdida/recuperación de comunicación y modalidades de comprobación. |
| CT02-T24 | Mecanismos técnicos de comunicación, confirmación, recuperación, retransmisión y coordinación de reintentos. |
| CT02-T26 | Evaluación y eventual decisión específica sobre vigencia contractual de CT-01. |
| CT02-T32 | Representación y conservación técnica de referencias temporales y aplicabilidad probatoria. |
| DT-BE-03/06 y diseño ORION | Valores cuantitativos, formatos, relojes, sincronización, mecanismos y configuración ejecutable. |

## 13. Fuera de alcance

No se establecen duraciones, frecuencias, intervalos, anticipaciones, tolerancias, timeouts, cantidad de reintentos, expiración contractual de CT-01, formatos de timestamps, algoritmos de reloj, protocolos, colas ni tecnologías. No se acredita implementación, integración ni pruebas ejecutadas.

## 14. Criterios de aceptación documental

- Las dimensiones temporales están diferenciadas.
- Se preservan las doce reglas aprobadas de DT-006.
- La falta de respuesta no se transforma en resultado funcional ni rechazo automático.
- La recuperación respeta CT02-P16 y no repite efectos.
- CT-01 no adquiere expiración automática por inferencia.
- Supervisión bajo demanda y periódica están contempladas y diferenciadas de la renovación.
- Supervisión funcional y supervisión de procesos mantienen sus autoridades separadas.
- Los valores cuantitativos y mecanismos ejecutables se transfieren sin inventarlos.

## 15. Estado

**BE07-DT-020 v0.1: APROBADO — DISEÑO TÉCNICO CONCEPTUAL.** Formaliza las reglas aprobadas para BP7-P-005. La aprobación del contenido de las reglas no sustituye la validación de consistencia del artefacto. Los parámetros cuantitativos, mecanismos ejecutables, integración y pruebas permanecen transferidos a los documentos responsables.


## Actualización de control documental — v0.2

Esta actualización registra la aprobación expresa del contenido sustantivo de la versión 0.1, sin alterar sus reglas, criterios, matrices ni límites técnicos. La versión 0.2 reemplaza a la anterior como versión vigente del artefacto; la versión previa se conserva como antecedente histórico. La aprobación es documental y no acredita implementación, integración ni ejecución de pruebas.

**Estado vigente:** APROBADO — DISEÑO TÉCNICO CONCEPTUAL.
