# GIAR-ORION — BE07-DT-017 — Diseño conceptual de la comprobación funcional mínima de ORION CORE
## Criterios de ejecución, evidencia, trazabilidad y evaluación

| Campo | Valor |
|---|---|
| Código | BE07-DT-017 |
| Documento de origen | BE-PEND-007 — Supervisión de runtime y contrato de salud funcional de ORION CORE y Message Broker |
| Versión | 0.1 |
| Fecha | 29/11/2026 |
| Estado | **APROBADO — diseño técnico conceptual, conforme a las aprobaciones expresas de los diez criterios** |
| Alcance | Comprobación funcional mínima de ORION CORE |
| Trazabilidad principal | BE07-DEC-014, BE07-DEC-015, BE07-DEC-016, BE07-DEC-017, BE07-DEC-018, BE07-DT-014, BE07-DT-015 y BE07-DT-016 |

> **Nota de alcance:** este documento consolida los diez criterios aprobados expresamente durante el trabajo de BE-PEND-007 y verifica su cobertura respecto del modelo funcional ya aprobado. No acredita implementación, integración ni ejecución satisfactoria de pruebas. Tampoco cierra por sí solo BP7-P-002.

---

# 1. Propósito

Formalizar, en el nivel de diseño técnico conceptual, las condiciones que debe satisfacer la comprobación funcional mínima de ORION CORE y la evidencia necesaria para que Backend pueda evaluarla.

El diseño desarrolla la operación interna mínima ya aprobada en BE07-DEC-018. No reemplaza ni modifica las matrices funcionales de BE-PEND-007; las complementa y conserva sus etapas obligatorias.

# 2. Base documental y reglas rectoras

El diseño se apoya en las siguientes decisiones y modelos aprobados:

- **BE07-DEC-014:** evidencia funcional organizada conceptualmente por etapas.
- **BE07-DEC-015:** Backend solicita la comprobación mediante el adaptador; CORE produce evidencia propia; el adaptador preserva identidad y significado; Backend evalúa.
- **BE07-DEC-016:** la solicitud y la respuesta deben permitir identificar la comprobación, el componente destinatario, la evidencia y la correlación, sin fijar estructuras ejecutables.
- **BE07-DEC-017:** la evidencia debe permitir verificar las etapas obligatorias, identificar productor, comprobación y solicitud de origen, conservar información evaluable y establecer el momento de observación.
- **BE07-DEC-018:** la operación mínima de CORE debe ser controlada, determinista, interna, independiente de agentes especializados, no productiva, sin efectos secundarios y demostrar ejecución efectiva y resultado esperado.
- **BE07-DT-014:** identidades diferenciadas, correlación, secuenciación y distinción entre momento del acontecimiento y momento de recepción u observación.
- **BE07-DT-015:** diferenciación entre evento, evidencia, evaluación y referencia; preservación de originales y evaluación independiente de Backend.
- **BE07-DT-016:** diferenciación entre errores, excepciones, resultados y evaluaciones; la falta de evidencia no implica automáticamente incumplimiento.

Se mantienen las tres únicas categorías de resultado funcional asignadas por Backend: `SATISFACTORIO`, `NO SATISFACTORIO` y `NO CONCLUYENTE`.

# 3. Criterios de diseño aprobados

## BE07-DT-017 — Criterio 1: Ejecución efectiva de la operación interna mínima

**Estado: APROBADO.**

ORION CORE no podrá considerar completada satisfactoriamente su comprobación funcional por el solo hecho de haber recibido, reconocido o validado una solicitud. Deberá demostrar que recibió e interpretó la solicitud conforme al propósito previsto, ejecutó efectivamente la operación interna mínima y obtuvo un resultado.

La evidencia deberá permitir verificar, como mínimo:
- Solicitud recibida.
- Solicitud interpretada correctamente.
- Operación interna efectivamente ejecutada.
- Resultado obtenido.

