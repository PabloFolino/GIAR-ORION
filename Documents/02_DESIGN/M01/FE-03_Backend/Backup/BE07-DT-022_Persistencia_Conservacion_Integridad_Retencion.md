# BE07-DT-022 — Persistencia, conservación, integridad y retención

**Proyecto:** GIAR-ORION  
**Documento de origen:** BE-PEND-007 — Supervisión Runtime y Contrato de Salud Funcional de ORION CORE y Message Broker  
**Versión:** 0.1  
**Estado:** APROBADO — DISEÑO TÉCNICO CONCEPTUAL  
**Fecha de aprobación:** 29/11/2026

## Control documental

| Campo | Valor |
|---|---|
| Identificador | BE07-DT-022 |
| Título | Persistencia, conservación, integridad y retención |
| Versión | 0.1 |
| Documento rector | BE-PEND-007 |
| Ámbito | BP7-P-007 — persistencia, conservación, integridad y retención |
| Naturaleza | Diseño técnico conceptual complementario |
| Estado | Aprobado por decisión del usuario; pendiente de incorporación acumulativa al documento rector |
| Referencias principales | BE07-DT-010/012/014/015/016; CT02-P06/P15/P24/P25–P31; DT-BE-06/07; arquitectura ORION |

## Historial de versiones

| Versión | Descripción | Estado |
|---|---|---|
| 0.1 | Formaliza las quince reglas conceptuales aprobadas para BP7-P-007 y sus límites y transferencias técnicas. | APROBADO |

## 1. Propósito

Formalizar qué información debe conservarse, qué componente es responsable, qué relaciones históricas deben mantenerse y qué garantías conceptuales deben ofrecer los mecanismos de persistencia, integridad, recuperación, auditoría y retención. Complementa BE07-DT-012 y DT-015 y respeta CT02-P15 y los criterios de tratamiento de evidencias de CT-02.

## 2. Alcance

Incluye registros, eventos, evidencias, resultados, evaluaciones, referencias, modificaciones, reconciliaciones, recuperación histórica, reejecución, retención y eliminación controlada.

No selecciona tecnología de almacenamiento, estructuras físicas, algoritmos criptográficos, mecanismos concretos de backup/restauración, plazos cuantitativos de retención ni procedimientos ejecutables de eliminación.

## 3. Referencias y autoridad documental

| Referencia | Alcance utilizado |
|---|---|
| BE07-DT-012 | Dieciséis criterios aprobados de persistencia, responsabilidades, conservación, integridad y recuperación. |
| BE07-DT-015 | Diferenciación y relaciones entre eventos, evidencias, evaluaciones y referencias; conservación histórica. |
| BE07-DT-010 | Autoridades independientes, reconciliación y recuperación después de fallos. |
| BE07-DT-014 | Identidad, correlación, secuenciación y temporalidad de registros. |
| BE07-DT-016 | Errores de persistencia/recuperación y separación de resultados y evaluaciones. |
| CT02-P15 | Pérdida, corrupción e inconsistencia de registros y evidencias. |
| CT02-P25–P31 | Correspondencia, contradicción, admisibilidad, parcialidad, rectificación, retirada, sustitución y propagación del impacto de evidencias. |
| DT-BE-06 | Especificación técnica de persistencia, seguridad, integridad, auditoría y recuperación del Backend. |
| DT-BE-07 | Pruebas contractuales, técnicas y de integración. |

## 4. Modelo conceptual de información conservada

Se mantienen diferenciados, como mínimo, los siguientes objetos:

