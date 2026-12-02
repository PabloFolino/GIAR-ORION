# GIAR-ORION

# DT-BE — Diseño Técnico Integral del Backend

**Código:** DT-BE  
**Versión:** 3.2  
**Fecha:** 29/11/2026  
**Estado general:** BASE DOCUMENTAL v1.9 APROBADA — ACTUALIZACIONES v2.0 A v3.2 INTEGRADAS; BE-PEND-005 v2.7 RESUELTO EN DISEÑO DOCUMENTAL; BE-PEND-006 v1.1 INCORPORADO COMO ANEXO P Y RESUELTO EN DISEÑO DOCUMENTAL; BE-PEND-007 v1.6 INCORPORADO COMO ANEXO Q Y RESUELTO EN DISEÑO DOCUMENTAL; IMPLEMENTACIÓN, INTEGRACIÓN, DESPLIEGUE, VALIDACIÓN TÉCNICA Y PRUEBAS NO ACREDITADOS  
**Ámbito:** FE-03.1 — Backend de la interfaz principal  
**Documentos fuente (diseños especializados):** DT-BE-01 a DT-BE-07.  
**Documento histórico de consolidación:** DT-BE-08 v0.1; no constituye un octavo diseño técnico especializado.  
**Decisiones registradas:** PT01-DEC-001 a PT01-DEC-026 y PT01-DEC-031 a PT01-DEC-036; G1-D30 a G1-D34 aprobadas e integradas; BP3-DEC-001..018 aprobadas e integradas en §11.30; SEG-DEC-003 y SEG-DEC-011..016 integradas en §11.32; BE05-DEC-004..007, BE05-DEC-009..030 integradas en §11.33 y §11.35; BE05-DEC-008 registrada como excepción de trazabilidad no recuperable en el corpus consultado; BE05-DEC-013 incorporada mediante reconstrucción histórica controlada con procedencia conversacional del 21/11/2026 y reserva de literalidad; decisiones P2-06, P2-09, P2-10 y P2-16..32 y D1–D7 de BE-PEND-004 integradas en §11.31; protocolo G1 v0.5 incorporado íntegramente en §11.29  
**Documento funcional de referencia:** REG-001 — GIAR-ORION, Especificación Funcional Maestra v1.4  

> **Nota de control:** DT-BE es el documento maestro único del diseño técnico integral del Backend. La serie de diseños técnicos especializados está formada por DT-BE-01 a DT-BE-07. DT-BE-08 es un documento histórico de consolidación, trazabilidad y revisión de cierre de esa serie; no es un octavo diseño especializado ni sustituye a ninguno de los siete. En este documento, la expresión «documentos fuente» referida a los diseños técnicos designa exclusivamente DT-BE-01 a DT-BE-07. DT-BE-08 se identifica por separado como antecedente histórico de consolidación y se conserva íntegro en el Anexo H. Las decisiones, tablas, códigos, estructuras y desarrollos técnicos posteriores se integran en el cuerpo de este documento maestro. Las propuestas, los ejemplos demostrativos, los pendientes, las pruebas planificadas y las evidencias de ejecución mantienen categorías diferenciadas.

## Control documental

### Historial de versiones

