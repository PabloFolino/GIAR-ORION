# BE07-DT-023 — Correspondencia entre resultados funcionales y estados operativos del Backend

**Proyecto:** GIAR-ORION  
**Documento de origen:** BE-PEND-007 — Supervisión Runtime y Contrato de Salud Funcional de ORION CORE y Message Broker  
**Versión:** 0.1  
**Fecha de aprobación:** 29/11/2026  
**Estado:** APROBADO — DISEÑO TÉCNICO CONCEPTUAL

## Control documental

| Campo | Valor |
|---|---|
| Identificador | BE07-DT-023 |
| Título | Correspondencia entre resultados funcionales y estados operativos del Backend |
| Versión | 0.1 |
| Documento rector | BE-PEND-007 |
| Ámbito | BP7-P-008 — correspondencia con estados operativos del Backend |
| Naturaleza | Diseño técnico conceptual complementario |
| Estado | Aprobado expresamente por el usuario; pendiente de incorporación acumulativa al documento rector |
| Referencias principales | BE07-DEC-009/010; BE07-DT-016; BE-PEND-005; BE-PEND-006 v1.1; DT-BE-05; DT-BE-06 |

## Historial de versiones

| Versión | Fecha | Descripción | Estado |
|---|---|---|---|
| 0.1 | 29/11/2026 | Formaliza las doce reglas P008-R01 a P008-R12, la matriz de interpretación, las responsabilidades y los límites de correspondencia aprobados para BP7-P-008. | APROBADO |

## 1. Propósito

Formalizar cómo los resultados y evidencias de salud funcional de ORION CORE y Message Broker se relacionan con la evaluación de las condiciones operativas del Backend, preservando la separación entre resultados funcionales y estados operativos globales.

Este documento complementa BE-PEND-007 y sus decisiones aprobadas. No crea un catálogo de estados, no define transiciones y no sustituye las reglas de DT-BE-05 ni de BE-PEND-006.

## 2. Alcance

Este documento establece:

- la condición de los resultados funcionales como entradas de evaluación y no como estados operativos;
- la conservación independiente de evidencias de ORION CORE y Message Broker;
- la separación entre salud funcional de componentes y ejecución del proceso ORION;
- los límites para interpretar resultados satisfactorios, no satisfactorios y no concluyentes;
- la correspondencia documental con los criterios operativos ya aprobados;
- las responsabilidades y transferencias hacia los documentos responsables.

No define reglas ejecutables, algoritmos de agregación, umbrales, temporizadores, frecuencias, guardas, transiciones nuevas, acciones correctivas ni parámetros técnicos.

## 3. Referencias y autoridad documental

| Referencia | Alcance utilizado |
|---|---|
| BE07-DEC-009 | Independencia de los resultados funcionales de ORION CORE y Message Broker; prohibición de inferir disponibilidad global a partir de una única comprobación. |
| BE07-DEC-010 | Separación entre evidencias de salud funcional y estados operativos; autoridad de DT-BE-05 y BE-PEND-006 sobre catálogo y transiciones. |
| BE07-DT-016 | Modelo conceptual de resultados y evaluaciones funcionales. |
| BE-PEND-005 | Supervisión funcional y tratamiento diagnóstico que le corresponden; los resultados `NO_CONCLUYENTE` permanecen como información diagnóstica. |
| BE-PEND-006 v1.1 | Estados y transiciones formales del Backend; decisiones BE06-DEC-006 a BE06-DEC-011 y matriz operativa aprobada. |
| DT-BE-05 | Catálogo y reglas de estados operativos y disponibilidad dentro de su ámbito. |
| DT-BE-06 | Persistencia, integridad, seguridad y mecanismos técnicos correspondientes. |

En caso de discrepancia, prevalecen las decisiones y contratos aprobados en sus respectivos ámbitos. BE07-DT-023 no modifica ninguna de las referencias anteriores.

## 4. Separación conceptual obligatoria

| Elemento | Naturaleza | Tratamiento |
|---|---|---|
| Resultado funcional de ORION CORE | Resultado de una comprobación del componente | Se conserva y evalúa independientemente. |
| Resultado funcional de Message Broker | Resultado de una comprobación del componente | Se conserva y evalúa independientemente. |
| Evidencia del gestor de arranque independiente | Información sobre la ejecución del proceso ORION | Se mantiene separada de las evidencias funcionales de CORE y Broker. |
| Evaluación funcional | Interpretación de resultados y evidencias según criterios aplicables | Corresponde a Backend. |
| Estado operativo principal | Estado global del Backend conforme al catálogo aprobado | Se determina exclusivamente de acuerdo con DT-BE-05 y BE-PEND-006. |
| Información diagnóstica | Observaciones, errores y resultados no concluyentes | Se conserva como información complementaria; no constituye un segundo estado operativo. |

Los resultados funcionales conservan las tres categorías aprobadas: `SATISFACTORIO`, `NO SATISFACTORIO` y `NO CONCLUYENTE`. Ninguna de ellas se incorpora al catálogo de estados operativos.

## 5. Reglas aprobadas de BP7-P-008

