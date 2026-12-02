# BE07-DT-018 — Formalización técnica conceptual de la comprobación funcional mínima del Message Broker

**Proyecto:** GIAR-ORION  
**Documento de origen:** BE-PEND-007 — Supervisión Runtime y Contrato de Salud Funcional de ORION CORE y Message Broker  
**Versión:** 0.3  
**Estado:** APROBADO — DISEÑO TÉCNICO CONCEPTUAL — incorpora los ajustes de evidencia, temporalidad y delimitación de transferencias aprobados para consolidar BP7-P-003  
**Fecha de elaboración:** 29/11/2026

---

## Control documental

| Campo | Valor |
|---|---|
| Identificador | BE07-DT-018 |
| Título | Formalización técnica conceptual de la comprobación funcional mínima del Message Broker |
| Versión | 0.3 |
| Documento rector | BE-PEND-007 |
| Ámbito | Comprobación funcional mínima del Message Broker |
| Naturaleza | Diseño técnico conceptual |
| Estado | APROBADO — DISEÑO TÉCNICO CONCEPTUAL |
| Dependencias principales | BE07-DEC-019 a BE07-DEC-024; BE07-DT-001 a BE07-DT-016 |
| Pendientes relacionados | BP7-P-003; BP7-P-004; BP7-P-007; BP7-P-009; BP7-P-011 |

## Historial de versiones

| Versión | Descripción | Estado |
|---|---|---|
| 0.3 | La versión 0.3 registra la aprobación expresa de BE07-DT-018 v0.2 y conserva su contenido técnico conceptual, criterios, secuencia, CP-01/02/03 y transferencias sin cambios sustantivos. | APROBADO — DISEÑO TÉCNICO CONCEPTUAL |
| 0.1 | Primera consolidación del diseño técnico conceptual de la comprobación funcional mínima del Message Broker. | Antecedente |
| 0.2 | Incorpora evidencia explícita de aislamiento y cierre, diferenciación temporal de recepción y procesamiento, y delimitación de transferencias entre pendientes. | Actualizada para aprobación documental |

## 1. Propósito

Este documento consolida el diseño técnico conceptual de la comprobación funcional mínima del Message Broker de GIAR-ORION. Define la organización lógica del mensaje de prueba, la secuencia funcional de validación y procesamiento, los resultados observables, el contenido conceptual de la evidencia, las relaciones de trazabilidad y los límites de responsabilidad de los componentes participantes.

El documento desarrolla y organiza decisiones ya aprobadas en BE-PEND-007. No introduce por sí mismo una implementación ni reemplaza los contratos, responsabilidades o mecanismos definidos en DES-M20 y en los documentos rectores del Backend.

## 2. Alcance

### 2.1 Incluido

- Organización lógica del mensaje de prueba en tres bloques.
- Reglas funcionales RV-01 a RV-09.
- Casos de prueba CP-01, CP-02 y CP-03.
- Secuencia funcional de recepción, identificación, validación, procesamiento y producción de evidencia.
- Semántica del resultado observado por el Broker.
- Contenido funcional de la evidencia y tratamiento de evidencia incompleta, contradictoria o no verificable.
- Relaciones de trazabilidad entre solicitud, contexto, mensaje, eventos, evidencias, respuesta y evaluación.
- Responsabilidades funcionales de Backend, adaptador, ORION CORE y Message Broker.
- Delimitación de los aspectos que deben especificarse o implementarse en documentos y pendientes relacionados.

### 2.2 Fuera de alcance

Este documento no define:

- Esquema JSON, nombres o tipos de campos, obligatoriedad técnica ni payload ejecutable.
- Endpoints, operaciones ejecutables, protocolo, transporte, colas o topología.
- Algoritmos de generación de identificadores, formatos de correlación, secuenciación o timestamps.
- Catálogo técnico de errores, `reason_codes` ni estructuras ejecutables de respuesta.
- Mecanismos internos concretos de aislamiento, asociación recepción-contexto, enrutamiento, concurrencia, bloqueo o interrupción.
- Tecnología, estructura física, retención o recuperación de persistencia.
- Parámetros temporales cuantitativos.
- Evidencia de implementación, integración o ejecución satisfactoria de pruebas.

La definición de estos aspectos corresponde a los documentos y pendientes indicados en la matriz de transferencia.

## 3. Referencias y decisiones de base

### 3.1 Decisiones funcionales