| Versión | Fecha | Cambios | Estado |
|---|---|---|---|
| 0.1 | 14/11/2026 | Primera integración de DT-BE-01 a DT-BE-08. Incorpora matriz de estados, estructura de consulta, criterio de trazabilidad y anexos íntegros de los documentos fuente. No declara cerrado el diseño ni iniciada la implementación. | Borrador de integración documental |
| 0.2 | 14/11/2026 | Incorpora auditoría de los 86 pendientes de DT-BE-01 a DT-BE-07, con extracción literal de sus descripciones, clasificación preliminar y notas de trazabilidad. Conserva íntegros los anexos fuente. | Borrador de integración documental |
| 0.3 | 15/11/2026 | Incorpora el registro de las decisiones PT01-DEC-001 a PT01-DEC-026 aprobadas en la revisión de PT-BE-01; añade sus límites, trazabilidad y asuntos que siguen pendientes. Actualiza la referencia de DES-M16 a v0.6 en el cuerpo consolidado. Conserva los anexos fuente de v0.2 sin alterarlos. | Borrador de integración documental |
| 0.4 | 15/11/2026 | Incorpora el registro de las decisiones PT01-DEC-031 a PT01-DEC-036 aprobadas posteriormente. Añade para PT01-DEC-036 las tablas de familias de codificación, estructuras conceptuales y ámbitos pendientes. No incorpora como aprobadas las decisiones PT01-DEC-027 a PT01-DEC-030, cuya aprobación no está acreditada. Conserva íntegros los anexos históricos de v0.3. | Borrador de integración documental |
| 0.5 | 15/11/2026 | Amplía la integración de PT-BE-01 dentro del documento maestro: desarrolla los límites y contratos conceptuales de comunicación, incorpora el detalle verificable de las familias de codificación, estructuras conceptuales y ámbitos pendientes aprobados para PT01-DEC-025, 026 y 031 a 036. Mantiene sin aprobar las decisiones 027 a 030 y no inventa campos, algoritmos, protocolos ni parámetros no definidos. Conserva los anexos históricos de los DT-BE originales. | Borrador de integración documental |
| 0.6 | 15/11/2026 | Consolida DT-BE como documento maestro único. Corrige referencias que condicionaban la integración a un PT-BE-01 independiente. Añade desarrollos demostrativos en JSON y Python derivados exclusivamente de contratos y campos conceptuales ya registrados, identificándolos como no normativos y no implementados. Mantiene las decisiones 027 a 030 sin aprobar y conserva íntegros los anexos históricos. | Borrador de integración documental |
| 0.7 | 15/11/2026 | Unifica el catálogo de estados de auditoría incorporando PARCIALMENTE RESUELTO; desglosa individualmente los 52 pendientes parcialmente resueltos con subidentificadores editoriales, preservando los IDs originales; corrige la regla de trazabilidad para mantener DT-BE como documento maestro único; y aclara el carácter histórico del estado de DT-BE-05 reproducido en el Anexo H. No altera decisiones aprobadas, documentos fuente históricos ni ejemplos demostrativos. | Borrador de integración documental |
| 0.8 | 15/11/2026 | Verifica la referencia funcional contra REG-001 v1.4 y precisa la clasificación documental: DT-BE-01 a DT-BE-07 son los siete diseños técnicos especializados; DT-BE-08 es exclusivamente el documento histórico de consolidación, trazabilidad y revisión de cierre. Se aclara el uso de «documentos fuente» sin modificar las reproducciones históricas de los anexos. | Borrador de integración documental |
| 0.9 | 15/11/2026 | Incorpora en la sección 12 la Matriz Maestra individual de los 86 pendientes de DT-BE-01 a DT-BE-07, preservando sus identificadores, descripciones y estados de auditoría de v0.8, y añade para cada registro la condición necesaria para su cierre progresivo. No modifica las decisiones aprobadas ni los documentos fuente reproducidos en los anexos. | Borrador de integración documental |
| 1.0 | 15/11/2026 | Incorpora el contrato común de adaptadores aprobado para BE-PEND-001, con sus operaciones obligatorias, firmas asíncronas, modelos comunes, responsabilidades, compatibilidad con las modalidades de ejecución y validación previa de capacidades. Añade a la Matriz Maestra una columna de estado actual; declara BE-PEND-001 RESUELTO en el alcance de diseño documental, conservando su estado histórico de auditoría v0.8. No declara implementación ni pruebas ejecutadas. | Borrador de integración documental |
| 1.1 | 15/11/2026 | Incorpora la auditoría integral A1–A4 contra BE-PEND-003, INT-001, INT-002, INT-003 y PT01-DEC-011 a PT01-DEC-013. Integra las decisiones aprobadas de streaming Backend→Frontend mediante SSE, contrato de eventos, persistencia/recuperación de eventos e idempotencia, con tablas, códigos, estructuras y ejemplos demostrativos. Mantiene BE-PEND-003 PARCIALMENTE RESUELTO: la parametrización numérica y validación de timeouts, reintentos y Circuit Breaker, así como aspectos de persistencia/retención y transporte agente→Backend, no quedan cerrados. No declara implementación ni pruebas ejecutadas; conserva los anexos históricos íntegros. Actualización documental posterior dentro de la misma versión 1.1 (sin incremento de versión): incorpora BE-PEND-002-DEC-001 y BE-PEND-002-DEC-002 aprobadas, la especificación conceptual HTTP local/JSON, sus tablas y diagramas, y la auditoría de estado de BE-PEND-002 y BE-PEND-003. No acredita implementación ni pruebas ejecutadas. | Borrador de integración documental |
| 1.2 | 15/11/2026 | Integra la auditoría de seguimiento de BE-PEND-002 posterior a v1.1: incorpora R03 (autenticación mutua/mTLS y esquema de certificados locales) y R04 (autorización por identidad, capacidades y recursos); actualiza R01–R08 y la matriz de cobertura R08 para Windows 11 y Ubuntu. R05 y R07 se registran con el alcance y las limitaciones de trazabilidad disponibles; R06 permanece pendiente. Añade tablas y ejemplos demostrativos. No declara implementación ni pruebas ejecutadas; conserva los anexos históricos A–H. | Borrador de integración documental |
| 1.3 | 15/11/2026 | Integra el cierre de diseño documental de BE-PEND-002: R01–R08; completa R03–R06 con decisiones, contratos, catálogos HTTP/`reason_code`, matrices, reglas de protección del canal local y controles de seguridad; incorpora la recuperación/reconciliación R07 y actualiza la cobertura R08. Reubica documentalmente las decisiones de trazabilidad, validación y auditoría que habían quedado asignadas erróneamente a R05, sin perder su contenido ni atribuirlas al requisito de protección del canal local. Declara BE-PEND-002 RESUELTO EN DISEÑO DOCUMENTAL, sin afirmar implementación ni ejecución de pruebas. Conserva el contenido histórico y los anexos originales. | Borrador de integración documental |
| 1.4 | 17/11/2026 | Integra las decisiones aprobadas G1-D30 a G1-D34; incorpora íntegramente el protocolo BE-PEND-003-G1 v0.5 en §11.29, incluyendo framing NDJSON, contrato de evento y ACK, endpoints, control de flujo, desconexiones, recuperación, seguridad, decisiones, pendientes, criterios de cierre, plan de 48 pruebas y anexos técnicos. Mantiene la trazabilidad R08-09 en DT-BE-07, sin duplicar ni declarar ejecutados los casos. Corrige referencias internas a la versión v0.5. Persistencia física, retención, recuperación verificable, parámetros numéricos, endpoints restantes y ejecución de pruebas continúan pendientes. No declara implementación ni pruebas ejecutadas; conserva los anexos históricos. | Borrador de integración documental |
| 1.5 | 17/11/2026 | Integra la selección aprobada de SQLite con WAL como tecnología de persistencia compartida por A3 y A4, manteniendo separados sus modelos lógicos. Cierra A3-PEND-005 y A4-PEND-004 en el alcance de selección tecnológica; concreta el mecanismo de transacción y restricción de unicidad de A4 hasta donde permite el ámbito de clave aún pendiente. Conserva abiertos los asuntos de alcance de persistencia, retención, cursor, capacidades de agentes, fingerprint, alcance de unicidad, recuperación operativa y pruebas. No declara implementación ni pruebas ejecutadas. | Borrador de integración documental |
| 1.6 | 17/11/2026 | Integra las aprobaciones posteriores de A3: clasificación selectiva de eventos y política de retención; cursor SSE por operación, entrega at-least-once y confirmación separada del procesamiento; especificación conceptual del buffer local durable de agentes (estructura, durabilidad, ciclo de vida, recuperación, capacidades y saturación). Incorpora los contratos Backend→Frontend A3-SSE-001 y A3-ACK-001 y actualiza la trazabilidad de G1 y la Matriz Maestra. Mantiene pendientes los mecanismos físicos multimodales no definidos, parámetros de durabilidad y capacidad, implementación y pruebas. No modifica G1-D30 ni declara implementación ni pruebas ejecutadas. | Borrador de integración documental |
| 1.7 | 17/11/2026 | Corrige la auditoría de seguimiento de los BExx-PEND-xxx sin alterar las reproducciones históricas de los Anexos A–H: resuelve BE02-PEND-009 en el alcance de convención documental, precisa los límites de BE03-PEND-005 y BE03-PEND-008 (que permanecen abiertos), delimita la relación entre BE-PEND-007, BE-PEND-012 y BE03-PEND-006, y corrige las referencias cruzadas de la matriz y de la trazabilidad transversal. No convierte decisiones de transporte o streaming de otros flujos en decisiones Backend–agente ni declara implementación o pruebas ejecutadas. | Borrador de integración documental |
| 1.8 | 17/11/2026 | Integra la aprobación expresa de BP3-DEC-016..018 y el cierre de diseño documental de BE-PEND-003. Incorpora §11.30, contrato Backend↔agente, PAY-EP-001..006 y durabilidad SQLite WAL + `synchronous=FULL`; actualiza auditoría A1–A4, matriz de pendientes y conclusión. Mantiene separadas implementación, sincronización editorial de DT-BE-03 y pruebas, sin declarar ejecución ni PASS. | Cierre documental aprobado |
| 1.9 | 18/11/2026 | Consolida normativamente el catálogo REST y los contratos A3-SSE-001, A3-ACK-001, G1-EP-001, Backend↔agente y PAY-EP-001..006; establece precedencia sobre el Anexo C histórico, matriz de no regresión BE-PEND-001..003 y brechas de cobertura por endpoint. Actualiza el estado de BE-PEND-004 y las trazabilidades afectadas. No declara cierre total de contratos, implementación ni pruebas ejecutadas. | Consolidación contractual parcial — revisión documental |
| 2.0 | 19/11/2026 | Integra las decisiones A4 aprobadas posteriormente: ámbito de unicidad, retención, fingerprint conceptual, atomicidad, recuperación D1–D7 y propagación obligatoria de operation_id en AdapterRequest. Actualiza Tabla A4-07, incorpora referencia a CAT-A4/MAT-A4 y R08-10, y sincroniza §5.2.6 con las brechas de pruebas A4. No aprueba JCS/RFC 8785, no declara A4-PEND-007 aprobado/ejecutado, ni acredita implementación o pruebas. | Actualización integrada — PREPARADA PARA APROBACIÓN |
| 2.1 | 19/11/2026 | Completa la auditoría de consistencia de v2.0; corrige contradicciones de estado A4 y referencias editoriales; consolida las decisiones aprobadas de BE-PEND-004 P2/D1–D7 y SEG-DEC-003/011..016; incorpora CAT-A4 v0.4 y MAT-A4 v0.4 como anexos J/K; actualiza el estado de BE-PEND-004 a RESUELTO EN DISEÑO DOCUMENTAL para P1/P2 (API-001..005), delimitando API-006..013 y los asuntos diferidos o probatorios fuera de ese alcance. No aprueba A4-PEND-007 ni acredita implementación, integración o pruebas. | Actualización integrada — PREPARADA PARA APROBACIÓN |
| 2.2 | 21/11/2026 | Integra BE-PEND-005 v1.1 en §11.33: BE05-DEC-004..007 y BE05-DEC-009..012; actualiza la trazabilidad de supervisión, autoridad, identidad de procesos y protección del entorno; corrige la referencia a SEG-DEC-012..016 conforme a §11.32 y conserva pendiente la selección del mecanismo de firma de manifiestos. Mantiene BE-PEND-005 PARCIALMENTE RESUELTO y los asuntos de apagado, reinicio, recuperación y procesos huérfanos abiertos. No acredita implementación, integración ni pruebas. | Actualización integrada — PREPARADA PARA APROBACIÓN |
| 2.3 | 21/11/2026 | Integra la consolidación de BE-PEND-005 v1.3: decisiones BE05-DEC-015 a BE05-DEC-029, principios P01–P15, bloques A–E, grupos G01–G12 y corrección H06; actualiza la matriz maestra y las referencias a BE05-PEND-008 y BE06-PEND-010. BE-PEND-005 permanece PARCIALMENTE RESUELTO por los mecanismos técnicos, procedimientos multiplataforma y pruebas pendientes. BE05-DEC-029 cuenta con aprobación funcional; su cierre documental permanece sujeto al cotejo literal de A01–E12 y P01–P07 con los registros originales. No acredita implementación ni pruebas. | Borrador de integración documental |
| 2.4 | 21/11/2026 | Actualiza la integración de BE-PEND-005 v1.4. Registra la aprobación expresa de la codificación SUSP-R01–SUSP-R05 para el comportamiento del gestor durante suspensión, preserva B01–B11 para el Bloque B y elimina la colisión documental. Actualiza referencias cruzadas y auditoría; mantiene pendiente el cotejo literal de P01–P07 y A01–E12 con sus registros originales. No acredita implementación ni pruebas. | Actualización integrada — PREPARADA PARA APROBACIÓN |
| 2.5 | 21/11/2026 | Audita en detalle la integración de BE-PEND-005 v1.4. Corrige la atribución no sustentada de BE05-DEC-013 como decisión aprobada/integrada: se conserva únicamente como referencia citada por BE05-DEC-014, con contenido y trazabilidad independiente pendientes de cotejo. Precisa el alcance de BE05-DEC-014, actualiza la cabecera, §11.33.5, la matriz de trazabilidad y el control de integración. Regenera el HTML con título coincidente y hoja de estilo tabular estable. No reconstruye texto fuente ausente ni acredita implementación o pruebas. | Actualización integrada — PREPARADA PARA APROBACIÓN |
| 2.6 | 23/11/2026 | Integra la sincronización documental aprobada con BE-PEND-005 v2.4. Actualiza §11.33, la trazabilidad de BE05-DEC-029, los estados diferenciados de P01–P15, Bloques A–E, G01–G12/H06, ESC-E01–ESC-E08 y reglas/condiciones SUSP; sincroniza las filas vigentes de BE-PEND-005, BE05-PEND-008 y BE06-PEND-010 sin cerrar los pendientes técnicos. Incorpora como Anexo L una reproducción íntegra e inalterada de BE-PEND-005 v2.4 para preservar todas sus tablas, códigos, matrices, reglas y desarrollos. Conserva la auditoría histórica v2.5 y agrega auditoría de sincronización v2.6. Regenera HTML con la hoja de estilo de v2.5, tablas estructuradas y contenedores desplazables. No acredita implementación, integración ejecutable ni pruebas. | SINCRONIZACIÓN DOCUMENTAL APROBADA — IMPLEMENTACIÓN, INTEGRACIÓN Y PRUEBAS PENDIENTES |
| 2.7 | 23/11/2026 | Integra acumulativamente BE-PEND-005 v2.6 como Anexo L íntegro, en sustitución de la reproducción anterior v2.4. Actualiza §11.33, el registro y la procedencia de BE05-DEC-013, el tratamiento de BE05-DEC-008, el estado de BE-PEND-005 y las matrices vigentes. Incorpora la asignación de responsabilidades DT-BE-05/06/07 y la separación entre diseño funcional cerrado, mecanismos técnicos transferidos y pruebas pendientes. Conserva sin modificación el contenido histórico de los anexos especializados y la fuente DT-BE v2.6; añade auditoría de integridad de la fuente BE-PEND-005 v2.6. El HTML hereda la hoja de estilo de DT-BE v2.6 sin cambios de diseño. No acredita implementación, integración ejecutable, despliegue ni pruebas. | INTEGRACIÓN DOCUMENTAL COMPLETA — BE-PEND-005 RESUELTO EN DISEÑO DOCUMENTAL; IMPLEMENTACIÓN, INTEGRACIÓN Y PRUEBAS PENDIENTES |
| 2.8 | 23/11/2026 | Incorpora auditoría documental de DES-M16 v0.6 y sincroniza el cuerpo maestro con las precisiones de su §34 sobre ORION, la separación entre condición arquitectónica y `runtime.entry_point`, y el acceso directo a agentes especializados. Añade una representación no jerárquica de las dimensiones de estado, registra la anomalía de metadatos de DES-M16 v0.6 sin modificar su fuente y establece el marco de trabajo de BE-PEND-006 para las líneas administrativa y operativa. Conserva íntegros los anexos fuente, incluido el Anexo L de BE-PEND-005 v2.6. BE-PEND-006 permanece PARCIALMENTE RESUELTO; no se aprueban matrices de transición, guardas ni parámetros por esta actualización. No acredita implementación, integración ni pruebas. | ACTUALIZACIÓN DOCUMENTAL — AUDITORÍA Y ALINEACIÓN DE BE-PEND-006; TRANSICIONES COMPLETAS PENDIENTES |
| 2.9 | 23/11/2026 | Integra acumulativamente BE-PEND-005 v2.7 como Anexo M íntegro, preservando el Anexo L histórico de BE-PEND-005 v2.6; incorpora BE05-DEC-030 en la trazabilidad consolidada y actualiza la fila vigente de BE-PEND-005. Incorpora BE-PEND-006 v0.6 como Anexo N íntegro y registra su interfaz diagnóstica con BE-PEND-005 v2.7, sin declarar cerrado BE-PEND-006 ni aprobar transiciones adicionales. Actualiza §11.35, la Matriz Maestra y el control documental. El HTML conserva íntegra la hoja de estilos CSS de DT-BE v2.8; no se alteran los anexos especializados históricos. No acredita implementación, integración, despliegue ni pruebas. | ACTUALIZACIÓN DOCUMENTAL ACUMULATIVA — BE-PEND-005 RESUELTO EN DISEÑO DOCUMENTAL; BE-PEND-006 PARCIALMENTE RESUELTO; IMPLEMENTACIÓN, INTEGRACIÓN Y PRUEBAS PENDIENTES |
| 3.0 | 23/11/2026 | Actualiza acumulativamente sobre DT-BE v2.9; incorpora BE-PEND-006 v0.9 como Anexo O íntegro, preserva el Anexo N histórico (v0.6), integra BE06-DEC-005 a BE06-DEC-018 en §11.36 y actualiza la Matriz Maestra. Línea B RESUELTA EN DISEÑO DOCUMENTAL; Línea A y estado global PARCIALMENTE RESUELTOS. Conserva la estructura y el contenido de v2.9 en Markdown y HTML, con las actualizaciones documentales expresamente identificadas. No acredita implementación, integración, despliegue ni pruebas. | ACTUALIZACIÓN DOCUMENTAL ACUMULATIVA — BE-PEND-006 v0.9 INTEGRADO; LÍNEA B RESUELTA EN DISEÑO DOCUMENTAL; LÍNEA A PARCIALMENTE RESUELTA; IMPLEMENTACIÓN, INTEGRACIÓN Y PRUEBAS PENDIENTES |
| 3.1 | 24/11/2026 | Actualiza acumulativamente sobre DT-BE v3.0; incorpora BE-PEND-006 v1.1 como Anexo P y conserva los anexos N (v0.6) y O (v0.9); integra BE06-DEC-019/020/021 en §11.37 y actualiza la Matriz Maestra. Las líneas A y B quedan COMPLETADAS EN DISEÑO DOCUMENTAL; A-10/A-11/A-12 quedan CERRADOS — PROHIBIDOS EN RÉGIMEN ORDINARIO. Se genera y coteja el HTML v1.1, se completa C-11 y se sincroniza el documento maestro. BE-PEND-006 queda RESUELTO EN DISEÑO DOCUMENTAL. El HTML DT-BE conserva el CSS de v2.9. No acredita implementación, integración ejecutable, despliegue, validación técnica ni pruebas. | ACTUALIZACIÓN DOCUMENTAL ACUMULATIVA — BE-PEND-006 RESUELTO EN DISEÑO DOCUMENTAL; HTML v1.1 GENERADO Y COTEJADO; IMPLEMENTACIÓN, INTEGRACIÓN Y PRUEBAS NO ACREDITADAS |
| 3.2 | 29/11/2026 | Actualiza acumulativamente DT-BE v3.1; incorpora BE-PEND-007 v1.6 como Anexo Q, registra la resolución documental de BP7-P-001..011 en §11.38 y sincroniza la Matriz Maestra de §12. Integra el resultado de AUD-BE-PEND-007 v0.5 y BE07-DT-025. Conserva los Anexos A–P y los documentos fuente anteriores. No modifica CT-01/02, DES-M20, DES-M16, DT-BE-03/05/06/07, BE-PEND-005 ni BE-PEND-006. Implementación, integración ejecutable, despliegue, validación técnica y pruebas no acreditados. | Documento maestro actualizado — cierre documental BE-PEND-007 |

