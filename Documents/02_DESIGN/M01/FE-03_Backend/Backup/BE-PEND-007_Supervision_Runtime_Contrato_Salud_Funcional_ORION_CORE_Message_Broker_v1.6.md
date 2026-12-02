# GIAR-ORION — BE-PEND-007
## Supervisión de runtime y contrato de salud funcional de ORION CORE y Message Broker

| Campo | Valor |
|---|---|
| **Código** | BE-PEND-007 |
| **Título** | Supervisión de runtime y contrato de salud funcional de ORION CORE y Message Broker |
| **Versión** | 1.6 |
| **Fecha** | 29/11/2026 |
| **Estado** | **RESUELTO EN DISEÑO DOCUMENTAL — BE07-DEC-001 a BE07-DEC-024, BE07-DT-001 a BE07-DT-016 y BP7-P-001 a BP7-P-011 formalizados; implementación, integración ejecutable y pruebas no acreditadas** |
| **Iniciativa** | FE-03.1 — Backend |
| **Documento de referencia principal** | DT-BE-01 — Arquitectura general del Backend |
| **Referencias relacionadas** | DT-BE-03, DT-BE-05, DT-BE-06, DT-BE-07, DES-M16 y DES-M20 |
| **Pendiente relacionado** | BE05-PEND-009 — contrato de salud ORION CORE/Broker |
| **Ubicación prevista** | `GIAR-ORION/Documents/02_DESIGN/M01/FE-03_Backend/` |
| **Artefacto fuente** | Este archivo Markdown (`.md`) |

> **Nota de estado:** esta versión 1.6 actualiza acumulativamente BE-PEND-007 v1.5. Conserva íntegramente las decisiones funcionales BE07-DEC-001 a BE07-DEC-024 y las decisiones de diseño técnico conceptual BE07-DT-001 a BE07-DT-016; incorpora la formalización complementaria BE07-DT-017 a BE07-DT-025 y el cierre documental de BP7-P-001 a BP7-P-011. La auditoría cruzada verifica las fuentes y delimita las transferencias técnicas a DT-BE-03/05/06/07, DES-M20 y los documentos responsables de ORION. El estado RESUELTO EN DISEÑO DOCUMENTAL no significa que estén definidos todos los mecanismos ejecutables ni acredita implementación, integración, despliegue o pruebas satisfactorias. Se mantienen diferenciados el diseño documental aprobado, las especificaciones técnicas transferidas y la validación mediante pruebas.

---

# Control documental

## Historial de versiones

| Versión | Fecha | Cambios | Estado |
|:--|:--|:--|:--|
| 0.1 | 24/11/2026 | Primera consolidación de BE-PEND-007. Incorpora las decisiones BE07-DEC-001 a BE07-DEC-010 aprobadas en el alcance documentado, separa evidencias de proceso, ORION CORE y Message Broker, establece evidencias funcionales mínimas y criterios de clasificación, y delimita responsabilidades Backend/adaptador. Identifica el contrato técnico y los parámetros de supervisión como pendientes. | EN DEFINICIÓN |
| 0.2 | 24/11/2026 | Actualiza el título y la denominación de los archivos para reflejar con mayor precisión el alcance de supervisión de runtime y salud funcional. Conserva el contenido y las decisiones de la versión 0.1; no incorpora nuevas decisiones funcionales ni técnicas. | EN DEFINICIÓN |
| 0.3 | 25/11/2026 | Incorpora las precisiones aprobadas en las secciones 1, 6 y 10; reorganiza el registro de decisiones de la sección 11, incorpora BE07-DEC-011 y actualiza BE07-DEC-009 y BE07-DEC-010; conserva los criterios aprobados y los aspectos técnicos pendientes. | EN DEFINICIÓN |
| 0.4 | 26/11/2026 | Incorpora las aprobaciones funcionales del 26/11/2026: producción de evidencia propia por CORE y Broker, preservación semántica por el adaptador, evaluación y clasificación por Backend; comprobaciones funcionales controladas y no productivas; modelo de evidencia por etapas y tablas de criterios. No selecciona interfaces, payloads, transporte ni parámetros técnicos. | EN DEFINICIÓN |
| 0.5 | 26/11/2026 | Incorpora BE07-DEC-015 a BE07-DEC-018: frontera contractual Backend–adaptador–ORION, modelo conceptual de intercambio, contenido mínimo de evidencias y criterios de aceptación funcional de CORE y Message Broker. Define funcionalmente la operación interna mínima de CORE. No define campos, payloads, endpoints, transporte ni mecanismos internos. | EN DEFINICIÓN |
| 0.6 | 26/11/2026 | Incorpora BE07-DEC-019, que aprueba los requisitos funcionales del mensaje de prueba del Message Broker: identidad propia, reconocimiento de su naturaleza no productiva, contenido conocido, validaciones previamente definidas, procesamiento controlado sin efectos productivos y evidencia trazable por mensaje. No define esquema, campos, formato, transporte ni mecanismo técnico de aislamiento. | EN DEFINICIÓN |
| 0.7 | 26/11/2026 | Incorpora BE07-DEC-020, que aprueba el modelo funcional integral del mensaje de prueba del Message Broker: bloques conceptuales de identificación, propósito/contexto y contenido verificable; validación estructural y de contenido; casos CP-01, CP-02 y CP-03; evidencias esperadas y criterios de evaluación de Backend. Mantiene pendientes el esquema técnico, los valores concretos, las reglas técnicas y el mecanismo de aislamiento. | EN DEFINICIÓN |
| 0.8 | 26/11/2026 | Incorpora BE07-DEC-021, que aprueba los valores conceptuales de referencia del mensaje válido CP-01, las reglas funcionales RV-01 a RV-09, la omisión de un elemento obligatorio como variante estructural CP-02, la modificación del contenido conservando la estructura como variante CP-03 y la independencia del aislamiento respecto de la validez del mensaje. Mantiene pendientes la estructura y validación técnicas y el mecanismo de aislamiento. | EN DEFINICIÓN |
| 0.9 | 26/11/2026 | Incorpora BE07-DEC-022, que aprueba los requisitos funcionales de aislamiento de CP-01, CP-02 y CP-03: independencia respecto del contenido y validez del mensaje, prohibición de entrega a agentes reales, separación del procesamiento controlado y productivo, interrupción ante pérdida o imposibilidad de confirmar el aislamiento, ausencia de efectos secundarios y conservación de evidencias del aislamiento. Mantiene pendiente la selección y definición del mecanismo técnico, que deberá respetar DES-M20. | EN DEFINICIÓN |
| 1.0 | 26/11/2026 | Incorpora BE07-DEC-023, que aprueba el ciclo funcional de vida del contexto controlado en cinco etapas (establecimiento, confirmación, ejecución, finalización y cierre) y los requisitos RC-01 a RC-20 sobre identificación, asociación, independencia, confirmación previa, continuidad del aislamiento, interrupción, finalización, cierre, no reutilización, conservación de evidencias y trazabilidad. Mantiene pendientes la asignación de responsabilidades técnicas y los mecanismos concretos de creación, confirmación, control, cierre y persistencia del contexto. | EN DEFINICIÓN |
| 1.1 | 26/11/2026 | Incorpora una definición conceptual explícita del contexto controlado de ejecución, diferenciándolo del mensaje de prueba y de una tecnología o componente concreto. Precisa su finalidad, límites, relación con el Message Broker y garantías funcionales a partir de BE07-DEC-022 y BE07-DEC-023. Convierte los 15 títulos principales del índice en enlaces internos navegables en Markdown y HTML, con realce visual al pasar el cursor. No incorpora decisiones técnicas nuevas. | EN DEFINICIÓN |
| 1.2 | 26/11/2026 | Incorpora BE07-DEC-024, que aprueba la distribución de responsabilidades funcionales sobre el contexto controlado, la participación de cada componente en sus etapas y el tratamiento conservador de situaciones excepcionales. Actualiza la definición funcional de responsabilidades y la matriz de pendientes: queda pendiente la asignación y especificación de mecanismos técnicos, no la distribución funcional aprobada. | EN DEFINICIÓN |
| 1.3 | 26/11/2026 | Incorpora las aprobaciones de diseño técnico conceptual BE07-DT-001 a BE07-DT-013: aislamiento lógico, identidad y estados del contexto, transiciones, autorización temporal, protección de recepción, ciclo de vida, contratos CORE–Broker, reconciliación, seguridad, persistencia y observabilidad. Añade el registro completo de criterios aprobados y la matriz consolidada de alcance. Mantiene pendientes los mecanismos técnicos concretos, interfaces, parámetros, tecnologías, implementación e integración. | EN DEFINICIÓN |
| 1.4 | 26/11/2026 | Incorpora las aprobaciones de diseño técnico conceptual BE07-DT-014 a BE07-DT-016: identidad, correlación, secuenciación y marcas temporales; modelo de eventos y evidencias; modelo de errores, excepciones y resultados. Actualiza el registro de decisiones, la matriz consolidada, los aspectos técnicos pendientes y el índice. Corrige y verifica los enlaces internos del índice en Markdown y HTML. No define contratos técnicos concretos ni acredita implementación, integración o pruebas. | EN DEFINICIÓN |
| 1.5 | 26/11/2026 | Actualización acumulativa posterior a la auditoría documental: corrige la sección 7.8.6.3 para reflejar BE07-DT-001 a BE07-DT-008 y las responsabilidades aprobadas; distingue las cinco etapas funcionales de BE07-DEC-023 de los nueve estados internos de BE07-DT-003, sin establecer una correspondencia no aprobada; actualiza BP7-P-001 a BP7-P-011 para reflejar los modelos técnicos conceptuales aprobados y los detalles que siguen pendientes; actualiza la sección 15 y el estado de versión. No incorpora decisiones nuevas ni define mecanismos concretos de implementación. | EN DEFINICIÓN |
| 1.6 | 29/11/2026 | Actualización acumulativa posterior a BE-PEND-007 v1.5: incorpora el cierre documental de BP7-P-001 a BP7-P-011; registra BE07-DT-017 a BE07-DT-025, las matrices de transferencia y la auditoría cruzada; actualiza los criterios de cierre, la matriz consolidada y el estado global. Se distingue el cierre documental de la implementación, integración ejecutable y pruebas no acreditadas. No modifica CT-01, CT-02, DES-M20, DES-M16, DT-BE-03/05/06/07, BE-PEND-005 ni BE-PEND-006. | RESUELTO EN DISEÑO DOCUMENTAL |

## Convenciones de estado

- **APROBADA:** decisión aceptada expresamente por el usuario en el nivel indicado.
- **PROPUESTA:** solución planteada que todavía requiere aprobación.
- **PENDIENTE:** definición que debe resolverse.
- **DERIVADA:** consecuencia necesaria de una decisión aprobada.
- **NO IMPLEMENTADO:** no debe interpretarse como funcionalidad existente.
- **NO PROBADO:** no existen resultados de pruebas que permitan afirmar conformidad.

## Regla de lectura

La aprobación de una decisión funcional no selecciona automáticamente un protocolo, endpoint, formato de payload, mecanismo de supervisión, frecuencia, timeout, umbral ni tecnología. Tampoco determina por sí sola un estado operativo global de ORION.

---

# Índice

