# BE07-DT-021 — Tratamiento de errores, excepciones y resultados no concluyentes

**Proyecto:** GIAR-ORION  
**Documento de origen:** BE-PEND-007 — Supervisión Runtime y Contrato de Salud Funcional de ORION CORE y Message Broker  
**Versión:** 0.1  
**Estado:** APROBADO — DISEÑO TÉCNICO CONCEPTUAL  
**Fecha de aprobación:** 29/11/2026

## Control documental

| Campo | Valor |
|---|---|
| Identificador | BE07-DT-021 |
| Título | Tratamiento de errores, excepciones y resultados no concluyentes |
| Versión | 0.1 |
| Documento rector | BE-PEND-007 |
| Ámbito | BP7-P-006 — errores, excepciones y resultados no concluyentes |
| Naturaleza | Diseño técnico conceptual complementario |
| Estado | Aprobado por decisión del usuario; pendiente de incorporación acumulativa al documento rector |
| Referencias principales | BE07-DT-016; CT02-P06; CT02-P15; BE07-DT-010/012/014/015; DT-BE-03/06/07 |

## Historial de versiones

| Versión | Descripción | Estado |
|---|---|---|
| 0.1 | Formaliza las diez reglas conceptuales aprobadas para BP7-P-006 y sus límites y transferencias técnicas. | APROBADO |

## 1. Propósito

Formalizar el tratamiento conceptual de errores, excepciones y resultados no concluyentes dentro de las responsabilidades de Backend, adaptador, ORION CORE y Message Broker. El documento complementa, sin sustituir ni duplicar, BE07-DT-016 y CT02-P06.

## 2. Alcance

Este documento establece reglas conceptuales para:

- identificar el componente productor y conservar la autoridad sobre los errores y excepciones que detecta;
- mantener separados error, excepción, resultado de operación, motivo y evaluación funcional;
- distinguir fallos técnicos, rechazos fundamentados e incertidumbre;
- preservar la trazabilidad y evitar efectos duplicados;
- delimitar qué definiciones quedan a cargo de las especificaciones técnicas.

No define códigos técnicos definitivos, estructuras JSON, endpoints, protocolos, severidades normativas, timeouts cuantitativos, políticas ejecutables de reintento ni mecanismos de recuperación.

## 3. Referencias y autoridad documental

| Referencia | Alcance utilizado |
|---|---|
| BE07-DT-016 | Modelo conceptual aprobado que diferencia errores, excepciones, resultados y evaluaciones; autoridad por componente; categorías funcionales. |
| CT02-P06 | Semántica contractual de `result`, `error`, `reason` y `evidence`; resultados `ACCEPTED`, `ESTABLISHED`, `REJECTED` e `INDETERMINATE`; emisión confiable de CT-02 y tratamiento de duplicados/recuperación. |
| CT02-P15 | Tratamiento de pérdida, corrupción e inconsistencia de registros y evidencias. |
| BE07-DT-010/012/014/015 | Reconciliación, persistencia, identidad/correlación, eventos, evidencias y evaluaciones históricas. |
| DT-BE-03 | Destino de la especificación técnica de contratos, errores, códigos y estructuras de respuesta del Backend. |
| DT-BE-06 | Destino de persistencia, integridad, seguridad y recuperación técnica. |
| DT-BE-07 | Destino de pruebas contractuales, técnicas y de integración. |

En caso de discrepancia, prevalecen los contratos y decisiones aprobados en su ámbito. Este documento no modifica CT-02 ni BE07-DT-016.

## 4. Separación conceptual obligatoria

| Elemento | Significado | Autoridad |
|---|---|---|
| Error | Fallo técnico o contractual que afecta una operación o intercambio. | Lo detecta y registra el componente responsable. |
| Excepción | Situación anómala que requiere tratamiento, sin determinar automáticamente un resultado funcional. | El componente que la detecta. |
| `result` | Resultado contractual de la operación CT-01 comunicado mediante CT-02. | Message Broker informa el resultado de su operación. |
| `reason` | Motivo que fundamenta un rechazo o la imposibilidad de determinar un resultado. | Broker informa el motivo de su resultado. |
| `evidence` | Evidencia que respalda el resultado, error o motivo comunicado. | Cada componente produce y conserva evidencia de su actuación. |
| Evaluación funcional | Clasificación que corresponde a Backend según criterios y evidencia disponibles. | Backend. |

Las categorías funcionales permanecen limitadas a `SATISFACTORIO`, `NO SATISFACTORIO` y `NO CONCLUYENTE`. No se crean categorías globales adicionales.

## 5. Reglas aprobadas de BP7-P-006

| ID | Regla aprobada |
|---|---|
| P006-R01 | Todo error o excepción conservará la identidad del componente que lo detecta y produce. |
| P006-R02 | Los errores deberán diferenciarse por su naturaleza: contrato, identidad, autenticación, autorización, integridad, comunicación, persistencia, procesamiento interno y recuperación. |
| P006-R03 | La clasificación de errores técnicos permanecerá separada de los resultados contractuales de las operaciones. |
| P006-R04 | Los motivos de rechazo y de resultado no determinable deberán distinguirse de los errores técnicos que eventualmente los originan. |
| P006-R05 | La imposibilidad de emitir una respuesta contractual confiable deberá diferenciarse de una respuesta válida cuyo resultado sea `INDETERMINATE`. |
| P006-R06 | Los errores que afecten a la integridad, identidad o autorización impedirán utilizar como confiable la información que dependa de la verificación fallida. |
| P006-R07 | Los errores de persistencia o recuperación deberán conservar la incertidumbre sobre los acontecimientos que no puedan verificarse. |
| P006-R08 | Los errores y excepciones deberán relacionarse con solicitudes, operaciones, contextos, eventos y evidencias cuando exista una relación verificable. |
| P006-R09 | La recuperación, rectificación o llegada de nuevas evidencias podrá originar una nueva evaluación, sin sobrescribir los resultados históricos. |
| P006-R10 | Los códigos definitivos, estructuras de respuesta, clasificación de severidad, políticas de reintento y mecanismos de recuperación se definirán en las especificaciones técnicas responsables. |