### Convenciones de estado

- **APROBADO:** aprobación expresa del apartado/documento dentro del alcance indicado.
- **APROBADO CON PENDIENTES:** el diseño fue aprobado, pero conserva definiciones técnicas pendientes.
- **APROBADO — PLAN DE PRUEBAS:** se aprobó la planificación; no implica ejecución ni resultados.
- **BORRADOR:** no consta aprobación formal.
- **PROPUESTA:** contenido técnico que requiere aprobación expresa, salvo aceptación identificada en el historial de decisiones.
- **PENDIENTE:** definición no resuelta.
- **PLANIFICADA / BLOCKED / NOT RUN / PASS / FAIL / NO APLICA:** estados de ejecución de pruebas definidos por DT-BE-07.
- **NO IMPLEMENTADO / NO PROBADO:** no se debe inferir existencia ni conformidad técnica sin evidencia.

## 1. Propósito y alcance del documento integral

Este documento constituye la referencia técnica maestra única para consulta, seguimiento y evolución del Backend de GIAR-ORION. Integra los siete diseños técnicos especializados DT-BE-01 a DT-BE-07, las decisiones aprobadas, sus tablas, códigos, estructuras, propuestas, ejemplos demostrativos, pendientes, criterios y estados. También incorpora, con tratamiento diferenciado, los hallazgos y antecedentes del documento histórico de consolidación DT-BE-08 v0.1, que no constituye un octavo diseño especializado. Los siete diseños originales y el documento histórico de consolidación se conservan íntegramente en los anexos correspondientes como evidencia histórica y de trazabilidad.