| Objeto | Contenido/función conceptual | Autoridad primaria |
|---|---|---|
| Registro histórico | Constancia de acontecimientos y transiciones dentro del ámbito del componente. | Componente productor. |
| Mensaje contractual | Intercambio y contenido transmitido por una operación contractual. | Productor contractual correspondiente. |
| Evento | Acontecimiento identificado, con productor y contexto temporal. | Componente que lo produce. |
| Evidencia | Información que respalda una condición o criterio comprobable. | Componente que la produce. |
| Evaluación | Resultado derivado de criterios aplicados a evidencias disponibles. | Componente evaluador; Backend para evaluación funcional del ámbito de supervisión. |
| Referencia | Relación identificable con otro objeto, incluso cuando su contenido no esté disponible. | Componente que registra la relación. |
| Modificación/rectificación | Nuevo registro que documenta cambio, retirada, sustitución o corrección sin borrar el antecedente. | Componente autorizado para producirla. |

La recepción de un evento no implica recepción de su evidencia; la recepción de una evidencia no implica que exista una evaluación. La evaluación no modifica los eventos ni evidencias originales.

## 5. Responsabilidades de conservación

| Componente | Responsabilidad aprobada |
|---|---|
| Message Broker | Conserva el registro operativo y las evidencias técnicas de su actuación, incluidos contexto, autorizaciones, eventos y resultados dentro de su autoridad. |
| ORION CORE | Conserva decisiones de coordinación, autorización, solicitudes, respuestas recibidas, correlaciones y evaluaciones de su ámbito. |
| Backend | Conserva evidencias recibidas y resultados de evaluación funcional, manteniendo referencias a los elementos utilizados. |
| Adaptador Backend–ORION | Preserva la información transmitida durante la intermediación; no es repositorio canónico de evidencias. |

Cada componente conserva y verifica la información correspondiente a su propia actuación. La correlación entre repositorios no transfiere autoridad ni convierte un componente en custodio canónico de los registros de otro.

## 6. Reglas aprobadas de BP7-P-007

| ID | Regla aprobada |
|---|---|
| P007-R01 | Cada componente conservará los registros y evidencias correspondientes a su propia autoridad y responsabilidad. |
| P007-R02 | Se mantendrán repositorios y responsabilidades diferenciadas para Broker, CORE y Backend. |
| P007-R03 | El adaptador preservará la información transmitida, pero no será considerado repositorio canónico. |
| P007-R04 | Los registros de solicitudes, operaciones, contextos, autorizaciones, eventos, evidencias y evaluaciones mantendrán identidades y relaciones diferenciadas. |
| P007-R05 | Los registros originales serán acumulativos e inmutables durante su período de conservación. |
| P007-R06 | Las rectificaciones, retiradas, sustituciones, reconciliaciones y reevaluaciones producirán registros adicionales, sin sobrescribir antecedentes. |
| P007-R07 | La integridad y procedencia de los registros y evidencias deberán poder verificarse. |
| P007-R08 | La recuperación posterior a reinicios deberá distinguir información recuperada, información incompleta, información dañada y elementos no recuperables. |
| P007-R09 | La recuperación histórica no restablecerá por sí misma autorizaciones, aislamiento, habilitación ni condiciones operativas anteriores. |
| P007-R10 | La conservación de evidencias será independiente del cierre operativo y de la liberación de recursos del contexto. |
| P007-R11 | La retención y eliminación deberán respetar las responsabilidades, la trazabilidad y la necesidad de reconstruir evaluaciones históricas. |
| P007-R12 | La eliminación de información deberá ser controlada, verificable y compatible con las obligaciones de conservación aplicables. |
| P007-R13 | Las copias de seguridad y los mecanismos de recuperación deberán permitir detectar pérdidas, corrupción e inconsistencias. |
| P007-R14 | La auditoría deberá permitir reconstruir quién produjo, modificó, rectificó, retiró o utilizó información, sin alterar los registros originales. |
| P007-R15 | La reconstrucción histórica deberá distinguirse de la reejecución de una operación o evaluación. |

## 7. Integridad, procedencia y admisibilidad

