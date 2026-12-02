# BE07-DT-019 — Identidad, correlación, secuenciación y temporalidad

**Proyecto:** GIAR-ORION  
**Documento de origen:** BE-PEND-007 — Supervisión Runtime y Contrato de Salud Funcional de ORION CORE y Message Broker  
**Versión:** 0.2  
**Estado:** APROBADO — DISEÑO TÉCNICO CONCEPTUAL  
**Fecha de elaboración:** 29/11/2026

## Control documental

| Campo | Valor |
|---|---|
| Identificador | BE07-DT-019 |
| Título | Identidad, correlación, secuenciación y temporalidad |
| Versión | 0.2 |
| Documento rector | BE-PEND-007 |
| Ámbito | BP7-P-004 — identidad, correlación, secuenciación y marcas temporales |
| Naturaleza | Diseño técnico conceptual |
| Estado | APROBADO — DISEÑO TÉCNICO CONCEPTUAL |
| Dependencias principales | BE07-DT-014/015; CT-01; CT-02; BE07-DT-012 |

## Historial de versiones

| Versión | Descripción | Estado |
|---|---|---|
| 0.2 | La versión 0.2 registra la aprobación expresa de BP7-P-004 y precisa que el alcance de este documento es exclusivamente P004; los parámetros temporales y timeouts de P005 se formalizan en BE07-DT-020. No incorpora formatos ni mecanismos ejecutables. | APROBADO — DISEÑO TÉCNICO CONCEPTUAL |
| 0.1 | Primera consolidación de las reglas aprobadas para el bloque BP7-P-004. | Para validación documental |

## 1. Propósito

Formalizar las reglas conceptuales de identidad, correlación, secuenciación y temporalidad necesarias para reconstruir los intercambios entre Backend, adaptador, ORION CORE y Message Broker, respetando las decisiones ya aprobadas en BE07-DT-014 y los contratos CT-01 y CT-02.

## 2. Alcance

Incluye la diferenciación de objetos identificables, las relaciones de correlación, la autoridad de cada productor sobre sus registros, la secuenciación local, la semántica de las referencias temporales y el tratamiento conceptual de duplicados, retransmisiones, mensajes tardíos e instancias reiniciadas.

No define formatos, algoritmos, esquemas ejecutables, mecanismos de almacenamiento, sincronización de relojes ni protocolos.

## 3. Referencias de base

| Referencia | Aplicación |
|---|---|
| BE07-DT-014 | Modelo conceptual aprobado de identidades, correlación, secuenciación y temporalidad. |
| BE07-DT-015 | Diferenciación y relaciones entre eventos, evidencias y evaluaciones. |
| CT-01, MCI-005 a MCI-008 y CT01-P03/P04 | Identidad de mensajes y solicitudes, generación/no reutilización de contexto e idempotencia. |
| CT-02, CT02-P11 y CT02-P16 | Identidad, retransmisión, respuestas progresivas e indisponibilidad. |
| BE07-DT-012 | Responsabilidades conceptuales de persistencia y conservación. |

## 4. Modelo de identidades

Las identidades siguientes corresponden a objetos diferentes y no son intercambiables:

| Objeto | Función de identidad | Regla conceptual |
|---|---|---|
| Componente | Distinguir Backend, adaptador, CORE y Broker. | Identidad técnica diferenciada. |
| Instancia de ejecución | Distinguir ejecuciones sucesivas de un componente. | Un reinicio no debe confundirse con continuidad de la misma instancia. |
| Solicitud | Identificar la solicitud funcional originada por Backend. | Se conserva a través de las etapas relacionadas. |
| Operación contractual | Identificar la operación solicitada. | No se sustituye por la identidad del mensaje. |
| Contexto | Identificar el contexto controlado. | Mantiene identidad propia y no reutilizable. |
| Mensaje | Identificar la unidad de comunicación según el contrato aplicable. | Su semántica depende de si se trata de una transmisión CT-01 o de una respuesta CT-02. |
| Evento | Identificar un acontecimiento registrado por su productor. | Identidad propia y no reutilizada. |
| Evidencia | Identificar un registro probatorio. | Identidad propia, relacionada con eventos y criterios cuando corresponda. |
| Evaluación | Identificar una evaluación realizada por Backend. | No modifica eventos ni evidencias originales. |