| Referencia | Alcance aplicado |
|---|---|
| BE07-DEC-019 | Requisitos funcionales del mensaje de prueba: identidad propia, naturaleza no productiva, contenido conocido, reglas previas, procesamiento controlado y evidencia atribuible. |
| BE07-DEC-020 | Modelo funcional del mensaje en tres bloques, separación entre validación estructural y de contenido, y casos CP-01 a CP-03. |
| BE07-DEC-021 | Valores conceptuales de referencia y reglas RV-01 a RV-09. |
| BE07-DEC-022 | Aislamiento independiente de estructura, contenido e identificación; bloqueo o interrupción ante pérdida o incertidumbre del aislamiento. |
| BE07-DEC-023 | Ciclo funcional del contexto: establecimiento, confirmación, ejecución, finalización y cierre; requisitos RC-01 a RC-20. |
| BE07-DEC-024 | Distribución funcional de responsabilidades entre Backend, adaptador, ORION CORE, Message Broker y agentes especializados. |

### 3.2 Decisiones de diseño técnico conceptual relacionadas

| Referencia | Alcance aplicado |
|---|---|
| BE07-DT-001 | Aislamiento lógico administrado por el Message Broker existente. |
| BE07-DT-002 | Identidad y autoridad del contexto controlado. |
| BE07-DT-003 | Registro y nueve estados internos del contexto. |
| BE07-DT-004 | Transiciones y autoridad sobre los estados. |
| BE07-DT-005 / DT-006 | Autorización temporal renovable, vigencia, renovación y vencimiento. |
| BE07-DT-007 | Protección de recepción y garantía de aislamiento. |
| BE07-DT-008 | Establecimiento, mantenimiento y liberación del contexto. |
| BE07-DT-009 | Diez operaciones contractuales conceptuales CORE–Broker; no se amplían ni se sustituyen en este documento. |
| BE07-DT-010 | Reconciliación y recuperación después de fallos. |
| BE07-DT-011 | Seguridad, autenticación, autorización técnica e integridad. |
| BE07-DT-012 | Persistencia, almacenamiento y conservación. |
| BE07-DT-013 | Observabilidad, supervisión y diagnóstico. |
| BE07-DT-014 | Identidad, correlación, secuenciación y marcas temporales. |
| BE07-DT-015 | Modelo de eventos y evidencias. |
| BE07-DT-016 | Errores, excepciones, resultados y evaluaciones. |

## 4. Modelo lógico del mensaje de prueba

El mensaje de prueba se organiza en tres bloques conceptuales. Esta organización define el contenido funcional y no constituye un esquema de serialización ni un contrato de campos ejecutables.

### 4.1 Bloque A — Identificación

| Elemento conceptual | Función | Condición |
|---|---|---|
| Identidad del mensaje | Distinguir inequívocamente el mensaje concreto. | Obligatorio |
| Identificación de la prueba | Reconocer la comprobación funcional a la que corresponde. | Obligatorio |
| Identificación de origen | Reconocer el origen funcional de la comprobación. | Obligatorio |

La identidad del mensaje es diferente de la identidad de la solicitud de Backend, la identidad del contexto y la correlación solicitud-respuesta del adaptador.

### 4.2 Bloque B — Propósito y contexto de prueba

| Elemento conceptual | Función | Condición |
|---|---|---|
| Naturaleza del mensaje | Declarar su carácter no productivo. | Obligatorio |
| Propósito | Identificar que se comprueba el funcionamiento del Message Broker. | Obligatorio |
| Contexto de ejecución | Referenciar la comprobación controlada. | Obligatorio |

La declaración contenida en el mensaje no garantiza el aislamiento. La condición de prueba debe estar establecida y protegida por el contexto controlado antes de admitir el mensaje, y debe mantenerse independientemente de su estructura, contenido o capacidad de identificación.

### 4.3 Bloque C — Contenido verificable

| Elemento conceptual | Función | Condición |
|---|---|---|
| Estructura esperada | Permitir verificar los elementos conceptuales obligatorios y su organización. | Definida antes de la prueba |
| Contenido de referencia | Proporcionar información de prueba conocida y controlada. | Conocido y controlado |
| Condiciones de validez | Permitir determinar el cumplimiento de las reglas del caso. | Definidas antes de la prueba |
| Resultado esperado | Permitir contrastar el comportamiento observado con el previsto. | Definido para el caso válido |

### 4.4 Valores conceptuales de referencia de CP-01