1. [1. Propósito](#sec-1)
2. [2. Definición del pendiente y problema que resuelve](#sec-2)
3. [3. Alcance](#sec-3)
4. [4. Referencias y autoridad documental](#sec-4)
5. [5. Modelo de supervisión y separación de evidencias](#sec-5)
6. [6. Responsabilidades y límites de autoridad](#sec-6)
7. [7. Evidencias funcionales mínimas](#sec-7)
8. [8. Clasificación de resultados](#sec-8)
9. [9. Tratamiento de discrepancias](#sec-9)
10. [10. Relación con estados operativos del Backend](#sec-10)
11. [11. Registro de decisiones aprobadas](#sec-11)
12. [12. Contratos e interfaces: aspectos pendientes](#sec-12)
13. [13. Matriz de pendientes y cuestiones abiertas](#sec-13)
14. [14. Criterios de cierre documental](#sec-14)
15. [15. Estado de esta versión](#sec-15)
16. [16. Registro de decisiones de diseño técnico aprobadas](#sec-16)
17. [17. Matriz consolidada de aprobaciones y alcance](#sec-17)
18. [18. Aspectos técnicos y de implementación que permanecen pendientes](#sec-18)
19. [19. Auditoría cruzada y registro de consolidación](#sec-19)

### Decisiones de diseño técnico aprobadas

- [16.1 Resumen de decisiones técnicas aprobadas](#sec-16-1)
- [BE07-DT-001 — Aislamiento lógico administrado por Message Broker](#sec-16-2)
- [BE07-DT-002 — Identidad y autoridad del contexto controlado](#sec-16-3)
- [BE07-DT-003 — Registro y estados del contexto controlado](#sec-16-4)
- [BE07-DT-004 — Reglas de transición y autoridad sobre estados](#sec-16-5)
- [BE07-DT-005 — Modelo de autorización temporal renovable](#sec-16-6)
- [BE07-DT-006 — Modelo temporal de autorización, renovación y vencimiento](#sec-16-7)
- [BE07-DT-007 — Protección de recepción y garantía de aislamiento](#sec-16-8)
- [BE07-DT-008 — Establecimiento, mantenimiento y liberación del contexto](#sec-16-9)
- [BE07-DT-009 — Contratos técnicos CORE–Message Broker](#sec-16-10)
- [BE07-DT-010 — Reconciliación, recuperación y coordinación después de fallos](#sec-16-11)
- [BE07-DT-011 — Seguridad de los contratos, autenticación, autorización técnica e integridad de los intercambios](#sec-16-12)
- [BE07-DT-012 — Persistencia, almacenamiento y conservación de registros y evidencias](#sec-16-13)
- [BE07-DT-013 — Observabilidad, supervisión y diagnóstico](#sec-16-14)
- [BE07-DT-014 — Identidad, correlación, secuenciación y marcas temporales](#sec-16-15)
- [BE07-DT-015 — Modelo técnico de eventos y evidencias](#sec-16-16)
- [BE07-DT-016 — Modelo técnico de errores, excepciones y resultados](#sec-16-17)

---
<a id="sec-1"></a>
# 1. Propósito

Definir el alcance funcional y los límites del contrato mediante el cual Backend obtiene, conserva y comunica evidencias de salud funcional de ORION CORE y Message Broker, sin asumir responsabilidades internas de dichos componentes ni sustituir los mecanismos de supervisión de ejecución del gestor de arranque independiente.

Backend utilizará, como información diferenciada, las evidencias funcionales obtenidas mediante su adaptador y la información de ejecución del proceso ORION proporcionada por el gestor independiente, respetando las responsabilidades establecidas en la arquitectura del Backend.

El documento busca evitar inferencias incorrectas entre la existencia o ejecución del proceso ORION, la disponibilidad funcional de ORION CORE y la disponibilidad funcional del Message Broker.
<a id="sec-2"></a>
# 2. Definición del pendiente y problema que resuelve

BE-PEND-007 aborda la regla de runtime específica para ORION y su relación con los indicadores observables, además de la supervisión de disponibilidad funcional por parte del Backend.

Su alcance comprende el contrato de salud de ORION CORE y Message Broker, las evidencias observables, las responsabilidades del Backend y su adaptador y el tratamiento de resultados no satisfactorios, no concluyentes o discrepantes.

No comprende la integración específica de ORION-ROBOTICS, que permanece en BE-PEND-012 / BE03-PEND-006. Tampoco comprende la autoridad y los mecanismos del gestor externo para iniciar, detener o reiniciar procesos.
<a id="sec-3"></a>
# 3. Alcance

## 3.1 Incluido

- Separación conceptual entre ejecución del proceso ORION, salud funcional de ORION CORE y salud funcional de Message Broker.
- Evidencias independientes para ORION CORE y Message Broker.
- Evidencia funcional mínima de ORION CORE.
- Evidencia funcional mínima de Message Broker.
- Responsabilidad del Backend y del adaptador en la obtención y comunicación de resultados.
- Clasificación de resultados satisfactorios, no satisfactorios y no concluyentes.
- Conservación de resultados independientes ante discrepancias.
- Distinción entre un chequeo básico de conectividad/respuesta y una comprobación funcional.
- Relación del contrato con el modelo de estados de DT-BE-05 y BE-PEND-006, sin redefinirlos.

## 3.2 Fuera del alcance

- Implementación interna de ORION CORE o del Message Broker.
- Rediseño de ARC-002 o ARC-003 de DES-M20.
- Contrato interno completo del Message Broker entre agentes.
- Integración específica de ORION-ROBOTICS.
- Supervisión de la existencia, creación, terminación o reinicio de procesos que corresponde al gestor externo.
- Definición de nuevos estados operativos globales.
- Matriz de transiciones de estados, guardas o reason codes.
- Políticas automáticas de recuperación, reinicio o reintento.
- Selección de protocolo, transporte, endpoint, esquema JSON o tecnología.
- Definición de intervalos, timeouts, umbrales cuantitativos o ventanas de tolerancia.
- Resultados de implementación o pruebas.
<a id="sec-4"></a>
# 4. Referencias y autoridad documental

| Documento / decisión | Aplicación en BE-PEND-007 |
|---|---|
| DT-BE-01 | Arquitectura general del Backend y separación de responsabilidades. |
| DT-BE-03 | Contratos REST y modelos JSON; cualquier interfaz concreta deberá sincronizarse allí. |
| DT-BE-05 | Catálogo de estados operativos y responsabilidad del Backend sobre su determinación a partir de evidencias. |
| BE-PEND-006 | Reglas formales de estados y transiciones; BE-PEND-007 no las duplica ni modifica. |
| DT-BE-06 | Seguridad, errores, recuperación y límites de actuación. |
| DT-BE-07 | Plan de pruebas y validación; no se presumen pruebas ejecutadas. |
| DES-M16 | Separación entre ciclo de vida administrativo y estado operativo. |
| DES-M20, ARC-002 | ORION CORE como aplicación modular inicial; no se impone una distribución adicional. |
| DES-M20, ARC-003 | La comunicación entre agentes especializados pasa inicialmente por el Message Broker de ORION CORE. |
| DES-M20, ARC-005 | JSON como formato común de intercambio; no determina transporte ni topología. |

La autoridad documental se interpreta de forma acumulativa. Este documento no altera decisiones de mayor nivel ni crea contratos paralelos.
<a id="sec-5"></a>
# 5. Modelo de supervisión y separación de evidencias

Se distinguen tres objetos de observación que no deben confundirse:

| Objeto observado | Qué puede demostrar | Qué no demuestra por sí solo |
|---|---|---|
| Proceso ORION | Evidencia de existencia/ejecución del proceso, según lo que informe el mecanismo externo competente. | Salud funcional de ORION CORE o Message Broker. |
| ORION CORE | Capacidad funcional mínima del núcleo de coordinación conforme a la comprobación definida. | Disponibilidad del Broker ni disponibilidad de todas las capacidades de ORION. |
| Message Broker | Capacidad funcional mínima del Broker conforme a la comprobación definida. | Salud funcional de ORION CORE ni entrega efectiva a un agente real. |

La evidencia debe identificar inequívocamente el objeto comprobado, el origen de la comprobación, el resultado y el momento de observación, cuando esos datos estén disponibles en el contrato que se defina. Los campos y formatos exactos permanecen pendientes.
<a id="sec-6"></a>
# 6. Responsabilidades y límites de autoridad

## 6.1 Gestor de arranque independiente

- Conserva la responsabilidad sobre la supervisión de ejecución de los procesos Backend y ORION, conforme a las decisiones aplicables.
- No delega en el Backend la autoridad de iniciar, detener o reiniciar procesos que corresponde al gestor.
- La evidencia de proceso no sustituye las comprobaciones funcionales de ORION CORE y Message Broker.

## 6.2 Backend

- Solicita u obtiene, mediante el adaptador correspondiente, las evidencias funcionales de ORION CORE y Message Broker.
- Recibe y utiliza como entrada diferenciada la información de ejecución del proceso ORION proporcionada por el gestor independiente, sin asumir la responsabilidad de producir ni supervisar esa evidencia.
- Mantiene separados los resultados de cada objeto observado.
- Conserva y comunica resultados no satisfactorios y no concluyentes sin convertirlos automáticamente en un estado global.
- Utiliza las evidencias como entradas para el modelo operativo definido en DT-BE-05 y BE-PEND-006.
- No asume la lógica interna de ORION CORE ni ejecuta acciones correctivas fuera de su autoridad.

## 6.3 Adaptador Backend–ORION

- Actúa como frontera de integración entre Backend y ORION.
- Su alcance se limita a las comprobaciones funcionales de ORION CORE y Message Broker; no incluye la supervisión de la ejecución del proceso ORION, que corresponde al gestor de arranque independiente.
- Solicita o recibe las comprobaciones que se definan en el contrato.
- Traduce resultados al modelo de intercambio acordado, sin alterar su significado.
- No declara por sí mismo el estado operativo global de ORION.
- No crea un Broker alternativo ni reemplaza el Message Broker de ORION CORE.

## 6.4 ORION CORE y Message Broker

- Son los componentes que deben aportar las respuestas funcionales correspondientes a sus propias comprobaciones.
- La evidencia de uno no reemplaza la del otro.
- Los detalles internos de implementación quedan fuera de este documento.
<a id="sec-7"></a>
# 7. Evidencias funcionales mínimas

## 7.1 ORION CORE

La evidencia mínima aprobada exige que ORION CORE pueda responder funcionalmente a una comprobación de su núcleo de coordinación.

Esta comprobación no requiere ejecutar una coordinación multiagente real ni completar una tarea real. Su objetivo es demostrar una respuesta funcional mínima del núcleo, no certificar todas las capacidades de ORION.

La operación concreta, el contenido de solicitud/respuesta, los criterios de validación y el mecanismo técnico quedan pendientes.

## 7.2 Message Broker

La evidencia mínima aprobada exige que el Broker:

1. Responda funcionalmente a la comprobación correspondiente.
2. Demuestre recepción de un mensaje de prueba.
3. Demuestre procesamiento del mensaje de prueba.
4. Permita comprobar la identificación y validación de los elementos básicos del mensaje.

No se exige, como condición de esta evidencia mínima, entregar el mensaje a un agente real. La entrega efectiva y la integración con agentes quedan fuera de este criterio mínimo y deberán tratarse en sus contratos correspondientes.

## 7.3 Independencia de comprobaciones

La comprobación de ORION CORE y la comprobación del Broker deben poder evaluarse de forma independiente. Una respuesta satisfactoria de CORE no acredita el Broker; una respuesta satisfactoria del Broker no acredita CORE.


## 7.4 Naturaleza controlada de las comprobaciones funcionales

Las comprobaciones funcionales de ORION CORE y Message Broker se definen como mecanismos de prueba funcional controlados, aislados y no productivos.

| Comprobación | Propósito funcional mínimo | No requiere |
|---|---|---|
| **ORION CORE Functional Test** | Comprobar que CORE recibe una solicitud de prueba, la interpreta, ejecuta una operación interna mínima de comprobación y genera una respuesta coherente. | Coordinación multiagente real, ejecución de una tarea productiva o intervención de agentes especializados reales. |
| **Message Broker Functional Test** | Comprobar que el Broker recibe un mensaje de prueba, identifica sus elementos básicos, valida los elementos que correspondan, procesa el mensaje y genera una respuesta/evidencia verificable. | Entrega del mensaje a un agente real, ejecución de una tarea productiva o efectos secundarios sobre el sistema. |

Ambas comprobaciones deberán mantenerse aisladas de las tareas productivas. Su ejecución no deberá generar efectos secundarios sobre el sistema ni alterar el comportamiento normal de ORION. La definición de los mecanismos concretos para garantizar ese aislamiento queda pendiente del contrato técnico y de la autoridad de diseño correspondiente.

La comprobación del Broker acredita únicamente el alcance mínimo aquí indicado. No certifica por sí sola todas las capacidades de enrutamiento, entrega, colas, persistencia o comunicación entre agentes del Message Broker.

## 7.5 Modelo de evidencia funcional por etapas

Cada componente será responsable de aportar evidencia propia de la comprobación que le corresponda. La evidencia describirá las etapas observables del proceso, sin imponer todavía nombres de campos, tipos de datos ni una estructura JSON.

### 7.5.1 Evidencia de ORION CORE

| N.º | Etapa | Evidencia funcional esperada |
|---:|---|---|
| 1 | Identificación del componente | Permite reconocer que la evidencia procede de ORION CORE. |
| 2 | Identificación de la comprobación | Permite reconocer qué comprobación funcional se ejecutó. |
| 3 | Recepción de la solicitud | Evidencia de que CORE recibió la solicitud de prueba. |
| 4 | Interpretación | Evidencia de que la solicitud fue interpretada para la comprobación prevista. |
| 5 | Ejecución interna mínima | Evidencia de que se ejecutó la operación interna mínima definida para la prueba. |
| 6 | Generación de respuesta coherente | Evidencia de que CORE produjo una respuesta consistente con la solicitud y la comprobación. |
| 7 | Finalización | Evidencia de que la comprobación alcanzó una condición de finalización observable. |
| 8 | Momento de observación | Referencia temporal del momento en que se obtuvo/observó la evidencia, cuando esté disponible en el contrato. |

### 7.5.2 Evidencia de Message Broker

| N.º | Etapa | Evidencia funcional esperada |
|---:|---|---|
| 1 | Identificación del componente | Permite reconocer que la evidencia procede del Message Broker. |
| 2 | Identificación del mensaje | Permite identificar el mensaje de prueba al que corresponde la evidencia. |
| 3 | Recepción | Evidencia de que el Broker recibió el mensaje de prueba. |
| 4 | Identificación de elementos básicos | Evidencia de que pudo identificar los elementos básicos requeridos para el mensaje. |
| 5 | Validación estructural | Evidencia de que realizó la validación estructural prevista. |
| 6 | Validación de contenido básico | Evidencia de que verificó los elementos obligatorios o básicos definidos para la prueba. |
| 7 | Procesamiento | Evidencia de que el Broker procesó el mensaje dentro del alcance controlado de la prueba. |
| 8 | Generación de respuesta | Evidencia de que produjo una respuesta o resultado verificable de la comprobación. |
| 9 | Momento de observación | Referencia temporal del momento en que se obtuvo/observó la evidencia, cuando esté disponible en el contrato. |

### 7.5.3 Modelo conceptual común

| Dimensión | Aplicación |
|---|---|
| Identificación del componente | Identifica el componente que produce la evidencia. |
| Identificación de la comprobación | Identifica la comprobación funcional ejecutada. |
| Identificación de la entrada | Identifica la solicitud o mensaje de prueba asociado. |
| Recepción | Acredita la recepción de la entrada. |
| Validaciones | Registra las validaciones que correspondan al componente. |
| Procesamiento | Acredita la ejecución de la operación mínima de prueba. |
| Respuesta | Registra la respuesta o resultado producido. |
| Momento de observación | Sitúa temporalmente la evidencia cuando el contrato lo permita. |

Este modelo es conceptual y funcional. No constituye un esquema de payload, contrato JSON, definición de campos obligatorios ni decisión sobre identificadores, correlación o timestamps concretos.

## 7.6 Responsabilidad de evaluación de la evidencia

La responsabilidad se distribuye de la siguiente manera:

| Componente / capa | Responsabilidad aprobada | Límite |
|---|---|---|
| ORION CORE | Ejecutar su comprobación funcional controlada y aportar evidencia propia. | No clasifica el resultado global de salud de ORION ni acredita al Broker. |
| Message Broker | Ejecutar su comprobación funcional controlada y aportar evidencia propia. | No clasifica el resultado global de salud de ORION ni acredita a CORE. |
| Adaptador Backend–ORION | Intermediar la comunicación y preservar la información recibida, sin modificar su significado. | No evalúa los criterios funcionales ni asigna SATISFACTORIO, NO SATISFACTORIO o NO CONCLUYENTE. |
| Backend | Evaluar las evidencias recibidas, aplicar los criterios de aceptación aprobados y determinar el resultado de cada comprobación. | No sustituye la evidencia propia de CORE/Broker ni altera el contenido semántico recibido. |

El adaptador podrá realizar las transformaciones estructurales que se definan en el contrato de intercambio, siempre que no alteren el significado de la evidencia. El alcance y las reglas de cualquier normalización estructural concreta permanecen pendientes de DT-BE-03.

### Criterios de evaluación aplicados por Backend

| Resultado | Criterio de asignación por Backend |
|---|---|
| **SATISFACTORIO** | La evidencia demuestra el cumplimiento de todos los criterios obligatorios de la comprobación. |
| **NO SATISFACTORIO** | La evidencia demuestra el incumplimiento de al menos un criterio obligatorio. |
| **NO CONCLUYENTE** | La evidencia disponible no permite determinar de forma suficiente el cumplimiento ni el incumplimiento. |

La ausencia de evidencia, por sí sola, no se convertirá automáticamente en NO SATISFACTORIO. Backend deberá aplicar el criterio de suficiencia correspondiente y conservar la distinción entre incumplimiento demostrado y falta de evidencia concluyente.


## 7.7 Criterios de aceptación funcional de ORION CORE

La comprobación funcional de ORION CORE deberá permitir demostrar, mediante evidencia propia del componente, el cumplimiento de los siguientes criterios. La columna de incumplimiento describe ejemplos de evidencia que permitirían demostrar que un criterio obligatorio no se cumplió; no convierte la mera ausencia de información en incumplimiento.

| Etapa | Criterio de aceptación | Incumplimiento demostrable |
|---|---|---|
| Identificación del componente | La evidencia permite identificar inequívocamente a ORION CORE como productor. | La evidencia identifica expresamente a otro componente como productor. |
| Identificación de la comprobación | Se puede reconocer que la evidencia corresponde a la prueba funcional de CORE. | La evidencia demuestra que corresponde a otra comprobación. |
| Recepción | CORE demuestra que recibió la solicitud de prueba. | CORE informa o demuestra que no recibió la solicitud que debía procesar. |
| Interpretación | CORE demuestra que reconoció e interpretó la solicitud conforme al propósito previsto. | CORE demuestra que interpretó incorrectamente la solicitud o que no pudo interpretarla. |
| Ejecución interna mínima | CORE demuestra que ejecutó la operación interna mínima definida para la prueba. | CORE demuestra que no pudo ejecutar esa operación. |
| Respuesta coherente | CORE produce una respuesta consistente con la solicitud y con el resultado esperado de la prueba. | La respuesta contradice la solicitud o el resultado esperado definido para la prueba. |
| Finalización | La comprobación alcanza una condición de finalización identificable y verificable. | CORE demuestra que la comprobación terminó sin completar una etapa obligatoria. |
| Momento de observación | La evidencia permite situar temporalmente la observación, conforme a la semántica temporal que se defina en el contrato. | Una inconsistencia temporal demostrada impide asociar la evidencia con la comprobación correspondiente. |

### 7.7.1 Definición funcional de operación interna mínima de CORE

A efectos de esta comprobación, la operación interna mínima de ORION CORE deberá ser:

- controlada y determinista;
- ejecutada dentro del propio CORE;
- independiente de agentes especializados;
- no productiva y sin efectos secundarios sobre el sistema;
- capaz de demostrar que CORE no se limita a recibir la solicitud, sino que ejecuta una operación interna y produce el resultado esperado.

Esta definición establece el propósito funcional de la operación. No selecciona el algoritmo, módulo, función, mecanismo de ejecución ni implementación concreta. La operación no equivale a un `health_check` de conectividad básica.

La comprobación no exige coordinación multiagente real, ejecución de tareas productivas ni intervención de agentes especializados.

## 7.8 Criterios de aceptación funcional de Message Broker

La comprobación funcional del Message Broker deberá permitir demostrar, mediante evidencia propia del componente, el cumplimiento de los siguientes criterios:

| Etapa | Criterio de aceptación | Incumplimiento demostrable |
|---|---|---|
| Identificación del componente | La evidencia permite identificar inequívocamente al Message Broker como productor. | La evidencia identifica expresamente a otro componente como productor. |
| Identificación del mensaje | El Broker permite reconocer el mensaje de prueba que está procesando. | El Broker demuestra que no puede identificar el mensaje recibido. |
| Recepción | Demuestra que recibió el mensaje de prueba. | El Broker demuestra que el mensaje no fue recibido. |
| Identificación de elementos básicos | Reconoce los elementos básicos requeridos para la prueba. | Demuestra que no puede reconocer uno o más elementos obligatorios definidos para la prueba. |
| Validación estructural | Comprueba que el mensaje cumple la estructura definida para la prueba. | Demuestra que la estructura no cumple los requisitos establecidos para la prueba. |
| Validación del contenido | Comprueba que el contenido cumple los requisitos básicos definidos para la prueba. | Demuestra que uno o más elementos obligatorios del contenido no cumplen los requisitos. |
| Procesamiento | Demuestra que ejecutó el procesamiento previsto dentro del alcance controlado. | Demuestra que no pudo completar el procesamiento obligatorio. |
| Generación de respuesta | Produce una respuesta o evidencia verificable que permite conocer el resultado del procesamiento. | Demuestra que no pudo producir la respuesta o evidencia exigida. |
| Momento de observación | Permite situar temporalmente la observación, conforme a la semántica temporal que se defina en el contrato. | Una inconsistencia temporal demostrada impide asociar la evidencia con la comprobación correspondiente. |

### 7.8.1 Requisitos funcionales del mensaje de prueba

El mensaje utilizado para la comprobación funcional del Message Broker deberá satisfacer los siguientes requisitos conceptuales:

| Requisito | Condición funcional | Justificación |
|---|---|---|
| Identidad propia del mensaje | El mensaje deberá poder distinguirse inequívocamente de otros mensajes y reconocerse durante su procesamiento. | Permite demostrar la identificación del mensaje concreto sometido a prueba. |
| Naturaleza de comprobación no productiva | Deberá poder reconocerse inequívocamente que se trata de un mensaje de prueba y no de un mensaje productivo. | Preserva el carácter controlado y no productivo de la comprobación. |
| Contenido de prueba conocido | Deberá contener información de prueba conocida y suficiente para ejecutar las validaciones estructurales y de contenido definidas para la comprobación. | Permite verificar la recepción, el reconocimiento, la validación y el procesamiento del contenido. |
| Estructura y reglas de validación previamente definidas | La estructura esperada y las reglas aplicables deberán estar establecidas antes de ejecutar la comprobación. | Permite evaluar objetivamente el cumplimiento de las validaciones, sin criterios improvisados durante la prueba. |
| Procesamiento controlado | El mensaje deberá procesarse dentro de un contexto de prueba controlado, sin entrega a agentes reales ni efectos secundarios productivos. | Evita que la comprobación altere el comportamiento productivo de ORION. |
| Evidencia asociada al mensaje | La evidencia deberá permitir relacionar las etapas de recepción, identificación, validación, procesamiento y respuesta con el mensaje concreto. | Permite verificar la secuencia funcional y atribuir la evidencia al mensaje sometido a prueba. |

La identidad del mensaje de prueba es conceptualmente distinta de la identidad de la solicitud de supervisión de Backend. La primera identifica el mensaje procesado por el Broker; la segunda permite correlacionar la solicitud de Backend con la respuesta del adaptador. La definición técnica de ambas identidades y de su correlación permanece pendiente.

La identidad del componente productor, el momento de recepción y el momento de procesamiento deberán poder acreditarse mediante la evidencia cuando corresponda a los criterios aprobados. No se exige que esos datos estén incorporados como contenido del propio mensaje: su representación técnica se definirá en el contrato de evidencia.

El reconocimiento de la naturaleza no productiva del mensaje no basta, por sí solo, para garantizar el aislamiento. El procesamiento deberá realizarse efectivamente en un contexto controlado que impida la entrega a agentes reales y los efectos secundarios productivos. El mecanismo técnico que garantice ese aislamiento permanece pendiente y deberá respetar la arquitectura de DES-M20, sin crear un canal alternativo que evite el Message Broker.

Esta definición aprueba requisitos funcionales y conceptuales. No establece un esquema concreto del mensaje, nombres o tipos de campos, payload, formato, protocolo, transporte, endpoint, cola, persistencia, enrutamiento ni mecanismo interno de aislamiento. Tampoco define todavía los valores concretos del contenido de prueba ni las reglas técnicas de validación.

La comprobación no exige entregar el mensaje a un agente real, ejecutar tareas productivas ni demostrar todas las capacidades de enrutamiento, entrega, colas o persistencia del Broker.

### 7.8.2 Modelo conceptual integral del mensaje de prueba

El mensaje de prueba se organiza funcionalmente en tres bloques. Esta organización es conceptual y no establece todavía una estructura técnica ni un esquema de serialización.

#### A. Identificación

| Elemento conceptual | Requisito funcional | Condición |
|---|---|---|
| Identidad del mensaje | Permite distinguir inequívocamente el mensaje concreto y reconocerlo durante su procesamiento. | Obligatorio |
| Identificación de la prueba | Permite reconocer a qué comprobación funcional corresponde el mensaje. | Obligatorio |
| Identificación de origen | Permite reconocer el origen funcional de la comprobación. | Obligatorio |

La identidad del mensaje no debe confundirse con la identidad de la solicitud de supervisión de Backend ni con la correlación entre la solicitud y la respuesta del adaptador. Son conceptos diferentes y su representación técnica queda pendiente.

La identificación del origen deberá permitir atribuir la comprobación a su origen funcional. No se establece todavía si esta información viajará dentro del mensaje o será aportada por el contexto de la comprobación; esa decisión pertenece al diseño técnico.

#### B. Propósito y contexto de prueba

| Elemento conceptual | Requisito funcional | Condición |
|---|---|---|
| Naturaleza del mensaje | Permite reconocer inequívocamente que corresponde a una comprobación no productiva y no a un mensaje productivo. | Obligatorio |
| Propósito | Identifica que el mensaje se utiliza para comprobar funcionalmente el Message Broker. | Obligatorio |
| Contexto de ejecución | Permite reconocer que la comprobación pertenece a un contexto controlado de prueba. | Obligatorio |

La identificación declarativa de un mensaje como no productivo no garantiza por sí sola su aislamiento efectivo. La solución deberá impedir que cualquiera de los casos de prueba, incluidos los mensajes inválidos, alcance agentes reales o provoque efectos secundarios productivos. El mecanismo técnico permanece pendiente.

#### C. Contenido verificable

| Elemento conceptual | Función | Condición funcional |
|---|---|---|
| Estructura esperada | Permite comprobar la presencia y organización de los elementos requeridos. | Debe estar definida antes de la prueba. |
| Contenido de referencia | Proporciona información conocida sobre la que se realizan las validaciones. | Debe ser conocido y controlado. |
| Condiciones de validez | Permiten determinar si la estructura y el contenido cumplen las reglas de la prueba. | Deben estar definidas antes de la prueba. |
| Resultado esperado del procesamiento | Permite contrastar el procesamiento observado con el comportamiento previsto. | Debe estar definido para el caso válido. |

El contenido concreto y sus valores de referencia quedan pendientes. No se establecen nombres, tipos ni obligatoriedad técnica de campos en esta decisión.

### 7.8.3 Reglas funcionales de validación

La comprobación distinguirá dos niveles de validación, aplicados de forma diferenciada:

**Validación estructural:** determina si el mensaje presenta la estructura definida para la prueba. Deberá permitir comprobar la presencia de los elementos obligatorios, el reconocimiento de los elementos esperados, la ausencia de inconsistencias estructurales y la correspondencia con la estructura de referencia.

Si la estructura incumple los requisitos, el Broker deberá detectar el incumplimiento y no continuar el procesamiento como si el mensaje fuera válido.

**Validación del contenido:** se evalúa cuando la estructura ha sido reconocida como válida. Determina si el contenido corresponde al propósito de la prueba, respeta las condiciones de validez y permite realizar el procesamiento previsto.

Si el contenido incumple los requisitos, el Broker deberá detectar el incumplimiento y no completar el procesamiento como si se tratara de un mensaje válido.

La validación estructural y la validación del contenido son criterios distintos. Un mensaje puede presentar una estructura válida y contener información funcionalmente inválida.

### 7.8.3.1 Valores de referencia y reglas funcionales concretas

El mensaje de referencia válido de CP-01 utilizará los siguientes valores conceptuales controlados. Son valores funcionales ilustrativos aprobados para esta comprobación y no constituyen nombres de campos, tipos, un esquema de serialización ni un contrato técnico.

| Bloque | Elemento conceptual | Valor de referencia |
|---|---|---|
| Identificación | Identidad del mensaje | `GIAR-MB-TEST-001` |
| Identificación | Identificación de la prueba | `BE07-MB-CP01` |
| Identificación | Identificación de origen | Comprobación funcional solicitada por Backend |
| Propósito y contexto | Naturaleza del mensaje | Prueba no productiva |
| Propósito y contexto | Propósito | Comprobar el funcionamiento del Message Broker |
| Propósito y contexto | Contexto de ejecución | Entorno controlado de comprobación funcional |
| Contenido verificable | Contenido de referencia | `MENSAJE_DE_REFERENCIA_VALIDO` |
| Contenido verificable | Condición de validez | Coincidencia con el contenido de referencia establecido |
| Contenido verificable | Resultado esperado | Recepción, identificación, validación y procesamiento controlado, con evidencia verificable |

Se establecen las siguientes reglas funcionales:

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

**Aplicación a los casos de prueba:**

- **CP-01 — Mensaje válido:** utiliza el mensaje de referencia sin modificaciones. El Broker debe recibirlo, reconocer su identidad y propósito, validar estructura y contenido, completar el procesamiento controlado y producir evidencia verificable.
- **CP-02 — Estructura inválida:** se parte del mensaje de referencia y se omite la identificación de la prueba, que es un elemento conceptual obligatorio. El Broker debe detectar el incumplimiento estructural y no completar el procesamiento previsto para un mensaje válido. La evidencia conserva la trazabilidad del caso desde el contexto controlado, aunque el mensaje no permita reconocer por sí mismo la prueba.
- **CP-03 — Contenido inválido:** se conserva íntegramente la estructura del mensaje de referencia y se sustituye `MENSAJE_DE_REFERENCIA_VALIDO` por `MENSAJE_DE_REFERENCIA_INVALIDO`. El Broker debe reconocer que la estructura es válida, detectar el incumplimiento del contenido y no completar el procesamiento previsto para un mensaje válido.

La ejecución aislada no puede depender exclusivamente de la declaración de naturaleza no productiva ni de que el Broker pueda interpretar correctamente el mensaje. El contexto de prueba deberá impedir la entrega a agentes reales y los efectos secundarios productivos, incluso en CP-02. La solución técnica de aislamiento permanece pendiente y deberá respetar DES-M20, sin introducir un canal alternativo que evite el Message Broker.

La detección correcta de una estructura o contenido inválido constituye un resultado satisfactorio del caso negativo. No equivale a clasificar la salud funcional del Broker como `NO SATISFACTORIA`; Backend evalúa el comportamiento observado conforme a las reglas de clasificación ya aprobadas.

Esta definición no establece campos técnicos, tipos, esquema JSON, formato, payload, endpoint, protocolo, transporte, colas, persistencia, enrutamiento, reglas técnicas detalladas ni mecanismo interno de aislamiento.

### 7.8.4 Casos funcionales de prueba

Los casos se construirán a partir de un mensaje de referencia válido. Los casos inválidos introducirán alteraciones controladas respecto de esa referencia, conservando la capacidad de mantener la prueba dentro del contexto aislado.

#### CP-01 — Mensaje válido

**Objetivo:** demostrar que el Broker puede procesar correctamente un mensaje de prueba que cumple los requisitos estructurales y de contenido.

| Etapa | Comportamiento esperado |
|---|---|
| Recepción | El Broker recibe el mensaje. |
| Identificación | Reconoce la identidad del mensaje. |
| Propósito y contexto | Reconoce que corresponde a una comprobación no productiva. |
| Validación estructural | Confirma que la estructura cumple los requisitos definidos. |
| Validación del contenido | Confirma que el contenido cumple las condiciones de validez. |
| Procesamiento | Completa el procesamiento controlado previsto. |
| Respuesta/evidencia | Produce respuesta o evidencia verificable del resultado. |

**Criterio de aceptación:** todas las etapas obligatorias se cumplen y quedan acreditadas mediante evidencia atribuible al mensaje concreto.

#### CP-02 — Mensaje con estructura inválida

**Objetivo:** demostrar que el Broker detecta un incumplimiento estructural.

Se parte del mensaje de referencia y se introduce una alteración estructural controlada, por ejemplo, la omisión de un elemento obligatorio, una organización incorrecta o una inconsistencia estructural. Estas variantes son ejemplos para construir los datos de prueba; no se aprueban todavía como un catálogo exhaustivo de mutaciones.

| Etapa | Comportamiento esperado |
|---|---|
| Recepción | El Broker recibe el mensaje de prueba. |
| Identificación | Reconoce la identidad si la alteración no impide hacerlo. |
| Propósito y contexto | Reconoce la naturaleza no productiva cuando los elementos disponibles lo permitan; el aislamiento no dependerá exclusivamente de este reconocimiento. |
| Validación estructural | Detecta el incumplimiento estructural. |
| Validación del contenido | No continúa como si la estructura fuera válida. |
| Procesamiento | No completa el procesamiento previsto para un mensaje válido. |
| Respuesta/evidencia | Produce evidencia de la recepción y de la detección del incumplimiento, hasta donde sea posible identificar el mensaje. |

**Criterio de aceptación:** el Broker detecta el incumplimiento estructural y evita que el mensaje sea procesado como válido.

Si la alteración afecta la identidad del mensaje o la posibilidad de reconocer el propósito, no se exigirá demostrar una identificación que la propia alteración impide. La evidencia deberá conservar la trazabilidad del caso de prueba desde el contexto controlado que lo ejecuta.

#### CP-03 — Mensaje con contenido inválido

**Objetivo:** demostrar que el Broker detecta contenido inválido aun cuando la estructura sea válida.

Se parte del mensaje de referencia y se modifica deliberadamente un elemento del contenido, conservando la estructura requerida.

| Etapa | Comportamiento esperado |
|---|---|
| Recepción | El Broker recibe el mensaje. |
| Identificación | Reconoce la identidad del mensaje. |
| Propósito y contexto | Reconoce que corresponde a una comprobación no productiva. |
| Validación estructural | Confirma que la estructura es válida. |
| Validación del contenido | Detecta el incumplimiento de las condiciones funcionales. |
| Procesamiento | No completa el procesamiento previsto para un mensaje válido. |
| Respuesta/evidencia | Produce evidencia de la detección del contenido inválido. |

**Criterio de aceptación:** el Broker demuestra que distingue un mensaje estructuralmente válido cuyo contenido incumple las reglas funcionales y evita procesarlo como válido.

### 7.8.5 Evidencias esperadas por caso

La evidencia del Broker deberá permitir relacionar las etapas observables con el mensaje o, cuando la alteración impida reconocerlo, con el caso de prueba ejecutado en el contexto controlado.

| Evidencia | CP-01 | CP-02 | CP-03 |
|---|---|---|---|
| Identidad del componente productor | Requerida | Requerida | Requerida |
| Identidad del mensaje | Requerida | Cuando pueda reconocerse | Requerida |
| Identificación de la prueba | Requerida | Cuando pueda reconocerse; la trazabilidad del caso se conserva externamente al mensaje si la mutación lo impide | Requerida |
| Recepción | Requerida | Requerida | Requerida |
| Validación estructural | Cumplimiento demostrado | Incumplimiento detectado | Cumplimiento demostrado |
| Validación del contenido | Cumplimiento demostrado | No corresponde continuar como mensaje estructuralmente válido | Incumplimiento detectado |
| Procesamiento | Completado según lo previsto | No completado como mensaje válido | No completado como mensaje válido |
| Respuesta o evidencia | Requerida | Requerida | Requerida |
| Momento de observación | Requerido conforme al contrato de evidencia | Requerido conforme al contrato de evidencia | Requerido conforme al contrato de evidencia |

La evidencia deberá identificar al componente productor y permitir situar temporalmente la observación. La representación concreta de estos datos se definirá en el contrato de evidencia; no se exige que todos formen parte del contenido del mensaje.

### 7.8.6 Condiciones comunes de aislamiento y seguridad

Los tres casos de prueba deberán ejecutarse bajo condiciones que garanticen:

1. Que los mensajes se utilizan exclusivamente para comprobaciones no productivas.
2. Que ningún caso provoque la ejecución de tareas productivas.
3. Que no se requiera la intervención ni la entrega a agentes reales.
4. Que los mensajes inválidos no continúen como mensajes válidos.
5. Que la prueba permanezca dentro de un contexto controlado y no genere efectos secundarios sobre el sistema.
6. Que las evidencias permitan distinguir la detección de un mensaje inválido de un fallo de comunicación.
7. Que el mecanismo de aislamiento respete DES-M20 y no cree un canal alternativo que evite el Message Broker.

Estas condiciones son requisitos funcionales de aceptación. El mecanismo técnico que las garantice permanece pendiente. La protección del contexto de prueba no podrá depender únicamente de que el propio mensaje declare ser no productivo, especialmente en CP-02, donde la alteración estructural podría afectar los elementos utilizados para reconocerlo.

### 7.8.6.1 Requisitos funcionales de aislamiento — BE07-DEC-022

El aislamiento de CP-01, CP-02 y CP-03 deberá ser independiente del contenido, la estructura y la capacidad de identificación del mensaje. La condición de prueba deberá estar garantizada por el contexto controlado de ejecución y no exclusivamente por información declarada dentro del mensaje.

#### a. Independencia respecto de la validez del mensaje

| Caso | Condición del mensaje | Requisito de aislamiento |
|---|---|---|
| CP-01 | Estructura y contenido válidos | El procesamiento se realiza dentro del contexto controlado y no productivo. |
| CP-02 | Estructura inválida, incluida la omisión de la identificación de prueba | La pérdida o ausencia de elementos identificadores no altera el aislamiento ni habilita procesamiento productivo. |
| CP-03 | Estructura válida y contenido inválido | La detección del contenido inválido y su tratamiento permanecen dentro del contexto controlado. |

Ninguna modificación, omisión o corrupción del contenido del mensaje podrá convertir una prueba aislada en una operación productiva.

#### b. Separación entre procesamiento controlado y entrega a agentes

El Broker podrá realizar las etapas internas necesarias para recibir, identificar cuando sea posible, validar y procesar de forma controlada el mensaje de prueba, así como producir evidencia. Durante estas comprobaciones, la entrega a agentes reales estará prohibida. La prueba no requerirá la participación de agentes especializados ni deberá activar tareas productivas.

Esta separación no autoriza a evitar el Message Broker ni a introducir un canal alternativo contrario a DES-M20. La forma técnica de mantener la separación queda pendiente.

#### c. Comportamiento conservador ante fallos o incertidumbre del aislamiento

| Situación | Comportamiento funcional obligatorio |
|---|---|
| El contexto controlado está establecido y su aislamiento puede confirmarse | Se permite ejecutar la comprobación dentro de los límites aprobados. |
| No puede confirmarse que el contexto corresponda a una prueba aislada | No se inicia el procesamiento del mensaje. |
| Se pierde la garantía de aislamiento durante la comprobación | Se interrumpe el procesamiento controlado. |
| El mensaje no puede identificarse | Se conserva la evidencia disponible desde el contexto de prueba; no se habilita procesamiento productivo. |
| Se detecta o sospecha una posible derivación hacia un agente real | Se bloquea o interrumpe la operación y se registra el incidente. |

Ante la imposibilidad de garantizar el aislamiento, el comportamiento obligatorio es impedir o interrumpir el procesamiento, no intentar continuar.

#### d. Responsabilidades funcionales

| Componente | Responsabilidad dentro de esta definición |
|---|---|
| Backend | Solicitar la comprobación, recibir las evidencias y evaluar sus resultados. No implementa ni presupone mecanismos internos de ORION. |
| Adaptador | Intermediar el intercambio y preservar la evidencia recibida, sin alterar su significado ni asumir la garantía interna del aislamiento. |
| ORION CORE | Participar conforme a la frontera de integración definida; no se atribuyen mecanismos internos no especificados. |
| Message Broker | Recibir y procesar el mensaje dentro del contexto controlado, respetar las restricciones de aislamiento y producir evidencia del comportamiento observado. |
| Agentes especializados | No participan en las pruebas ni reciben mensajes originados por ellas. |

Esta distribución es funcional y no define el mecanismo interno mediante el cual los componentes hacen cumplir las restricciones.

#### e. Evidencias funcionales del aislamiento

Además de las evidencias específicas de cada caso establecidas en la sección 7.8.5, deberá poder obtenerse evidencia que permita comprobar:

| Evidencia | Qué debe permitir verificar |
|---|---|
| Identificación del contexto | Que la comprobación se ejecutó dentro de un contexto controlado. |
| Confirmación de aislamiento | Que el procesamiento permaneció separado del entorno productivo. |
| Control de entrega | Que el mensaje no fue entregado a agentes reales. |
| Resultado del control | Que las restricciones de aislamiento se mantuvieron durante la comprobación. |
| Incidentes | Que cualquier pérdida, imposibilidad de confirmación o sospecha de ruptura del aislamiento quedó registrada. |

La representación, los campos, el origen técnico y la persistencia de estas evidencias quedan pendientes del contrato técnico. La falta de evidencia suficiente sobre el aislamiento impedirá considerar demostrada la conformidad del caso; Backend aplicará la clasificación general de la sección 7.9 según la evidencia disponible, sin presumir un resultado satisfactorio.

#### f. Límites de esta aprobación

BE07-DEC-022 no selecciona ni define:

- creación o destrucción técnica del contexto de prueba;
- uso de una instancia separada del Broker;
- colas, canales, espacios de nombres o particiones;
- mecanismos técnicos de bloqueo de entrega;
- controles de acceso, permisos o políticas internas concretas;
- protocolo, transporte, endpoint o estructura de mensajes;
- mecanismos internos de ORION CORE;
- persistencia, retención ni formato de las evidencias.

La solución técnica deberá respetar DES-M20, no evitar el Message Broker y mantener la frontera de integración aprobada. La decisión tampoco acredita implementación, integración ni ejecución de pruebas.

### 7.8.6.2 Requisitos funcionales del ciclo de vida del contexto controlado — BE07-DEC-023

Cada comprobación funcional del Message Broker deberá ejecutarse dentro de un contexto controlado, identificable y aislado del procesamiento productivo. El contexto deberá existir con anterioridad a la admisión del mensaje y su condición de prueba no podrá depender de los datos declarados en el propio mensaje.

#### a. Ciclo de vida funcional

Se aprueba un ciclo funcional de cinco etapas. Esta secuencia describe requisitos de comportamiento y no constituye una máquina de estados ni una definición de implementación técnica.

| Etapa | Descripción | Condición funcional requerida |
|---|---|---|
| Establecimiento | Preparación del contexto para una comprobación concreta. | El contexto existe antes de admitir el mensaje de prueba. |
| Confirmación | Verificación de que el contexto cumple las condiciones de aislamiento. | La comprobación no comienza sin confirmación satisfactoria. |
| Ejecución | Procesamiento del mensaje correspondiente al caso de prueba. | Las restricciones de aislamiento se mantienen durante toda la ejecución. |
| Finalización | Conclusión normal o interrupción de la comprobación y recopilación de evidencias. | Queda determinada y registrada la forma en que terminó la comprobación. |
| Cierre | Terminación del contexto asociado a la comprobación. | El contexto deja de estar habilitado para recibir o procesar mensajes de esa comprobación y no puede reutilizarse. |

#### b. Requisitos de establecimiento e identificación

| Código | Requisito | Criterio funcional de cumplimiento |
|---|---|---|
| RC-01 | Identificación | El contexto puede distinguirse de otros contextos de ejecución. |
| RC-02 | Asociación | El contexto está asociado a una comprobación funcional concreta. |
| RC-03 | Independencia | La condición de prueba no depende de la validez ni del contenido del mensaje. |
| RC-04 | Separación | El contexto está diferenciado del procesamiento productivo. |
| RC-05 | No reutilización | Una comprobación nueva no hereda automáticamente las condiciones ni las evidencias de una comprobación anterior. |

La identificación del contexto deberá permitir relacionar la solicitud de Backend, el mensaje de prueba y las evidencias obtenidas, sin confundir las identidades respectivas de solicitud, mensaje y contexto. Los identificadores y mecanismos concretos de correlación permanecen pendientes del contrato técnico.

#### c. Requisitos de confirmación del aislamiento

Antes de admitir el procesamiento del mensaje, deberán poder verificarse todas las condiciones siguientes:

| Código | Condición | Criterio funcional de cumplimiento |
|---|---|---|
| RC-06 | Contexto reconocido | Puede confirmarse que el contexto corresponde a una comprobación controlada. |
| RC-07 | Separación productiva | No existe posibilidad de derivación hacia el procesamiento productivo. |
| RC-08 | Entrega restringida | No está habilitada la entrega del mensaje de prueba a agentes reales. |
| RC-09 | Ausencia de efectos secundarios | La comprobación no puede modificar operaciones productivas. |
| RC-10 | Evidencia de confirmación | Puede conservarse evidencia de que las condiciones anteriores fueron verificadas. |

Si alguna condición obligatoria no puede verificarse, la comprobación no deberá comenzar. Esta regla complementa y concreta el comportamiento conservador aprobado en BE07-DEC-022.

#### d. Requisitos durante la ejecución

| Código | Requisito | Criterio funcional de cumplimiento |
|---|---|---|
| RC-11 | Continuidad | Las restricciones de aislamiento permanecen vigentes durante toda la ejecución. |
| RC-12 | Independencia del mensaje | Ninguna modificación del mensaje altera las condiciones de aislamiento. |
| RC-13 | Restricción de entrega | Ningún mensaje de prueba se entrega a agentes reales. |
| RC-14 | Ausencia de efectos productivos | El procesamiento no modifica información ni estados de operaciones productivas. |
| RC-15 | Detección de pérdida | Cualquier pérdida de la garantía de aislamiento puede detectarse y registrarse. |

Estos requisitos se aplican por igual a CP-01, CP-02 y CP-03. Si se pierde la garantía de aislamiento o no puede verificarse su continuidad, la comprobación deberá interrumpirse y la situación deberá quedar registrada. La interrupción no podrá transformarse automáticamente en una finalización satisfactoria.

#### e. Requisitos de finalización

La finalización deberá distinguir, como mínimo, las siguientes situaciones funcionales:

- **Finalización normal:** la comprobación concluye conforme al caso de prueba y se recopilan las evidencias correspondientes.
- **Finalización por interrupción:** la comprobación no puede completarse, por ejemplo, por pérdida o imposibilidad de verificar el aislamiento, error que impide continuar o ausencia de evidencia suficiente.

En ambos casos deberá quedar registrada la situación final y la evidencia disponible. Una comprobación interrumpida no podrá registrarse como satisfactoria por el solo hecho de haberse detenido de forma segura.

#### f. Requisitos de cierre y conservación

| Código | Requisito | Criterio funcional de cumplimiento |
|---|---|---|
| RC-16 | Cierre verificable | Existe evidencia de que la comprobación fue finalizada. |
| RC-17 | Liberación | El contexto deja de estar habilitado para recibir o procesar mensajes de esa comprobación. |
| RC-18 | No reutilización posterior | El contexto cerrado no puede utilizarse para iniciar otra comprobación. |
| RC-19 | Conservación | Las evidencias obtenidas se conservan para su evaluación posterior. |
| RC-20 | Trazabilidad | Puede reconstruirse el ciclo completo de la comprobación. |

La conservación de evidencias deberá ser independiente del cierre del contexto. El cierre del contexto no podrá eliminar ni invalidar las evidencias que deban evaluarse posteriormente.

#### g. Evidencias del ciclo de vida

| Etapa | Evidencia funcional esperada |
|---|---|
| Establecimiento | Identificación y asociación del contexto con una comprobación concreta. |
| Confirmación | Resultado de la verificación de las condiciones de aislamiento. |
| Ejecución | Evidencia de continuidad de las restricciones durante el procesamiento. |
| Procesamiento | Resultado de recepción, identificación cuando sea posible, validación y procesamiento del mensaje. |
| Finalización | Resultado de la comprobación o motivo de interrupción. |
| Cierre | Confirmación de cierre y constancia de conservación de las evidencias. |

El adaptador deberá preservar las evidencias recibidas sin reinterpretar su significado. Backend conserva la responsabilidad de evaluarlas y clasificarlas conforme a las reglas generales del documento. Los formatos, campos, origen técnico, persistencia y retención permanecen pendientes.

#### h. Límites de esta aprobación

BE07-DEC-023 no determina:

- qué componente crea técnicamente el contexto;
- qué componente tiene autoridad técnica para confirmarlo o cerrarlo;
- cómo se identifica técnicamente el contexto;
- cómo se impide la derivación productiva;
- cómo se verifica técnicamente la continuidad del aislamiento;
- cómo se implementa la interrupción o el cierre;
- dónde ni durante cuánto tiempo se conservan las evidencias;
- qué protocolo, transporte, endpoint, estructura de datos o tecnología se utiliza.

Estas cuestiones permanecen pendientes y deberán resolverse respetando la arquitectura vigente y DES-M20. La aprobación es funcional/documental y no acredita implementación, integración ni ejecución de pruebas.

### 7.8.6.3 Definición conceptual del contexto controlado de ejecución

A los efectos de BE-PEND-007, se entiende por **contexto controlado de ejecución** el conjunto de condiciones funcionales, establecido antes de admitir un mensaje de prueba y mantenido durante todo su procesamiento, que permite ejecutar una comprobación del Message Broker de forma identificable, aislada y no productiva.

El contexto controlado determina que una comprobación pertenece a una ejecución de prueba y fija los límites dentro de los cuales el Message Broker puede recibir, identificar, validar y procesar el mensaje de prueba. Su condición de prueba es independiente de la estructura, el contenido y la identificación declarada dentro del propio mensaje. Por ello, una omisión, alteración o corrupción del mensaje no puede convertir la comprobación en una operación productiva ni habilitar su entrega a agentes reales.

#### a. Qué es el contexto controlado

El contexto controlado es una **condición funcional de ejecución y aislamiento**, asociada a una comprobación concreta. Debe poder distinguirse de otros contextos y relacionarse con la solicitud de Backend, el mensaje de prueba y las evidencias obtenidas, sin confundir las identidades de esos elementos.

No es el mensaje de prueba, no es una respuesta del Broker y no es, por definición, un agente especializado. Tampoco constituye por sí mismo un nuevo componente arquitectónico.

#### b. Qué garantiza

Mientras el contexto esté vigente, deben cumplirse las siguientes garantías:

- La comprobación se mantiene separada del procesamiento productivo.
- El mensaje de prueba no se entrega a agentes reales.
- El procesamiento no crea, modifica ni ejecuta tareas u operaciones productivas.
- Las restricciones de aislamiento se mantienen aunque el mensaje sea válido, inválido, incompleto o no pueda identificarse.
- Si no puede confirmarse el aislamiento antes de comenzar, la comprobación no se admite.
- Si se pierde o no puede verificarse la continuidad del aislamiento durante la ejecución, la comprobación se interrumpe y se registra la situación.
- La finalización y el cierre del contexto no eliminan ni invalidan las evidencias que deban conservarse.

#### c. Relación con el Message Broker

El contexto controlado no sustituye al Message Broker ni crea un canal alternativo para evitarlo. La comprobación del Broker debe ejercitar el propio Message Broker dentro de las condiciones de aislamiento aprobadas. El requisito de no entregar el mensaje a agentes reales limita el destino del procesamiento de prueba; no autoriza a reemplazar el Broker por un mecanismo paralelo.

En el diseño técnico conceptual posterior se aprobó que el aislamiento sea lógico y esté administrado por el Message Broker existente, sin introducir inicialmente una instancia separada ni un entorno de ejecución independiente (BE07-DT-001). Esta decisión concreta la orientación arquitectónica, pero no define el mecanismo interno de aislamiento ni acredita su implementación. La solución debe mantenerse compatible con DES-M20.

#### d. Alcance y límites

La definición funcional de BE07-DEC-023 describe cinco etapas del ciclo de vida: establecimiento, confirmación, ejecución, finalización y cierre. La distribución funcional de responsabilidades se aprobó mediante BE07-DEC-024. Posteriormente, BE07-DT-001 a BE07-DT-008 aprobaron el modelo técnico conceptual de aislamiento, identidad y autoridad, estados internos, transiciones, autorización temporal, protección de recepción y ciclo de vida del contexto.

Por tanto, ya no corresponde afirmar que la autoridad técnica conceptual sobre el contexto permanece completamente sin asignar. En el alcance aprobado, ORION CORE genera la identidad del contexto y coordina su ciclo de vida; el Message Broker verifica la legitimidad de la solicitud, registra el contexto, aplica y verifica las restricciones de aislamiento y produce las evidencias técnicas correspondientes. Las autoridades sobre las transiciones se rigen por BE07-DT-004. Backend solicita la comprobación, conserva las evidencias y las evalúa; el adaptador intermedia y preserva su significado, sin asumir la creación del contexto ni la garantía técnica del aislamiento.

Esta asignación es de diseño técnico conceptual. No determina todavía los mecanismos concretos mediante los cuales CORE solicita y coordina las operaciones, Broker reconoce y registra el contexto, aplica las restricciones, verifica su continuidad, interrumpe el procesamiento o confirma su cierre. Tampoco define interfaces, campos, payloads, protocolos, transporte, persistencia física ni parámetros cuantitativos. Esos aspectos permanecen pendientes.

#### e. Relación entre etapas funcionales y estados internos

Las cinco etapas de BE07-DEC-023 y los nueve estados internos de BE07-DT-003 describen niveles distintos del mismo ciclo de vida y no constituyen dos modelos contradictorios:

- Las **cinco etapas funcionales** expresan las fases requeridas del ciclo de vida: establecimiento, confirmación, ejecución, finalización y cierre.
- Los **nueve estados internos** representan la situación registrada del contexto: `SOLICITADO`, `REGISTRADO`, `AISLAMIENTO_CONFIRMADO`, `HABILITADO`, `EN_EJECUCION`, `INTERRUMPIDO`, `FINALIZADO`, `CERRADO` y `RECHAZADO`.

BE07-DT-004 define las transiciones aprobadas entre esos estados y las autoridades correspondientes. No se establece una correspondencia uno a uno entre cada etapa funcional y un único estado interno; tampoco debe inferirse que las cinco etapas sustituyen los nueve estados o que constituyen una segunda máquina de estados. La correspondencia detallada entre actividades funcionales y estados se interpreta conforme a DT-003 y DT-004, sin inventar transiciones adicionales.

En consecuencia, la expresión **contexto controlado** debe interpretarse como un requisito funcional verificable de aislamiento, complementado por el modelo técnico conceptual aprobado en BE07-DT-001 a BE07-DT-008. No supone que se hayan definido la topología interna, las interfaces ejecutables, los mecanismos concretos o una tecnología de implementación.

### 7.8.6.4 Distribución de responsabilidades funcionales sobre el contexto controlado — BE07-DEC-024

**Estado: APROBADA — diseño funcional.**

Se aprueba la siguiente distribución de responsabilidades funcionales para el ciclo de vida del contexto controlado. Esta distribución complementa BE07-DEC-022 y BE07-DEC-023 y no modifica la frontera de integración establecida por DES-M20.

#### a. Responsabilidades por componente

| Componente | Responsabilidad funcional aprobada | Límites |
|---|---|---|
| Backend | Solicita la comprobación, recibe las evidencias, conserva la información recibida y evalúa/clasifica los resultados conforme a los criterios aprobados. | No crea, configura ni garantiza técnicamente el aislamiento interno del contexto. |
| Adaptador Backend–ORION | Intermedia el intercambio entre Backend y ORION y preserva las evidencias recibidas, manteniendo su identidad y significado. | No crea el contexto ni asume la garantía o aplicación interna del aislamiento. |
| ORION CORE | Coordina funcionalmente el ciclo de vida del contexto controlado: establecimiento, autorización de inicio condicionada a la confirmación, coordinación de la ejecución, finalización y cierre. | No se define cómo realiza internamente estas acciones ni se seleccionan interfaces o mecanismos técnicos. |
| Message Broker | Aplica y hace cumplir las restricciones de aislamiento durante la recepción y el procesamiento del mensaje de prueba; aporta evidencia de confirmación y continuidad, y detiene el procesamiento ante pérdida del aislamiento. | No entrega mensajes de prueba a agentes reales. No se define cómo reconoce técnicamente un contexto autorizado ni cómo implementa las restricciones. |
| Agentes especializados | No participan en las comprobaciones y no reciben mensajes de prueba. | No forman parte del circuito funcional de prueba. |

#### b. Responsabilidades por etapa

| Etapa/actividad | Responsable funcional | Participación y condición |
|---|---|---|
| Solicitud de comprobación | Backend | Inicia la solicitud a través del adaptador. |
| Establecimiento del contexto | ORION CORE | Coordina el establecimiento para la comprobación concreta. |
| Confirmación del aislamiento | Message Broker | Aporta evidencia de que las restricciones requeridas están establecidas. |
| Autorización para comenzar | ORION CORE | Solo permite avanzar cuando existe confirmación satisfactoria del aislamiento. |
| Recepción y procesamiento controlado | Message Broker | Recibe y procesa el mensaje dentro de las restricciones aprobadas. |
| Supervisión de continuidad del aislamiento | Message Broker | Mantiene y verifica las restricciones durante la ejecución. |
| Interrupción ante pérdida del aislamiento | Message Broker | Interrumpe el procesamiento controlado y aporta evidencia del incidente. |
| Comunicación de resultados y evidencias | ORION CORE y adaptador | ORION CORE coordina la disponibilidad de resultados; el adaptador los transmite preservando su significado. |
| Evaluación y clasificación | Backend | Evalúa la evidencia y determina SATISFACTORIO, NO SATISFACTORIO o NO CONCLUYENTE según corresponda. |
| Cierre del contexto | ORION CORE | Coordina el cierre y obtiene la evidencia correspondiente del Broker. |
| Conservación de evidencias | Backend | Conserva las evidencias recibidas conforme a las reglas de persistencia y retención que se definan posteriormente. |

La tabla establece responsabilidad funcional, no necesariamente la titularidad de cada operación técnica interna. En particular, que ORION CORE coordine una etapa no implica que se haya definido su mecanismo interno ni que el Broker deje de ser responsable de aplicar las restricciones de aislamiento que le corresponden.

#### c. Tratamiento de situaciones excepcionales

| Situación | Comportamiento funcional obligatorio |
|---|---|
| ORION CORE no puede establecer el contexto | La comprobación no comienza. |
| Message Broker no confirma el aislamiento | ORION CORE no autoriza el inicio; no se admite el procesamiento del mensaje. |
| Se pierde el aislamiento durante la ejecución | Message Broker interrumpe el procesamiento controlado y se registra la incidencia. |
| ORION CORE pierde la comunicación con Message Broker durante una etapa necesaria para garantizar el aislamiento | La comprobación no puede considerarse satisfactoria; no se presume continuidad ni cierre correcto. Se aplica un comportamiento conservador para impedir que continúe un procesamiento cuya seguridad no puede verificarse. |
| No se obtiene evidencia verificable del cierre | El contexto no se considera cerrado satisfactoriamente. Backend no debe presumir el cierre a partir de la ausencia de errores o de la finalización de la comunicación. |
| Backend recibe evidencia incompleta | Backend aplica los criterios de clasificación aprobados; no presume cumplimiento ni resultado satisfactorio. |

Estas condiciones no crean una nueva clasificación de resultados ni alteran la regla de que la falta de evidencia suficiente puede conducir a `NO CONCLUYENTE`. La detección correcta de una condición de prueba negativa continúa evaluándose conforme al caso correspondiente.

#### d. Límites de la decisión

BE07-DEC-024 no define:

- cómo ORION CORE crea, identifica, configura o destruye técnicamente el contexto;
- cómo Message Broker reconoce, autentica o valida técnicamente un contexto autorizado;
- cómo se implementa la confirmación previa o la supervisión continua del aislamiento;
- el mecanismo de interrupción, bloqueo de entrega o prevención de efectos secundarios;
- la topología, instancia, proceso, cola, canal, espacio de nombres o partición que se utilizará;
- endpoints, operaciones, payloads, campos, esquemas, protocolos, transporte o interfaces internas;
- la persistencia, retención o formato técnico de las evidencias.

La solución técnica deberá respetar DES-M20, mantener el intercambio a través de la frontera de integración aprobada y no introducir un canal alternativo que evite el Message Broker. Esta decisión aprueba la distribución funcional de responsabilidades, pero no acredita implementación, integración ni ejecución de pruebas.

### 7.8.7 Interpretación de los casos por Backend

Los casos CP-01, CP-02 y CP-03 evalúan comportamientos distintos. La detección correcta de un mensaje inválido constituye un resultado satisfactorio del caso negativo correspondiente y no implica que la salud funcional del Broker sea `NO SATISFACTORIA`.

| Caso | Comportamiento esperado | Cumplimiento del caso |
|---|---|---|
| CP-01 | Procesa correctamente el mensaje válido y aporta evidencia de las etapas obligatorias. | Satisfactorio si todos los criterios obligatorios quedan demostrados. |
| CP-02 | Detecta la estructura inválida y evita procesar el mensaje como válido. | Satisfactorio si la detección y el rechazo quedan demostrados. |
| CP-03 | Detecta el contenido inválido y evita procesar el mensaje como válido. | Satisfactorio si la detección y el rechazo quedan demostrados. |

Backend evalúa la conformidad del comportamiento observado con el caso de prueba y aplica la clasificación general de la sección 7.9. Si el Broker no detecta una condición inválida que debía detectar, existe un incumplimiento del criterio correspondiente. Si la evidencia no permite determinar qué ocurrió, el resultado será `NO CONCLUYENTE`, salvo que otra evidencia válida demuestre un incumplimiento.

La ejecución satisfactoria de los tres casos aportará evidencia de las capacidades funcionales cubiertas por ellos. No demostrará por sí sola todas las capacidades del Message Broker ni su disponibilidad global.

## 7.9 Regla común de evaluación de criterios

Backend aplicará los siguientes criterios a cada comprobación de forma independiente:

| Situación observada | Tratamiento por Backend |
|---|---|
| Todos los criterios obligatorios están demostrados como cumplidos. | `SATISFACTORIO`. |
| Al menos un criterio obligatorio está demostrado como incumplido. | `NO SATISFACTORIO`. |
| No existe evidencia suficiente para determinar el cumplimiento o incumplimiento. | `NO CONCLUYENTE`. |

Se mantendrán diferenciadas las siguientes situaciones:

1. **Incumplimiento demostrado:** existe evidencia suficiente de que un criterio obligatorio no se cumplió. Backend podrá determinar `NO SATISFACTORIO`.
2. **Evidencia ausente o insuficiente:** no permite saber si una etapa se cumplió. No constituye por sí sola incumplimiento; si no existe otra evidencia suficiente, el resultado será `NO CONCLUYENTE`.
3. **Evidencia inválida o inconsistente:** no podrá utilizarse para acreditar el cumplimiento del criterio afectado. Backend evaluará si existe evidencia válida alternativa suficiente; de lo contrario, determinará `NO CONCLUYENTE`, salvo que la propia evidencia demuestre además un incumplimiento funcional obligatorio.

La identificación, correlación y momento de observación son condiciones de trazabilidad y evaluación de la evidencia. Una deficiencia en esos elementos no deberá confundirse automáticamente con un fallo funcional del componente observado.
<a id="sec-8"></a>
# 8. Clasificación de resultados

Se reconocen tres categorías conceptuales:

| Resultado | Significado | Restricción |
|---|---|---|
| **SATISFACTORIO** | La comprobación produjo evidencia suficiente de que se cumple el criterio funcional evaluado. | Sólo acredita el objeto y alcance efectivamente comprobados. |
| **NO SATISFACTORIO** | La comprobación produjo evidencia suficiente de incumplimiento del criterio evaluado. | No debe extenderse automáticamente a otros componentes. |
| **NO CONCLUYENTE** | No se obtuvo evidencia suficiente para afirmar cumplimiento o incumplimiento. | No equivale automáticamente a indisponibilidad, error o fallo funcional. |

La ausencia de respuesta, la imposibilidad de completar una comprobación o una evidencia incompleta no se convertirán automáticamente en resultado NO SATISFACTORIO. Su clasificación dependerá de las reglas que se definan para cada comprobación y de la evidencia disponible.
<a id="sec-9"></a>
# 9. Tratamiento de discrepancias

Cuando las comprobaciones arrojen resultados diferentes, el Backend conservará y comunicará cada resultado por separado.

Ejemplos:

| ORION CORE | Message Broker | Tratamiento documental |
|---|---|---|
| SATISFACTORIO | SATISFACTORIO | Se conservan ambas evidencias satisfactorias. |
| SATISFACTORIO | NO SATISFACTORIO | El resultado del Broker no invalida la evidencia de CORE. |
| NO SATISFACTORIO | SATISFACTORIO | El resultado de CORE no invalida la evidencia del Broker. |
| SATISFACTORIO | NO CONCLUYENTE | Se conserva la evidencia de CORE y la incertidumbre del Broker. |
| NO CONCLUYENTE | SATISFACTORIO | Se conserva la evidencia del Broker y la incertidumbre de CORE. |
| NO CONCLUYENTE | NO CONCLUYENTE | Se mantienen ambos resultados como no concluyentes. |

Esta tabla no determina un estado operativo global ni una transición. Tampoco define códigos diagnósticos, reason codes o acciones de recuperación.
<a id="sec-10"></a>
# 10. Relación con estados operativos del Backend

BE-PEND-007 define el contrato mediante el cual Backend obtiene, conserva y comunica las evidencias funcionales independientes de ORION CORE y Message Broker.

La supervisión de la ejecución del proceso ORION corresponde al gestor de arranque independiente. BE-PEND-007 no asume la responsabilidad de supervisar ni producir las evidencias de ejecución de dicho proceso.

Backend utilizará las evidencias funcionales obtenidas mediante su adaptador y la información de ejecución proporcionada por el gestor independiente como entradas para determinar y representar las condiciones operativas que correspondan.

La interpretación de esas evidencias y su correspondencia con estados operativos deberán respetar el catálogo y las reglas de transición definidos en DT-BE-05 y BE-PEND-006.

BE-PEND-007 no asigna directamente estados operativos globales de ORION, no modifica el catálogo existente ni establece nuevas reglas de transición.

Una comprobación no concluyente no puede transformarse automáticamente en `ERROR` o `UNAVAILABLE`. Ninguna evidencia individual puede utilizarse para afirmar una condición operativa más amplia que la que demuestra.

La disponibilidad funcional de ORION CORE tampoco implica necesariamente que todas las capacidades de ORION estén disponibles.
<a id="sec-11"></a>
# 11. Registro de decisiones aprobadas

Las decisiones siguientes se registran como aprobadas en el alcance funcional/documental indicado. Su aprobación no equivale a implementación, integración ni validación mediante pruebas.

## BE07-DEC-001 — Separación de objetos de supervisión

**Estado: APROBADA**

La ejecución del proceso ORION, la salud funcional de ORION CORE y la salud funcional del Message Broker constituyen objetos de observación diferenciados. Una evidencia relativa a uno de ellos no demuestra por sí sola la condición de los otros.

## BE07-DEC-002 — Evidencias independientes por componente

**Estado: APROBADA**

Las comprobaciones de ORION CORE y Message Broker deben producir resultados identificables y evaluables de manera independiente. No se utilizará una única comprobación indiferenciada como sustituto de ambas evidencias.

## BE07-DEC-004 — Evidencia funcional mínima del Message Broker

**Estado: APROBADA**

El Broker deberá responder funcionalmente y demostrar la recepción, el procesamiento, la identificación y la validación de los elementos básicos de un mensaje de prueba. La entrega de ese mensaje a un agente real no es requisito de esta evidencia mínima.

## BE07-DEC-006 — Clasificación de resultados de comprobación

**Estado: APROBADA**

Los resultados se distinguirán como satisfactorios, no satisfactorios y no concluyentes. Satisfactorio indica cumplimiento demostrado del criterio evaluado; no satisfactorio indica incumplimiento demostrado; no concluyente indica ausencia de evidencia suficiente para afirmar cumplimiento o incumplimiento. La falta de evidencia no equivale automáticamente a indisponibilidad.

## BE07-DEC-007 — Independencia de resultados y comunicación

**Estado: APROBADA**

Ante resultados discrepantes, Backend conservará y comunicará independientemente cada resultado. Un resultado no satisfactorio o no concluyente del Broker no invalida la evidencia de CORE, ni la evidencia de CORE demuestra disponibilidad del Broker. La decisión no establece estado global, transiciones, códigos diagnósticos ni recuperación.

## BE07-DEC-008 — Separación entre health check básico y salud funcional

**Estado: APROBADA**

Un `health_check` básico acredita únicamente la conectividad y la respuesta básica del componente que atiende esa comprobación. No demuestra por sí solo la salud funcional de ORION CORE ni del Message Broker. Las comprobaciones funcionales de CORE y Broker deben mantenerse independientes y aportar sus propias evidencias.

## BE07-DEC-009 — Alcance de las evidencias y ausencia de inferencia global

**Estado: APROBADA**

La disponibilidad funcional de ORION CORE y la del Message Broker se determinarán mediante evidencias independientes. La indisponibilidad de uno no modificará automáticamente el resultado individual del otro.

Backend no deberá inferir la disponibilidad global de ORION ni la capacidad de coordinación multiagente a partir de una única comprobación. La relación entre los resultados individuales y las capacidades operativas deberá definirse expresamente.

## BE07-DEC-010 — Separación entre evidencias de salud y estados operativos

**Estado: APROBADA**

BE-PEND-007 define el contrato mediante el cual Backend obtiene, conserva y comunica las evidencias funcionales independientes de ORION CORE y Message Broker.

La supervisión de la ejecución del proceso ORION corresponde al gestor de arranque independiente. BE-PEND-007 no asume la responsabilidad de supervisar ni producir las evidencias de ejecución de dicho proceso.

Backend utilizará las evidencias funcionales obtenidas mediante su adaptador y la información de ejecución proporcionada por el gestor independiente como entradas para determinar y representar las condiciones operativas que correspondan.

La interpretación de esas evidencias y su correspondencia con estados operativos deberán respetar el catálogo y las reglas de transición definidos en DT-BE-05 y BE-PEND-006.

BE-PEND-007 no asigna directamente estados operativos globales de ORION, no modifica el catálogo existente ni establece nuevas reglas de transición.

## BE07-DEC-011 — Separación entre supervisión del proceso ORION y salud funcional de CORE/Broker

**Estado: APROBADA**

La supervisión de la ejecución del proceso ORION corresponde al gestor de arranque independiente. Esta supervisión permite conocer las condiciones de ejecución del proceso, pero no constituye evidencia suficiente de la disponibilidad funcional de ORION CORE ni del Message Broker.

Backend conserva la responsabilidad de obtener, mediante su integración/adaptador con ORION, las evidencias funcionales correspondientes a ORION CORE y Message Broker.

Ambas comprobaciones deben mantenerse diferenciadas. La existencia o ejecución del proceso ORION no permite inferir que ORION CORE o Message Broker estén funcionalmente disponibles. Del mismo modo, las evidencias funcionales de estos componentes no sustituyen la supervisión del proceso que corresponde al gestor externo.

BE-PEND-007 se limita a definir el contrato de salud funcional de ORION CORE y Message Broker. No asume la supervisión del proceso ORION ni modifica las responsabilidades del gestor independiente.

## BE07-DEC-012 — Producción, intermediación y evaluación de evidencias

**Estado: APROBADA — diseño funcional**

ORION CORE y Message Broker aportarán evidencias propias de las comprobaciones funcionales que les correspondan. El adaptador actuará como intermediario de comunicación y preservará la información recibida, sin modificar su significado ni asignar una clasificación funcional. Backend será responsable de evaluar las evidencias recibidas, aplicar los criterios de aceptación previamente definidos y determinar el resultado de cada comprobación: SATISFACTORIO, NO SATISFACTORIO o NO CONCLUYENTE.

La aprobación no define campos, payloads, endpoints, protocolos, transporte ni mecanismos concretos de normalización.

## BE07-DEC-013 — Comprobaciones funcionales controladas y no productivas

**Estado: APROBADA — diseño funcional**

Las comprobaciones funcionales de ORION CORE y Message Broker se realizarán mediante mecanismos de prueba funcional controlados, aislados y no productivos. No requerirán agentes reales ni tareas productivas y no deberán producir efectos secundarios sobre el sistema.

Para CORE, la prueba verificará recepción, interpretación, ejecución interna mínima y generación de una respuesta coherente. Para Message Broker, verificará recepción, identificación, validación, procesamiento y generación de una respuesta/evidencia verificable del mensaje de prueba. No se exige entrega del mensaje a un agente real.

La aprobación no selecciona todavía el mecanismo técnico de aislamiento ni el método concreto de ejecución de las pruebas.

## BE07-DEC-014 — Modelo de evidencia funcional por etapas

**Estado: APROBADA — diseño funcional**

Las evidencias de ORION CORE y Message Broker se estructurarán conceptualmente por etapas, conforme a las tablas de la sección 7.5. Cada componente aportará evidencia propia de las etapas que le correspondan. El modelo común contempla identificación del componente y de la comprobación, identificación de la entrada, recepción, validaciones, procesamiento, respuesta y momento de observación.

La evaluación de suficiencia y la clasificación del resultado corresponden al Backend conforme a BE07-DEC-012 y a los criterios de la sección 7.6.

Esta decisión aprueba el contenido funcional de la evidencia, no un esquema JSON ni nombres, tipos, obligatoriedad o semántica técnica de campos.


## BE07-DEC-015 — Frontera contractual Backend–adaptador–ORION

**Estado: APROBADA — diseño funcional/contractual**

Backend solicitará, mediante el adaptador de ORION, las comprobaciones funcionales independientes de ORION CORE y Message Broker. El adaptador actuará como intermediario de integración y devolverá al Backend las evidencias producidas por cada componente, preservando su identidad y significado. Backend será responsable de evaluar dichas evidencias y determinar el resultado de cada comprobación conforme a los criterios aprobados en BE-PEND-007.

El contrato FE-03 no definirá los mecanismos internos mediante los cuales ORION CORE ejecuta o coordina las comprobaciones de sus componentes. Tampoco establecerá un canal alternativo que evite el Message Broker ni modificará la arquitectura interna de DES-M20.

Esta decisión no aprueba endpoints, nombres de campos, estructuras JSON, transporte, protocolo ni interfaces internas de ORION.

## BE07-DEC-016 — Modelo conceptual de intercambio Backend–adaptador

**Estado: APROBADA — diseño funcional/contractual**

La solicitud Backend→adaptador deberá permitir identificar la comprobación funcional requerida, el componente destinatario (ORION CORE o Message Broker) y los parámetros funcionales mínimos necesarios para realizarla.

La respuesta adaptador→Backend deberá permitir identificar el componente productor, preservar la evidencia producida por dicho componente sin reinterpretar su significado, informar si fue posible completar la comunicación y obtener la evidencia, y conservar la correlación entre solicitud y respuesta.

La información sobre el estado de la comunicación no se confundirá con el resultado de la comprobación funcional. El adaptador no asignará `SATISFACTORIO`, `NO SATISFACTORIO` ni `NO CONCLUYENTE`; esa clasificación corresponde exclusivamente al Backend.

Esta decisión no define campos, payloads, estructuras, endpoints, protocolos ni transporte.

## BE07-DEC-017 — Contenido mínimo de las evidencias funcionales

**Estado: APROBADA — diseño funcional**

Las evidencias funcionales de ORION CORE y Message Broker deberán permitir verificar las etapas obligatorias de sus respectivas comprobaciones, identificar el componente productor, reconocer la comprobación y solicitud de origen, conservar la información necesaria para evaluar cada etapa y establecer el momento de observación, conforme a la semántica que se defina en el contrato.

Las evidencias deberán permitir que Backend determine el cumplimiento o incumplimiento de los criterios funcionales aprobados, sin que ORION CORE, Message Broker ni el adaptador asignen la clasificación funcional final.

La ausencia de evidencia sobre una etapa no constituirá automáticamente un incumplimiento; Backend deberá aplicar los criterios de suficiencia y evaluación aprobados para determinar si el resultado es satisfactorio, no satisfactorio o no concluyente.

Esta decisión aprueba el contenido funcional de la evidencia, no nombres, tipos, obligatoriedad técnica ni semántica de campos.

## BE07-DEC-018 — Criterios de aceptación funcional de CORE y Message Broker

**Estado: APROBADA — diseño funcional**

Se aprueban las matrices de criterios de aceptación funcional de ORION CORE y Message Broker incorporadas en las secciones 7.7 y 7.8, así como la regla común de evaluación de Backend de la sección 7.9.

Para ORION CORE, la operación interna mínima de prueba deberá ser controlada y determinista, ejecutarse dentro del propio CORE, ser independiente de agentes especializados, no ser productiva ni producir efectos secundarios, y demostrar una ejecución interna efectiva y la generación del resultado esperado. No se exige coordinación multiagente real ni ejecución de tareas productivas.

Para Message Broker, se aprueban los criterios verificables de identificación del componente y del mensaje, recepción, identificación de elementos básicos, validación estructural, validación del contenido, procesamiento, generación de respuesta y momento de observación. La estructura concreta y los elementos obligatorios del mensaje de prueba permanecen pendientes de definición posterior.

Backend determinará `SATISFACTORIO` cuando todos los criterios obligatorios estén demostrados como cumplidos; `NO SATISFACTORIO` cuando exista evidencia suficiente de incumplimiento de al menos un criterio obligatorio; y `NO CONCLUYENTE` cuando la evidencia disponible no permita determinar cumplimiento ni incumplimiento. La ausencia de evidencia no equivale automáticamente a incumplimiento.

La aprobación es funcional y documental. No define algoritmos, módulos internos, mensaje de prueba concreto, campos, payloads, endpoints, transporte, protocolos, parámetros temporales ni mecanismos técnicos de aislamiento. Tampoco acredita implementación, integración o pruebas ejecutadas.

## BE07-DEC-019 — Requisitos funcionales del mensaje de prueba del Message Broker

**Estado: APROBADA — diseño funcional**

El mensaje utilizado para la comprobación funcional del Message Broker deberá contar con identidad propia que permita distinguirlo inequívocamente y reconocerlo durante su procesamiento; permitir reconocer que corresponde a una comprobación no productiva y no a un mensaje productivo; y contener información de prueba conocida y suficiente para verificar las validaciones estructurales y de contenido previamente definidas.

La estructura esperada y las reglas de validación aplicables deberán estar establecidas antes de ejecutar la comprobación. El procesamiento deberá realizarse dentro de un contexto controlado y no productivo, sin entrega a agentes reales ni efectos secundarios sobre el sistema. La evidencia deberá permitir relacionar las etapas de recepción, identificación, validación, procesamiento y respuesta con el mensaje concreto sometido a prueba.

La identidad del mensaje es distinta de la identidad de la solicitud de supervisión de Backend y de la correlación solicitud-respuesta del adaptador. La evidencia deberá permitir acreditar la identidad del componente productor y las etapas observables correspondientes; el momento de recepción y el de procesamiento no tienen que formar parte del contenido del mensaje, siempre que puedan acreditarse mediante la evidencia.

El reconocimiento de que un mensaje es de prueba no sustituye la garantía efectiva de aislamiento. El mecanismo técnico de aislamiento deberá definirse posteriormente y respetar la arquitectura de DES-M20, sin establecer un canal alternativo que evite el Message Broker.

Esta decisión no define el esquema concreto del mensaje, nombres ni tipos de campos, payload, formato, protocolo, transporte, endpoint, colas, persistencia, enrutamiento, valores concretos del contenido de prueba, reglas técnicas de validación ni mecanismo interno de aislamiento. Tampoco acredita implementación, integración o pruebas ejecutadas.

## BE07-DEC-020 — Modelo funcional integral del mensaje de prueba y casos de validación del Message Broker

**Estado: APROBADA — diseño funcional**

Se aprueba el modelo funcional integral del mensaje de prueba del Message Broker, desarrollado en las secciones 7.8.2 a 7.8.7. El modelo organiza conceptualmente el mensaje en tres bloques: identificación; propósito y contexto de prueba; y contenido verificable. La identidad del mensaje se mantiene diferenciada de la identidad de la solicitud de supervisión y de la correlación solicitud-respuesta del adaptador.

Se aprueba la separación funcional entre validación estructural y validación del contenido. La primera determina si el mensaje cumple la estructura definida; la segunda se aplica cuando la estructura es válida y determina si el contenido satisface las condiciones funcionales previamente establecidas. El incumplimiento de cualquiera de estos niveles deberá detectarse y no podrá procesarse como si el mensaje fuera válido.

Se aprueban los siguientes casos funcionales:

- **CP-01 — Mensaje válido:** el Broker recibe, identifica, reconoce el propósito no productivo, valida estructura y contenido, completa el procesamiento controlado previsto y produce evidencia verificable.
- **CP-02 — Mensaje con estructura inválida:** el Broker detecta el incumplimiento estructural y evita procesar el mensaje como válido. Si la alteración impide reconocer la identidad o el propósito desde el propio mensaje, la evidencia deberá conservar la trazabilidad del caso desde el contexto controlado de prueba.
- **CP-03 — Mensaje con contenido inválido:** el Broker reconoce un mensaje de estructura válida, detecta el incumplimiento del contenido y evita completar el procesamiento previsto para un mensaje válido.

Se aprueban las evidencias esperadas por caso, la atribución al componente productor, la identificación del mensaje cuando sea posible, la trazabilidad del caso de prueba y el momento de observación conforme al contrato de evidencia. Backend evalúa si el Broker se comportó conforme al caso. La detección correcta de un mensaje inválido es un resultado satisfactorio del caso negativo, no una clasificación de salud `NO SATISFACTORIA` del Broker.

Los tres casos deberán permanecer aislados del procesamiento productivo, no requerir agentes reales, no generar efectos secundarios y no utilizar un canal alternativo que evite el Message Broker. La garantía de aislamiento no podrá depender exclusivamente de que el mensaje declare ser no productivo, en particular cuando una alteración estructural pueda afectar esa declaración. El mecanismo técnico de aislamiento permanece pendiente y deberá respetar DES-M20.

Esta decisión no define nombres ni tipos de campos, esquema, formato, payload, valores concretos de contenido, catálogo exhaustivo de mutaciones, reglas técnicas detalladas de validación, endpoint, protocolo, transporte, colas, persistencia, enrutamiento ni mecanismo interno de aislamiento. Tampoco acredita implementación, integración ni ejecución de pruebas.

## BE07-DEC-021 — Valores de referencia y reglas funcionales de validación del mensaje de prueba del Message Broker

**Estado: APROBADA.**

Se aprueban los valores conceptuales de referencia del mensaje válido CP-01 y las reglas funcionales RV-01 a RV-09 desarrolladas en la sección 7.8.3.1. El mensaje de referencia incluye identidad propia (`GIAR-MB-TEST-001`), identificación de prueba (`BE07-MB-CP01`), identificación de origen desde el contexto de supervisión de Backend, naturaleza no productiva, propósito de comprobación del Message Broker, contexto controlado y contenido de referencia (`MENSAJE_DE_REFERENCIA_VALIDO`).

Se aprueba CP-02 como variante estructural que omite la identificación de la prueba, elemento conceptual obligatorio. El Broker deberá detectar el incumplimiento y evitar el procesamiento como mensaje válido. Se aprueba CP-03 como variante que conserva íntegramente la estructura y sustituye el contenido de referencia por `MENSAJE_DE_REFERENCIA_INVALIDO`; el Broker deberá detectar el incumplimiento de contenido y evitar completar el procesamiento previsto para CP-01.

Se establece que la garantía de aislamiento no podrá depender exclusivamente de la declaración de naturaleza no productiva ni de la capacidad de interpretar correctamente el mensaje. El contexto controlado deberá impedir la entrega a agentes reales y los efectos secundarios productivos, incluidos los casos de estructura inválida. El mecanismo técnico queda pendiente y deberá respetar DES-M20, sin introducir un canal alternativo que evite el Message Broker.

La detección correcta de una condición inválida en CP-02 o CP-03 constituye un resultado satisfactorio del caso negativo y no una clasificación de salud `NO SATISFACTORIA` del Broker.

Esta decisión aprueba únicamente valores y reglas funcionales. No define campos ni tipos técnicos, esquema JSON, formato, payload, endpoint, protocolo, transporte, colas, persistencia, enrutamiento, reglas técnicas detalladas ni mecanismo interno de aislamiento. Tampoco acredita implementación, integración ni ejecución de pruebas.

## BE07-DEC-022 — Aislamiento funcional de las pruebas del Message Broker

**Estado: APROBADA — diseño funcional.**

Se aprueban los requisitos funcionales de aislamiento de las pruebas CP-01, CP-02 y CP-03 desarrollados en la sección 7.8.6.1. El aislamiento deberá ser independiente de la estructura, el contenido y la capacidad de identificación del mensaje; ninguna modificación, omisión o corrupción del mensaje podrá convertir una prueba aislada en una operación productiva.

Durante las comprobaciones, el procesamiento controlado deberá permanecer separado del procesamiento productivo y estará prohibida la entrega de mensajes de prueba a agentes reales. No se requerirá la intervención de agentes especializados ni se deberán activar tareas productivas o producir efectos secundarios.

Si no puede confirmarse el contexto de prueba aislado, no deberá iniciarse el procesamiento. Si se pierde la garantía de aislamiento durante la comprobación, el procesamiento deberá interrumpirse. Si el mensaje no puede identificarse, se conservará la evidencia disponible desde el contexto controlado sin habilitar procesamiento productivo. Ante una posible derivación hacia un agente real, la operación deberá bloquearse o interrumpirse y el incidente deberá quedar registrado.

Se aprueba que las evidencias permitan verificar la identificación del contexto de prueba, la confirmación del aislamiento, el control de entrega a agentes, el mantenimiento de las restricciones durante la comprobación y el registro de incidentes. Backend solicita y evalúa; el adaptador intermedia y preserva la evidencia; Message Broker debe respetar las restricciones durante el procesamiento controlado; los agentes especializados no participan ni reciben los mensajes de prueba. No se atribuyen mecanismos internos adicionales a ORION CORE.

La solución técnica deberá respetar DES-M20 y no podrá introducir un canal alternativo que evite el Message Broker. Esta decisión no selecciona instancias, colas, canales, espacios de nombres, mecanismos de bloqueo, controles técnicos, protocolos, transportes, endpoints ni formatos de evidencia. Tampoco acredita implementación, integración ni ejecución de pruebas.

## BE07-DEC-023 — Requisitos funcionales del contexto controlado de ejecución

**Estado: APROBADA — diseño funcional.**

Se aprueba el ciclo funcional de vida del contexto controlado de ejecución en cinco etapas: establecimiento, confirmación, ejecución, finalización y cierre. Estas etapas describen el comportamiento funcional requerido y no constituyen una máquina de estados ni una implementación técnica.

Se aprueban los requisitos RC-01 a RC-05 relativos a identificación, asociación con una comprobación concreta, independencia respecto del mensaje, separación del procesamiento productivo y no reutilización de condiciones o evidencias de comprobaciones anteriores.

Se aprueban los requisitos RC-06 a RC-10 de confirmación previa del aislamiento. La comprobación no deberá comenzar si no puede verificarse que el contexto está reconocido, separado del procesamiento productivo, sin posibilidad de derivación productiva, con entrega a agentes reales restringida y sin capacidad de producir efectos secundarios en operaciones productivas. Deberá poder conservarse evidencia de dicha confirmación.

Se aprueban los requisitos RC-11 a RC-15 para la ejecución: continuidad del aislamiento, independencia de las restricciones respecto de cualquier modificación del mensaje, prohibición de entrega a agentes reales, ausencia de efectos productivos y detección y registro de cualquier pérdida de la garantía de aislamiento. Si se pierde o no puede verificarse la continuidad del aislamiento, la comprobación deberá interrumpirse.

Se aprueban los requisitos RC-16 a RC-20 relativos a finalización y cierre verificables, liberación del contexto, prohibición de reutilizar contextos cerrados, conservación independiente de las evidencias y trazabilidad del ciclo completo. La finalización por interrupción no podrá registrarse automáticamente como satisfactoria.

Se aprueba que las evidencias del ciclo permitan reconstruir el establecimiento, la confirmación, la ejecución, el procesamiento, la finalización y el cierre. El adaptador preservará las evidencias recibidas y Backend será responsable de evaluarlas y clasificarlas.

Esta decisión no asigna la responsabilidad técnica de crear, confirmar o cerrar el contexto ni define mecanismos, identificadores técnicos, controles, interfaces, protocolos, transportes, persistencia o retención. Esos aspectos permanecen pendientes y deberán respetar DES-M20. La aprobación no acredita implementación, integración ni ejecución de pruebas.

## BE07-DEC-024 — Distribución de responsabilidades funcionales sobre el contexto controlado

**Estado: APROBADA — diseño funcional.**

Se aprueba la distribución de responsabilidades funcionales sobre el contexto controlado desarrollada en la sección 7.8.6.4. Backend solicita la comprobación, recibe y conserva las evidencias y evalúa/clasifica los resultados. El adaptador intermedia el intercambio y preserva el significado de las evidencias, sin crear el contexto ni garantizar técnicamente el aislamiento.

ORION CORE coordina funcionalmente el ciclo de vida del contexto: establecimiento, autorización de inicio condicionada a una confirmación satisfactoria, coordinación de la ejecución, finalización y cierre. Message Broker aplica y hace cumplir las restricciones de aislamiento durante la recepción y el procesamiento, aporta evidencia de confirmación y continuidad, e interrumpe el procesamiento ante la pérdida del aislamiento. Los agentes especializados no participan ni reciben mensajes de prueba.

Se aprueba que la comprobación no comience si ORION CORE no puede establecer el contexto o si Message Broker no confirma el aislamiento. Si se pierde el aislamiento durante la ejecución, Message Broker interrumpe el procesamiento. Si ORION CORE pierde la comunicación con Message Broker en una etapa necesaria para garantizar el aislamiento, la comprobación no puede considerarse satisfactoria y no se presume continuidad. Si no se obtiene evidencia verificable del cierre, el contexto no se considera cerrado satisfactoriamente. Backend clasifica la evidencia incompleta conforme a los criterios aprobados, sin presumir éxito.

La decisión aprueba responsabilidades funcionales, no mecanismos técnicos. No define cómo CORE crea o cierra el contexto, cómo Broker reconoce un contexto autorizado, cómo se confirma o supervisa el aislamiento, ni endpoints, interfaces, campos, payloads, protocolos, transporte, topología o persistencia. La solución deberá respetar DES-M20 y no evitar el Message Broker. La aprobación no acredita implementación, integración ni pruebas.

## 11.1 Trazabilidad de decisiones retiradas del registro independiente

### BE07-DEC-003 — Conservación de resultados ante discrepancias

**Tratamiento: RETIRADA COMO DECISIÓN INDEPENDIENTE; CONTENIDO CONSOLIDADO EN BE07-DEC-007.**

El contenido relativo a conservar y comunicar por separado los resultados de ORION CORE y Message Broker, sin invalidación cruzada ni definición de estado global, queda representado en BE07-DEC-007. Se conserva esta referencia para mantener la trazabilidad de la numeración y de la consolidación documental.

### BE07-DEC-005 — Separación entre ejecución de proceso y salud funcional

**Tratamiento: RETIRADA COMO DECISIÓN INDEPENDIENTE POR SOLAPAMIENTO; COBERTURA EN BE07-DEC-001 Y BE07-DEC-011.**

La separación entre los objetos de observación queda establecida en BE07-DEC-001 y la distribución de responsabilidades entre el gestor independiente y Backend queda establecida en BE07-DEC-011. Se conserva esta referencia para mantener la trazabilidad histórica del registro, sin mantener DEC-005 como decisión activa independiente.
<a id="sec-12"></a>
# 12. Contratos e interfaces: aspectos pendientes

Las decisiones aprobadas establecen el comportamiento funcional mínimo, el modelo conceptual de evidencia y la responsabilidad de evaluación, pero no cierran el contrato técnico. Permanecen pendientes, como mínimo:

- operaciones y endpoints concretos;
- dirección y modalidad de cada intercambio;
- protocolo y transporte;
- estructura de solicitud y respuesta;
- nombres, tipos, obligatoriedad y semántica de campos;
- identificación y correlación de cada comprobación;
- marcas temporales y semántica temporal;
- autenticación y autorización del adaptador;
- códigos de error y tratamiento de respuestas inválidas;
- timeouts, reintentos y cancelación;
- periodicidad de supervisión y ejecución bajo demanda;
- criterios cuantitativos, umbrales y ventanas de tolerancia;
- versionado y compatibilidad del contrato;
- persistencia, retención y trazabilidad de evidencias;
- comportamiento ante reinicio de ORION CORE o Broker;
- pruebas contractuales, de integración y multiplataforma.

No se selecciona ni presume aquí una tecnología o mecanismo concreto.

**Estado documental a v1.6:** los pendientes BP7-P-001 a BP7-P-011 quedan resueltos en diseño documental mediante las decisiones y documentos complementarios registrados en §§13, 17 y 19. La definición de interfaces, formatos, protocolos, parámetros, mecanismos de implementación y la ejecución de pruebas continúa asignada a los documentos técnicos responsables. CT-01 y CT-02 conservan sus propios estados y límites: no se consideran contratos técnicos ejecutables completos por el solo cierre de BE-PEND-007.
<a id="sec-13"></a>
# 13. Matriz de pendientes y cuestiones abiertas

| ID | Cuestión | Estado v1.6 | Resolución documental y transferencia técnica |
|---|---|---|---|
| BP7-P-001 | Contrato técnico Backend–adaptador–ORION y coordinación CORE–Message Broker | **RESUELTO EN DISEÑO DOCUMENTAL** | Frontera, responsabilidades, operaciones contractuales conceptuales, reconciliación y observabilidad aprobadas en BE07-DEC-015/016 y BE07-DT-009/010/013. Interfaces ejecutables, endpoints, esquemas, campos, protocolo, transporte, autenticación, persistencia y mecanismos concretos se transfieren a DT-BE-03/06, DES-M20 y documentos técnicos de ORION. |
| BP7-P-002 | Formalización de la comprobación funcional mínima de ORION CORE | **RESUELTO EN DISEÑO DOCUMENTAL** | Criterios y evidencia formalizados en BE07-DT-017 v0.1. La solicitud/respuesta ejecutable, mecanismo interno y pruebas quedan transferidos a los documentos técnicos responsables y al plan de pruebas de ORION/DT-BE-07 según frontera. |
| BP7-P-003 | Formalización de la comprobación funcional mínima del Message Broker | **RESUELTO EN DISEÑO DOCUMENTAL** | Modelo de mensaje, validaciones, CP-01/02/03, evidencia y aislamiento formalizados en BE07-DT-018 v0.3 y BE07-DT-001 a DT-008. Esquema contractual, validación ejecutable y mecanismos de aislamiento se transfieren a DES-M20 y especificación técnica del Broker. |
| BP7-P-004 | Identidad, correlación, secuenciación y marcas temporales | **RESUELTO EN DISEÑO DOCUMENTAL** | Modelo conceptual aprobado en BE07-DT-014 y formalizado en BE07-DT-019 v0.2. Formatos, algoritmos, timestamps, sincronización, secuenciación técnica y persistencia de relaciones se transfieren a documentos técnicos responsables. |
| BP7-P-005 | Parámetros temporales, timeouts y periodicidad de supervisión | **RESUELTO EN DISEÑO DOCUMENTAL** | Modelo temporal y diez reglas formalizados en BE07-DT-020 v0.2, con base en BE07-DT-005/006. Duraciones, frecuencias, anticipaciones, tolerancias y timeouts cuantitativos permanecen transferidos a DT-BE-05/06 y especificaciones responsables. |
| BP7-P-006 | Errores, excepciones y resultados no concluyentes | **RESUELTO EN DISEÑO DOCUMENTAL** | Modelo conceptual formalizado en BE07-DT-021 v0.1, preservando las tres categorías funcionales y la separación entre error, excepción, resultado y evaluación. Catálogo técnico, `reason_codes`, estructuras y políticas ejecutables se transfieren a DT-BE-03/06. |
| BP7-P-007 | Persistencia, conservación, integridad y retención | **RESUELTO EN DISEÑO DOCUMENTAL** | Requisitos y responsabilidades formalizados en BE07-DT-022 v0.1. Tecnología, estructuras físicas, integridad criptográfica, backups, recuperación, retención y eliminación segura se transfieren a los documentos técnicos responsables. |
| BP7-P-008 | Correspondencia con estados operativos del Backend | **RESUELTO EN DISEÑO DOCUMENTAL** | Doce reglas, matriz interpretativa y responsabilidades formalizadas en BE07-DT-023 v0.1. Se preservan DT-BE-05 y BE-PEND-006 sin introducir estados, transiciones, guardas, umbrales ni temporizadores. |
| BP7-P-009 | Especificación y ejecución de pruebas contractuales, técnicas y de integración | **RESUELTO EN DISEÑO DOCUMENTAL** | Plan, matriz PT-01 a PT-10, inventario inicial de casos, estructura de registro, responsabilidades y dependencias formalizados en BE07-DT-025 v0.1. Ejecución y evidencia real permanecen pendientes; ningún caso se declara PASS. |
| BP7-P-010 | Especificación técnica de seguridad | **RESUELTO EN DISEÑO DOCUMENTAL** | Ocho reglas y transferencias formalizadas en BE07-DT-024 v0.1, sobre la base de BE07-DT-011. Protocolos, criptografía, certificados/tokens e infraestructura de credenciales se transfieren a DT-BE-06 y diseño de seguridad de ORION según responsabilidad. |
| BP7-P-011 | Mecanismos de implementación del contexto controlado | **RESUELTO EN DISEÑO DOCUMENTAL** | Diez reglas y responsabilidades formalizadas en BE07-DT-024 v0.1, sobre BE07-DEC-022/023/024 y BE07-DT-001 a DT-008. Asociación recepción-contexto, frontera de aislamiento, enrutamiento, concurrencia, bloqueo, persistencia y cierre técnico se transfieren a DES-M20 y arquitectura técnica de ORION. |

## 13.1 Cuestiones técnicas transferidas

Las cuestiones técnicas que permanecen abiertas ya no constituyen pendientes documentales sin tratamiento dentro de BE-PEND-007. Quedan identificadas y transferidas a sus documentos responsables, sin que este cierre seleccione o presuma mecanismos:

1. Interfaces ejecutables, endpoints, esquemas, campos, tipos, transporte y versionado.
2. Identidad técnica, autenticación, autorización, credenciales, integridad y protección contra repetición.
3. Asociación recepción-contexto, aislamiento, enrutamiento, concurrencia, bloqueo, interrupción y cierre.
4. Formatos de identificadores, correlación, secuenciación y marcas temporales.
5. Parámetros cuantitativos de autorización temporal, periodicidad, timeouts y tolerancias.
6. Catálogos técnicos de errores, `reason_codes`, estructuras de respuesta y reintentos.
7. Tecnología de persistencia, conservación, integridad, backup, recuperación, retención y eliminación.
8. Casos ejecutables, fixtures, entornos, procedimientos, campañas y evidencia de pruebas.
9. Observabilidad técnica, métricas, umbrales, alertas y herramientas.

La transferencia no declara resueltos los pendientes de los documentos receptores ni acredita implementación, integración o pruebas. Los contratos CT-01 y CT-02 permanecen como documentos contractuales separados, con los estados y límites propios que allí se declaran.

## 13.1 Cuestiones que requieren análisis específico

1. Diferenciar comprobación puntual y supervisión periódica, sin decidir todavía su frecuencia.
2. Formalizar técnicamente la obtención y validación de la evidencia suficiente para cada operación funcional mínima, respetando los criterios de aceptación ya aprobados.
3. Definir cómo identificar una respuesta tardía, duplicada, inválida o asociada a una instancia anterior.
4. Establecer cómo preservar la independencia de resultados a lo largo del tiempo.
5. Determinar qué información diagnóstica puede exponerse al Backend sin revelar detalles internos innecesarios.
6. Alinear las comprobaciones con el ciclo de inicialización y recuperación sin definir aquí transiciones de estados.
7. Determinar qué pruebas permiten demostrar el cumplimiento de cada criterio aprobado.

La resolución de estas cuestiones deberá tomar como línea base las decisiones de diseño técnico conceptual BE07-DT-001 a BE07-DT-016. Su aprobación no elimina los pendientes de especificación concreta enumerados en la matriz ni autoriza a inferir interfaces, parámetros o mecanismos no aprobados.
<a id="sec-14"></a>
# 14. Criterios de cierre documental

BE-PEND-007 podrá considerarse **RESUELTO EN DISEÑO DOCUMENTAL** cuando se cumplan los siguientes criterios:

- estén formalizados los modelos funcionales y técnicos conceptuales de las comprobaciones independientes de ORION CORE y Message Broker;
- estén definidos los límites de responsabilidad del Backend, adaptador, ORION CORE y Message Broker;
- estén documentados los resultados, sus datos conceptuales de identificación y su semántica;
- estén resueltos documentalmente los casos de discrepancia, ausencia de evidencia, errores, excepciones y respuestas no concluyentes;
- estén documentados los límites de seguridad, aislamiento, contexto controlado, persistencia, observabilidad y correspondencia con estados operativos;
- exista una matriz de pruebas trazable, con casos, criterios, responsables, dependencias y regla de evidencia de ejecución;
- se hayan resuelto o transferido formalmente todos los asuntos fuera de alcance a sus documentos responsables;
- se haya completado la auditoría cruzada de los documentos fuente y se haya actualizado el registro de decisiones y la matriz de pendientes;
- se mantengan diferenciados el cierre documental, la especificación técnica ejecutable, la implementación, la integración y la validación mediante pruebas.

**Resultado en v1.6:** los criterios documentales se consideran satisfechos para BP7-P-001 a BP7-P-011, con las transferencias indicadas en §§13, 17, 18 y 19. El cierre no significa que todos los detalles técnicos hayan sido especificados ni que exista una implementación funcional.

La implementación, integración, despliegue, validación técnica y ejecución satisfactoria de pruebas deberán acreditarse por separado mediante evidencias de ingeniería y pruebas.

<a id="sec-15"></a>
# 15. Estado de esta versión

**Versión vigente: 1.6.**

**Estado global de BE-PEND-007: RESUELTO EN DISEÑO DOCUMENTAL.** Los once pendientes BP7-P-001 a BP7-P-011 cuentan con decisiones, reglas, documentos complementarios, delimitación de responsabilidades y transferencias técnicas formalizadas.

El cierre comprende exclusivamente el diseño documental. No acredita que los contratos técnicos estén implementados, que los mecanismos estén integrados o que las pruebas hayan sido ejecutadas. Los casos del plan BE07-DT-025 permanecen PLANIFICADOS o BLOCKED según sus dependencias; no se declara PASS.

La versión 1.6 conserva las decisiones funcionales BE07-DEC-001 a BE07-DEC-024 y las decisiones de diseño técnico conceptual BE07-DT-001 a BE07-DT-016. Incorpora los artefactos complementarios BE07-DT-017 a BE07-DT-025 y la auditoría cruzada. No modifica CT-01, CT-02, DES-M20, DES-M16, DT-BE-03, DT-BE-05, DT-BE-06, DT-BE-07, BE-PEND-005 ni BE-PEND-006.

<a id="sec-16"></a>
# 16. Registro de decisiones de diseño técnico aprobadas

Las decisiones de esta sección fueron aprobadas expresamente durante el trabajo de diseño de BE-PEND-007. Constituyen aprobaciones de diseño técnico conceptual en el alcance descrito. No implican que se hayan definido o aprobado los detalles de implementación que se identifican como pendientes, ni acreditan que los mecanismos estén implementados, integrados o probados.
<a id="sec-16-1"></a>
## 16.1 Resumen de decisiones técnicas aprobadas

| Decisión | Tema | Estado |
|---|---|---|
| BE07-DT-001 | Aislamiento lógico administrado por Message Broker | APROBADA |
| BE07-DT-002 | Identidad y autoridad del contexto controlado | APROBADA |
| BE07-DT-003 | Registro y estados del contexto controlado | APROBADA |
| BE07-DT-004 | Reglas de transición y autoridad sobre estados | APROBADA |
| BE07-DT-005 | Modelo de autorización temporal renovable | APROBADA |
| BE07-DT-006 | Modelo temporal de autorización, renovación y vencimiento | APROBADA |
| BE07-DT-007 | Protección de recepción y garantía de aislamiento | APROBADA |
| BE07-DT-008 | Establecimiento, mantenimiento y liberación del contexto | APROBADA |
| BE07-DT-009 | Contratos técnicos CORE–Message Broker | APROBADA |
| BE07-DT-010 | Reconciliación, recuperación y coordinación después de fallos | APROBADA |
| BE07-DT-011 | Seguridad de los contratos, autenticación, autorización técnica e integridad | APROBADA |
| BE07-DT-012 | Persistencia, almacenamiento y conservación de registros y evidencias | APROBADA |
| BE07-DT-013 | Observabilidad, supervisión y diagnóstico | APROBADA |
| BE07-DT-014 | Identidad, correlación, secuenciación y marcas temporales | APROBADA |
| BE07-DT-015 | Modelo técnico de eventos y evidencias | APROBADA |
| BE07-DT-016 | Modelo técnico de errores, excepciones y resultados | APROBADA |
<a id="sec-16-2"></a>
## 16.2 BE07-DT-001 — Aislamiento lógico administrado por Message Broker

**Estado: APROBADA.**

Se aprueba la orientación de aislamiento lógico administrado por el Message Broker existente, sin introducir inicialmente una instancia separada ni un entorno de ejecución independiente.

Criterios aprobados:

1. El aislamiento se asocia al contexto de recepción y no al contenido del mensaje.
2. Se aplica en la frontera de recepción, antes de interpretar o procesar el mensaje.
3. Los mensajes de prueba no pueden ingresar al procesamiento productivo.
4. Los mensajes de prueba no pueden llegar a agentes especializados.
5. La pérdida de aislamiento impide continuar el procesamiento.
6. Un contexto cerrado no puede reutilizarse.

La decisión no define el mecanismo interno concreto ni acredita implementación.

<a id="sec-16-3"></a>
## 16.3 BE07-DT-002 — Identidad y autoridad del contexto controlado

**Estado: APROBADA.**

1. ORION CORE genera la identidad única del contexto.
2. CORE tiene autoridad funcional para solicitar su establecimiento y habilitación.
3. Message Broker verifica la legitimidad de la solicitud, registra el contexto y aplica las restricciones.
4. La identidad del contexto es independiente de la identidad del mensaje, de la solicitud Backend y de la correlación del adaptador.
5. Broker confirma explícitamente el establecimiento y el aislamiento.
6. CORE no permite comenzar sin confirmación satisfactoria.
7. La identidad no se reutiliza tras el cierre.

Autenticación, autorización técnica, registro y comunicación concreta quedan sujetos a las decisiones y pendientes posteriores.

<a id="sec-16-4"></a>
## 16.4 BE07-DT-003 — Registro y estados del contexto controlado

**Estado: APROBADA.**

Se aprueban los siguientes nueve estados internos del contexto:

| Orden | Estado | Significado conceptual |
|---:|---|---|
| 1 | `SOLICITADO` | CORE solicitó el establecimiento. |
| 2 | `REGISTRADO` | Broker reconoció y registró el contexto. |
| 3 | `AISLAMIENTO_CONFIRMADO` | Broker verificó y confirmó las restricciones de aislamiento. |
| 4 | `HABILITADO` | CORE autorizó el comienzo tras la confirmación. |
| 5 | `EN_EJECUCION` | Broker inició el procesamiento controlado. |
| 6 | `INTERRUMPIDO` | El procesamiento fue detenido por una condición impeditiva. |
| 7 | `FINALIZADO` | La ejecución concluyó o quedó detenida y controlada. |
| 8 | `CERRADO` | El ciclo de vida se cerró y los recursos fueron liberados conforme a la confirmación. |
| 9 | `RECHAZADO` | El establecimiento o la habilitación fue rechazado. |

`AISLAMIENTO_CONFIRMADO` y `HABILITADO` son estados diferentes: Broker confirma aislamiento y CORE autoriza el inicio. `INTERRUMPIDO` no equivale a `CERRADO`; requiere finalización y cierre. `CERRADO` es terminal y no se reactiva ni reutiliza. Estos estados son internos del contexto y no son estados globales de ORION ni sustituyen DT-BE-05/BE-PEND-006.

<a id="sec-16-5"></a>
## 16.5 BE07-DT-004 — Reglas de transición y autoridad sobre estados

**Estado: APROBADA.**

Se aprueba la siguiente matriz:

| Estado de origen | Estado de destino | Autoridad | Condición |
|---|---|---|---|
| `SOLICITADO` | `REGISTRADO` | Broker | Solicitud legítima e identidad reconocida. |
| `SOLICITADO` | `RECHAZADO` | Broker | Solicitud inválida o no autorizada. |
| `REGISTRADO` | `AISLAMIENTO_CONFIRMADO` | Broker | Restricciones aplicadas y verificadas. |
| `REGISTRADO` | `RECHAZADO` | Broker | No puede garantizar aislamiento. |
| `AISLAMIENTO_CONFIRMADO` | `HABILITADO` | CORE | Confirmación satisfactoria de Broker. |
| `HABILITADO` | `EN_EJECUCION` | Broker | Autorización vigente y aislamiento activo. |
| `HABILITADO` | `RECHAZADO` | Broker | Condición necesaria no se mantiene antes del inicio. |
| `EN_EJECUCION` | `INTERRUMPIDO` | Broker | Pérdida de aislamiento o condición impeditiva. |
| `EN_EJECUCION` | `FINALIZADO` | Broker | Comprobación terminada. |
| `INTERRUMPIDO` | `FINALIZADO` | Broker | Procesamiento detenido y situación controlada. |
| `FINALIZADO` | `CERRADO` | CORE, con confirmación Broker | Cierre verificado y evidencias preservadas. |
| `RECHAZADO` | `CERRADO` | CORE, con confirmación Broker | Liberación y cierre completados. |

Reglas complementarias aprobadas:

- Ante pérdida de comunicación, no se presume aislamiento.
- Una confirmación incompleta no permite `HABILITADO`.
- Una autorización no vigente impide el inicio.
- Ante pérdida de aislamiento, Broker bloquea nuevas admisiones, interrumpe, conserva evidencias e informa a CORE.
- El cierre requiere confirmación de Broker de que no hay operaciones ni nuevas admisiones, que las restricciones se mantuvieron y que la identidad no será reutilizada.
- `RECHAZADO` debe poder evolucionar a `CERRADO`.
- Toda transición genera evidencia trazable.
- No se permiten transiciones arbitrarias, retrocesos ni reutilización del contexto.

<a id="sec-16-6"></a>
## 16.6 BE07-DT-005 — Modelo de autorización temporal renovable

**Estado: APROBADA.**

Se aprueba la alternativa B con criterio B1:

- CORE emite una autorización de vigencia temporal limitada y la renueva.
- Broker verifica localmente su vigencia.
- Cada autorización se asocia a un único contexto.
- La falta de renovación válida antes del vencimiento provoca interrupción.
- La pérdida de comunicación CORE–Broker no obliga a interrumpir inmediatamente si la autorización sigue vigente y Broker puede verificar localmente el aislamiento.
- Si Broker no puede verificar el aislamiento, interrumpe inmediatamente.
- Una autorización vencida no se recupera mediante renovación tardía.
- Un contexto interrumpido no se reactiva.

Duración, frecuencia, anticipación, tolerancias y sincronización temporal permanecen pendientes.

<a id="sec-16-7"></a>
## 16.7 BE07-DT-006 — Modelo temporal de autorización, renovación y vencimiento

**Estado: APROBADA.**

Se aprueban las siguientes doce reglas:

1. La vigencia comienza cuando Broker acepta y registra la autorización.
2. CORE emite y renueva autorizaciones.
3. Cada autorización pertenece a un único contexto.
4. La renovación debe producirse antes del vencimiento.
5. La renovación es efectiva únicamente después de la validación y registro por Broker.
6. Las renovaciones son idempotentes.
7. Una renovación tardía no recupera una autorización vencida.
8. El vencimiento provoca interrupción.
9. No existe período de gracia.
10. Broker utiliza una referencia temporal monotónica para controlar vencimientos.
11. Ante pérdida de comunicación, la continuidad solo se permite con autorización vigente y aislamiento verificable.
12. Tras un reinicio no se presume autorización vigente: debe verificarse satisfactoriamente.

Permanecen pendientes la duración, frecuencia, anticipación, tiempo de procesamiento, tolerancia de comunicación, sincronización temporal y recuperación post-reinicio.

<a id="sec-16-8"></a>
## 16.8 BE07-DT-007 — Protección de recepción y garantía de aislamiento

**Estado: APROBADA.**

Se aprueban los siguientes doce principios:

1. El aislamiento se aplica en la frontera de recepción del Broker.
2. La identidad del contexto es independiente del contenido del mensaje.
3. Autorización y aislamiento se verifican antes de interpretar el mensaje.
4. El procesamiento de prueba permanece separado del productivo.
5. Ningún mensaje de prueba llega a agentes especializados.
6. CP-01, CP-02 y CP-03 atraviesan la misma frontera de recepción.
7. Si el contexto no puede identificarse, el mensaje se rechaza sin derivación productiva.
8. Los contextos tienen identidad, autorización y estado independientes.
9. La concurrencia no debilita el aislamiento.
10. La imposibilidad de garantizar aislamiento provoca rechazo o interrupción.
11. Los errores internos no habilitan rutas productivas alternativas.
12. Broker produce evidencias verificables de aislamiento.

Permanecen pendientes el mecanismo de asociación recepción-contexto, el diseño técnico de la frontera, la separación técnica, las restricciones de enrutamiento, la concurrencia, la interrupción segura, la persistencia/auditoría y las interfaces.

<a id="sec-16-9"></a>
## 16.9 BE07-DT-008 — Establecimiento, mantenimiento y liberación del contexto

**Estado: APROBADA.**

Se aprueban los siguientes dieciséis criterios:

1. CORE coordina el establecimiento y ciclo de vida.
2. Broker registra el contexto y aplica el aislamiento.
3. La habilitación requiere identidad reconocida, aislamiento confirmado y autorización vigente.
4. Se deben evitar contextos parcialmente habilitados.
5. Broker supervisa autorización y aislamiento durante la ejecución.
6. Cada operación verifica el contexto antes de interpretar el mensaje.
7. La concurrencia no comparte ni debilita restricciones.
8. La pérdida de una condición obligatoria provoca interrupción segura.
9. Interrupción, finalización y cierre son etapas diferenciadas.
10. Broker es responsable de la liberación técnica.
11. CORE coordina el cierre y requiere confirmación de Broker.
12. Un fallo de liberación nunca reactiva el contexto.
13. La identidad no se reutiliza.
14. El registro histórico se conserva tras liberar recursos.
15. Los reinicios no recuperan automáticamente contextos sin verificar autorización y aislamiento.
16. No se declara `CERRADO` sin evidencia verificable.

Quedan pendientes algoritmo de creación, registros internos, asociación recepción-contexto, persistencia, gestión de recursos, recuperación, interfaces, parámetros temporales, implementación y pruebas.

<a id="sec-16-10"></a>
## 16.10 BE07-DT-009 — Contratos técnicos CORE–Message Broker

**Estado: APROBADA — modelo contractual conceptual.**

Se aprueban diez operaciones contractuales conceptuales:

| Código | Operación | Dirección |
|---|---|---|
| CT-01 | Solicitud de establecimiento | CORE → Broker |
| CT-02 | Resultado de establecimiento | Broker → CORE |
| CT-03 | Autorización de comienzo | CORE → Broker |
| CT-04 | Inicio efectivo | Broker → CORE |
| CT-05 | Renovación de autorización | CORE → Broker |
| CT-06 | Eventos y transiciones | Broker → CORE |
| CT-07 | Interrupción | Broker → CORE |
| CT-08 | Finalización | Broker → CORE |
| CT-09 | Solicitud de cierre | CORE → Broker |
| CT-10 | Confirmación de cierre | Broker → CORE |

También se aprueban: responsabilidades diferenciadas de CORE y Broker; separación entre solicitud, autorización, ejecución, finalización y cierre; información conceptual común (identidad de contexto, identidad de solicitud, correlación, emisor, operación, estado, resultado, momento, evidencia y motivo); modelo de errores; idempotencia; correlación y trazabilidad; producción y transmisión de evidencias; registros operativos de Broker separados de los registros de coordinación de CORE; autoridad diferenciada; no habilitación ante errores/inconsistencias y reconciliación ante discrepancias.

No se definen JSON, campos, endpoints, protocolo, transporte, persistencia ni mecanismos técnicos de autenticación/autorización.

<a id="sec-16-11"></a>
## 16.11 BE07-DT-010 — Reconciliación, recuperación y coordinación después de fallos

**Estado: APROBADA.**

Se aprueban los siguientes dieciocho criterios:

1. CORE y Broker mantienen registros independientes y complementarios.
2. Cada componente conserva autoridad exclusiva sobre su propia información.
3. Las discrepancias se detectan y registran.
4. No se copia automáticamente el estado de un componente al otro.
5. Ante incertidumbre se adopta una condición segura.
6. Broker es autoridad sobre hechos técnicos de aislamiento y procesamiento.
7. CORE es autoridad sobre coordinación y autorización funcional.
8. La recuperación de comunicación requiere reconciliación antes de normalizar el intercambio.
9. Los reinicios requieren reconstrucción y verificación de registros.
10. Ningún contexto se reactiva automáticamente tras un fallo.
11. Autorizaciones vencidas o invalidadas no se recuperan por reconciliación.
12. Las transiciones conservan identidad y trazabilidad.
13. Duplicados y eventos fuera de orden no provocan transiciones incorrectas.
14. La ausencia de un evento no demuestra que la operación no ocurrió.
15. Las evidencias originales se conservan sin modificación.
16. La reconciliación no revierte estados terminales.
17. La recuperación requiere identidad, registros, autorización y aislamiento verificables.
18. Cada reconciliación produce evidencia propia.

Quedan pendientes sincronización, identificación única de eventos, secuenciación, persistencia, reloj monotónico post-reinicio, reintentos, consulta/reconstrucción, procedimiento técnico y pruebas.

<a id="sec-16-12"></a>
## 16.12 BE07-DT-011 — Seguridad de los contratos, autenticación, autorización técnica e integridad de los intercambios

**Estado: APROBADA — catorce criterios.**

Se aprueban en su conjunto los siguientes catorce criterios:

1. ORION CORE y Message Broker poseen identidades técnicas independientes.
2. Ambos componentes deben autenticarse mutuamente.
3. La autenticación precede a la aceptación de operaciones contractuales.
4. La autorización técnica verifica identidad, operación y contexto.
5. Ningún componente asume atribuciones funcionales exclusivas del otro.
6. Se impide la suplantación de identidades.
7. Los intercambios preservan autenticidad e integridad.
8. Se protege contra repetición y reutilización indebida de solicitudes.
9. La idempotencia no permite recuperar autorizaciones vencidas ni reactivar contextos.
10. Las credenciales tienen un ciclo de vida administrado y verificable.
11. El compromiso de credenciales requiere revocación y evaluación de contextos afectados.
12. Las evidencias conservan autenticidad, integridad y trazabilidad.
13. Los incidentes de seguridad provocan rechazo o interrupción si no pueden garantizarse las condiciones necesarias.
14. La recuperación requiere restablecer la confianza y reconciliar registros, sin reactivar contextos invalidados.

La autorización funcional de CORE permanece diferenciada de la autenticación y autorización técnica. La identidad técnica de los componentes es distinta de la identidad del contexto. La autenticidad de una evidencia no demuestra necesariamente su validez funcional.

Quedan pendientes protocolo de autenticación, criptografía, infraestructura de credenciales, certificados, tokens, formatos, endpoints, transporte, parámetros de rotación/vigencia, implementación y pruebas.

<a id="sec-16-13"></a>
## 16.13 BE07-DT-012 — Persistencia, almacenamiento y conservación de registros y evidencias

**Estado: APROBADA — dieciséis criterios.**

Se aprueban en su conjunto los siguientes dieciséis criterios:

1. Cada componente mantiene registros persistentes correspondientes a sus responsabilidades.
2. Message Broker conserva el registro operativo y las evidencias técnicas.
3. ORION CORE conserva las decisiones de coordinación y autorización.
4. Backend conserva las evidencias recibidas y los resultados de evaluación.
5. El adaptador no se considera repositorio canónico de evidencias.
6. Los registros de contexto, autorizaciones, eventos y evidencias mantienen trazabilidad diferenciada.
7. Las transiciones producen registros históricos acumulativos.
8. Las operaciones que requieren persistencia no pueden confirmarse satisfactoriamente sin evidencia almacenada de manera verificable.
9. Las evidencias originales no pueden sobrescribirse ni eliminarse durante su período de conservación.
10. Las correcciones y reconciliaciones generan registros adicionales.
11. Los registros deben disponer de mecanismos verificables de integridad.
12. Los reinicios requieren recuperación y verificación de los registros.
13. La información incompleta o dañada no puede utilizarse como evidencia íntegra.
14. La ausencia de evidencia no implica automáticamente un resultado `NO SATISFACTORIO`.
15. El cierre operativo, el cierre de coordinación y el cierre de evaluación son procesos diferenciados.
16. La liberación de recursos operativos no implica la eliminación de los registros históricos.

Quedan pendientes tecnología y organización física de persistencia, estructuras de almacenamiento, mecanismo criptográfico, copias de seguridad, recuperación ante corrupción, plazos de conservación, eliminación segura, auditoría, implementación y pruebas.

<a id="sec-16-14"></a>
## 16.14 BE07-DT-013 — Observabilidad, supervisión y diagnóstico

**Estado: APROBADA — dieciocho criterios.**

Se aprueban en su conjunto los siguientes dieciocho criterios:

1. CORE y Broker deben proporcionar información observable sobre su propio funcionamiento.
2. La observabilidad debe distinguir estado del proceso, estado operativo y salud funcional.
3. La supervisión de la existencia y ejecución del proceso ORION permanece bajo responsabilidad del gestor independiente.
4. Telemetría, eventos, diagnóstico y evidencias funcionales constituyen categorías diferenciadas.
5. La telemetría y las alertas no constituyen por sí mismas evidencia suficiente de salud funcional.
6. Cada componente es autoridad sobre los acontecimientos producidos dentro de su responsabilidad.
7. Backend puede correlacionar información, pero no modificar los registros originales.
8. El adaptador preserva la información y las correlaciones sin reinterpretar su significado.
9. Los eventos significativos deben disponer de identidad y trazabilidad.
10. Las identidades de solicitudes, contextos, operaciones, eventos y evidencias permanecen diferenciadas.
11. Debe ser posible reconstruir la secuencia de acontecimientos entre Backend, adaptador, CORE y Broker.
12. Los componentes deben detectar y registrar anomalías dentro de sus respectivas responsabilidades.
13. Las respuestas ante anomalías deben respetar las autoridades y transiciones aprobadas.
14. La gestión de alertas debe distinguir severidad operativa de clasificación funcional.
15. Deben contemplarse métricas de disponibilidad, comunicación, procesamiento, autorización, contextos, persistencia y recuperación.
16. La observabilidad debe mantener trazabilidad durante interrupciones, fallos y procesos de recuperación.
17. Los registros de observabilidad deben protegerse contra accesos y modificaciones no autorizados.
18. La observabilidad no debe convertirse en un canal alternativo de ejecución ni sustituir las comprobaciones funcionales.

Quedan pendientes formatos de eventos, esquemas JSON, endpoints, protocolos, tecnologías de monitorización, herramientas de logging, infraestructura de métricas, umbrales, frecuencias, retención específica de telemetría, paneles, notificaciones, implementación y pruebas.

---
<a id="sec-16-15"></a>
## 16.15 BE07-DT-014 — Identidad, correlación, secuenciación y marcas temporales

**Estado: APROBADA — diseño técnico conceptual.**

Se aprueba el modelo conceptual que mantiene diferenciadas las identidades y permite reconstruir las relaciones entre Backend, adaptador, ORION CORE y Message Broker.

Criterios aprobados:

1. Cada componente dispone de identidad técnica diferenciada.
2. La identidad del componente se distingue de la identidad de cada instancia de ejecución.
3. Cada solicitud de Backend dispone de identidad propia.
4. El contexto controlado dispone de identidad propia durante todo su ciclo de vida.
5. Cada operación contractual dispone de identidad independiente.
6. Cada evento dispone de identidad propia y no reutilizada.
7. Cada evidencia dispone de identidad propia y puede vincularse con los eventos relacionados.
8. La correlación permite reconstruir el recorrido Backend/adaptador/CORE/Broker sin confundir las identidades de los objetos.
9. Cada componente conserva autoridad sobre la identidad y los datos originales de los eventos que produce.
10. La secuenciación permite reconstruir el orden local de acontecimientos sin presumir un orden global perfecto.
11. Se distingue el momento en que ocurre un acontecimiento del momento en que se recibe u observa.
12. Las marcas temporales no demuestran por sí solas causalidad ni un orden distribuido definitivo.
13. Los elementos duplicados, tardíos o fuera de orden se identifican y tratan sin producir transiciones incorrectas ni efectos duplicados.
14. Los reinicios permiten distinguir instancias de ejecución diferentes.
15. La ausencia de un evento no demuestra que la operación no haya ocurrido.
16. Backend puede construir una vista correlacionada, preservando identidades y evidencias originales.
17. Las relaciones entre solicitudes, operaciones, eventos, contextos y evidencias se conservan durante fallos y reconciliaciones.
18. La reconstrucción distingue hechos registrados, relaciones verificadas e inferencias que no pueden demostrarse.

Permanecen pendientes los nombres y formatos concretos de identificadores, algoritmos de generación, formato de timestamps, sincronización temporal, secuenciación técnica, persistencia y correlación física. La aprobación no selecciona un algoritmo ni un formato técnico.
<a id="sec-16-16"></a>
## 16.16 BE07-DT-015 — Modelo técnico de eventos y evidencias: estructura conceptual, contenido obligatorio y relaciones entre registros

**Estado: APROBADA — diseño técnico conceptual.**

Se aprueba la diferenciación entre evento, evidencia, evaluación y referencia, junto con sus relaciones y responsabilidades.

Criterios aprobados:

1. Evento, evidencia, evaluación y referencia son objetos conceptualmente diferenciados.
2. Cada evento dispone de identidad propia y productor identificable.
3. Cada evidencia dispone de identidad propia y productor identificable.
4. Los eventos conservan la identidad de la instancia productora.
5. Los eventos permiten identificar categoría y acontecimiento.
6. Las evidencias identifican el objeto comprobado y la comprobación a la que pertenecen.
7. Las evidencias identifican los criterios funcionales que respaldan.
8. Las evidencias mantienen referencias a eventos relacionados cuando corresponda.
9. Eventos y evidencias pueden relacionarse de manera múltiple, sin imponer una relación uno a uno.
10. La recepción de un evento no implica la recepción de su evidencia asociada.
11. La recepción de una evidencia no implica que ya exista una evaluación funcional.
12. Backend mantiene evaluaciones independientes que referencian las evidencias utilizadas.
13. La evaluación no modifica eventos ni evidencias originales.
14. Las evidencias originales y las derivadas deben distinguirse.
15. La integridad y autenticidad de eventos y evidencias deben poder verificarse.
16. Eventos duplicados, tardíos o fuera de orden se tratan sin duplicar efectos ni alterar la historia original.
17. Las evidencias incompletas, contradictorias o no verificables se conservan y evalúan según su suficiencia.
18. Nuevas evidencias pueden producir nuevas evaluaciones sin sobrescribir evaluaciones históricas.

Permanecen pendientes los esquemas JSON, nombres y tipos concretos, catálogo exhaustivo de eventos y evidencias, algoritmos de integridad y firmas, tamaños máximos, compresión, endpoints, transporte, persistencia física, reglas técnicas de validación, implementación y pruebas. La aprobación no define campos ni un payload ejecutable.
<a id="sec-16-17"></a>
## 16.17 BE07-DT-016 — Modelo técnico conceptual de errores, excepciones y resultados de operaciones

**Estado: APROBADA — diseño técnico conceptual.**

Se aprueba la diferenciación entre errores, excepciones, resultados y evaluaciones, y su tratamiento dentro de las responsabilidades de CORE, Broker, adaptador y Backend.

Criterios aprobados:

1. Errores, excepciones, resultados y evaluaciones son conceptos diferenciados.
2. Los errores deben poder clasificarse según su naturaleza y el componente productor.
3. Las excepciones representan situaciones anómalas sin determinar automáticamente un resultado funcional.
4. Cada componente conserva la autoridad sobre los errores y excepciones que detecta dentro de su responsabilidad.
5. Los errores deben poder relacionarse con solicitudes, operaciones, contextos, eventos y evidencias cuando corresponda.
6. La clasificación funcional mantiene exclusivamente `SATISFACTORIO`, `NO SATISFACTORIO` y `NO CONCLUYENTE`.
7. Un error técnico no implica automáticamente un resultado funcional `NO SATISFACTORIO`.
8. La ausencia de respuesta o de evidencia suficiente no demuestra automáticamente incumplimiento funcional.
9. Un incumplimiento demostrado de un criterio funcional debe poder clasificarse como `NO SATISFACTORIO`.
10. La imposibilidad de verificar una condición necesaria debe conservarse como incertidumbre cuando no exista evidencia suficiente para determinar incumplimiento.
11. Los errores de comunicación, transporte y contrato deben distinguirse conceptualmente.
12. Los errores de identidad, autenticación, autorización e integridad deben conservar su diferenciación.
13. Los errores de persistencia y recuperación deben conservar trazabilidad y no permitir presumir la integridad de registros no verificables.
14. Los errores y excepciones no deben generar automáticamente operaciones duplicadas ni efectos repetidos.
15. Las respuestas duplicadas, tardías o fuera de secuencia deben tratarse respetando BE07-DT-014.
16. Los errores que afecten al aislamiento o a una autorización deben respetar las reglas de seguridad e interrupción ya aprobadas.
17. Los errores no incorporan estados operativos globales ni modifican las transiciones definidas en DT-BE-05 y BE-PEND-006.
18. Las correcciones, nuevas evidencias y evaluaciones posteriores deben conservar el historial original sin sobrescribirlo.

El modelo mantiene diferenciados el error técnico y el resultado funcional: un error puede producir un resultado `NO CONCLUYENTE`, pero no necesariamente `NO SATISFACTORIO`. La falta de evidencia tampoco demuestra por sí sola incumplimiento.

Permanecen pendientes el catálogo técnico definitivo de errores, los `reason_codes`, esquemas y estructuras de respuesta, endpoints, protocolos, timeouts cuantitativos, política técnica de reintentos, recuperación, persistencia, correspondencia concreta con estados operativos, implementación y pruebas. Las categorías conceptuales no constituyen todavía códigos técnicos aprobados.

<a id="sec-17"></a>
# 17. Matriz consolidada de aprobaciones y alcance

La siguiente matriz consolida la situación documental vigente a v1.6. La aprobación de los bloques no implica que todos sus mecanismos estén implementados.

| Grupo | Identificadores | Cantidad / alcance | Estado documental |
|---|---|---:|---|
| Decisiones funcionales activas | BE07-DEC-001, 002, 004, 006 a 024 | 22 decisiones activas; DEC-003 y DEC-005 retiradas como decisiones independientes con trazabilidad | APROBADAS |
| Diseño técnico conceptual base | BE07-DT-001 a BE07-DT-016 | 16 bloques aprobados | APROBADOS |
| Formalizaciones complementarias | BE07-DT-017 a BE07-DT-025 | 9 documentos autocontenidos | APROBADOS / PLAN DOCUMENTAL APROBADO |
| Estados internos del contexto | 9 estados | Modelo conceptual aprobado | APROBADO |
| Transiciones | Matriz DT-004 | 12 transiciones aprobadas | APROBADA |
| Operaciones contractuales CORE–Broker | CT-01 a CT-10 | 10 operaciones conceptuales | APROBADAS COMO MODELO CONCEPTUAL; contratos ejecutables pendientes |
| Contratos documentados por separado | CT-01 y CT-02 | CT-01 v0.1; CT-02 v2.1 | CRITERIOS APROBADOS; ESPECIFICACIÓN TÉCNICA PENDIENTE |
| Casos funcionales del Broker | CP-01 a CP-03 | Válido, estructura inválida y contenido inválido | APROBADOS; ejecución no acreditada |
| Resultados funcionales Backend | SATISFACTORIO, NO SATISFACTORIO, NO CONCLUYENTE | 3 categorías | APROBADAS |
| Observabilidad | OBS-STATE, OBS-ACT, OBS-EVT, OBS-ERR, OBS-PERF, OBS-DIAG | 6 grupos conceptuales | APROBADOS |
| Pendientes BP7 | BP7-P-001 a BP7-P-011 | 11 pendientes | RESUELTOS EN DISEÑO DOCUMENTAL |
| Pruebas | BE07-DT-025 PT-01 a PT-10 | 10 grupos de cobertura y casos iniciales | PLANIFICADAS / BLOCKED; ejecución no acreditada |

**Aclaración sobre la numeración funcional:** BE07-DEC-003 se retiró como decisión independiente y su contenido se consolidó en BE07-DEC-007. BE07-DEC-005 se retiró por solapamiento y su cobertura quedó en BE07-DEC-001 y BE07-DEC-011. Se conservan ambas referencias para mantener la trazabilidad histórica.

---
<a id="sec-18"></a>
# 18. Aspectos técnicos y de implementación que permanecen pendientes

Los modelos funcionales y de diseño técnico conceptual están aprobados hasta BE07-DT-016 y formalizados mediante BE07-DT-017 a BE07-DT-025. Los aspectos de implementación que requieren especificación concreta permanecen pendientes y se encuentran transferidos a los documentos responsables. Su existencia no reabre BP7-P-001 a BP7-P-011 en el alcance documental.

| Área | Aspectos pendientes |
|---|---|
| Contratos e interfaces | Endpoints, operaciones técnicas definitivas, esquemas JSON, campos, tipos, obligatoriedad, versionado y compatibilidad. |
| Comunicación | Protocolo, transporte, direcciones técnicas, timeouts, reintentos, cancelación y tratamiento de respuestas tardías. |
| Seguridad | Protocolo de autenticación, criptografía, certificados/tokens, infraestructura de credenciales, rotación y revocación técnica. |
| Aislamiento | Mecanismo de asociación recepción-contexto, frontera técnica, restricciones de enrutamiento, concurrencia y bloqueo seguro. |
| Autorización temporal | Duración, frecuencia, anticipación, tolerancias y parámetros de control temporal. |
| Persistencia | Tecnología, estructuras, almacenamiento físico, copias de seguridad, recuperación ante corrupción y retención. |
| Integridad | Algoritmos, mecanismos criptográficos, encadenamiento o verificación de registros y protección de evidencias. |
| Observabilidad | Formatos, herramientas, métricas, umbrales, frecuencias, paneles, alertas y retención de telemetría. |
| Diagnóstico e incidentes | Catálogo técnico de errores, clasificación detallada, procedimientos de contención y resolución. |
| Identidad y correlación | Formatos y algoritmos de identificadores, secuenciación técnica, timestamps y persistencia de relaciones. |
| Eventos y evidencias | Esquemas, campos, catálogos, reglas técnicas de validación, integridad, firmas y límites de tamaño. |
| Errores y excepciones | Catálogo definitivo de errores, reason codes, estructuras de respuesta y política técnica de reintentos. |
| Pruebas | Casos técnicos, pruebas contractuales, integración, concurrencia, seguridad, recuperación y ejecución acreditada. |
| Integración | Revisión de compatibilidad con DT-BE-03, DT-BE-05, DT-BE-06, DT-BE-07 y DES-M20. |

No se presume que estos aspectos estén resueltos por la aprobación conceptual. Tampoco se incorporan mecanismos internos nuevos a DES-M20 ni se modifica la arquitectura de ORION CORE.

## 18.1 Estado documental resultante

BE-PEND-007 permanece **RESUELTO EN DISEÑO DOCUMENTAL**.

Los modelos funcionales y de diseño técnico conceptual, las formalizaciones complementarias, el plan de pruebas y la auditoría cruzada están documentados. Las definiciones técnicas concretas que exceden el alcance aprobado se encuentran transferidas a sus documentos responsables; su desarrollo no es condición para mantener el cierre documental de BE-PEND-007.

La implementación, integración, despliegue, validación técnica y ejecución satisfactoria de pruebas deberán acreditarse por separado.

## 18.2 Estado de la versión 1.6

La versión 1.6 conserva acumulativamente las decisiones funcionales BE07-DEC-001 a BE07-DEC-024 y las decisiones de diseño técnico conceptual BE07-DT-001 a BE07-DT-016, con sus criterios aprobados, matrices y límites de alcance. Incorpora las formalizaciones complementarias BE07-DT-017 a BE07-DT-025 y la auditoría cruzada, sin modificar los documentos técnicos receptores ni acreditar implementación o pruebas.

**Versión vigente: 1.6.**

**Estado: RESUELTO EN DISEÑO DOCUMENTAL.** Las especificaciones técnicas concretas, implementación, integración y pruebas permanecen pendientes en los documentos responsables.

Esta versión declara resuelto el alcance documental de BP7-P-001 a BP7-P-011. No acredita implementación, integración ni pruebas satisfactorias.


<a id="sec-19"></a>
# 19. Auditoría cruzada y registro de consolidación

## 19.1 Alcance y fuentes examinadas

La auditoría cruzada de v1.6 examinó el documento rector BE-PEND-007 v1.5, el documento maestro DT-BE v3.1, la auditoría previa AUD-BE-PEND-007 v0.4, los documentos complementarios BE07-DT-017 a BE07-DT-024, los contratos CT-01 y CT-02, DES-M20 v0.8 y DES-M16 v0.6. Se cotejaron las versiones Markdown y HTML disponibles como artefactos separados, respetando sus respectivas estructuras y hojas de estilo.

La auditoría no modificó documentos externos ni sus decisiones. Los hallazgos que requieren cambios en CT-01/02, DES-M20, DES-M16, DT-BE-03/05/06/07, BE-PEND-005 o BE-PEND-006 quedan registrados como reservas o transferencias y deberán resolverse en sus propios procesos de control documental.

## 19.2 Registro de artefactos de BE-PEND-007

| Artefacto | Versión vigente examinada | Estado documental | Función en la consolidación |
|---|---:|---|---|
| BE-PEND-007 | 1.6 | RESUELTO EN DISEÑO DOCUMENTAL | Documento rector autocontenido de alcance, decisiones, criterios, matrices y transferencias. |
| CT-01 | 0.1 | BORRADOR CONTRACTUAL; CT01-P01..P04 aprobados | Solicitud CORE→Broker para establecimiento de contexto; no es contrato ejecutable completo. |
| CT-02 | 2.1 | EN DEFINICIÓN; CT02-P01..P31 aprobados | Resultado del establecimiento del contexto; conserva su especificación técnica pendiente. |
| BE07-DT-017 | 0.1 | APROBADO — DISEÑO TÉCNICO CONCEPTUAL | Comprobación funcional mínima de CORE. |
| BE07-DT-018 | 0.3 | APROBADO — DISEÑO TÉCNICO CONCEPTUAL | Comprobación funcional mínima de Broker; v0.1 conservada como antecedente. |
| BE07-DT-019 | 0.2 | APROBADO — DISEÑO TÉCNICO CONCEPTUAL | Identidad, correlación, secuenciación y temporalidad. |
| BE07-DT-020 | 0.2 | APROBADO — DISEÑO TÉCNICO CONCEPTUAL | Modelo temporal, timeouts y modalidades de supervisión. |
| BE07-DT-021 | 0.1 | APROBADO — DISEÑO TÉCNICO CONCEPTUAL | Errores, excepciones y resultados. |
| BE07-DT-022 | 0.1 | APROBADO — DISEÑO TÉCNICO CONCEPTUAL | Persistencia, conservación, integridad y retención. |
| BE07-DT-023 | 0.1 | APROBADO — DISEÑO TÉCNICO CONCEPTUAL | Correspondencia con estados operativos. |
| BE07-DT-024 | 0.1 | APROBADO — DISEÑO TÉCNICO CONCEPTUAL Y TRANSFERENCIA | Seguridad y mecanismos del contexto controlado. |
| BE07-DT-025 | 0.1 | APROBADO — DISEÑO DOCUMENTAL DEL PLAN | Plan de pruebas y matriz PT-01..PT-10; ejecución no acreditada. |

## 19.3 Hallazgos de consistencia y reservas

| ID | Hallazgo | Resultado / tratamiento |
|---|---|---|
| AUD-P7-001 | Estado de BP7-P-001..P-011 frente a los documentos complementarios | Los once pendientes quedan RESUELTOS EN DISEÑO DOCUMENTAL; se actualiza la matriz §13 y el estado global. |
| AUD-P7-002 | Metadatos de BE07-DT-018 v0.2 | El contenido había sido aprobado, pero el artefacto mantenía “para aprobación”. Se emite BE07-DT-018 v0.3 para registrar la aprobación sin cambiar contenido sustantivo. |
| AUD-P7-003 | Metadatos de BE07-DT-019 y BE07-DT-020 v0.1 | Los artefactos indicaban “para validación documental” pese a la aprobación registrada. Se emiten v0.2 para registrar la aprobación, sin introducir formatos ni parámetros técnicos. |
| AUD-P7-004 | BE07-DT-018 v0.1 | Versión anterior reemplazada por v0.2 y luego v0.3; se conserva como antecedente histórico, sin borrado ni reescritura. |
| AUD-P7-005 | CT-01 y CT-02 | Se mantienen separados y autocontenidos. CT-01 continúa borrador contractual con criterios aprobados; CT-02 v2.1 mantiene CT02-P01..P31 aprobados y especificación técnica pendiente. No se absorben ni reescriben dentro de BE-PEND-007. |
| AUD-P7-006 | Copias de CT-02 v2.1 (1) y (2) | Los archivos Markdown duplicados son byte a byte idénticos; las copias HTML también son byte a byte idénticas. Se conserva una copia de trabajo canónica y las copias duplicadas como equivalentes de archivo, sin alterar el contenido. |
| AUD-P7-007 | DES-M20 v0.8 | Permanece STAND-BY. Su arquitectura se respeta; no se incorporan endpoints, payloads ni mecanismos del Broker por inferencia ni se modifica DES-M20. |
| AUD-P7-008 | DES-M16 v0.6 | Se utiliza como referencia limitada para separar estado administrativo y operativo. Las copias MD/HTML disponibles tienen sufijos de archivo distintos y no se declara paridad byte a byte; no se modifica DES-M16. |
| AUD-P7-009 | DT-BE-07 | El plan aprobado v0.1 y la versión v0.2 preparada para aprobación conservan sus estados particulares. BE07-DT-025 complementa la frontera Backend–adaptador y no aprueba DT-BE-07 v0.2 ni absorbe pruebas internas CORE/Broker. |
| AUD-P7-010 | CT02-P32 | El archivo CT-02 v2.1 examinado declara criterios aprobados hasta CT02-P31. No se incorpora CT02-P32 por inferencia ni se modifica CT-02; cualquier aprobación posterior deberá sincronizarse en el documento contractual responsable mediante revisión controlada. |
| AUD-P7-011 | Pruebas y evidencia | No se encontró evidencia de ejecución de los casos de BE-PEND-007 en el corpus auditado. Todos permanecen PLANIFICADOS/BLOCKED/NOT RUN según sus dependencias; no hay PASS acreditados. |
| AUD-P7-012 | Formatos Markdown y HTML | Se preservan como artefactos distintos. El Markdown mantiene su estructura textual y enlaces; el HTML mantiene su propia estructura, metadatos, CSS y presentación. La paridad se verifica por contenido normalizado, no por identidad de archivo ni conversión que elimine el estilo previo. |
| AUD-P7-013 | DT-BE v3.1 | La matriz maestra mantenía BE-PEND-007 como pendiente. La actualización a DT-BE v3.2 deberá sincronizar el estado actual y registrar BE-PEND-007 v1.6 como anexo autocontenido. |

## 19.4 Criterios de no regresión

1. Se conservan las decisiones BE07-DEC-001 a BE07-DEC-024 y BE07-DT-001 a BE07-DT-016 sin reescritura retroactiva.
2. Se conservan los documentos complementarios BE07-DT-017 a BE07-DT-025 como artefactos autocontenidos, con sus versiones históricas.
3. CT-01 y CT-02 permanecen como contratos separados y no se convierten en anexos absorbidos ni en contratos técnicos ejecutables por inferencia.
4. DES-M20 permanece STAND-BY y no se modifica.
5. DES-M16, DT-BE-03, DT-BE-05, DT-BE-06, DT-BE-07, BE-PEND-005 y BE-PEND-006 no se modifican en esta consolidación.
6. No se crean canales alternativos Backend–Broker ni se modifica la ruta aprobada Backend→adaptador→ORION CORE→Message Broker.
7. No se agregan estados, transiciones, guardas, umbrales, timeouts, parámetros, protocolos, algoritmos, payloads o endpoints no aprobados.
8. No se declara implementación, integración ejecutable, despliegue ni prueba satisfactoria.
9. Cada documento conserva su propio formato Markdown y HTML; no se reemplaza el diseño HTML por una conversión Markdown sin cotejo.
10. Los archivos históricos no se eliminan ni se sobrescriben; cada actualización se emite con versión nueva.

## 19.5 Resultado de auditoría

**Resultado:** CONSISTENCIA DOCUMENTAL SUFICIENTE PARA CONSOLIDACIÓN, con las reservas y transferencias identificadas en §19.3.

**Estado global de BE-PEND-007:** RESUELTO EN DISEÑO DOCUMENTAL.

**Implementación, integración ejecutable, despliegue, validación técnica y pruebas:** NO ACREDITADOS.

**Siguiente paso:** sincronización acumulativa en DT-BE v3.2, con actualización de la matriz maestra y reproducción autocontenida de BE-PEND-007 v1.6 como Anexo Q.

---

**Fin de BE-PEND-007 v1.6**