El documento maestro no convierte automáticamente en aprobadas todas las propuestas contenidas en los documentos fuente, ni resuelve por sí mismo pendientes técnicos. Tampoco acredita implementación, integración, pruebas o conformidad.

**Estado del apartado:** APROBADO como criterio de integración documental.  
**Fuentes de diseño:** DT-BE-01 a DT-BE-07.  
**Antecedente histórico de consolidación:** DT-BE-08 v0.1.  
**Observaciones:** el cierre formal del documento maestro requiere revisión y aprobación posterior.

## 2. Matriz maestra de estado documental

| Apartado | Documento / antecedente asociado | Versión | Estado registrado | Alcance de la aprobación / observación |
|---|---|---:|---|---|
| DT-BE-01 — Arquitectura general del Backend | DT-BE-01 | 0.3 | **APROBADO — DISEÑO ARQUITECTÓNICO** | Aprobación del diseño arquitectónico general y de FE03-DEC-001, 006, 007 y 008. 12 pendientes identificados en la fuente; deben cotejarse con las definiciones posteriores. |
| DT-BE-02 — Organización de directorios y componentes del Backend | DT-BE-02 | 0.1 | **APROBADO** | Aprobación expresa posterior de la organización interna y de DTBE02-PROP-001 a 005. 9 pendientes en la fuente; no todos mantienen necesariamente vigencia tras las aprobaciones y documentos posteriores. |
| DT-BE-03 — Contratos REST y modelos JSON | DT-BE-03 | 0.1 | **APROBADO CON PENDIENTES** | Aprobación expresa del documento y de DTBE03-PROP-001 a 009. El catálogo REST queda como fuente única en DT-BE-03. 15 pendientes en la fuente; los contratos concretos deben conservar su estado individual. |
| DT-BE-04 — Servicio de gestión y validación de configuración | DT-BE-04 | 0.1 | **APROBADO CON PENDIENTES** | Aprobación expresa del diseño y de las propuestas aceptadas en el proceso de revisión. 15 pendientes en la fuente; mantenerlos hasta su resolución documentada. |
| DT-BE-05 — Gestión de estados, disponibilidad y ciclo de vida de agentes | DT-BE-05 | 0.1 | **APROBADO CON PENDIENTES** | Aprobación expresa posterior del documento y de las propuestas aceptadas en el alcance confirmado. 15 pendientes en la fuente; la aprobación no los resuelve automáticamente. |
| DT-BE-06 — Seguridad, errores y recuperación del Backend | DT-BE-06 | 0.1 | **APROBADO CON PENDIENTES** | Aprobación expresa posterior del diseño y de las propuestas aceptadas. 12 pendientes en la fuente; conservarlos como abiertos hasta decisión o evidencia. |
| DT-BE-07 — Plan de pruebas y validación multiplataforma del Backend | DT-BE-07 | 0.1 | **APROBADO — PLAN DE PRUEBAS** | Aprobación expresa del plan. No equivale a ejecución de pruebas ni a resultados PASS. 8 pendientes en la fuente; casos siguen PLANIFICADOS/BLOCKED/NOT RUN según su matriz. |
| DT-BE-08 — Consolidación, trazabilidad y cierre del diseño del Backend (antecedente histórico; no es un diseño especializado) | DT-BE-08 | 0.1 | **BORRADOR** | No consta aprobación formal del documento de consolidación. Hallazgos y acciones de cierre se mantienen como material de revisión. |