| Bloque | Elemento | Valor de referencia |
|---|---|---|
| Identificación | Identidad del mensaje | `GIAR-MB-TEST-001` |
| Identificación | Identificación de la prueba | `BE07-MB-CP01` |
| Identificación | Identificación de origen | Comprobación funcional solicitada por Backend |
| Propósito y contexto | Naturaleza | Prueba no productiva |
| Propósito y contexto | Propósito | Comprobar el funcionamiento del Message Broker |
| Propósito y contexto | Contexto | Entorno controlado de comprobación funcional |
| Contenido verificable | Contenido de referencia | `MENSAJE_DE_REFERENCIA_VALIDO` |
| Contenido verificable | Condición de validez | Coincidencia con el contenido de referencia establecido |
| Contenido verificable | Resultado esperado | Recepción, identificación, validación y procesamiento controlado con evidencia verificable |

Estos valores son referencias funcionales aprobadas; no son nombres de campos, tipos, payload ni un esquema técnico.

## 5. Reglas funcionales de validación

| Código | Regla | Condición de cumplimiento |
|---|---|---|
| RV-01 | Identidad del mensaje | El mensaje posee una identidad que permite distinguirlo de otros mensajes. |
| RV-02 | Identificación de la prueba | Puede reconocerse que corresponde a la comprobación funcional del Broker. |
| RV-03 | Identificación de origen | Puede determinarse que la comprobación fue solicitada desde el contexto de supervisión del Backend. |
| RV-04 | Naturaleza no productiva | El mensaje corresponde a una prueba y no a una solicitud productiva. |
| RV-05 | Propósito | El propósito corresponde a comprobar el funcionamiento del Message Broker. |
| RV-06 | Contexto controlado | La comprobación se ejecuta dentro del contexto aislado previsto. |
| RV-07 | Estructura | Están presentes y organizados correctamente todos los elementos conceptuales obligatorios. |
| RV-08 | Contenido | El contenido coincide con los valores de referencia establecidos para el caso. |
| RV-09 | Resultado esperado | El Broker completa el procesamiento controlado previsto y genera evidencia verificable. |

### 5.1 Separación de niveles

**Validación estructural:** verifica la presencia, reconocimiento y organización de los elementos conceptuales obligatorios, la ausencia de inconsistencias y la correspondencia con la estructura de referencia.

**Validación del contenido:** solo se aplica cuando la estructura fue reconocida como válida. Verifica la correspondencia del contenido con el propósito y las condiciones de validez definidas para el caso.

Si la estructura es inválida, el Broker no continúa interpretando el mensaje como si fuera estructuralmente válido. Si la estructura es válida pero el contenido incumple las condiciones, el Broker detecta el incumplimiento y no completa el procesamiento previsto para CP-01.

## 6. Secuencia funcional de comprobación

La secuencia aprobada es:

| Orden | Etapa | Condición y comportamiento esperado |
|---:|---|---|
| 1 | Habilitación del contexto | El aislamiento debe estar establecido y ser verificable. Si no puede confirmarse, no se inicia la comprobación. |
| 2 | Recepción | El Broker recibe el mensaje dentro del contexto controlado y produce evidencia de recepción. |
| 3 | Identificación | Intenta reconocer la identidad del mensaje y de la prueba; registra lo que pueda identificar. |
| 4 | Validación estructural | Verifica la estructura. Si es inválida, registra el incumplimiento y no continúa como mensaje válido. |
| 5 | Validación del contenido | Se ejecuta únicamente si la estructura es válida. |
| 6 | Procesamiento controlado | Solo se completa cuando estructura y contenido son válidos. No se entrega a agentes reales ni produce efectos productivos. |
| 7 | Resultado y evidencia | El Broker informa el comportamiento observado y produce evidencia atribuible. Backend evalúa esa evidencia. |

### 6.1 Reglas rectoras

1. La validación estructural precede a la validación del contenido.
2. El aislamiento precede y condiciona toda ejecución.
3. La validez del mensaje no habilita procesamiento productivo.
4. La condición de prueba no depende de información declarada en el mensaje.
5. Si no puede confirmarse el aislamiento antes de iniciar, la comprobación no comienza.
6. Si se pierde o no puede verificarse la continuidad del aislamiento, el procesamiento se interrumpe.
7. Una comprobación interrumpida no se registra automáticamente como satisfactoria.

## 7. Casos funcionales de prueba

### 7.1 CP-01 — Mensaje válido

**Objetivo:** demostrar que el Broker recibe, identifica, valida y procesa de forma controlada un mensaje que cumple las condiciones estructurales y de contenido.