## 5. Reglas de identidad y correlación

1. **P004-R01.** Mantener identidades independientes para componente, instancia, solicitud, operación, contexto, mensaje, evento y evidencia.
2. **P004-R02.** No utilizar un identificador como sustituto de otro, aunque ambos pertenezcan al mismo intercambio.
3. **P004-R03.** Cada transmisión tendrá su identidad de mensaje; las retransmisiones de una misma solicitud conservarán las identidades contractuales originales, respetando las reglas particulares de CT-01 y CT-02.
4. **P004-R04.** La correlación permitirá reconstruir las relaciones entre solicitudes, operaciones, contextos, mensajes, eventos y evidencias.
5. **P004-R05.** Cada productor conservará la identidad original de los eventos y evidencias que produce.
6. **P004-R06.** La secuenciación permitirá reconstruir el orden local de acontecimientos de cada componente o instancia.
7. **P004-R07.** No se presumirá un orden global perfecto entre CORE y Broker por la mera comparación de marcas temporales.
8. **P004-R08.** Se diferenciarán temporalmente el acontecimiento, la producción de evidencia, la transmisión o recepción y la evaluación, cuando correspondan.
9. **P004-R09.** Los mensajes duplicados, tardíos o fuera de secuencia conservarán su identidad y trazabilidad originales.
10. **P004-R10.** La reconstrucción histórica distinguirá hechos registrados, relaciones verificadas e inferencias no demostrables.

## 6. Reglas contractuales de mensaje

La identidad del mensaje debe respetar el contrato que la origina. No se generaliza una única política de retransmisión para CT-01 y CT-02.

| Situación | Identidad de mensaje | Identidades relacionadas |
|---|---|---|
| Nueva transmisión CT-01 | Cada transmisión tiene su propio `message_id`. | El reenvío de la misma solicitud conserva `request_id`, `operation_id`, `correlation_id` y `context_id`, según CT01-P04. |
| Retransmisión de una respuesta CT-02 | Se conserva el mismo `message_id` y el mismo contenido contractual. | Se preservan la identidad y correlación originales, según CT02-P16 y CT02-P11. |
| Nueva respuesta progresiva CT-02 | Se utiliza un nuevo `message_id`. | Se mantiene la relación con la operación/contexto correspondiente y se identifica la evolución real que motiva la respuesta. |
| Nueva solicitud funcional | Recibe las identidades que correspondan a una solicitud nueva. | No puede reutilizar un `context_id` para crear un contexto nuevo. |

La retransmisión de un mensaje y el reenvío de una solicitud no son conceptos equivalentes. La regla concreta aplicable se determina por CT-01 o CT-02; no se permite que una especificación genérica contradiga esos contratos.

## 7. Secuenciación

1. Cada componente debe permitir reconstruir el orden local de los acontecimientos que registra.
2. La secuencia local no establece por sí sola un orden global perfecto entre CORE y Broker.
3. Las marcas temporales no demuestran por sí solas causalidad ni precedencia distribuida definitiva.
4. Los elementos duplicados, tardíos o fuera de orden se conservan e identifican sin generar transiciones incorrectas ni repetir efectos.
5. La reconstrucción debe distinguir el orden registrado, las relaciones causales demostrables y las inferencias que no puedan verificarse.
6. Las reglas de secuenciación no autorizan a descartar un evento únicamente por haber llegado después de otro.

## 8. Referencias temporales diferenciadas

Se distinguirán, cuando resulten aplicables:

- momento del acontecimiento o actuación;
- momento de producción/registro de la evidencia o evento;
- momento de transmisión;
- momento de recepción u observación por otro componente;
- momento de evaluación por Backend.

La información temporal de un hecho no se confundirá con la fecha de producción o recepción de su evidencia. La recepción tardía tampoco altera retroactivamente el momento del acontecimiento.