| ID | Regla aprobada |
|---|---|
| P008-R01 | Los resultados funcionales de ORION CORE y Message Broker serán entradas de evaluación del Backend, no estados operativos. |
| P008-R02 | Backend conservará por separado los resultados, evidencias y evaluaciones correspondientes a CORE y Broker. |
| P008-R03 | Ningún resultado individual permitirá inferir automáticamente la disponibilidad global de ORION. |
| P008-R04 | La información de ejecución del proceso ORION producida por el gestor independiente se mantendrá separada de las evidencias funcionales de CORE y Broker. |
| P008-R05 | Los resultados `SATISFACTORIO`, `NO SATISFACTORIO` y `NO CONCLUYENTE` conservarán su semántica funcional y no se convertirán en estados operativos. |
| P008-R06 | Un resultado `NO CONCLUYENTE` aislado no provocará automáticamente `ERROR`, `UNAVAILABLE` ni otra transición. |
| P008-R07 | Un resultado `NO SATISFACTORIO` requerirá evaluar el alcance de la capacidad afectada y su impacto antes de determinar cualquier condición operativa. |
| P008-R08 | La determinación de `READY` respetará BE06-DEC-009 y requerirá evidencia funcional satisfactoria de todas las capacidades esperadas para la configuración. |
| P008-R09 | La evaluación de `DEGRADED` y `ERROR` respetará BE06-DEC-007 y la matriz operativa aprobada en BE-PEND-006. |
| P008-R10 | La evaluación de `BUSY` respetará BE06-DEC-010 y las reglas de admisión y tratamiento de fallos de operaciones. |
| P008-R11 | La recuperación desde `UNAVAILABLE` y `ERROR` respetará los criterios de autorización y revalidación ya aprobados. |
| P008-R12 | Ninguna regla de P008 podrá crear, modificar o duplicar transiciones, guardas, umbrales o temporizadores de BE-PEND-006 o BE-PEND-005. |

## 6. Matriz de interpretación de situaciones

La siguiente matriz ilustra la conservación y evaluación de resultados en situaciones representativas. Es una guía de correspondencia documental: no constituye una matriz nueva de transiciones ni determina por sí misma el estado operativo resultante.

| Evidencia funcional | Estado operativo existente | Tratamiento aprobado |
|---|---|---|
| CORE satisfactorio y Broker satisfactorio | `RUNNING` | Se conservan ambas evidencias. No se declara automáticamente `READY`. |
| CORE satisfactorio y Broker no satisfactorio | `RUNNING` | Se evalúa el impacto de la capacidad afectada. No se cambia automáticamente el estado. |
| CORE no satisfactorio y Broker satisfactorio | `RUNNING` | Se conserva la evidencia independiente del Broker y se evalúa el resultado de CORE. |
| CORE no concluyente y Broker satisfactorio | `RUNNING` | Se conserva la incertidumbre de CORE. No se declara automáticamente `ERROR` ni `UNAVAILABLE`. |
| CORE y Broker no concluyentes | `RUNNING` | Se mantienen ambos resultados. Se aplica la política diagnóstica correspondiente, sin crear una transición por el mero resultado. |
| CORE y Broker satisfactorios | `INITIALIZING` | La evidencia puede contribuir a la evaluación de disponibilidad, pero `READY` requiere superar todas las comprobaciones esperadas. |

La matriz no prescribe una regla universal de agregación ni reemplaza la evaluación de capacidades esperadas, el criterio funcional de `DEGRADED`/`ERROR`, ni las reglas de admisión de `BUSY`.

## 7. Correspondencia con decisiones operativas aprobadas

### 7.1 `READY` y capacidades esperadas

Conforme a BE06-DEC-009, `READY` se evalúa respecto de las capacidades declaradas y esperadas para la configuración concreta del agente. La ausencia de una capacidad que no corresponde a esa configuración no constituye por sí sola degradación. La pérdida de una capacidad esperada se evalúa según su impacto funcional. La disponibilidad de evidencias satisfactorias de CORE y Broker no autoriza por sí sola `READY` si existen otras capacidades esperadas cuya comprobación no fue superada.

### 7.2 `DEGRADED` y `ERROR`

La evaluación respeta BE06-DEC-007: `DEGRADED` corresponde cuando el agente conserva capacidades para atender solicitudes ordinarias; `ERROR`, cuando no puede atenderlas y requiere tratamiento o diagnóstico. La determinación debe considerar el impacto funcional acreditado y las reglas de la matriz operativa aprobada. No se establece una conversión automática desde una categoría de resultado funcional hacia uno de estos estados.

### 7.3 `BUSY` y fallos de operaciones

Conforme a BE06-DEC-010, la admisión depende de la capacidad disponible, las condiciones de admisión y el contrato aplicable. Una solicitud no admitida no se incorpora al conjunto de operaciones admitidas ni cambia por sí misma el estado. Una operación admitida que falla tampoco determina por sí sola un cambio de estado: se evalúa si el fallo es individual o afecta capacidades esperadas.

### 7.4 `NO CONCLUYENTE`