| Etapa | Comportamiento esperado |
|---|---|
| Recepción | Mensaje recibido. |
| Identificación | Identidad y prueba reconocidas. |
| Propósito y contexto | Reconoce la comprobación no productiva. |
| Validación estructural | Estructura válida. |
| Validación del contenido | Contenido válido. |
| Procesamiento | Procesamiento controlado completado. |
| Evidencia | Evidencia verificable de las etapas obligatorias. |

**Criterio de aceptación:** todas las etapas obligatorias se cumplen y quedan acreditadas mediante evidencia atribuible al mensaje.

### 7.2 CP-02 — Mensaje con estructura inválida

**Objetivo:** demostrar que el Broker detecta un incumplimiento estructural.

Se parte del mensaje de referencia y se omite la identificación de la prueba, elemento conceptual obligatorio.

| Etapa | Comportamiento esperado |
|---|---|
| Recepción | Mensaje recibido dentro del contexto controlado. |
| Identificación | Se reconoce la identidad si la alteración lo permite. |
| Validación estructural | Incumplimiento detectado. |
| Validación del contenido | No se continúa como si la estructura fuera válida. |
| Procesamiento | No completa el procesamiento previsto para un mensaje válido. |
| Evidencia | Evidencia de recepción y detección del incumplimiento; trazabilidad externa del caso si el mensaje no puede identificarse. |

**Criterio de aceptación:** el Broker detecta el incumplimiento estructural y evita que el mensaje sea procesado como válido.

### 7.3 CP-03 — Mensaje con contenido inválido

**Objetivo:** demostrar que el Broker distingue un mensaje estructuralmente válido cuyo contenido incumple las condiciones funcionales.

Se conserva la estructura de referencia y se sustituye `MENSAJE_DE_REFERENCIA_VALIDO` por `MENSAJE_DE_REFERENCIA_INVALIDO`.

| Etapa | Comportamiento esperado |
|---|---|
| Recepción | Mensaje recibido. |
| Identificación | Identidad reconocida. |
| Validación estructural | Estructura válida. |
| Validación del contenido | Incumplimiento detectado. |
| Procesamiento | No completa el procesamiento previsto para un mensaje válido. |
| Evidencia | Evidencia de la detección del contenido inválido. |

**Criterio de aceptación:** el Broker demuestra que distingue estructura válida de contenido inválido y evita procesarlo como válido.

### 7.4 Interpretación de los casos negativos

La detección correcta de CP-02 o CP-03 es un resultado satisfactorio del caso negativo. No equivale a clasificar la salud funcional del Broker como `NO SATISFACTORIA`. Backend evalúa el comportamiento observado conforme a los criterios generales aprobados.

## 8. Respuesta y evidencia producida por el Broker

### 8.1 Grupos de información que la evidencia debe permitir acreditar

| Grupo | Contenido funcional |
|---|---|
| Procedencia | Identidad del Message Broker productor de la evidencia. |
| Identificación | Identidad del mensaje y de la comprobación, cuando puedan reconocerse. |
| Recepción | Confirmación de recepción del mensaje. |
| Validaciones | Resultado diferenciado de la validación estructural y de contenido. |
| Procesamiento | Si el procesamiento controlado se completó o se detuvo, y el motivo cuando pueda determinarse. |
| Temporalidad y trazabilidad | Acontecimientos observados y su relación con el caso CP-01, CP-02 o CP-03. Deben poder acreditarse por separado, cuando ocurran, la recepción y el procesamiento; sus momentos no se presumen coincidentes. |
| Aislamiento y contexto | Evidencia del establecimiento del contexto, confirmación del aislamiento antes de admitir la prueba y continuidad de las restricciones durante la comprobación. |
| Entrega y contención | Evidencia de que el mensaje de prueba no fue entregado a agentes especializados ni ingresó al procesamiento productivo. |
| Interrupción | Cuando corresponda, evidencia de pérdida o imposibilidad de verificar aislamiento, momento de interrupción y motivo observable. |
| Finalización y cierre | Evidencia de finalización normal o interrumpida, confirmación verificable del cierre del contexto y condición de no reutilización. |

### 8.2 Evidencia esperada por caso