Las referencias temporales deberán permitir acreditar por separado acontecimientos relevantes como recepción y procesamiento por Broker. No se impone que todas estas referencias estén incorporadas en el mensaje lógico de prueba definido por BE07-DT-018.

## 9. Reinicios, duplicados y reconstrucción

1. Los reinicios deben permitir distinguir instancias de ejecución diferentes.
2. Los mensajes duplicados, tardíos o fuera de secuencia conservan su identidad y procedencia originales.
3. La recuperación de comunicación no permite inferir que una operación no ocurrió ni repetir sus efectos.
4. La reconstrucción histórica diferencia hechos registrados, relaciones verificadas e inferencias no demostrables.
5. La vista correlacionada de Backend no reemplaza los registros de origen.
6. La conservación física y la recuperación de estos datos se especifican en BP7-P-007; este documento define únicamente las relaciones conceptuales requeridas.

## 10. Responsabilidades

| Componente | Responsabilidad conceptual |
|---|---|
| Backend | Origina solicitudes, correlaciona información recibida y produce evaluaciones propias. |
| Adaptador | Intermedia el intercambio y preserva identidad, correlación y significado contractual. |
| ORION CORE | Conserva la identidad y procedencia de sus solicitudes, eventos y respuestas. |
| Message Broker | Conserva la identidad y procedencia de los eventos y evidencias que produce, incluidos los registros de recepción/procesamiento que correspondan. |

Ningún intermediario puede atribuirse la producción de evidencia originada por otro componente ni sustituir su fuente.

## 11. Criterios de aceptación documental

- Las identidades de objetos distintos están diferenciadas.
- Las relaciones de correlación permiten reconstruir el recorrido contractual.
- Las reglas de retransmisión respetan las diferencias entre CT-01 y CT-02.
- La secuenciación local no se presenta como orden global perfecto.
- Los momentos de acontecimiento, producción, transmisión, recepción y evaluación no se confunden.
- Reinicios, duplicados y mensajes tardíos no destruyen la trazabilidad ni repiten efectos.
- La reconstrucción separa hechos, relaciones verificadas e inferencias.

## 12. Transferencias y límites

| Pendiente/documento | Transferencia |
|---|---|
| BP7-P-005 | Reglas temporales de autorización, renovación, vencimiento, timeouts y supervisión. |
| BP7-P-007 / DT-BE-06 | Persistencia física, conservación, integridad, retención y reconstrucción desde registros conservados. |
| BP7-P-009 / DT-BE-07 | Casos de prueba reproducibles y verificación de correlación, secuenciación y tratamiento de duplicados/tardíos. |
| DT-BE-03 | Contratos ejecutables, nombres/tipos/formatos de identificadores, esquemas y mecanismos de correlación. |
| CT01-T02/T04 y tareas técnicas CT-02 relacionadas | Algoritmos de generación, representación e idempotencia conforme a los contratos. |

No se fijan aquí UUID, formatos de timestamps, algoritmos, transporte, protocolo, sincronización de relojes ni almacenamiento.

## 13. Fuera de alcance

Este documento no selecciona tecnologías, formatos, algoritmos de generación, protocolos, endpoints, mecanismos de persistencia ni parámetros cuantitativos. Tampoco acredita implementación, integración ni pruebas ejecutadas.

## 14. Estado

**BE07-DT-019 v0.1: APROBADO — DISEÑO TÉCNICO CONCEPTUAL.** Formaliza las reglas aprobadas para BP7-P-004. La aprobación del contenido de las reglas no sustituye la validación de consistencia del artefacto. La definición técnica ejecutable y la implementación permanecen transferidas a los documentos responsables.


## Actualización de control documental — v0.2

Esta actualización registra la aprobación expresa del contenido sustantivo de la versión 0.1, sin alterar sus reglas, criterios, matrices ni límites técnicos. La versión 0.2 reemplaza a la anterior como versión vigente del artefacto; la versión previa se conserva como antecedente histórico. La aprobación es documental y no acredita implementación, integración ni ejecución de pruebas.

**Estado vigente:** APROBADO — DISEÑO TÉCNICO CONCEPTUAL.
