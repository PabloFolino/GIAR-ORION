# BE07-DT-024 — Seguridad técnica y mecanismos del contexto controlado

**Proyecto:** GIAR-ORION  
**Documento de origen:** BE-PEND-007 — Supervisión Runtime y Contrato de Salud Funcional de ORION CORE y Message Broker  
**Versión:** 0.1  
**Fecha de aprobación:** 29/11/2026  
**Estado:** APROBADO — DISEÑO TÉCNICO CONCEPTUAL Y TRANSFERENCIA DE ESPECIFICACIÓN

## Control documental

| Campo | Valor |
|---|---|
| Identificador | BE07-DT-024 |
| Título | Seguridad técnica y mecanismos del contexto controlado |
| Versión | 0.1 |
| Documento rector | BE-PEND-007 |
| Ámbitos | BP7-P-010 — especificación técnica de seguridad; BP7-P-011 — mecanismos de implementación del contexto controlado |
| Naturaleza | Documento técnico complementario de formalización y transferencia |
| Estado | Aprobado expresamente por el usuario; pendiente de incorporación acumulativa al documento rector |
| Referencias principales | BE07-DT-001 a BE07-DT-011; BE07-DEC-022/023/024; DT-BE-06; DES-M20 |

## Historial de versiones

| Versión | Fecha | Descripción | Estado |
|---|---|---|---|
| 0.1 | 29/11/2026 | Formaliza las ocho reglas P010-R01 a P010-R08 y las diez reglas P011-R01 a P011-R10 aprobadas para seguridad técnica y mecanismos del contexto controlado. Delimita responsabilidades, exclusiones y transferencias técnicas. | APROBADO |

## 1. Propósito

Formalizar el alcance documental aprobado para BP7-P-010 y BP7-P-011, preservar los requisitos conceptuales ya aprobados y establecer con precisión qué aspectos deben desarrollarse en los documentos técnicos responsables.

Este documento no selecciona protocolos, algoritmos criptográficos, tecnologías, formatos, interfaces, parámetros ni mecanismos ejecutables. Tampoco acredita implementación, integración ni ejecución satisfactoria de pruebas.

## 2. Alcance

El documento comprende dos ámbitos diferenciados:

- **P010 — Seguridad técnica:** identidad técnica, autenticación mutua, autorización técnica, integridad y autenticidad de intercambios, protección contra repetición, ciclo de vida de credenciales y recuperación de confianza.
- **P011 — Contexto controlado:** identidad del contexto, responsabilidades de CORE y Broker, asociación entre recepción y contexto, aislamiento, enrutamiento, concurrencia, interrupción, persistencia y cierre verificable.

La aprobación de este documento formaliza reglas y transferencias dentro del diseño documental de BE-PEND-007. No reemplaza los documentos técnicos responsables.

## 3. Autoridad documental y referencias

| Referencia | Alcance utilizado |
|---|---|
| BE07-DT-011 | Catorce criterios aprobados de seguridad de contratos, autenticación, autorización técnica e integridad de intercambios. |
| BE07-DEC-022 | Requisitos funcionales de aislamiento de CP-01, CP-02 y CP-03. |
| BE07-DEC-023 | Ciclo funcional del contexto controlado y requisitos RC-01 a RC-20. |
| BE07-DEC-024 | Distribución de responsabilidades funcionales sobre el contexto controlado. |
| BE07-DT-001 a BE07-DT-008 | Modelo técnico conceptual de aislamiento, identidad, estados, transiciones, autorización temporal, protección de recepción y ciclo de vida. |
| BE07-DT-002 | Identidad y autoridad del contexto controlado. ORION CORE genera la identidad del contexto y coordina su ciclo de vida; Message Broker verifica la legitimidad de la solicitud, registra el contexto y aplica/verifica las restricciones de aislamiento. |
| BE07-DT-004 | Autoridades sobre las transiciones de los estados internos del contexto. |
| BE07-DT-007/008 | Protección de recepción, garantía de aislamiento, establecimiento, mantenimiento y liberación del contexto. |
| DT-BE-06 | Documento responsable de la especificación técnica de seguridad dentro del ámbito Backend. |
| DES-M20 | Arquitectura técnica de ORION CORE y Message Broker; debe respetarse su frontera de integración vigente. |