| Evidencia | CP-01 | CP-02 | CP-03 |
|---|---|---|---|
| Identidad del componente productor | Requerida | Requerida | Requerida |
| Identidad del mensaje | Requerida | Si puede reconocerse | Requerida |
| Identificación de la prueba | Requerida | Si puede reconocerse; trazabilidad externa desde el contexto | Requerida |
| Recepción | Confirmada | Confirmada | Confirmada |
| Validación estructural | Válida | Incumplimiento detectado | Válida |
| Validación del contenido | Válido | No corresponde continuar como estructuralmente válido | Incumplimiento detectado |
| Procesamiento | Completado según lo previsto | No completado como mensaje válido | No completado como mensaje válido |
| Respuesta o evidencia | Requerida | Requerida | Requerida |
| Momento de recepción | Requerido | Requerido | Requerido |
| Momento de procesamiento o detención | Requerido cuando exista procesamiento; si no se procesa, debe acreditarse la etapa de detención cuando sea observable | Requerido cuando exista procesamiento; si no se procesa, debe acreditarse la etapa de detención cuando sea observable | Requerido cuando exista procesamiento; si no se procesa, debe acreditarse la etapa de detención cuando sea observable |
| Evidencia de aislamiento previo y continuidad | Requerida | Requerida | Requerida |
| No entrega a agentes reales/procesamiento productivo | Requerida | Requerida | Requerida |
| Finalización y cierre verificable del contexto | Requerida | Requerida | Requerida |
| No reutilización del contexto cerrado | Requerida | Requerida | Requerida |

### 8.3 Reglas de producción y preservación

1. La evidencia debe ser producida por el Broker, no reconstruida ni inventada por CORE o Backend.
2. CORE y el adaptador preservan identidad, procedencia y significado.
3. La evidencia distingue validación estructural y validación de contenido.
4. Un caso negativo correctamente detectado queda identificado como tal.
5. La imposibilidad de identificar el mensaje en CP-02 no elimina la trazabilidad externa del caso.
6. La falta de evidencia suficiente no se interpreta como éxito.
7. La evidencia de aislamiento se mantiene diferenciada de la evidencia de validación del mensaje.
8. Backend conserva la responsabilidad de evaluar la evidencia y determinar el resultado funcional.
9. La evidencia de aislamiento debe permitir acreditar, de acuerdo con las etapas efectivamente alcanzadas: establecimiento del contexto; confirmación del aislamiento antes de admitir la prueba; aplicación y continuidad de las restricciones; ausencia de entrega a agentes especializados o al procesamiento productivo; y, si corresponde, pérdida de garantía e interrupción.
10. La evidencia de finalización debe permitir acreditar la conclusión normal o la interrupción, la confirmación verificable del cierre del contexto y que el contexto cerrado no puede reutilizarse. La ausencia de una confirmación verificable de cierre no se presume como cierre satisfactorio.

### 8.4 Evidencias incompletas, contradictorias o no verificables

1. **Completa:** informa los resultados observados y las evidencias correspondientes a las etapas ejecutadas.
2. **Parcial:** informa qué etapas pudo acreditar y cuáles quedaron sin evidencia suficiente; no completa información mediante suposiciones.
3. **Contradictoria:** conserva los registros originales e informa la discrepancia; no elige arbitrariamente cuál prevalece.
4. **No verificable:** informa que no pudo comprobarse su integridad, autenticidad o procedencia, según corresponda.
5. **Interrupción:** conserva la evidencia disponible hasta el momento de interrupción y el motivo cuando pueda determinarse.
6. **Nueva evidencia:** se incorpora sin modificar ni sobrescribir registros originales.
7. **Evaluación:** Backend determina si la evidencia permite clasificar la comprobación como `SATISFACTORIO`, `NO SATISFACTORIO` o `NO CONCLUYENTE`.

## 9. Semántica funcional del resultado observado

El Broker informa los hechos que observa y los resultados de las operaciones que ejecuta. No determina la salud funcional global del componente ni sustituye la evaluación de Backend.

| Situación | Información que debe producir el Broker |
|---|---|
| Procesamiento completado | Recepción, validación estructural y de contenido y procesamiento controlado completado. |
| Incumplimiento estructural | Recepción, detección de estructura inválida y detención del procesamiento como mensaje válido. |
| Incumplimiento de contenido | Estructura válida, contenido inválido y ausencia de procesamiento completado previsto para CP-01. |
| Interrupción por aislamiento | Imposibilidad de confirmar o mantener aislamiento e impedimento o interrupción de la comprobación. |
| Resultado no determinable | Situación que impide acreditar suficientemente qué ocurrió, sin atribuir un incumplimiento no demostrado. |

Reglas complementarias:

- La detección correcta de un mensaje inválido es el comportamiento esperado de un caso negativo.
- La interrupción por aislamiento no se confunde con una validación estructural o de contenido fallida.
- Un error técnico informa su naturaleza y procedencia cuando puedan determinarse.
- Un error técnico no equivale automáticamente a `NO SATISFACTORIO`.
- Backend mantiene la autoridad para clasificar la comprobación como `SATISFACTORIO`, `NO SATISFACTORIO` o `NO CONCLUYENTE`.