**Advertencia de trazabilidad:** los encabezados originales de DT-BE-02 a DT-BE-07 conservan en algunos casos «BORRADOR PARA REVISIÓN», aunque existe aprobación expresa posterior registrada en el proceso de trabajo. La matriz refleja esa aprobación posterior sin alterar los archivos fuente originales. La sincronización editorial de sus encabezados queda registrada como acción documental.

## 3. Arquitectura general del Backend

**Documento de origen:** DT-BE-01 v0.3.  
**Estado del apartado:** APROBADO — DISEÑO ARQUITECTÓNICO.  
**Decisiones comprendidas:** FE03-DEC-001, FE03-DEC-006, FE03-DEC-007 y FE03-DEC-008, todas aprobadas.

El Backend es un servicio local independiente del Frontend. Utiliza Python, FastAPI y Uvicorn; expone API REST local con intercambio JSON; la escucha inicial se realiza en `127.0.0.1`; y debe ser compatible con Windows 11 y Ubuntu.

La arquitectura admite agentes mediante adaptadores y permite que agentes especializados se ejecuten como procesos independientes cuando corresponda, sin imponer esa modalidad a todos desde el inicio.

Un gestor de arranque externo inicia Backend y ORION como procesos separados. El Backend supervisa la disponibilidad de ORION y se comunica con él mediante un adaptador, pero no inicia ORION ni incorpora su lógica interna.

Se distinguen dos flujos: (a) conversación individual del usuario con un agente especializado, que puede enrutarse desde Backend sin ORION como interlocutor; y (b) coordinación multiagente, responsabilidad de ORION. La comunicación entre agentes especializados pasa inicialmente por el Message Broker de ORION CORE conforme a ARC-003 de DES-M20 v0.8.

**Pendientes de origen:** BE-PEND-001 a BE-PEND-012. Su vigencia debe cotejarse con DT-BE-02 a DT-BE-07 y las decisiones posteriores. No deben reabrirse las decisiones arquitectónicas ya aprobadas por el mero hecho de que existan pendientes en DT-BE-01.

**Referencia íntegra:** Anexo A.

## 4. Organización de directorios y componentes

**Documento de origen:** DT-BE-02 v0.1.  
**Estado del apartado:** APROBADO.  
**Alcance:** aprobación expresa posterior de la organización interna y de DTBE02-PROP-001 a DTBE02-PROP-005.

La ubicación del Backend es `GIAR-ORION/Interfaces/Backend/`. La configuración global permanece en `Interfaces/Configuration/`; los avatares y la configuración individual de voz/avatar permanecen en las carpetas individuales correspondientes; el código de los agentes permanece fuera del Backend. El Backend integra agentes mediante adaptadores y no copia ni importa sus implementaciones privadas.

La estructura interna aprobada en DT-BE-02 es la fuente normativa para la organización de paquetes. Los árboles ilustrativos divergentes incluidos en documentos posteriores no constituyen cambios aprobados de esa estructura y deberán normalizarse por referencia o nota editorial, sin renombrar directorios aprobados.

**Pendientes de origen:** BE02-PEND-001 a BE02-PEND-009. Los pendientes ya resueltos por decisiones posteriores deben marcarse como RESUELTOS CON REFERENCIA, no eliminarse.

**Referencia íntegra:** Anexo B.

## 5. Contratos REST y modelos JSON

**Documento de origen:** DT-BE-03 v0.1.  
**Estado del apartado:** APROBADO CON PENDIENTES.  
**Alcance:** aprobación expresa del documento y de DTBE03-PROP-001 a DTBE03-PROP-009. Los contratos particulares conservarán el estado que les corresponda.

DT-BE-03 es la fuente normativa única del catálogo REST del Backend. Los identificadores AG-API-001 a AG-API-005 de DT-BE-05 se conservan como referencias históricas, no como identificadores canónicos de contratos.