En caso de diferencia, prevalecen las decisiones aprobadas de mayor autoridad y alcance. Este documento no reinterpreta ni modifica las referencias.

## 4. BP7-P-010 — Especificación técnica de seguridad

### 4.1 Línea base aprobada

BE07-DT-011 aprobó catorce criterios. Se mantienen íntegros: identidades técnicas independientes de ORION CORE y Message Broker; autenticación mutua previa a la aceptación de operaciones contractuales; autorización técnica por identidad, operación y contexto; separación de atribuciones funcionales; protección contra suplantación, repetición y reutilización indebida; integridad y autenticidad de intercambios y evidencias; ciclo de vida verificable de credenciales; revocación y evaluación de contextos afectados ante compromiso; rechazo o interrupción cuando no puedan garantizarse condiciones de seguridad; y recuperación de confianza con reconciliación de registros, sin reactivar contextos invalidados.

La autorización funcional de CORE permanece diferenciada de la autenticación y autorización técnica. La identidad técnica de los componentes es distinta de la identidad del contexto. La autenticidad de una evidencia no demuestra necesariamente su validez funcional.

### 4.2 Reglas aprobadas

| ID | Regla |
|---|---|
| P010-R01 | La seguridad de los intercambios CORE–Broker debe respetar los catorce criterios aprobados en BE07-DT-011, sin reducir ni reinterpretar su alcance. |
| P010-R02 | La identidad técnica de cada componente debe mantenerse independiente tanto de la identidad técnica del otro componente como de la identidad del contexto controlado. |
| P010-R03 | La autenticación mutua debe preceder a la aceptación de operaciones contractuales protegidas. |
| P010-R04 | La autorización técnica debe verificar la identidad, la operación solicitada y el contexto correspondiente. |
| P010-R05 | La autorización funcional de ORION CORE y la autorización técnica de los intercambios deben permanecer diferenciadas; ninguna sustituye a la otra. |
| P010-R06 | La suplantación, la pérdida de confianza o la imposibilidad de verificar autenticidad e integridad deben dar lugar al rechazo o a la interrupción cuando no puedan garantizarse las condiciones de seguridad requeridas. |
| P010-R07 | El compromiso de credenciales debe contemplar su revocación y la evaluación de los contextos afectados; la revocación no autoriza la reactivación automática de contextos invalidados. |
| P010-R08 | La recuperación debe restablecer la confianza y reconciliar los registros antes de reanudar operaciones protegidas, sin reactivar contextos invalidados. |

### 4.3 Especificación técnica transferida

| Aspecto pendiente | Documento responsable | Límite de este documento |
|---|---|---|
| Protocolos y mecanismos de autenticación | DT-BE-06 y diseño de seguridad de ORION CORE, según responsabilidad | No selecciona protocolos ni modalidades. |
| Mecanismos criptográficos y algoritmos | DT-BE-06 y diseño de seguridad de ORION CORE, según responsabilidad | No selecciona algoritmos, suites ni parámetros. |
| Certificados, tokens e infraestructura de credenciales | Documentos técnicos de seguridad responsables | No define formatos, proveedores ni infraestructura. |
| Almacenamiento, distribución, protección, rotación, vigencia y revocación técnica de credenciales | DT-BE-06 y diseño de seguridad de ORION CORE, según responsabilidad | No fija estructuras, procedimientos ni parámetros cuantitativos. |
| Endpoints, transporte, formatos e interfaces ejecutables | Documentos técnicos de integración responsables | No define interfaces ni canales nuevos. |
| Implementación, integración y pruebas de seguridad | Documentos de implementación y DT-BE-07, según alcance | No declara pruebas ejecutadas ni resultados PASS. |

## 5. BP7-P-011 — Mecanismos de implementación del contexto controlado

### 5.1 Línea base aprobada

BE07-DEC-022/023/024 y BE07-DT-001 a BE07-DT-008 establecen los requisitos funcionales y el modelo técnico conceptual. El aislamiento es lógico y está administrado por el Message Broker existente. No se introduce una instancia separada ni un entorno de ejecución independiente como requisito inicial. La solución debe ser compatible con DES-M20.