Las cinco situaciones son categorías descriptivas del resultado observado, no códigos técnicos ni nuevos estados internos del Broker.

## 10. Trazabilidad de extremo a extremo

La comprobación debe permitir reconstruir las relaciones funcionales siguientes:

| Elemento | Relación que debe poder reconstruirse |
|---|---|
| Solicitud de Backend | Identifica la comprobación solicitada. |
| Contexto controlado | Se asocia a esa comprobación concreta. |
| Mensaje de prueba | Se relaciona con el contexto y con CP-01, CP-02 o CP-03. |
| Eventos del Broker | Documentan los acontecimientos observados durante recepción y procesamiento como hechos diferenciados. Cuando ambos ocurran, sus momentos deben poder acreditarse separadamente; no se exige que sean campos del mensaje de prueba. |
| Evidencia del Broker | Acredita los resultados de las etapas observables. |
| Respuesta del adaptador | Transmite la información preservando identidad, procedencia y significado. |
| Evaluación de Backend | Referencia las evidencias utilizadas y contiene la clasificación funcional resultante. |

Reglas:

1. Las relaciones permiten reconstruir la comprobación de principio a fin.
2. La identidad del mensaje no sustituye la identidad del contexto ni la de la solicitud.
3. En CP-02, si el mensaje no puede identificarse, la trazabilidad se mantiene mediante el contexto controlado.
4. Una evidencia puede respaldar más de un criterio y un criterio puede requerir más de una evidencia.
5. La respuesta del adaptador no sustituye la evidencia original del Broker.
6. La evaluación de Backend distingue hechos acreditados, inferencias e información no verificable.

La definición de identificadores concretos, algoritmos, correlaciones técnicas, secuenciación y mecanismos o formatos de marcas temporales corresponde a BP7-P-004 y BE07-DT-014. La evidencia funcional debe distinguir recepción y procesamiento como acontecimientos diferentes, pero este documento no prescribe cómo representarlos técnicamente ni exige incorporarlos como campos del mensaje.

## 11. Aislamiento y contexto controlado

La comprobación se ejecuta dentro del contexto controlado aprobado en BE07-DEC-022, DEC-023 y DEC-024, y en BE07-DT-001 a DT-008.

### 11.1 Principios aplicables

- El aislamiento es lógico y está administrado por el Message Broker existente.
- El aislamiento se asocia al contexto de recepción y no al contenido del mensaje.
- Se aplica en la frontera de recepción, antes de interpretar o procesar el mensaje.
- Los mensajes de prueba no ingresan al procesamiento productivo ni llegan a agentes especializados.
- La pérdida de aislamiento impide continuar.
- El contexto cerrado no puede reutilizarse.
- No se introduce un canal alternativo que evite el Message Broker.

### 11.2 Ciclo funcional

| Etapa | Requisito |
|---|---|
| Establecimiento | El contexto existe antes de admitir el mensaje y debe quedar evidencia atribuible de su establecimiento. |
| Confirmación | El aislamiento se verifica antes de comenzar; debe quedar evidencia de la confirmación. |
| Ejecución | Las restricciones se mantienen durante todo el procesamiento; debe poder acreditarse que la prueba no se entrega a agentes reales ni al procesamiento productivo. |
| Finalización | Se registra la conclusión normal o la interrupción, el momento y motivo cuando puedan determinarse, y se recopilan las evidencias disponibles. |
| Cierre | El Broker confirma de manera verificable el cierre; el contexto deja de estar habilitado y no puede reutilizarse. |

### 11.3 Responsabilidades conceptuales

- **ORION CORE:** genera la identidad del contexto y coordina su ciclo de vida; autoriza el inicio solo tras confirmación satisfactoria del Broker.
- **Message Broker:** verifica la legitimidad de la solicitud, registra el contexto, aplica y verifica el aislamiento, produce evidencia e interrumpe ante pérdida de la garantía.
- **Backend:** solicita la comprobación, recibe y conserva evidencias y evalúa los resultados.
- **Adaptador:** intermedia y preserva la identidad y el significado de la evidencia.
- **Agentes especializados:** no participan ni reciben mensajes de prueba.

El ciclo de cinco etapas funcionales no sustituye los nueve estados internos aprobados en BE07-DT-003 ni las transiciones de BE07-DT-004. No se agregan estados ni transiciones.

### 11.4 Límite de responsabilidad de este documento