## BE07-DT-017 — Criterio 2: Independencia y carácter no productivo

**Estado: APROBADO.**

La operación interna mínima deberá ejecutarse dentro de ORION CORE, sin depender de agentes especializados, sin requerir coordinación multiagente y sin intervenir en tareas productivas. Su ejecución no deberá generar efectos secundarios sobre el funcionamiento del sistema.

La evidencia deberá permitir verificar, como mínimo:
- Ejecución dentro de CORE.
- Independencia respecto de agentes especializados y de coordinación multiagente.
- Carácter no productivo.
- Ausencia de efectos secundarios.

## BE07-DT-017 — Criterio 3: Determinismo y resultado esperado

**Estado: APROBADO.**

La operación interna mínima deberá producir un resultado determinista bajo las condiciones controladas de la comprobación. Deberá existir un resultado esperado previamente definido y CORE deberá aportar evidencia que permita contrastarlo con el resultado obtenido.

La evidencia deberá permitir verificar, como mínimo:
- Resultado esperado de la operación.
- Resultado efectivamente obtenido.
- Correspondencia o discrepancia entre ambos.
- Conclusión local de CORE respecto de la ejecución.

## BE07-DT-017 — Criterio 4: Identidad, correlación y trazabilidad temporal

**Estado: APROBADO.**

Cada comprobación deberá poder identificarse inequívocamente y vincularse con la solicitud que la originó. CORE deberá preservar la relación entre solicitud, comprobación, operación, eventos, resultado y evidencia. La evidencia deberá permitir situar temporalmente la observación y distinguir el momento del acontecimiento del momento de recepción u observación, conforme a BE07-DT-014.

La evidencia deberá permitir verificar, como mínimo:
- Identidad del componente productor y de la comprobación.
- Relación con la solicitud de origen.
- Relación entre operación, eventos, resultado y evidencia.
- Momento de observación identificable y distinguible del momento del acontecimiento cuando corresponda.
- Reconstrucción sin confundir identidades ni presumir causalidad u orden global no demostrado.

## BE07-DT-017 — Criterio 5: Respuesta coherente y finalización verificable

**Estado: APROBADO.**

CORE deberá producir una respuesta coherente con la solicitud, la operación ejecutada y el resultado obtenido, y deberá alcanzar una condición de finalización identificable y verificable. Cualquier conclusión de CORE será una declaración local sobre su propia ejecución; no será la clasificación funcional final de salud.

La evidencia deberá permitir verificar, como mínimo:
- Respuesta consistente con la solicitud y con el resultado obtenido.
- Finalización identificable de la comprobación.
- Evidencia que respalde la respuesta y la finalización.
- Separación expresa respecto de la clasificación funcional que corresponde al Backend.

## BE07-DT-017 — Criterio 6: Separación entre evidencia de CORE y evaluación del Backend

**Estado: APROBADO.**

ORION CORE será responsable de producir y entregar evidencia auténtica de su propia ejecución y del resultado obtenido. El adaptador preservará su identidad y significado. El Backend será responsable de evaluar esa evidencia y determinar el resultado funcional, sin delegar esa decisión en el componente evaluado.

La evidencia deberá permitir verificar, como mínimo:
- CORE produce evidencia propia.
- El adaptador intermedia y preserva su significado.
- Backend aplica los criterios de aceptación y determina la clasificación.
- La declaración local de CORE no determina automáticamente el resultado del Backend.

## BE07-DT-017 — Criterio 7: Integridad y preservación semántica de la evidencia

**Estado: APROBADO.**

La evidencia deberá conservar su integridad, identidad, procedencia y significado desde su producción hasta su evaluación. Se podrán realizar transformaciones estructurales de intermediación que estén definidas en el contrato, siempre que no alteren el significado y permitan preservar o verificar la evidencia original. Las pérdidas, alteraciones o inconsistencias relevantes deberán resultar identificables.