La identidad del contexto es distinta de la identidad técnica de CORE y Broker y del mensaje de prueba. Conforme a BE07-DT-002, ORION CORE genera la identidad del contexto y coordina su ciclo de vida; Message Broker verifica la legitimidad de la solicitud, registra el contexto, aplica y verifica las restricciones de aislamiento y produce las evidencias técnicas correspondientes. Las autoridades sobre transiciones se rigen por BE07-DT-004.

Backend solicita la comprobación, conserva las evidencias y las evalúa. El adaptador intermedia y preserva su significado, sin asumir la creación del contexto ni la garantía técnica del aislamiento.

### 5.2 Reglas aprobadas

| ID | Regla |
|---|---|
| P011-R01 | El contexto controlado debe tener identidad propia, independiente del mensaje de prueba y de las identidades técnicas de ORION CORE y Message Broker. |
| P011-R02 | ORION CORE genera la identidad del contexto y coordina su establecimiento, autorización y ciclo de vida, conforme a las autoridades aprobadas. |
| P011-R03 | Message Broker verifica la legitimidad de la solicitud, registra el contexto y es responsable de aplicar y verificar las restricciones de aislamiento. |
| P011-R04 | Toda recepción destinada a una comprobación controlada debe quedar asociada inequívocamente al contexto correspondiente. |
| P011-R05 | La identidad del contexto, la legitimidad de la solicitud, la autorización temporal vigente y las condiciones de aislamiento deben verificarse antes de interpretar o procesar el mensaje, conforme a BE07-DT-005/006/007. |
| P011-R06 | Las restricciones de aislamiento deben mantenerse durante todo el ciclo de ejecución y no depender de la estructura, validez o contenido del mensaje de prueba. |
| P011-R07 | La concurrencia de contextos no puede compartir, debilitar ni transferir indebidamente sus identidades, autorizaciones o restricciones de aislamiento. |
| P011-R08 | La imposibilidad de confirmar o mantener el aislamiento debe impedir el procesamiento o provocar su interrupción segura, preservando las evidencias disponibles y la trazabilidad. |
| P011-R09 | La finalización, liberación y cierre deben conservar las responsabilidades diferenciadas y producir evidencia verificable, de acuerdo con BE07-DT-004/008 y las decisiones funcionales aprobadas. |
| P011-R10 | Los contextos cerrados o invalidados no pueden reutilizarse ni reactivarse automáticamente después de fallos, reinicios o procesos de recuperación. |

### 5.3 Especificación técnica transferida

| Aspecto pendiente | Documento responsable | Límite de este documento |
|---|---|---|
| Mecanismo de creación y registro del contexto | DES-M20 y arquitectura técnica de ORION CORE/Broker | No define estructuras ni algoritmos. |
| Asociación técnica entre recepción y contexto | DES-M20 y especificación técnica del Broker | No define campos, claves ni formatos. |
| Frontera técnica de aislamiento | DES-M20 y especificación técnica del Broker | No selecciona mecanismos internos. |
| Restricciones concretas de enrutamiento y concurrencia | DES-M20 y arquitectura técnica del Broker | No define topologías, colas, locks ni políticas ejecutables. |
| Bloqueo e interrupción segura | DES-M20 y especificación técnica del Broker | No define procedimientos ni primitivas concretas. |
| Persistencia, recuperación y verificación técnica del cierre | Documentos técnicos responsables, coordinados con DES-M20 | No selecciona tecnología ni política física de almacenamiento. |
| Interfaces, parámetros e implementación | Documentos técnicos responsables | No crea interfaces ni parámetros nuevos. |
| Integración y pruebas | Documentos técnicos responsables y DT-BE-07 | No acredita ejecución ni resultados PASS. |

## 6. Delimitación entre P010 y P011

| Aspecto | P010 — Seguridad técnica | P011 — Contexto controlado |
|---|---|---|
| Identidad técnica de CORE y Broker | Sí | No la define |
| Autenticación mutua | Sí | No la define |
| Autorización técnica | Sí | No la define |
| Integridad y autenticidad de intercambios | Sí | No la define |
| Gestión y revocación de credenciales | Sí | No la define |
| Identidad y ciclo de vida del contexto | No los define | Sí |
| Asociación recepción-contexto | No | Sí |
| Frontera y restricciones de aislamiento | No | Sí |
| Enrutamiento y concurrencia de contextos | No | Sí |
| Rechazo/interrupción ante pérdida de seguridad | Condición de seguridad | Consecuencia sobre recepción y ejecución aisladas |
| Recuperación de confianza | Sí | Respeta la invalidez y no reactivación del contexto |