Este documento establece los requisitos y el comportamiento conceptual de la comprobación. No especifica el mecanismo técnico de asociación recepción-contexto, la frontera ejecutable, las restricciones concretas de enrutamiento y concurrencia, el bloqueo o interrupción seguros, ni la persistencia y verificación técnica del cierre. Esos aspectos se mantienen en BP7-P-011.

## 12. Matriz de responsabilidades

| Actividad | Backend | Adaptador | ORION CORE | Message Broker |
|---|---|---|---|---|
| Solicitar comprobación | Responsable | Intermedia | Participa según coordinación | — |
| Coordinar ciclo de vida del contexto | — | — | Responsable | Ejecuta controles bajo su autoridad |
| Generar identidad del contexto | — | — | Responsable | Registra y reconoce conforme al modelo aprobado |
| Confirmar aislamiento | — | — | Recibe confirmación | Responsable |
| Admitir y recibir mensaje de prueba | — | — | Coordina | Responsable |
| Validar estructura y contenido | — | — | No sustituye al Broker | Responsable |
| Procesar controladamente | — | — | Coordina | Responsable |
| Producir evidencia de Broker | — | — | No sustituye al productor | Responsable |
| Preservar evidencia en tránsito | Conserva al recibir | Responsable de preservar significado | Coordina disponibilidad | Produce evidencia |
| Evaluar y clasificar | Responsable | — | — | No determina salud global |
| Interrumpir ante pérdida de aislamiento | Recibe resultado | Preserva información | Coordina conforme al modelo | Responsable de interrumpir procesamiento |
| Cierre del contexto | — | — | Coordina con confirmación del Broker | Confirma cierre técnico |

Esta matriz expresa responsabilidades conceptuales y no define operaciones ejecutables ni interfaces.

## 13. Matriz de transferencia y límites de especificación

| Aspecto pendiente | Documento o pendiente responsable | Tratamiento |
|---|---|---|
| Estructura ejecutable de solicitud y respuesta Backend–adaptador–ORION | DT-BE-03 / BP7-P-001 y BP7-P-003 | Definir interfaces, esquemas, campos, tipos, obligatoriedad y versionado. |
| Operaciones técnicas y modalidad de intercambio CORE–Broker | DES-M20 / BP7-P-001 | Especificar respetando CT-01 a CT-10 y sin crear un canal alternativo. |
| Mecanismo de asociación recepción-contexto, frontera, enrutamiento, concurrencia, bloqueo, interrupción y verificación ejecutable del cierre/no reutilización | BP7-P-011 y DES-M20 | P003 fija qué evidencia y comportamiento funcional deben existir; P011 define el mecanismo técnico de contexto, aislamiento, asociación, contención, cierre y no reutilización. |
| Identificadores, correlaciones, secuenciación y marcas temporales concretas, incluidos los mecanismos para acreditar por separado recepción y procesamiento | BP7-P-004 / DT-BE-03 / BE07-DT-014 | P003 exige distinguir los acontecimientos y que sus momentos puedan acreditarse; P004 define identificadores, correlación, secuenciación y representación temporal técnica. |
| Persistencia, conservación, integridad, recuperación, retención y preservación histórica de evidencias de cierre y evaluaciones | BP7-P-007 / DT-BE-06 / BE07-DT-012 y DT-015 | P003 define el contenido funcional de evidencia; P007 determina qué se conserva, por cuánto tiempo y cómo se preserva/reconstruye históricamente, sin sustituir la reejecución. |
| Autenticación, autorización técnica y protección de intercambios | BP7-P-010 / DT-BE-06 / BE07-DT-011 | Definir mecanismos criptográficos y gestión de credenciales. |
| Catálogo técnico de errores, códigos y estructuras de respuesta | BP7-P-006 / DT-BE-03 / BE07-DT-016 | Especificar sin convertir las cinco situaciones descriptivas en códigos no aprobados. |
| Pruebas contractuales, integración y verificación | BP7-P-009 / DT-BE-07 | P003 define el comportamiento y los criterios conceptuales de aceptación; P009 desarrolla cobertura, casos técnicos reproducibles, entornos, datos y evidencia de ejecución. Este documento no declara pruebas ejecutadas. |
| Observabilidad y diagnóstico técnico | DT-BE-05/06 según responsabilidad / BE07-DT-013 | Especificar métricas, eventos, umbrales y herramientas sin confundir telemetría con evidencia funcional. |