1. Los registros y evidencias deberán permitir verificar su integridad y procedencia conforme a mecanismos que se definirán técnicamente.
2. La información incompleta o dañada no se considerará evidencia íntegra.
3. La evidencia cuya integridad o autenticidad no pueda verificarse no será fundamento suficiente para reconocer un resultado que dependa de ella.
4. La referencia a una evidencia no recuperable se conservará, junto con la constancia de que no pudo verificarse; no se sustituirá por una afirmación de cumplimiento.
5. Las evidencias contradictorias se conservarán junto con la discrepancia detectada. No se sobrescribirán ni descartarán registros originales para producir una reconstrucción artificialmente coherente.
6. La admisibilidad y suficiencia de las evidencias se determinarán de acuerdo con CT02-P25 a P31 y las responsabilidades del componente evaluador.
7. La pérdida de un registro no demuestra que la operación no haya ocurrido; un registro parcial tampoco demuestra que se haya completado satisfactoriamente.

## 8. Modificaciones, rectificaciones y evaluaciones históricas

Las rectificaciones, retiradas, sustituciones, reconciliaciones y nuevas evaluaciones se registrarán como elementos adicionales vinculados con sus antecedentes. Se conservará la relación entre la evidencia original, la modificación y las evaluaciones que dependan de ella.

La modificación de una evidencia podrá afectar evaluaciones dependientes conforme a CT02-P30 y CT02-P31. Esa propagación no autoriza a borrar ni alterar el contenido histórico de evaluaciones anteriores: deberá quedar identificada la evaluación original y la nueva evaluación, junto con su fundamento y la información utilizada.

Los registros de modificaciones deberán permitir determinar, en la medida verificable, quién produjo la modificación, qué objeto afectó, cuándo quedó registrada y qué evaluaciones o relaciones fueron afectadas. Los campos y mecanismos concretos se definirán técnicamente.

## 9. Recuperación, reinicios y reconciliación

La recuperación deberá distinguir al menos:

- información recuperada y verificable;
- información recuperada parcialmente;
- información dañada o con integridad no verificable;
- referencias cuyo contenido no puede recuperarse;
- información contradictoria o no reconciliada.

Cuando la información no permita reconstruir de manera confiable una operación, la situación permanecerá no reconciliada o no concluyente. No se completarán datos faltantes mediante inferencias presentadas como hechos.

La recuperación documental no restablecerá autorizaciones temporales, aislamiento, habilitación ni condiciones operativas previas al fallo. Si el contexto alcanzó `CERRADO`, conservará su carácter terminal: la recuperación no lo reabre ni permite reutilizarlo.

## 10. Reconstrucción histórica y reejecución

### 10.1. Reconstrucción histórica

La reconstrucción histórica permite determinar, a partir de los registros y evidencias conservados y verificables:

- qué información conocía CORE en un momento determinado;
- qué evidencias estaban disponibles y cuáles fueron utilizadas;
- qué criterios se aplicaron;
- qué resultado se produjo;
- cuál fue el fundamento registrado de ese resultado.

La reconstrucción histórica no requiere volver a ejecutar la operación o evaluación. Su calidad depende de la integridad, procedencia y cobertura de los registros conservados. Si faltan datos, la reconstrucción deberá explicitar la limitación y no completarlos por inferencia.

### 10.2. Reejecución

La reejecución consiste en ejecutar nuevamente una operación o evaluación con la información, configuración y condiciones disponibles en el momento de esa nueva ejecución. Es posible que sean diferentes de las originales y que el resultado también difiera.

La reejecución no reemplaza el resultado histórico ni demuestra por sí sola qué ocurrió en la ejecución original.

### 10.3. Regla de separación

Toda reconstrucción y toda reejecución deberán identificarse como actividades distintas. Un resultado nuevo no sobrescribe ni invalida automáticamente el resultado histórico; cualquier relación o impacto deberá registrarse y evaluarse conforme a las reglas aplicables.

## 11. Cierre operativo, conservación y retención

El cierre operativo del contexto, el cierre de coordinación y el cierre de evaluación son procesos diferenciados. La liberación de recursos operativos no implica eliminación de registros históricos ni evidencias.