La separación no impide que las condiciones de seguridad sean precondiciones del funcionamiento del contexto controlado. Evita duplicar la autoridad sobre cada mecanismo.

## 7. Responsabilidades

| Componente/documento | Responsabilidad dentro del alcance |
|---|---|
| Backend | Solicita las comprobaciones, conserva las evidencias recibidas y evalúa sus resultados. |
| Adaptador Backend–ORION | Intermedia y preserva identidad, correlación y significado; no crea el contexto ni garantiza técnicamente el aislamiento. |
| ORION CORE | Mantiene su identidad técnica; genera la identidad del contexto y coordina su ciclo de vida y las autorizaciones funcionales correspondientes. |
| Message Broker | Mantiene su identidad técnica; verifica la legitimidad de la solicitud, registra el contexto, aplica y verifica el aislamiento y produce las evidencias técnicas bajo su responsabilidad. |
| DT-BE-06 | Especifica los mecanismos técnicos de seguridad correspondientes al ámbito Backend. |
| DES-M20 | Define la arquitectura técnica de ORION CORE y Message Broker dentro de su alcance vigente. |
| DT-BE-07 | Recibe los aspectos de pruebas contractuales, técnicas y de integración correspondientes al Backend. |

Las autoridades sobre transiciones del contexto se mantienen según BE07-DT-004. Esta tabla no las reemplaza ni introduce nuevas autoridades.

## 8. Restricciones y exclusiones

Quedan expresamente fuera de alcance:

- seleccionar protocolos de autenticación o transporte;
- seleccionar algoritmos criptográficos, certificados, tokens o proveedores;
- fijar parámetros de vigencia, rotación, tolerancia o sincronización;
- definir formatos, endpoints, campos, estructuras físicas o interfaces ejecutables;
- elegir tecnologías de almacenamiento, mecanismos de concurrencia o primitivas de bloqueo;
- crear un segundo Message Broker, una instancia separada obligatoria o un canal alternativo Backend–Broker;
- modificar DES-M20 v0.8, DT-BE-06, BE-PEND-005, BE-PEND-006 u otros documentos rectores;
- declarar implementación, integración o pruebas satisfactorias.

Cualquier modificación de esos documentos deberá tramitarse en su propio ámbito y proceso de aprobación. Este documento no autoriza cambios por referencia.

## 9. Criterios de aceptación documental

Se considera satisfecho el alcance documental de P010 y P011 cuando:

1. se preservan los catorce criterios aprobados en BE07-DT-011;
2. se formalizan las ocho reglas P010-R01 a P010-R08;
3. se preservan las decisiones funcionales BE07-DEC-022/023/024 y el modelo conceptual BE07-DT-001 a BE07-DT-008;
4. se formalizan las diez reglas P011-R01 a P011-R10 sin modificar autoridades ni transiciones aprobadas;
5. quedan diferenciadas la identidad técnica de los componentes y la identidad del contexto;
6. quedan delimitadas las responsabilidades de Backend, adaptador, ORION CORE y Message Broker;
7. se identifican los aspectos técnicos transferidos a DT-BE-06, DES-M20 y documentos técnicos responsables;
8. no se seleccionan mecanismos, protocolos, algoritmos, formatos, interfaces ni parámetros no aprobados;
9. se mantiene la arquitectura existente, sin canal alternativo Backend–Broker;
10. se distingue expresamente la resolución documental de la implementación, integración y validación mediante pruebas.

## 10. Estado de BP7-P-010 y BP7-P-011

**BP7-P-010: RESUELTO EN DISEÑO DOCUMENTAL.**  
**BP7-P-011: RESUELTO EN DISEÑO DOCUMENTAL.**

Los alcances documentales quedan formalizados mediante las reglas aprobadas, la delimitación de responsabilidades, las exclusiones y las transferencias técnicas de este documento. La especificación concreta, implementación, integración y pruebas permanecen pendientes en los documentos responsables.

La aprobación de BE07-DT-024 no acredita que los mecanismos de seguridad o aislamiento estén implementados ni que hayan superado pruebas funcionales o técnicas. La incorporación acumulativa al documento rector BE-PEND-007 y al documento maestro DT-BE se realizará en la etapa de consolidación final.