Conforme a BE06-DEC-006 y a la interfaz documental con BE-PEND-005, `NO CONCLUYENTE` es información diagnóstica. Un resultado aislado no constituye transición ni modifica por sí solo el estado operativo principal. La acumulación y el tratamiento diagnóstico corresponden a BE-PEND-005 y no se duplican aquí.

### 7.5 Recuperación desde `UNAVAILABLE` y `ERROR`

La recuperación debe respetar las condiciones aprobadas en BE-PEND-006. La evidencia suficiente para iniciar la revalidación no equivale a demostrar disponibilidad funcional ni autoriza `READY`. La recuperación desde `ERROR` requiere autorización y pasa por `INITIALIZING`; la recuperación desde `UNAVAILABLE` respeta BE06-DEC-008 y también pasa por `INITIALIZING`.

## 8. Responsabilidades

| Componente o documento | Responsabilidad |
|---|---|
| ORION CORE | Produce su evidencia funcional propia. |
| Message Broker | Produce su evidencia funcional independiente. |
| Adaptador Backend–ORION | Intermedia y preserva las evidencias sin alterar su significado. |
| Backend | Evalúa las evidencias y determina las condiciones operativas conforme a las reglas vigentes. |
| Gestor de arranque independiente | Informa las condiciones de ejecución del proceso ORION; no sustituye las comprobaciones funcionales. |
| DT-BE-05 | Define el catálogo y las reglas de estados operativos y disponibilidad dentro de su ámbito. |
| BE-PEND-006 | Define los estados y transiciones formales del Backend. |
| BE-PEND-005 | Define la supervisión funcional y el tratamiento diagnóstico que le corresponden. |
| BE-PEND-007 | Define el contrato y las evidencias funcionales de ORION CORE y Message Broker. |

## 9. Límites y transferencias documentales

| Tema | Documento responsable | Límite de BE07-DT-023 |
|---|---|---|
| Catálogo de estados y reglas de disponibilidad | DT-BE-05 | No redefine ni amplía el catálogo. |
| Estados, transiciones, guardas y reglas operativas formales | BE-PEND-006 | No crea ni modifica transiciones. |
| Supervisión funcional y tratamiento diagnóstico | BE-PEND-005 | No duplica su política ni sus reglas temporales. |
| Evidencias funcionales de CORE y Broker | BE-PEND-007 | Define la entrada probatoria, no el estado global. |
| Persistencia, integridad y seguridad | DT-BE-06 y documentos ORION responsables | No fija mecanismos técnicos. |
| Pruebas contractuales, técnicas y de integración | DT-BE-07 | No declara pruebas ejecutadas ni resultados PASS. |

Cualquier modificación futura de los estados, transiciones o reglas de supervisión deberá tramitarse en el documento responsable y mediante su propio proceso de aprobación. No se considerará aprobada por referencia a este documento.

## 10. Exclusiones

Quedan expresamente fuera de alcance:

- agregar estados operativos o categorías funcionales;
- establecer correspondencias automáticas entre `SATISFACTORIO`, `NO SATISFACTORIO`, `NO CONCLUYENTE` y estados globales;
- determinar una regla universal de agregación de resultados de CORE y Broker;
- modificar la matriz de transiciones de BE-PEND-006;
- modificar criterios, ventanas, umbrales, temporizadores o acciones de BE-PEND-005;
- definir protocolos, endpoints, estructuras físicas, algoritmos o parámetros ejecutables;
- afirmar implementación, integración o ejecución satisfactoria de pruebas.

## 11. Criterios de aceptación documental

Se considera satisfecho el alcance documental de BP7-P-008 cuando:

1. los resultados funcionales se mantienen separados de los estados operativos;
2. las evidencias de CORE, Broker y gestor independiente conservan su independencia y alcance;
3. se preserva la semántica de las tres categorías funcionales;
4. `NO CONCLUYENTE` no genera automáticamente una transición;
5. la evaluación de `READY`, `DEGRADED`, `ERROR`, `BUSY` y las recuperaciones respeta las decisiones aprobadas en BE-PEND-006;
6. las responsabilidades entre BE-PEND-005, BE-PEND-006, BE-PEND-007 y DT-BE-05 quedan delimitadas;
7. no se duplican ni modifican transiciones, guardas, umbrales o temporizadores;
8. las definiciones técnicas y las pruebas permanecen transferidas a sus documentos responsables.

La aprobación documental no acredita implementación, integración ni ejecución satisfactoria de pruebas.

## 12. Estado

**BP7-P-008: RESUELTO EN DISEÑO DOCUMENTAL.**

El alcance de correspondencia entre resultados funcionales y estados operativos queda formalizado mediante las doce reglas P008-R01 a P008-R12, la matriz ilustrativa de interpretación, las responsabilidades y los límites de transferencia aprobados. Se preservan íntegramente el catálogo y las reglas de transición de DT-BE-05 y BE-PEND-006, así como la política diagnóstica de BE-PEND-005.

La resolución no incorpora estados, transiciones, reglas de agregación, umbrales, temporizadores, mecanismos ejecutables ni pruebas. La incorporación acumulativa al documento rector BE-PEND-007 y al documento maestro DT-BE se realizará en la etapa de consolidación final.