## 6. Aplicación de las reglas a CT-02

CT02-P06 permanece como autoridad contractual para la comunicación del resultado de CT-01. Se preservan las siguientes reglas:

1. `ACCEPTED` requiere evidencia de aceptación y registro efectivo.
2. `ESTABLISHED` requiere evidencia suficiente del registro y del aislamiento confirmado; no puede informarse si el aislamiento no es verificable.
3. `REJECTED` requiere una condición comprobada que impida el establecimiento y evidencia identificable que la respalde.
4. `INDETERMINATE` se utiliza cuando no existe evidencia suficiente para determinar el resultado, siempre que Broker pueda emitir una respuesta contractual confiable.
5. Un error técnico no se convierte automáticamente en `REJECTED` ni en `NO SATISFACTORIO`.
6. Si Broker no puede autenticar al emisor, verificar la integridad del intercambio o establecer una correlación confiable, no emitirá una respuesta contractual que aparente validez.
7. La falta de respuesta o de evidencia suficiente no demuestra por sí misma incumplimiento funcional.

Las categorías conceptuales ilustrativas recogidas en CT02-P06 —contrato, identidad, autenticación, autorización, integridad, persistencia, comunicación, error interno y recuperación— no se convierten mediante este documento en códigos normativos.

## 7. Tratamiento de errores de persistencia, recuperación y evidencia

Cuando un error afecte registros o evidencias:

- se conservarán las referencias y los registros disponibles;
- se distinguirá información ausente, incompleta, dañada, contradictoria o no verificable;
- no se inferirá que una operación no ocurrió por la sola ausencia de un registro;
- tampoco se reconocerá como satisfactoria una operación cuya evidencia necesaria no pueda verificarse;
- la recuperación de información podrá habilitar una nueva evaluación, sin borrar ni sustituir evaluaciones históricas;
- la recuperación documental no restablecerá autorizaciones, aislamiento ni condiciones operativas anteriores.

Estas reglas se aplican en coordinación con CT02-P15 y BE07-DT-012/015. El diseño físico de almacenamiento y recuperación corresponde a P007 y a DT-BE-06/arquitectura ORION.

## 8. Responsabilidades

| Componente | Responsabilidad conceptual |
|---|---|
| Message Broker | Detecta y registra errores/excepciones de su ámbito; informa el resultado CT-01 que pueda sostener con evidencia confiable; conserva el último estado interno verificable. |
| ORION CORE | Detecta y registra errores/excepciones de coordinación y evaluación; no reinterpreta ni sustituye la evidencia original de Broker. |
| Adaptador Backend–ORION | Preserva respuestas, errores, motivos, evidencias e identidades; no altera su significado ni genera evidencia sustitutiva. |
| Backend | Evalúa funcionalmente la evidencia recibida y clasifica el resultado en las tres categorías aprobadas; no convierte automáticamente errores técnicos en incumplimientos. |
| Especificaciones técnicas | Definen códigos, estructuras, severidades, protocolos, reintentos y mecanismos ejecutables dentro de su ámbito. |

## 9. Límites y transferencias técnicas

| Tema pendiente de especificación concreta | Documento responsable |
|---|---|
| Catálogo definitivo, `reason_codes`, estructuras de respuesta, contratos, endpoints y protocolos del Backend | DT-BE-03 |
| Clasificación técnica de severidad, timeouts cuantitativos, política de reintentos y mecanismos de recuperación | DT-BE-03 / DT-BE-06, según responsabilidad |
| Persistencia, integridad, auditoría y recuperación de errores/evidencias | DT-BE-06 y arquitectura técnica ORION |
| Casos reproducibles, pruebas de contrato, fallos, duplicados, tardíos y recuperación | DT-BE-07 y planes de prueba ORION |

Este documento no absorbe P007 ni P009. Tampoco redefine transiciones operativas globales de DT-BE-05 o BE-PEND-006.

## 10. Criterios de aceptación documental

Se considera satisfecho el alcance documental de P006 cuando:

1. error, excepción, resultado, motivo, evidencia y evaluación permanecen diferenciados;
2. cada componente conserva autoridad sobre los errores que detecta;
3. las categorías conceptuales de error se mantienen separadas de códigos técnicos;
4. `INDETERMINATE` y la imposibilidad de emitir una respuesta confiable no se confunden;
5. el error técnico no se transforma automáticamente en rechazo o incumplimiento funcional;
6. se preservan las reglas de CT02-P06 y CT02-P15;
7. se definen las transferencias a DT-BE-03, DT-BE-06 y DT-BE-07 sin invadir P007 ni P009.

La aprobación documental no acredita implementación, integración ni ejecución satisfactoria de pruebas.

## 11. Estado

**BP7-P-006: RESUELTO EN DISEÑO DOCUMENTAL.**

El alcance conceptual de errores, excepciones y resultados no concluyentes queda formalizado mediante las diez reglas P006-R01 a P006-R10, en compatibilidad con BE07-DT-016 y CT02-P06. Permanecen pendientes las definiciones técnicas ejecutables y las pruebas, transferidas a los documentos responsables.

La resolución no aprueba un catálogo técnico definitivo, códigos `reason_codes`, estructuras JSON, severidades, endpoints, protocolos, timeouts cuantitativos ni políticas técnicas de reintento o recuperación.