La evidencia deberá permitir verificar, como mínimo:
- Identidad y productor originales identificables.
- Vinculación con la comprobación correspondiente.
- Preservación de la evidencia original y distinción respecto de evidencias derivadas.
- Transformaciones estructurales sin alteración semántica.
- Posibilidad de identificar pérdida, alteración o inconsistencia relevante.

## BE07-DT-017 — Criterio 8: Tratamiento de comprobaciones incompletas o fallidas

**Estado: APROBADO.**

Cuando CORE no pueda completar la operación, no obtenga el resultado esperado o no pueda aportar evidencia suficiente, no deberá presentar la comprobación como satisfactoria. La evidencia deberá permitir reconocer qué etapas se completaron y cuáles no. La falta de evidencia, por sí sola, no demostrará incumplimiento. El Backend determinará si corresponde SATISFACTORIO, NO SATISFACTORIO o NO CONCLUYENTE conforme a la suficiencia de la evidencia y a los criterios aprobados.

La evidencia deberá permitir verificar, como mínimo:
- Diferenciación de operación no ejecutada, iniciada y no finalizada, ejecutada con resultado no esperado o con evidencia insuficiente/inconsistente.
- Ausencia de clasificación satisfactoria sin respaldo suficiente.
- Ausencia de conversión automática de falta de evidencia o error técnico en incumplimiento.
- Evaluación final reservada al Backend y limitada a las tres categorías aprobadas.

## BE07-DT-017 — Criterio 9: Independencia respecto de la conectividad básica

**Estado: APROBADO.**

La comprobación funcional deberá acreditar capacidades internas de procesamiento y ejecución. La disponibilidad del proceso, la recepción o reconocimiento de una solicitud, la apertura de un canal o la conectividad con otros componentes no serán suficientes para considerar satisfactoria la comprobación.

La evidencia deberá permitir verificar, como mínimo:
- Evidencia de ejecución interna efectiva.
- Distinción entre disponibilidad/conectividad y salud funcional.
- No sustitución de la operación interna por un simple chequeo de conectividad.

## BE07-DT-017 — Criterio 10: Repetibilidad de la comprobación

**Estado: APROBADO.**

La comprobación deberá poder ejecutarse nuevamente bajo las mismas condiciones controladas y producir resultados equivalentes. Cada ejecución deberá identificarse de manera independiente y generar su propia evidencia, sin reutilizar evidencia anterior como si correspondiera a una nueva ejecución.

La evidencia deberá permitir verificar, como mínimo:
- Identidad individual de cada ejecución.
- Evidencia propia de cada ejecución.
- Comparabilidad de resultados bajo condiciones controladas equivalentes.
- Conservación del historial sin sobrescribir evidencias o evaluaciones anteriores.

# 4. Verificación de cobertura respecto de BE07-DEC-017 y §7.5/§7.7

La revisión contrasta los diez criterios con las etapas de evidencia ya establecidas en BE-PEND-007. La matriz demuestra que los criterios no sustituyen las etapas originales: las desarrollan y mantienen trazabilidad con ellas.

| Elemento de evidencia previamente aprobado | Criterios que lo cubren |
|---|---|
| Identificación del componente productor | 4, 6 y 7 |
| Identificación de la comprobación | 1 y 4 |
| Recepción de la solicitud | 1 |
| Interpretación de la solicitud | 1 |
| Ejecución interna mínima | 1, 2, 3 y 9 |
| Generación de respuesta coherente | 3 y 5 |
| Finalización verificable | 5 y 8 |
| Momento de observación | 4 |
| Evaluación independiente por Backend | 5, 6 y 8 |
| Integridad, relaciones y preservación histórica | 4, 7 y 10 |

## 4.1 Resultado de la revisión

La cobertura conceptual es **suficiente**, siempre que la aplicación de los criterios conserve expresamente todos los elementos de la matriz precedente. En particular:

1. Recepción e interpretación de la solicitud no pueden quedar absorbidas ni presumidas por la ejecución: deben contar con evidencia diferenciable.
2. La respuesta de CORE debe ser coherente con la solicitud y el resultado obtenido, y la finalización debe poder identificarse.
3. El momento de observación forma parte de la evidencia; debe respetar la distinción temporal de BE07-DT-014.
4. La conclusión local de CORE no es la clasificación funcional final. La clasificación corresponde exclusivamente al Backend.
5. La falta de evidencia no equivale automáticamente a incumplimiento. Backend debe aplicar las reglas de suficiencia y las tres categorías ya aprobadas.
6. La repetibilidad aprobada en el Criterio 10 complementa el determinismo de BE07-DEC-018; no habilita a sobrescribir evidencias ni evaluaciones históricas.

# 5. Límites y exclusiones

Este diseño no selecciona ni define:

- Algoritmo, función o módulo interno concreto de CORE.
- Nombres, tipos, obligatoriedad técnica ni estructura de campos.
- JSON, payload, endpoint, protocolo o transporte.
- Mecanismo ejecutable de solicitud, ejecución o respuesta.
- Parámetros temporales, periodicidad, timeout o política de reintentos.
- Tecnología o mecanismo físico de persistencia.
- Mecanismos criptográficos, firmas o algoritmos concretos de integridad.
- Implementación, integración ni resultados de pruebas.

No exige coordinación multiagente real, agentes especializados ni ejecución de tareas productivas. No reemplaza la comprobación independiente del Message Broker ni modifica la arquitectura interna de DES-M20.

# 6. Relación con BP7-P-002 y transferencia de especificación

Este documento resuelve el nivel de diseño conceptual de la comprobación funcional mínima de CORE. No debe confundirse con la formalización técnica ejecutable que BP7-P-002 todavía identifica como pendiente.

| Aspecto pendiente de especificación | Destino documental previsto |
|---|---|
| Solicitud/respuesta ejecutable Backend–adaptador–CORE, interfaces, campos y tipos | DT-BE-03 |
| Mecanismo interno concreto de ejecución de CORE y validaciones técnicas | Diseño técnico de ORION CORE / DES-M20, según la frontera de arquitectura que corresponda |
| Formatos concretos de identidad, correlación, secuenciación y timestamps | DT-BE-03 y documentos técnicos responsables, respetando BE07-DT-014 |
| Persistencia física, conservación y mecanismos concretos de integridad | DT-BE-06 |
| Casos técnicos reproducibles, integración y evidencia de ejecución | DT-BE-07 |

La asignación de destinos no declara que esos detalles estén resueltos. Deberán especificarse en sus documentos responsables y conservar la trazabilidad con este diseño.

# 7. Conclusión documental

Los diez criterios aprobados cubren el alcance conceptual de la comprobación funcional mínima de ORION CORE cuando se aplican junto con las etapas de evidencia ya aprobadas en BE-PEND-007. La cobertura incluye identificación, recepción, interpretación, ejecución efectiva, resultado esperado, respuesta, finalización, observación temporal, integridad, evaluación independiente y repetibilidad.

**Estado de BE07-DT-017: APROBADO — diseño técnico conceptual.**

**Estado de BP7-P-002: no se declara cerrado mediante este documento.** Permanecen pendientes la solicitud/respuesta contractual ejecutable, los campos y tipos, el mecanismo concreto de ejecución, las validaciones técnicas y la evidencia técnica verificable. La aprobación documental no acredita implementación, integración ni pruebas satisfactorias.

---

# Control de cambios

| Versión | Fecha | Descripción | Estado |
|---|---|---|---|
| 0.1 | {date} | Primera consolidación de BE07-DT-017. Incorpora los diez criterios aprobados, realiza la verificación de cobertura respecto de BE07-DEC-017/018 y BE07-DT-014/015/016, explicita límites y conserva los aspectos técnicos ejecutables como trabajo posterior. | APROBADO — diseño conceptual |