### 5.1 Consolidación aprobada del catálogo de agentes

| Contrato canónico en DT-BE-03 | Correspondencia histórica DT-BE-05 | Método y ruta propuesta | Alcance de la consolidación |
|---|---|---|---|
| API-008 | AG-API-001 | `GET /api/v1/agents` | Combinar listado de agentes y resumen de estados. |
| API-009 | AG-API-002 | `GET /api/v1/agents/{agent_id}` | Combinar detalle administrativo y operativo. |
| API-011 | AG-API-003 | `GET /api/v1/agents/{agent_id}/status` | Consulta del estado operativo. |
| API-012 | AG-API-004 | `GET /api/v1/agents/{agent_id}/health` | Consulta de salud. |
| API-013 | AG-API-005 | `POST /api/v1/agents/{agent_id}/diagnostics` | Diagnóstico autorizado; contrato y condiciones siguen sujetos a cierre. |

El acuerdo de unificación establece la fuente única y la correspondencia de identificadores. No debe interpretarse por sí solo como aprobación final de todos los métodos, rutas, payloads, permisos o códigos HTTP si estos permanecen marcados como propuesta o pendiente en el contrato fuente.

**Pendientes de origen:** BE03-PEND-001 a BE03-PEND-015.  
**Referencia íntegra:** Anexo C.


### 5.2 Consolidación normativa vigente del catálogo contractual — BE-PEND-004

**Estado:** consolidación documental incorporada en DT-BE v1.9. No implica que todos los contratos estén cerrados ni que hayan sido implementados o probados.  
**Regla de precedencia:** esta sección integra las decisiones posteriores aprobadas y prevalece, dentro de sus alcances expresos, sobre las propuestas históricas reproducidas en el Anexo C. El Anexo C permanece íntegro como fuente histórica DT-BE-03 v0.1; no se modifica retroactivamente.

#### 5.2.1 Separación obligatoria de interfaces y direcciones

| Interfaz / flujo | Contrato | Dirección | Tratamiento normativo |
|---|---|---|---|
| API REST pública | API-001..API-013 | Frontend → Backend | Catálogo de endpoints REST del Backend. Los contratos individuales conservan su estado específico. |
| Eventos de operación | A3-SSE-001 | Backend → Frontend | Contrato aprobado. SSE; cursor independiente por `operation_id`; entrega at-least-once y recuperación desde persistencia. |
| Confirmación de procesamiento | A3-ACK-001 | Frontend → Backend | Contrato aprobado para confirmar el último cursor procesado por el Frontend. No crea estados ACK nuevos ni altera G1-D30. |
| Recepción de eventos | G1-EP-001 | Agente → Backend | HTTP Streaming + NDJSON. No es SSE ni API de streaming Backend → agente. No transportar payloads binarios grandes dentro de NDJSON. |
| Invocación interna de agentes | BP3-DEC-016 | Backend ↔ agente, mediante adaptador | HTTP local/JSON y seis operaciones internas. No son endpoints de la API pública Frontend → Backend. Modalidades SYNC/ASYNC; sin introducir un segundo canal de streaming. |
| Transferencia de payloads | PAY-EP-001..006 | Agente/Frontend ↔ Backend | Contratos aprobados por BP3-DEC-018. El payload binario se transfiere separado de G1/NDJSON y SSE. |

La clasificación anterior evita tratar como equivalentes tres canales distintos: G1 Agente→Backend, SSE Backend→Frontend e invocación HTTP JSON Backend↔agente. También evita duplicar el Message Broker de ORION CORE o trasladar al Backend responsabilidades internas de los agentes.

#### 5.2.2 Catálogo REST público y estado contractual

| ID canónico | Método y ruta | Propósito | Estado documental vigente |
|---|---|---|---|
| API-001 | `POST /api/v1/conversations` | Crear conversación dirigida a ORION o a un agente. | PROPUESTA; contrato completo pendiente. |
| API-002 | `GET /api/v1/conversations` | Listar conversaciones accesibles. | PENDIENTE de contrato. |
| API-003 | `GET /api/v1/conversations/{conversation_id}` | Consultar conversación. | PENDIENTE de contrato. |
| API-004 | `POST /api/v1/conversations/{conversation_id}/messages` | Enviar mensaje. | PROPUESTA; contrato completo pendiente. |
| API-005 | `GET /api/v1/conversations/{conversation_id}/messages` | Consultar mensajes. | PROPUESTA; contrato completo pendiente. |
| API-006 | `GET /api/v1/operations/{operation_id}` | Consultar estado/resultado de operación. | PROPUESTA; debe armonizarse con A3 y A4 sin redefinir sus estados. |
| API-007 | `POST /api/v1/operations/{operation_id}/cancel` | Solicitar cancelación. | PROPUESTA; contrato completo pendiente. |
| API-008 | `GET /api/v1/agents` | Listar agentes visibles/registrados según permisos. | Ruta canónica y correspondencia histórica consolidadas; cierre de payload, permisos y errores pendiente. |
| API-009 | `GET /api/v1/agents/{agent_id}` | Consultar información de agente. | Ruta canónica y correspondencia histórica consolidadas; cierre de payload, permisos y errores pendiente. |
| API-010 | `GET /api/v1/health` | Comprobar disponibilidad básica del Backend. | PROPUESTA; contrato completo pendiente. |
| API-011 | `GET /api/v1/agents/{agent_id}/status` | Consultar estado operativo del agente. | Ruta canónica consolidada; cierre de payload, permisos y errores pendiente. |
| API-012 | `GET /api/v1/agents/{agent_id}/health` | Consultar salud del agente. | Ruta canónica consolidada; cierre de payload, permisos y errores pendiente. |
| API-013 | `POST /api/v1/agents/{agent_id}/diagnostics` | Solicitar diagnóstico autorizado. | Identificador y ruta consolidados; contrato y condiciones de autorización pendientes. |

Los identificadores AG-API-001..005 permanecen como referencias históricas de DT-BE-05 y no reemplazan los IDs canónicos API-008, API-009 y API-011..013. La consolidación de identidad/ruta no equivale a aprobación integral de request, response, códigos HTTP, permisos o errores.

#### 5.2.3 Contratos Backend → Frontend: SSE y ACK

| ID | Método y ruta | Estado | Condiciones que no deben alterarse |
|---|---|---|---|
| A3-SSE-001 | `GET /api/v1/operations/{operation_id}/events/stream` | APROBADO | SSE exclusivamente Backend→Frontend; cursor independiente por operación vinculado a `sequence` y `event_id`; entrega at-least-once; `Last-Event-ID` para reconexión; deduplicación por `event_id`; Backend es autoridad de eventos persistidos. |
| A3-ACK-001 | `POST /api/v1/operations/{operation_id}/events/ack` | APROBADO | Frontend confirma último cursor procesado, no meramente recibido; conserva duraderamente su último procesado; no se amplía ni redefine el catálogo ACK de G1. |