La política de retención deberá considerar la responsabilidad del productor, la trazabilidad, la reconstrucción de evaluaciones y las obligaciones de conservación aplicables. La eliminación solo podrá realizarse de manera controlada y verificable, una vez satisfechas las condiciones de conservación que correspondan.

Este documento no determina períodos cuantitativos de retención, plazos legales, ciclos de vida físicos ni reglas concretas de borrado. Esas definiciones deberán resolverse en las especificaciones técnicas y normativas responsables.

## 12. Copias de seguridad, recuperación y auditoría

El diseño técnico posterior deberá especificar mecanismos de copia de seguridad y recuperación que permitan detectar pérdidas, corrupción e inconsistencias. También deberá definir cómo se verifica la integridad de la información recuperada y cómo se registra una restauración, reparación o reconciliación.

La auditoría deberá permitir reconstruir quién produjo, modificó, rectificó, retiró o utilizó información, sin alterar los registros originales. La auditoría no se convertirá en un canal alternativo de ejecución ni transferirá autoridad sobre los objetos registrados.

No se seleccionan aquí productos, tecnologías, frecuencias de backup, algoritmos criptográficos ni procedimientos concretos de restauración.

## 13. Límites y transferencias técnicas

| Tema pendiente de especificación concreta | Documento responsable |
|---|---|
| Tecnología y estructuras físicas de persistencia del Backend; políticas de conservación propias del Backend | DT-BE-06 |
| Integridad, autenticidad, protección, auditoría, backups, recuperación y eliminación controlada del Backend | DT-BE-06 |
| Persistencia, recuperación y auditoría propias de CORE y Broker | Arquitectura técnica ORION y documentos de diseño responsables |
| Esquemas, referencias, metadatos y contratos de intercambio necesarios para transportar registros/evidencias | DT-BE-03 / contratos correspondientes |
| Casos de prueba de pérdida, corrupción, recuperación, contradicción, retención, reconstrucción y reejecución | DT-BE-07 y planes de prueba ORION |
| Códigos de error y comunicación de fallos de persistencia/recuperación | BE07-DT-021 y DT-BE-03/06 |

Este documento no absorbe P006 ni P009. Tampoco define tecnología de almacenamiento o modifica CT-02.

## 14. Criterios de aceptación documental

Se considera satisfecho el alcance documental de P007 cuando:

1. están identificadas las responsabilidades de conservación de Broker, CORE, Backend y adaptador;
2. permanecen diferenciados registros, mensajes, eventos, evidencias, evaluaciones y referencias;
3. se establece conservación acumulativa de originales y modificaciones sin sobrescritura histórica;
4. se establecen garantías conceptuales de integridad, procedencia y tratamiento de información incompleta, dañada o contradictoria;
5. la recuperación no restablece condiciones operativas previas ni reabre contextos cerrados;
6. se diferencia reconstrucción histórica de reejecución;
7. se separan cierre operativo, liberación de recursos y conservación histórica;
8. se transfieren las definiciones técnicas a DT-BE-03/06/07 y a la arquitectura ORION responsable.

La aprobación documental no acredita implementación, integración ni ejecución satisfactoria de pruebas.

## 15. Estado

**BP7-P-007: RESUELTO EN DISEÑO DOCUMENTAL.**

El alcance conceptual de persistencia, conservación, integridad y retención queda formalizado mediante las quince reglas P007-R01 a P007-R15, en compatibilidad con BE07-DT-012/015 y CT02-P15/P25–P31. Permanecen pendientes las definiciones técnicas ejecutables, los valores cuantitativos, la selección tecnológica y las pruebas, transferidas a los documentos responsables.

La resolución no selecciona tecnología de almacenamiento, estructuras físicas, algoritmos criptográficos, frecuencias de backup, plazos cuantitativos de retención ni procedimientos ejecutables de eliminación.