Las transferencias no declaran resueltos esos trabajos ni acreditan implementación. La frontera de P003 es la definición funcional del mensaje, validaciones, CP-01/02/03, hechos observables, evidencia esperada, semántica y trazabilidad conceptual. P004 aborda la identidad/correlación/secuenciación/temporalidad técnica; P007 la persistencia y conservación; P009 la especificación de pruebas técnicas y de integración; P011 el mecanismo ejecutable de contexto, aislamiento, asociación, contención y cierre. Ninguno de esos pendientes queda absorbido ni resuelto por P003.

## 14. Criterios de aceptación conceptual

La formalización conceptual de la comprobación del Message Broker deberá poder verificarse contra los siguientes criterios:

1. El mensaje se organiza en identificación, propósito/contexto y contenido verificable.
2. La identidad del mensaje se diferencia de la solicitud, el contexto y la correlación del adaptador.
3. La estructura esperada y las reglas de validación están definidas antes de ejecutar.
4. La validación estructural precede a la validación del contenido.
5. CP-01 demuestra procesamiento controlado de mensaje válido.
6. CP-02 demuestra detección de estructura inválida sin procesamiento como mensaje válido.
7. CP-03 demuestra detección de contenido inválido con estructura válida.
8. Los tres casos permanecen aislados del procesamiento productivo.
9. La evidencia identifica productor, recepción, validaciones y procesamiento como acontecimientos diferenciados; los momentos de recepción y procesamiento deben poder acreditarse por separado, sin exigir campos temporales en el mensaje.
10. La evidencia permite acreditar establecimiento y confirmación del aislamiento, continuidad de las restricciones, no entrega a agentes reales/procesamiento productivo y, cuando corresponda, interrupción.
11. La evidencia permite acreditar finalización, cierre verificable del contexto y no reutilización.
12. La evidencia parcial, contradictoria o no verificable se conserva y no se completa por inferencia.
13. El Broker informa hechos y resultados observados sin asumir la clasificación funcional global.
14. La trazabilidad permite reconstruir la relación entre solicitud, contexto, mensaje, eventos, evidencias, respuesta y evaluación.
15. Backend mantiene la responsabilidad de evaluar y clasificar.
16. Los detalles ejecutables y mecanismos de implementación se transfieren a los documentos responsables sin presumir que están definidos.

Estos criterios son conceptuales y documentales. No son resultados de pruebas ejecutadas ni equivalen a PASS de implementación o integración.

## 15. Aspectos expresamente no aprobados por este documento

Quedan fuera de aprobación en esta versión:

- Campos concretos, tipos, esquema JSON y payload.
- Endpoints, protocolo, transporte y topología.
- Operaciones ejecutables adicionales a las diez operaciones conceptuales CT-01 a CT-10.
- Mecanismos internos de aislamiento y asociación recepción-contexto.
- Algoritmos y formatos concretos de identidad, correlación, secuenciación y temporalidad.
- Catálogo técnico de errores y `reason_codes`.
- Persistencia física, retención y mecanismos criptográficos.
- Parámetros temporales cuantitativos.
- Implementación, integración y pruebas.

Ninguna de estas definiciones debe inferirse a partir de los modelos conceptuales aprobados.

## 16. Estado y relación con BP7-P-003

BE07-DT-018 v0.2 incorpora los ajustes documentales aprobados para explicitar la evidencia de aislamiento y cierre, diferenciar los acontecimientos de recepción y procesamiento y delimitar las transferencias a BP7-P-004, BP7-P-007, BP7-P-009 y BP7-P-011.

La presente versión registra la aprobación documental expresa del contenido de v0.2. La actualización de metadatos no amplía el alcance aprobado ni acredita implementación, integración o pruebas.

**Estado de BP7-P-003:** RESUELTO EN DISEÑO DOCUMENTAL; BE07-DT-018 v0.3 aprobado como formalización técnica conceptual. La implementación, integración y ejecución de pruebas permanecen pendientes.

**Estado de BE-PEND-007:** RESUELTO EN DISEÑO DOCUMENTAL tras la consolidación de P001–P011 en v1.6; no equivale a implementación, integración ni pruebas.

La aprobación de este documento no implica implementación, integración ni pruebas satisfactorias.


## Actualización de control documental — v0.3

Esta actualización registra la aprobación expresa del contenido sustantivo de la versión 0.2, sin alterar sus reglas, criterios, matrices ni límites técnicos. La versión 0.3 reemplaza a la anterior como versión vigente del artefacto; la versión previa se conserva como antecedente histórico. La aprobación es documental y no acredita implementación, integración ni ejecución de pruebas.

**Estado vigente:** APROBADO — DISEÑO TÉCNICO CONCEPTUAL.