Estados ACK existentes: `PERSISTED`, `DUPLICATE`, `REJECTED` y `PENDING`. No agregar estados, cambiar su semántica ni confundir ACK G1 con estados de operación A4 o de transferencia PAY.

#### 5.2.4 Contratos de transferencia multimodal PAY-EP-001..006

BP3-DEC-018 aprobó los seis contratos y su especificación en BE-PEND-003-MAT v0.5 §5.9. Se incorporan al catálogo vigente sin alterar el protocolo G1 ni los contratos SSE/ACK.

| ID | Método y ruta | Función |
|---|---|---|
| PAY-EP-001 | `POST /api/v1/payload-transfers` | Crear sesión de carga. |
| PAY-EP-002 | `PUT /api/v1/payload-transfers/{transfer_id}/chunks/{chunk_index}` | Enviar/reintentar bloque binario. |
| PAY-EP-003 | `POST /api/v1/payload-transfers/{transfer_id}/complete` | Verificar y publicar el objeto completo. |
| PAY-EP-004 | `GET /api/v1/payload-transfers/{transfer_id}` | Consultar progreso y reanudar. |
| PAY-EP-005 | `GET /api/v1/payloads/{payload_id}` | Descargar recurso completo o rango autorizado. |
| PAY-EP-006 | `DELETE /api/v1/payload-transfers/{transfer_id}` | Abortar transferencia incompleta. |

Reglas contractuales aprobadas:
- El binario se transfiere separado del evento NDJSON/SSE; el evento conserva metadatos y `payload_id`.
- PAY-EP-001 recibe `operation_id`, `event_id` cuando ya corresponda a un evento, `modality`, `media_type`, `filename` lógico opcional, `size_bytes`, `sha256`, `preferred_chunk_size_bytes` y `metadata`.
- PAY-EP-002 recibe `application/octet-stream` y exige `Content-Length`, `Content-Range`, `X-Chunk-SHA256` y `Content-Type`; `chunk_index` es base cero. La repetición exacta del bloque es idempotente; mismo índice con contenido distinto es conflicto según R06.
- PAY-EP-003 verifica continuidad, totalidad, tamaño, SHA-256, tipo/contenido y autorización; publica únicamente después de publicación durable.
- PAY-EP-004 devuelve bloques/rangos recibidos y faltantes para reanudación; no crea estados ACK G1 ni estados A4.
- PAY-EP-005 admite `Range` autorizado, `ETag` derivado de SHA-256 y `Accept-Ranges`; respuesta parcial `206`.
- PAY-EP-006 no elimina payload publicado ni recursos vinculados/protegidos; la repetición es idempotente.
- Los límites, autorización y errores son los de BE-PEND-003-MAT v0.5 §§3.1 y 5.9 y los controles R03–R06. No se crean códigos ni `reason_code` nuevos por esta consolidación. Si un caso no tiene correspondencia en R06, debe resolverse allí antes de declarar ese caso cerrado.

La especificación detallada de cuerpos, cabeceras, límites iniciales, estados de transferencia, expiración, reanudación, integridad y protección de recursos se conserva en BE-PEND-003-MAT v0.5 §5.9, aprobado en el alcance de BP3-DEC-018. Esta referencia no autoriza alterar esos valores sin una nueva decisión trazable.

#### 5.2.5 Compatibilidad y no regresión obligatoria

La consolidación se declara compatible con BE-PEND-001, BE-PEND-002 y BE-PEND-003 bajo estas restricciones:

1. No reemplaza ni amplía la interfaz abstracta común de adaptadores de BE-PEND-001; los seis métodos internos aprobados por BP3-DEC-016 son operaciones del adaptador y no una nueva API pública.
2. No modifica el transporte HTTP local/JSON, la separación de procesos, la autenticación mutua/mTLS, la autorización por identidad/capacidades/recursos ni las reglas de protección y recuperación aprobadas en BE-PEND-002.
3. No mezcla G1-EP-001 con SSE; G1 continúa Agente→Backend por HTTP/NDJSON y SSE continúa Backend→Frontend.
4. No altera identidades `event_id`, `operation_id` y `sequence`, ni el cursor SSE, la entrega at-least-once, la deduplicación o la distinción entre entregado y procesado.
5. No modifica los estados ACK `PERSISTED`, `DUPLICATE`, `REJECTED` y `PENDING`; tampoco los estados A4 ni los estados propios de transferencia.
6. No incorpora payloads binarios grandes a NDJSON/SSE ni cambia el mecanismo content-addressed SHA-256, staging, verificación, publicación y persistencia SQLite WAL con `synchronous=FULL`.
7. No duplica el Message Broker de ORION CORE, no obliga a que todos los agentes soporten SYNC y ASYNC, y no convierte capacidades declaradas en permisos.
8. Si una propuesta histórica del Anexo C contradice una decisión posterior aprobada, prevalece la decisión aprobada únicamente en su alcance explícito; la reproducción histórica permanece intacta y la diferencia se registra aquí.

#### 5.2.6 Matriz de brechas contractuales y pruebas

| Grupo | Cobertura documental disponible | Brecha que permanece | Estado de prueba |
|---|---|---|---|
| API-001..010 | DT-BE-03 v0.1; casos BE07-API-001..010 | Falta correspondencia uniforme endpoint↔caso, cierre de esquemas, validaciones, permisos y errores por endpoint. | PLANIFICADAS/BLOCKED según dependencia; sin evidencia de ejecución. |
| API-011..013 | Consolidación de catálogo en §5.1 y coordinación M01/M16 | No se acredita cobertura individual de pruebas ni cierre de payload, autorización y errores. | Sin cobertura individual acreditada; NO EJECUTADAS. |
| A3-SSE-001 / A3-ACK-001 | Decisiones y contratos integrados en §§11.26–11.30 | Falta vinculación individual a casos de contrato y evidencia de reconexión/cursor/procesamiento. | No declarar PASS; pruebas pendientes. |
| G1-EP-001 | Protocolo G1 v0.5 y plan G1-TEST-001..048 | Plan completo, pero ejecución y evidencia no acreditadas. | PLANIFICADAS/NO EJECUTADAS. |
| PAY-EP-001..006 | BE-PEND-003-MAT v0.5 §5.9; BP3-DEC-018 | Falta matriz de pruebas individual por endpoint, casos de error R06 y evidencia de transferencia/reanudación/integridad. | No ejecutadas; no declarar PASS. |
| Backend↔agente | BP3-DEC-016 y §11.30 | Falta implementación y pruebas de cada una de las seis operaciones, incluyendo SYNC/ASYNC, errores y timeouts. | No ejecutadas. |
| A4-PEND-007 | CAT-A4 v0.4 (A4-TST-01..06, 96 IDs; Anexo J); MAT-A4 v0.4 (20 escenarios; Anexo K); R08-10 | Catálogo y trazabilidad incorporados íntegramente en DT-BE; canonicalización exacta y reloj de retención mantienen bloqueos. No se duplica G1/A3/PAY. | ESPECIFICADO DOCUMENTALMENTE; PENDIENTE DE APROBACIÓN FORMAL Y EJECUCIÓN. |

Los casos BE07-API-001..010, G1-TEST-001..048, A4-TST-01..06 y los demás grupos de DT-BE-07 conservan sus identificadores y estados originales. R08-10 sólo indexa los casos A4 existentes; no los duplica. Esta matriz no crea IDs de prueba, no transforma casos PLANIFICADOS/BLOCKED/NOT RUN en PASS y no afirma que la cobertura esté completa.

#### 5.2.7 Resultado para BE-PEND-004

| Subítem | Estado actualizado | Fundamento |
|---|---|---|
| BE-PEND-004.a — Backend local con API REST e intercambio JSON | DEFINIDO | FE03-DEC-001 y §§3, 5. |
| BE-PEND-004.b — DT-BE-03 como catálogo normativo único | DEFINIDO | §5 y esta consolidación normativa; Anexo C permanece histórico. |
| BE-PEND-004.c — Cierre de métodos, rutas, parámetros, cuerpos, respuestas y códigos HTTP | **RESUELTO EN DISEÑO DOCUMENTAL** dentro del alcance P1/P2 | API-001..005 cuentan con las definiciones contractuales aprobadas e integradas en §11.31. API-006..013 quedan fuera de BE-PEND-004 y requieren tratamiento en paquetes propios, sin asignarles aquí un identificador nuevo. |
| BE-PEND-004.d — Validación contractual y cobertura de pruebas por endpoint | **FUERA DEL CRITERIO DE CIERRE DOCUMENTAL** | La ejecución, evidencia y conformidad de pruebas corresponden a DT-BE-07 y permanecen pendientes; no condicionan el cierre del diseño documental P1/P2. |

**Conclusión:** BE-PEND-004 queda **RESUELTO EN DISEÑO DOCUMENTAL** en el alcance P1/P2 (API-001..005), incluyendo las decisiones P2-06, P2-09, P2-10, P2-16..32 y D1–D7. Este cierre no declara implementación, integración ni pruebas ejecutadas. La validación y evidencia de pruebas continúan bajo DT-BE-07; API-006..013 quedan fuera de este paquete.

## 6. Gestión y validación de configuración

**Documento de origen:** DT-BE-04 v0.1.  
**Estado del apartado:** APROBADO CON PENDIENTES.  
**Alcance:** aprobación expresa del diseño y de las propuestas aceptadas en la revisión.

El Backend es la autoridad de lectura y escritura de la configuración global. El Frontend solicita operaciones mediante la API y no modifica directamente los archivos globales. Se conservan las ubicaciones de `agents_registry.json`, `agents_display.json` y los esquemas globales bajo `Interfaces/Configuration/`. `avatar_config.json` y `voice_config.json` permanecen en la carpeta individual de cada agente.

El diseño diferencia configuración persistida, candidata, efectiva y última configuración válida recuperable. La candidata debe validarse antes de aplicarse; los cambios inválidos no deben reemplazar la última configuración efectiva válida. La aplicación dinámica sin reiniciar deriva de M01-DEC-002; los mecanismos concretos se mantienen sujetos a los pendientes del documento.

**Pendientes de origen:** BE04-PEND-001 a BE04-PEND-015.  
**Referencia íntegra:** Anexo D.

## 7. Estados, disponibilidad y ciclo de vida

**Documento de origen:** DT-BE-05 v0.1.  
**Estado del apartado:** APROBADO CON PENDIENTES.  
**Alcance:** aprobación expresa posterior del documento y de las propuestas aceptadas en el alcance confirmado.

Se mantienen separadas seis dimensiones: registro, visibilidad, ciclo de vida administrativo, estado operativo, runtime/ejecución y actividad de tareas. El catálogo administrativo de referencia comprende `REGISTERED`, `ACTIVE`, `DISABLED`, `DEPRECATED` y `RETIRED`. El catálogo operativo comprende `INITIALIZING`, `READY`, `BUSY`, `DEGRADED`, `UNAVAILABLE` y `ERROR`.

El estado administrativo no demuestra disponibilidad operativa. La presencia de un proceso, puerto o punto de entrada no basta por sí sola para declarar `READY`. La recuperación requiere evidencia positiva y paso por `INITIALIZING` antes de volver a `READY`, conforme al diseño aprobado y sujeto a los detalles pendientes de transición y health check.

**Precisión aplicable a ORION:** ORION conserva su condición arquitectónica de punto de entrada permanente y coordinador central. Esa condición y su disponibilidad como punto de entrada no dependen del indicador administrativo ordinario `enabled` ni del ciclo de vida administrativo ordinario. ORION no puede deshabilitarse ni eliminarse mediante operaciones administrativas ordinarias. Esta protección no bloquea ni intercepta las conversaciones individuales directas del usuario con agentes especializados. La condición arquitectónica no demuestra que exista una ruta ejecutable: `runtime.entry_point` permanece `null` hasta que dicha ruta sea definida e implementada. Véase §11.34.


**Pendientes de origen:** BE05-PEND-001 a BE05-PEND-015.  
**Referencia íntegra:** Anexo E.

## 8. Seguridad, errores y recuperación

**Documento de origen:** DT-BE-06 v0.1.  
**Estado del apartado:** APROBADO CON PENDIENTES.  
**Alcance:** aprobación expresa posterior del diseño y de las propuestas aceptadas; no supone implementación.

El diseño establece mínimo privilegio, denegación por defecto, validación en Backend, exposición inicial limitada a `127.0.0.1`, no ejecución arbitraria, protección de secretos, trazabilidad proporcionada, recuperación segura, aislamiento de fallos y compatibilidad Windows 11/Ubuntu.

Los mecanismos concretos de autenticación, autorización, CORS/CSRF, almacén de secretos, límites, timeouts, reintentos, catálogo definitivo de errores, retención de logs, backups y recuperación conservan los estados particulares del documento fuente.

**Pendientes de origen:** BE06-PEND-001 a BE06-PEND-012.  
**Referencia íntegra:** Anexo F.

## 9. Plan de pruebas y validación multiplataforma

**Documento de origen:** DT-BE-07 v0.1.  
**Estado del apartado:** APROBADO — PLAN DE PRUEBAS.  