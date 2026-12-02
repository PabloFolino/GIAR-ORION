# GIAR-ORION — BE-PEND-005
## Gestor de arranque independiente y límites de autoridad entre Backend y ORION

**Código:** BE-PEND-005  
**Documento de trabajo:** BE-PEND-005 — Consolidación de BE-PEND-005.a y BE-PEND-005.b  
**Versión:** 2.7  
**Fecha:** 23/11/2026  
**Estado:** RESUELTO EN DISEÑO DOCUMENTAL — cierre del alcance documental de BE-PEND-005. Se conserva una excepción de trazabilidad no recuperable para BE05-DEC-008 y una observación externa sobre los metadatos de aprobación de DT-BE-07. Los desarrollos técnicos, implementación, integración, despliegue y pruebas permanecen asignados a sus documentos responsables y no se consideran acreditados.  
**Documento maestro relacionado:** `DT-BE_Diseno_Tecnico_Integral_Backend_GIAR-ORION_v2.6.md`  
**Ámbito:** DT-BE-01 — Arquitectura general del Backend  
**Decisión arquitectónica de referencia:** FE03-DEC-007 (APROBADA)

---

## Control de versiones

| Versión | Fecha | Cambios | Estado |
|---|---|---|---|
| 0.1 | 19/11/2026 | Creación del documento temporal BE-PEND-005. Se reúnen en un único documento los alcances previamente definidos de BE-PEND-005.a y BE-PEND-005.b. Se incorpora trazabilidad, límites de alcance y un procedimiento obligatorio de verificación de coherencia documental previo a cada decisión. No se agregan políticas operativas nuevas. | BORRADOR DE TRABAJO |
| 0.2 | 20/11/2026 | Se incorpora el análisis conjunto inicial de orden de inicio, supervisión, apagado coordinado, reinicio y recuperación. Se adopta el Modelo A — gestor persistente — como alternativa de trabajo para desarrollar y evaluar. Se documentan sus límites, la distinción entre supervisión de procesos y supervisión funcional, las restricciones heredadas y los asuntos que continúan pendientes. No se aprueba todavía una política operativa completa ni se modifica DT-BE v2.1. | BORRADOR DE TRABAJO |
| 0.3 | 20/11/2026 | Se incorpora BE05-DEC-004, aprobada expresamente: inicio secuencial Backend→ORION; el gestor confirma el lanzamiento de Backend, sin esperar su disponibilidad funcional, antes de iniciar ORION. Si Backend no consigue iniciarse, no se lanza ORION y se informa en pantalla la causa del fallo. Se actualiza el estado del orden de inicio; no se definen mecanismos, tiempos ni políticas de recuperación. DT-BE v2.1 permanece sin modificar. | BORRADOR DE TRABAJO — decisión aprobada en diseño documental |
| 0.4 | 20/11/2026 | Se incorpora BE05-DEC-005, aprobada expresamente: separación normativa entre la supervisión de ejecución de procesos a cargo del gestor de arranque y la supervisión de disponibilidad funcional de ORION a cargo del Backend mediante adaptador. Se actualizan el registro de decisiones, el estado del análisis y la bitácora. No se definen mecanismos, señales, intervalos, parámetros ni políticas de recuperación. DT-BE v2.1 permanece sin modificar. | BORRADOR DE TRABAJO — decisiones 004 y 005 aprobadas en diseño documental |
| 0.5 | 20/11/2026 | Se incorpora BE05-DEC-006, aprobada expresamente: separación entre detección de fallos y autorización de acciones correctivas. Se establece que la observación de anomalías o finalización de procesos no concede por sí misma autoridad para detener, reiniciar o recuperar procesos; esas acciones requieren una política explícita y aprobada. Se agregan reglas, casos ilustrativos, cotejo documental, límites y trazabilidad. No se definen políticas de apagado, reinicio ni recuperación. DT-BE v2.1 permanece sin modificar. | BORRADOR DE TRABAJO — decisiones 004, 005 y 006 aprobadas en diseño documental |
| 0.6 | 20/11/2026 | Se incorpora BE05-DEC-007, aprobada expresamente: las acciones de inicio, detención, reinicio y recuperación de Backend y ORION se coordinan desde el gestor de arranque independiente. Backend no ejecuta directamente acciones de ciclo de vida sobre ORION ni adquiere autoridad correctiva por supervisar su disponibilidad. Se agregan reglas, casos, cotejo y límites; las políticas operativas concretas permanecen pendientes. DT-BE v2.1 no se modifica. | BORRADOR DE TRABAJO — decisiones 004 a 007 aprobadas en diseño documental |
| 0.7 | 21/11/2026 | Se incorpora BE05-DEC-009, aprobada expresamente: cada ciclo de ejecución administrado cuenta con una identidad única; los procesos Backend y ORION deben poder relacionarse verificablemente con su ciclo; el gestor distingue pertenencia al ciclo vigente, a ciclos anteriores o pertenencia indeterminada. La recuperación del gestor no genera automáticamente un nuevo ciclo y la clasificación no autoriza por sí misma acciones correctivas. Se agregan reglas, casos, cotejo y límites. Los mecanismos técnicos de identificación y recuperación permanecen pendientes. DT-BE v2.1 no se modifica. | BORRADOR DE TRABAJO — decisiones 004 a 009 aprobadas en diseño documental |
| 0.8 | 21/11/2026 | Se incorpora BE05-DEC-010, aprobada expresamente: se establece un modelo jerárquico que distingue la identidad permanente de instalación (`instance_id`), la identidad del ciclo de ejecución (`execution_cycle_id`) y la identidad de cada instancia concreta de proceso (`process_instance_id`). Se exige la vinculación verificable de cada proceso con instalación, ciclo y componente, y se establece que el PID no constituye por sí solo una identidad permanente. Se agregan reglas, alcance, cotejo y límites. No se seleccionan algoritmos ni mecanismos técnicos. DT-BE v2.1 no se modifica. | BORRADOR DE TRABAJO — decisiones 004 a 010 aprobadas en diseño documental |
| 0.9 | 21/11/2026 | Se incorpora BE05-DEC-011, aprobada expresamente: la identificación de procesos y su pertenencia a un ciclo deberán sustentarse en evidencias verificables y compuestas; el PID y los datos de lanzamiento no bastan por sí solos. Se exige distinguir identidad lógica del componente e identidad de su ejecución, contemplar mecanismos específicos de Windows 11 y Ubuntu bajo un criterio funcional común, revalidar la pertenencia tras la recuperación del gestor y conservar la clasificación indeterminada ante evidencias insuficientes o contradictorias. La verificación no concede autoridad para adoptar, detener, reiniciar ni terminar procesos. Se agregan reglas, cotejo y límites. No se seleccionan APIs, IPC, persistencia, certificados ni mecanismos concretos. DT-BE v2.1 no se modifica. | BORRADOR DE TRABAJO — decisiones 004 a 011 aprobadas en diseño documental |
| 1.0 | 21/11/2026 | Se incorpora BE05-DEC-012, aprobada en diseño documental: arquitectura mínima de protección del gestor de arranque frente a compromisos con privilegios elevados. Se registran los principios de Secure Boot, TPM 2.0, verificación de integridad mediante manifiesto firmado, recuperación externa sin dependencia obligatoria de Internet y estados diferenciados de confianza. Se explicita que estas medidas no garantizan protección absoluta frente a un atacante con privilegios elevados. El desarrollo técnico detallado se coordina con DT-BE-06; se conservan pendientes de obligatoriedad, custodia de claves, verificación confiable, transiciones de confianza y recuperación por plataforma. DT-BE v2.1 no se modifica. | BORRADOR DE TRABAJO — decisiones 004 a 012 aprobadas en diseño documental |
| 1.1 | 21/11/2026 | Corrección editorial del cotejo de trazabilidad de BE05-DEC-012: se rectifican las denominaciones y alcances de SEG-DEC-012 a SEG-DEC-016 conforme a DT-BE v2.1 §11.32; se elimina la atribución no respaldada sobre separación obligatoria entre certificados TLS y firma de manifiestos; se deja pendiente la selección del mecanismo y material criptográfico para dicha firma. Se agrega una observación de trazabilidad sobre el salto de numeración BE05-DEC-008, sin crear ni presumir una decisión. No se modifica el contenido aprobado de BE05-DEC-012 ni DT-BE v2.1. | BORRADOR DE TRABAJO — corrección de trazabilidad; decisiones 004 a 012 conservan su estado |
| 1.2 | 21/11/2026 | Se incorpora BE05-DEC-014, aprobada expresamente: se establecen las responsabilidades y los límites de autoridad del gestor de arranque, incluyendo su coordinación central del ciclo de ejecución, la supervisión de procesos, la separación respecto de la disponibilidad funcional de ORION, la independencia de la lógica de Backend y ORION, la coordinación de acciones de ciclo de vida sujeta a políticas aprobadas y la supervisión externa del gestor. Se conservan los límites y asuntos operativos pendientes. No se modifica DT-BE v2.1. | BORRADOR DE TRABAJO — BE05-DEC-014 aprobada en diseño documental |
| 1.3 | 21/11/2026 | Consolidación posterior de BE05-DEC-015 a BE05-DEC-029; incorporación de principios P01–P15, bloques A–E, grupos G01–G12 y corrección H06; actualización de trazabilidad y pendientes. Se preservan las decisiones aprobadas y se identifican explícitamente los segmentos cuya transcripción literal no pudo recuperarse desde los archivos consultados. No se declara BE05-DEC-029 resuelta en diseño documental hasta cerrar esa verificación de literalidad. | BORRADOR DE CONSOLIDACIÓN — auditoría documental pendiente |
| 1.4 | 21/11/2026 | Se registra la aprobación expresa de la corrección de identificadores del comportamiento del gestor durante suspensión: B01–B05 pasan a SUSP-R01–SUSP-R05, sin modificar el contenido de las reglas. Se actualizan referencias cruzadas y auditoría. Se mantienen explícitas las limitaciones de cotejo literal de P01–P07 y A01–E12. | CONSOLIDACIÓN ACTUALIZADA — cierre documental sujeto a cotejo de fuentes |
| 1.5 | 21/11/2026 | Se incorpora el modelo funcional integrado de transiciones del apagado coordinado como desarrollo complementario de BE05-DEC-015 a BE05-DEC-022. Se documentan el cierre simultáneo de admisión con confirmación independiente, las trayectorias de finalización paralelas, la preparación anticipada de Backend, la secuencia de detención ORION→Backend, la verificación externa de detención, el tratamiento de pérdida de comunicación y las condiciones de cancelación. No se crean nuevas decisiones numeradas ni se modifican las decisiones aprobadas. Los mecanismos, protocolos y parámetros técnicos permanecen pendientes. | CONSOLIDACIÓN ACTUALIZADA — modelo funcional incorporado; mecanismos técnicos pendientes |
| 1.6 | 21/11/2026 | Se consolida la política funcional integrada de apagado coordinado con los criterios A–D aprobados: confirmación independiente de cierre de admisión, verificación externa de detención, conservación de la preparación anticipada de Backend y tratamiento integral de pérdida de comunicación. Se precisa que la verificación externa de detención no sustituye la confirmación funcional explícita de finalización exigida por BE05-DEC-019. Se actualizan trazabilidad, pendientes y bitácora. No se crea una nueva decisión numerada ni se modifican BE05-DEC-015 a BE05-DEC-029 ni DT-BE v2.5. Los mecanismos técnicos permanecen pendientes. | CONSOLIDACIÓN ACTUALIZADA — política funcional integrada aprobada; detalles técnicos pendientes |
| 1.7 | 21/11/2026 | Se actualiza el registro documental del Bloque A de BE05-DEC-029: se incorporan las seis denominaciones originales recuperadas (A01–A06) y se deja constancia de que el bloque está aprobado, pero aún no cerrado documentalmente, porque la versión 1.6 no conservaba fielmente cuatro denominaciones y abreviaba otras dos. Se actualizan la trazabilidad, el estado documental y la bitácora. No se modifican las reglas aprobadas ni se reconstruyen sus cuerpos normativos. | CONSOLIDACIÓN ACTUALIZADA — Bloque A aprobado; cierre documental pendiente |
| 1.8 | 21/11/2026 | Se corrige la consolidación del Bloque B de BE05-DEC-029: se incorporan individualmente las formulaciones recuperadas B01–B11, se verifica su correspondencia temática, numeración y coherencia, y se declara el cierre documental del bloque. Se preserva la separación respecto de SUSP-R01–SUSP-R05. Se actualizan el estado documental, las matrices y la bitácora. No se crean reglas nuevas ni se modifica la aprobación funcional. | CONSOLIDACIÓN ACTUALIZADA — Bloque B aprobado y cerrado documentalmente |
| 1.9 | 21/11/2026 | Se incorporan las formulaciones normativas consolidadas C01–C08, D01–D10 y E-R01–E-R12, junto con la matriz ESC-E01–ESC-E08, a partir de los alcances funcionales aprobados y sin modificar su sentido. Se explicita que se trata de una reconstrucción documental y no de una transcripción literal recuperada del chat; el cotejo de literalidad permanece pendiente. Se actualizan el índice de bloques, el estado documental, las matrices y la bitácora. Se preservan A, B, P01–P15, G01–G12, H06 y SUSP-R01–SUSP-R05. No se modifica DT-BE v2.5 ni se declara BE05-DEC-029 resuelta en diseño documental. | CONSOLIDACIÓN ACTUALIZADA — C–E y matriz de escenarios desarrollados; cotejo de literalidad pendiente |
| 2.0 | 21/11/2026 | Se corrigen dos inconsistencias editoriales de la auditoría de integridad: §23.16.2 distingue entre desarrollo documental incorporado y cotejo de literalidad pendiente para C–E; §23.16.4 diferencia expresamente formulaciones recuperadas y reconstruidas en su título e introducción. Se registran los hallazgos y su resolución en el estado documental y la bitácora. No se modifican reglas, decisiones, aprobaciones ni identificadores. | CORRECCIÓN EDITORIAL INCORPORADA — auditoría de consistencia en curso |
| 2.1 | 21/11/2026 | Se incorpora la convención aprobada para desambiguar identificadores: `BC-C01`–`BC-C08` para reglas del Bloque C y `SUSP-C01`–`SUSP-C06` para condiciones de suspensión; `SUSP-R01`–`SUSP-R05` permanece sin cambios. Se actualizan referencias cruzadas, matrices, auditoría y bitácora. Los códigos locales originales se conservan y no se renumeran ni modifican las formulaciones. | CONSOLIDACIÓN ACTUALIZADA — convención aprobada incorporada; cotejo de literalidad pendiente |
| 2.2 | 21/11/2026 | Completa la auditoría de referencias de la convención aprobada: aplica `BC-C01`–`BC-C08` y `SUSP-C01`–`SUSP-C06` en el índice de bloques, alcance, auditoría y matrices donde aún persistían referencias no cualificadas. Conserva los códigos locales originales únicamente al describirlos como tales y mantiene `SUSP-R01`–`SUSP-R05` sin cambios. Restablece en el HTML la presentación CSS personalizada de DT-BE v2.5, con tablas estructuradas y desplazamiento horizontal en pantallas pequeñas. No modifica formulaciones normativas, decisiones ni aprobaciones; el cotejo de literalidad continúa pendiente. | CONSOLIDACIÓN ACTUALIZADA — auditoría de identificadores y presentación HTML incorporadas; cotejo de literalidad pendiente |
| 2.3 | 23/11/2026 | Consolida la revisión cruzada integral posterior a v2.2. Incorpora las tablas de trazabilidad faltantes, las identificaciones cualificadas deducibles, las precisiones previamente aprobadas para BC-C06, D04, D05, E-R12, ESC-E05 y ESC-E07, la nota transversal P13/B06 y la aclaración de §23.17.1. Resuelve HALL-09 a HALL-12 y completa la pasada final de referencias cruzadas y estados documentales. No modifica decisiones aprobadas ni DT-BE v2.5. Se mantienen pendientes los cotejos de literalidad identificados y los aspectos técnicos y de validación asignados a otros paquetes. | CONSOLIDACIÓN DOCUMENTAL — BE-PEND-005 continúa PARCIALMENTE RESUELTO; BE05-DEC-029 no se declara RESUELTA EN DISEÑO DOCUMENTAL |
| 2.4 | 23/11/2026 | Incorpora las formulaciones reconstruidas P01–P07 y A01–A06, aprobadas expresamente el 23/11/2026; conserva la identificación de sus denominaciones/ámbitos como reconstrucción documental y no como literalidad histórica. Completa la validación de consistencia de los bloques reconstruidos C–E y ESC-E01–ESC-E08 contra los alcances funcionales aprobados, decisiones y precisiones posteriores. Actualiza índices, matrices, auditoría, estados y bitácora. Declara BE05-DEC-029 RESUELTA EN DISEÑO DOCUMENTAL. No acredita implementación, integración ni pruebas y no modifica DT-BE v2.5. | CONSOLIDACIÓN DOCUMENTAL — BE05-DEC-029 RESUELTA EN DISEÑO DOCUMENTAL; BE-PEND-005 PARCIALMENTE RESUELTO por pendientes técnicos y de validación. |
| 2.5 | 23/11/2026 | Actualiza de forma acumulativa el alcance, las responsabilidades, los estados, las matrices y la trazabilidad conforme a la revisión integrada aprobada. Incorpora BE05-DEC-013 mediante reconstrucción histórica controlada a partir del registro conversacional recuperado, sin atribuir literalidad documental; conserva BE05-DEC-008 como brecha abierta. Distingue el diseño funcional ya aprobado de los mecanismos técnicos y de la ejecución de pruebas; incorpora la asignación de responsabilidades DT-BE-05/06/07 y las observaciones de sincronización con DT-BE v2.6. No modifica DT-BE v2.6 ni acredita implementación, integración o pruebas. | CONSOLIDACIÓN DOCUMENTAL v2.5 — BE-PEND-005 PARCIALMENTE RESUELTO; cierre documental aún no declarado. |
| 2.6 | 23/11/2026 | Cierra documentalmente BE-PEND-005. Formaliza BE05-DEC-008 como excepción de trazabilidad no recuperable en el corpus consultado, sin inferir contenido ni afirmar inexistencia absoluta; preserva BE05-DEC-013 con procedencia histórica reconstruida; completa la auditoría de coherencia y transferencias; armoniza estados, matrices y bitácora; documenta la discrepancia de metadatos DT-BE-07 y la sincronización diferida de DT-BE v2.6 como dependencias externas no bloqueantes. Declara BE-PEND-005 RESUELTO EN DISEÑO DOCUMENTAL. No acredita implementación, integración, despliegue ni pruebas. DT-BE v2.6 permanece sin modificar. | CIERRE DOCUMENTAL APROBADO — BE-PEND-005 RESUELTO EN DISEÑO DOCUMENTAL. |
| 2.7 | 23/11/2026 | Incorpora BE05-DEC-030, aprobada expresamente: durante `RUNNING`, un resultado individual `NO_CONCLUYENTE` no modifica por sí solo el estado operativo ni demuestra funcionamiento o falla; se registra como diagnóstico. Se formaliza la acumulación trazable por agente, instancia y capacidad, sin transiciones automáticas; un resultado satisfactorio interrumpe la secuencia no concluyente de esa misma capacidad. Se actualizan trazabilidad, matrices y bitácora. Umbrales, ventanas temporales y acciones de supervisión permanecen pendientes. Se conserva el cierre en diseño documental y no se acredita implementación, integración ni pruebas. | CONSOLIDACIÓN ACUMULATIVA — BE-PEND-005 RESUELTO EN DISEÑO DOCUMENTAL; parámetros y acciones técnicas pendientes. |

## 1. Propósito

Consolidar en un documento temporal único el trabajo correspondiente a:

- **BE-PEND-005.a:** gestor de arranque independiente que inicia Backend y ORION como procesos separados.
- **BE-PEND-005.b:** límite de autoridad entre Backend y ORION: el Backend no inicia ORION; supervisa su disponibilidad y se comunica con él mediante un adaptador.

El documento permitirá continuar el análisis, registrar propuestas y decisiones, y mantener una trazabilidad controlada hasta que el alcance esté suficientemente definido para su incorporación al documento maestro `DT-BE`.

Este documento es de trabajo. No reemplaza ni modifica por sí mismo las fuentes normativas vigentes.

## 2. Regla de autoridad documental

1. Las decisiones expresamente aprobadas en sus documentos de origen conservan su autoridad.
2. Este documento desarrolla y organiza el alcance de BE-PEND-005, pero no puede contradecir decisiones aprobadas ni modificar unilateralmente otros documentos.
3. Una propuesta incluida aquí no se considera aprobada por el solo hecho de estar documentada.
4. La aprobación de una decisión de diseño no demuestra implementación, integración funcional ni pruebas satisfactorias.
5. Toda modificación del documento maestro DT-BE deberá realizarse posteriormente mediante una actualización documental controlada, preservando su contenido no afectado.
6. Si se detecta una contradicción con una fuente normativa, se suspenderá la decisión afectada hasta resolver la discrepancia. No se elegirá una interpretación por inferencia.

## 3. Referencias y trazabilidad

### 3.1 Fuentes normativas principales

| Documento / decisión | Referencia | Relevancia para BE-PEND-005 |
|---|---|---|
| REG-001 — Especificación Funcional Maestra v1.4 | Visión general, ORION CORE y módulos relacionados | Define el papel de ORION como coordinador central, los límites funcionales y el marco general de la plataforma. |
| DES-M01 | FE-03 / Backend; FE03-DEC-007 | Fuente de la decisión aprobada sobre gestor de arranque independiente y separación de procesos. |
| DT-BE v2.6 | §11.33, §12 y anexos aplicables | Documento maestro de referencia consultado para esta consolidación; las discrepancias de estado/metadata identificadas se conservan como observaciones para sincronización futura. |
| DES-M16 v0.6 | Registro y administración de agentes | Referencia para distinguir el registro/estado administrativo de la disponibilidad y ejecución real. |
| DES-M20 v0.8 | ARC-002 y ARC-003 | ORION CORE modular y coordinación/comunicación multiagente mediante el Message Broker. |

Las referencias a **DT-BE v2.1** que aparecen en el historial de decisiones y en cotejos realizados en fechas anteriores se conservan como referencias históricas de la fuente consultada en ese momento. No sustituyen la referencia de trabajo a **DT-BE v2.6** establecida en esta tabla. La actualización de esta referencia no modifica retroactivamente el contenido ni la trazabilidad de las decisiones anteriores.

### 3.2 Decisiones aprobadas que condicionan este documento

**FE03-DEC-007 — Gestor de arranque independiente.**  
Un gestor de arranque independiente iniciará Backend y ORION como procesos separados. El Backend no iniciará ORION como módulo interno: supervisará su disponibilidad y se comunicará con él mediante un adaptador.

**FE03-DEC-006 — Procesos independientes de agentes.**  
El Backend deberá admitir que agentes especializados puedan ejecutarse como procesos independientes y comunicarse mediante adaptadores. Esta modalidad no es obligatoria para todos los agentes desde la primera implementación. Se registra como contexto arquitectónico relacionado, no como ampliación del alcance específico de BE-PEND-005.a/.b.

**FE03-DEC-008 — Conversación individual y coordinación multiagente.**  
La conversación individual del usuario con un agente especializado puede ser enrutada por el Backend mediante el adaptador correspondiente sin requerir a ORION como interlocutor. La coordinación multiagente corresponde a ORION. La comunicación entre agentes especializados conserva inicialmente el paso por el Message Broker de ORION CORE, conforme a ARC-003.

### 3.3 Estado heredado al iniciar este documento

| Subpendiente | Alcance | Estado de partida | Fuente |
|---|---|---|---|
| BE-PEND-005.a | Gestor independiente que inicia Backend y ORION como procesos separados. | DEFINIDO | FE03-DEC-007; DT-BE v2.1, §3 y §4. |
| BE-PEND-005.b | Backend no inicia ORION; supervisa disponibilidad y se comunica mediante adaptador. | DEFINIDO | FE03-DEC-007; DT-BE v2.1, §3 y §11. |
| BE-PEND-005.c | Capacidad de ejecutar agentes especializados en procesos separados mediante adaptadores, sin imponerlo a todos. | DEFINIDO; contexto relacionado, no incorporado al alcance de decisión de este documento. | FE03-DEC-006. |
| BE-PEND-005.d | Secuencia funcional de apagado, tratamiento de ciclos incompletos, procesos residuales y recuperación del gestor. | RESUELTO EN DISEÑO DOCUMENTAL EN SU ALCANCE FUNCIONAL: reglas funcionales BE05-DEC-023 a 029 aprobadas; mecanismos técnicos, permisos, verificación y recuperación por plataforma transferidos a DT-BE-05/06. | DT-BE v2.6; DT-BE-05 / BE05-PEND-008 y DT-BE-06 / BE06-PEND-010. |

La condición DEFINIDO de los subpendientes .a y .b significa que el principio arquitectónico está aprobado. El estado RESUELTO EN DISEÑO DOCUMENTAL de .d se limita a las reglas funcionales incorporadas aquí; no declara resueltos los mecanismos técnicos transferidos ni equivale a implementación, integración o validación.

## 4. Alcance

### 4.1 Incluido

1. La existencia de un gestor de arranque independiente de Backend y ORION.
2. La responsabilidad del gestor de arranque de iniciar ambos procesos por separado.
3. La separación de procesos y de responsabilidades entre Backend y ORION.
4. La prohibición de que el Backend inicie ORION como módulo interno o asuma su lógica.
5. La responsabilidad del Backend de supervisar la disponibilidad de ORION.
6. La comunicación Backend–ORION mediante un adaptador.
7. La delimitación entre supervisar disponibilidad y asumir el control del ciclo de vida de ORION.
8. La identificación de las definiciones operativas que todavía no están resueltas y de sus documentos responsables.
9. El principio de identidad única de cada ciclo de ejecución administrado y la clasificación documental de procesos Backend y ORION según su pertenencia al ciclo vigente, a ciclos anteriores o cuando esta resulte indeterminada, conforme a BE05-DEC-009.

### 4.2 Fuera del alcance de esta versión y límites de transferencia

El diseño funcional aprobado se incorpora como contexto y criterio de coherencia. No se pretende resolver aquí los mecanismos técnicos que corresponden a los documentos especializados.

Permanecen fuera del alcance de cierre de este documento:

- Protocolos, mensajes, endpoints, payloads, canales, correlación e idempotencia de las comunicaciones entre gestor, Backend y ORION.
- APIs, servicios, comandos y mecanismos concretos de supervisión de procesos en Windows 11 y Ubuntu, incluida la configuración de los servicios nativos que supervisan al gestor.
- Parámetros cuantitativos: timeouts, plazos máximos, intervalos, cantidad de reintentos y umbrales.
- Mecanismos de persistencia, generación, custodia y verificación de identidad, integridad y confianza; selección de claves, certificados y materiales criptográficos.
- Autorización técnica, permisos, elevación, verificación confiable y controles de intervención/terminación de procesos residuales.
- Mecanismos técnicos de limpieza segura, recuperación de plataforma y tratamiento de procesos con identidad o pertenencia indeterminada.
- Implementación, integración, despliegue y pruebas de ejecución en Windows 11 y Ubuntu.

No se consideran pendientes de definición funcional los principios ya aprobados de apagado ordenado, cierre de admisión, secuencia ORION→Backend, confirmaciones, tratamiento de errores y pérdida de comunicación, apagado incompleto, clasificación de residuales, nuevo ciclo, intervención excepcional y recuperación del gestor. Esos principios se desarrollan en §§23.1–23.17 y en BE05-DEC-015 a BE05-DEC-029. Sus mecanismos y validaciones continúan pendientes.

La asignación documental es la siguiente:

- **DT-BE-05:** modelo funcional del ciclo de vida, estados, secuencias, transiciones, coordinación de inicio/apagado/reinicio, clasificación funcional de procesos y condiciones funcionales de recuperación.
- **DT-BE-06:** controles de seguridad, permisos, autorización, verificación confiable, custodia/uso de material criptográfico, limpieza segura, intervención y recuperación técnica. No debe redefinir ni duplicar el modelo funcional de ciclo de vida asignado a DT-BE-05.
- **DT-BE-07:** planificación de pruebas, cobertura, ejecución, resultados y evidencias. La aprobación de un plan no demuestra ejecución ni resultado PASS.

Los contratos de salud de ORION CORE/Message Broker y la integración específica de ORION-ROBOTICS conservan sus pendientes independientes. La presente consolidación no los absorbe.

## 5. Diseño arquitectónico consolidado

### 5.1 Gestor de arranque independiente

La plataforma contará con un gestor de arranque externo e independiente que inicia:

- el proceso del Backend;
- el proceso de ORION.

Ambos son procesos separados. El gestor de arranque no convierte al Backend en supervisor del ciclo de vida de ORION ni integra ORION dentro del proceso del Backend.

El orden inicial de lanzamiento queda establecido por BE05-DEC-004 (§14): primero Backend y, confirmada la operación de lanzamiento de su proceso, ORION. Esta secuencia no determina por sí sola los tiempos, los mecanismos técnicos, las condiciones de disponibilidad funcional ni la política de recuperación, que requieren definiciones específicas.

### 5.2 Independencia de Backend y ORION

El Backend es un servicio local de plataforma con responsabilidades propias. ORION conserva su identidad y responsabilidad como coordinador central de GIAR-ORION.

La separación implica, como mínimo:

- procesos de ejecución diferenciados;
- responsabilidades diferenciadas;
- ausencia de incorporación de la lógica interna de ORION al Backend;
- comunicación mediante una interfaz de adaptación, sin dependencia del Backend respecto de módulos internos privados de ORION.

### 5.3 Límite de autoridad del Backend

El Backend:

- **NO** inicia ORION como módulo interno;
- **NO** incorpora ni ejecuta la lógica interna de ORION;
- **NO** sustituye a ORION en la coordinación multiagente;
- **SÍ** supervisa la disponibilidad de ORION;
- **SÍ** se comunica con ORION mediante un adaptador.

La supervisión de disponibilidad no equivale, por sí sola, a autoridad para iniciar, detener, reiniciar o recuperar el proceso de ORION. Cualquier atribución de ese tipo requiere una decisión explícita y una comprobación de coherencia con FE03-DEC-007 y con el diseño del gestor independiente.

### 5.4 Adaptador Backend–ORION

El adaptador constituye el límite de integración entre ambos procesos. Su existencia y función general están aprobadas por FE03-DEC-007.

Esta versión no fija todavía:

- tecnología de transporte específica;
- endpoints;
- estructuras de mensajes;
- mecanismo de autenticación;
- contrato de salud;
- frecuencia de consulta;
- timeouts y umbrales;
- estrategia de reconexión.

Esos detalles deberán cotejarse con los contratos generales de adaptadores, las decisiones de comunicación y los pendientes técnicos correspondientes antes de formular una propuesta.

### 5.5 Relación con conversación individual y coordinación multiagente

La separación de procesos no modifica FE03-DEC-008:

- La conversación individual del usuario con un agente especializado puede ser enrutada desde el Backend al agente mediante su adaptador, sin que ORION actúe como interlocutor de esa conversación.
- La coordinación de tareas multiagente corresponde a ORION.
- La comunicación entre agentes especializados no queda habilitada como canal punto a punto por el solo hecho de existir adaptadores; inicialmente pasa por el Message Broker de ORION CORE, conforme a ARC-003.

La indisponibilidad de ORION no implica automáticamente la indisponibilidad total del Backend ni de toda conversación individual. La continuidad solo es posible cuando Backend y agente seleccionado permanecen operativos y el flujo concreto no depende del servicio indisponible, de acuerdo con FE03-DEC-008.

## 6. Modelo conceptual de responsabilidades

| Elemento / función | Responsabilidad | Límite y documento responsable |
|---|---|---|
| Servicios nativos del sistema operativo | Iniciar y supervisar externamente el proceso del gestor independiente. | No administran directamente Backend ni ORION. La configuración concreta por plataforma corresponde al desarrollo técnico. |
| Gestor de arranque independiente | Coordinar el ciclo de ejecución, iniciar Backend y ORION como procesos separados, supervisar su estado de ejecución y ejecutar acciones de ciclo de vida únicamente bajo las políticas y autorizaciones aprobadas. | No determina la disponibilidad funcional de ORION ni adquiere autoridad correctiva automática por detectar anomalías. Modelo funcional: DT-BE-05. |
| Backend | Prestar servicios de plataforma, determinar la disponibilidad funcional de ORION mediante adaptador y comunicarse con ORION conforme al contrato correspondiente. | No inicia ORION como módulo interno, no ejecuta su lógica y no asume la coordinación multiagente. |
| ORION | Conservar la coordinación multiagente y su lógica funcional independiente. | No se incorpora al proceso Backend. |
| Adaptador Backend–ORION | Mediar la comunicación y permitir la supervisión funcional que corresponde al Backend. | El contrato técnico detallado no se cierra aquí; mantener separado del contrato de salud de ORION CORE/Message Broker. |
| DT-BE-05 | Definir el modelo funcional del ciclo de vida, estados, secuencias, transiciones y recuperación funcional. | Propietario primario del modelo operativo; DT-BE-06 lo referencia y no lo duplica. |
| DT-BE-06 | Definir controles de seguridad, permisos, autorización, verificación confiable, limpieza segura e intervención/recuperación técnica. | No redefine la secuencia funcional ni los estados del ciclo de vida. |
| DT-BE-07 | Definir cobertura y plan de pruebas; ejecutar validaciones y conservar resultados y evidencias. | Plan aprobado y pruebas ejecutadas son estados distintos. No se presume PASS sin evidencia. |

La asignación anterior es una distribución de responsabilidades documentales aprobada para evitar solapamientos entre DT-BE-05, DT-BE-06 y DT-BE-07. No constituye una nueva decisión funcional ni crea un código BE05-DEC.

## 7. Reglas de no contradicción

Toda propuesta o decisión de BE-PEND-005 deberá respetar, como mínimo, estas reglas:

1. No convertir al Backend en proceso padre o lanzador interno de ORION.
2. No trasladar al Backend la lógica de coordinación multiagente de ORION.
3. No confundir supervisión de disponibilidad con control del ciclo de vida del proceso.
4. No asumir que el adaptador autoriza cualquier operación sobre ORION; solo habilita la comunicación definida por su contrato.
5. No introducir comunicación agente-agente punto a punto en contradicción con ARC-003.
6. No exigir que todos los agentes especializados sean procesos independientes, en contradicción con FE03-DEC-006.
7. No bloquear por principio la conversación individual directa con un agente especializado, en contradicción con FE03-DEC-008.
8. No inferir políticas de apagado, reinicio, recuperación o limpieza de procesos a partir de FE03-DEC-007.
9. No declarar implementación ni pruebas sin evidencia verificable.
10. No duplicar en este documento contratos o decisiones asignados a DT-BE-05, DT-BE-06 u otros documentos.

## 8. Procedimiento obligatorio de verificación de coherencia documental

**Esta verificación es obligatoria antes de aceptar cualquier decisión nueva o modificar una decisión existente.**

### 8.1 Identificación de la decisión

Antes de analizar una propuesta se registrará:

- identificador provisional de la decisión;
- problema que pretende resolver;
- alcance exacto;
- componentes y procesos afectados;
- documentos y contratos potencialmente involucrados.

### 8.2 Cotejo de fuentes

Se comprobará la propuesta, como mínimo, contra:

| Fuente | Aspecto que debe verificarse |
|---|---|
| REG-001 v1.4 | Función de ORION, responsabilidades de ORION CORE, límites funcionales y principios generales. |
| DES-M01 / FE03-DEC-006 a FE03-DEC-008 | Arquitectura aprobada del Backend, gestor independiente, adaptadores, procesos separados y modalidades de interacción. |
| DT-BE v2.6 | Arquitectura consolidada, organización de componentes, contratos y matriz de pendientes consultada para esta consolidación. |
| DES-M16 v0.6 | Distinción entre registro, ciclo administrativo, disponibilidad y runtime de agentes. |
| DES-M20 v0.8 / ARC-002 y ARC-003 | Modularidad de ORION CORE y autoridad del Message Broker en la comunicación multiagente. |
| DT-BE-05 y DT-BE-06 | Estados, supervisión, errores, recuperación, ciclo de vida, apagado y reinicio, cuando la propuesta los afecte. |
| Otros documentos identificados durante el análisis | Cualquier contrato o decisión transversal que pueda verse afectado. |

No alcanza con comprobar únicamente el documento que originó el pendiente. Si una decisión toca responsabilidades compartidas, se revisarán todas las fuentes pertinentes.

### 8.3 Clasificación del resultado

Cada cotejo deberá concluir con una de estas categorías:

- **COHERENTE:** no se detecta contradicción con las fuentes revisadas.
- **COHERENTE CON CONDICIONES:** puede continuar si se respetan condiciones o límites explícitos.
- **CONTRADICCIÓN DETECTADA:** existe incompatibilidad con una decisión o contrato vigente; no se aprueba.
- **INFORMACIÓN INSUFICIENTE:** no se dispone de documentación suficiente para determinar coherencia; la decisión queda pendiente.
- **FUERA DE ALCANCE:** corresponde a otro pendiente o documento; se deriva sin duplicar su definición.

### 8.4 Registro de la verificación

Toda decisión propuesta deberá incluir una matriz como la siguiente:

| Fuente revisada | Sección / decisión | Resultado | Observación |
|---|---|---|---|
| REG-001 | Referencia exacta | COHERENTE / ... | Justificación |
| DES-M01 | FE03-DEC-00X | COHERENTE / ... | Justificación |
| DT-BE | Apartado exacto | COHERENTE / ... | Justificación |
| DES-M16 | Sección / decisión | COHERENTE / ... | Justificación |
| DES-M20 | ARC-00X | COHERENTE / ... | Justificación |
| Otros | Referencia exacta | COHERENTE / ... | Justificación |

La matriz debe identificar referencias concretas; no se aceptan afirmaciones genéricas como “revisado contra la arquitectura”.

### 8.5 Tratamiento de contradicciones

Si aparece una contradicción:

1. se detiene la aprobación de la decisión afectada;
2. se identifica qué documentos y reglas entran en conflicto;
3. se determina cuál es la fuente normativa y si existe una actualización posterior válida;
4. se formula una propuesta explícita de resolución;
5. se obtiene aprobación antes de modificar cualquier decisión vigente;
6. se actualizan los documentos afectados de manera coordinada y trazable.

No se resolverán contradicciones silenciosamente ni mediante cambios colaterales.

### 8.6 Condición para aprobar una decisión

Una decisión solo podrá pasar a **APROBADA** cuando:

- su alcance esté claramente delimitado;
- se haya completado el cotejo documental aplicable;
- el resultado sea COHERENTE o COHERENTE CON CONDICIONES aceptadas;
- no queden contradicciones sin resolver;
- se haya expresado y registrado la aprobación;
- se hayan identificado los documentos que deberán actualizarse.

La aprobación no implica implementación ni pruebas.

## 9. Registro de decisiones de BE-PEND-005

| Código | Decisión / definición | Estado | Trazabilidad / observaciones |
|---|---|---|---|
| FE03-DEC-007 | Gestor de arranque independiente inicia Backend y ORION como procesos separados; Backend no inicia ORION como módulo interno, supervisa su disponibilidad y se comunica mediante adaptador. | APROBADA — decisión de origen | Se conserva sin modificación. |
| BE05-DEC-001 | Consolidar BE-PEND-005.a y BE-PEND-005.b en un único documento temporal de trabajo BE-PEND-005, con versionado propio. | PROPUESTA DE ORGANIZACIÓN DOCUMENTAL | Se materializa en esta v0.1; no altera la arquitectura. |
| BE05-DEC-002 | Exigir verificación de coherencia documental antes de aprobar toda decisión nueva o modificar una existente dentro de BE-PEND-005. | PROPUESTA DE MÉTODO DE TRABAJO | Requiere aceptación expresa para considerarse aprobada como regla de trabajo. |
| BE05-DEC-003 | Adoptar el Modelo A — gestor persistente — como alternativa de trabajo para desarrollar y evaluar el ciclo de vida. | ACEPTADA COMO BASE DE ANÁLISIS; NO APROBADA COMO DISEÑO TÉCNICO FINAL | §13.9. |
| BE05-DEC-004 | Secuencia de inicio Backend→ORION, con confirmación del lanzamiento de Backend antes de avanzar; si Backend no inicia, no se lanza ORION y se informa la causa disponible. | APROBADA | §14. |
| BE05-DEC-005 | El gestor supervisa la ejecución de los procesos Backend y ORION; Backend supervisa la disponibilidad funcional de ORION mediante adaptador. | APROBADA | §15. |
| BE05-DEC-006 | Separación entre detección de fallos y autorización de acciones correctivas. La detección no concede automáticamente autoridad para detener, reiniciar o recuperar procesos. | APROBADA | §16. |
| BE05-DEC-007 | Las acciones de inicio, detención, reinicio y recuperación de Backend y ORION se coordinan desde el gestor independiente; Backend no ejecuta directamente acciones de ciclo de vida sobre ORION. | APROBADA | §17. |
| BE05-DEC-009 | Cada ciclo de ejecución administrado tiene una identidad única; los procesos Backend y ORION se relacionan verificablemente con su ciclo y se clasifican como pertenecientes al ciclo vigente, a uno anterior o con pertenencia indeterminada. La recuperación del gestor no genera automáticamente un nuevo ciclo y la clasificación no autoriza acciones correctivas. | APROBADA | §18. |
| BE05-DEC-010 | Modelo jerárquico de identidad de instalación (`instance_id`), ciclo (`execution_cycle_id`) e instancia concreta de proceso (`process_instance_id`). | APROBADA | §19. |
| BE05-DEC-011 | Verificación compuesta y verificable de identidad y pertenencia de procesos; PID y datos de lanzamiento no bastan por sí solos. | APROBADA | §20. |
| BE05-DEC-012 | Arquitectura mínima de protección del gestor frente a compromisos con privilegios elevados, con coordinación del desarrollo técnico detallado con DT-BE-06. | APROBADA | §21. |
| BE05-DEC-013 | Supervisión nativa del gestor de arranque independiente. | APROBADA; trazabilidad recuperada mediante reconstrucción histórica controlada. | §21.7; aprobación conversacional recuperada del 21/11/2026; no se dispone de transcripción normativa literal independiente. |
| BE05-DEC-014 | Responsabilidades y límites de autoridad del gestor de arranque. | APROBADA | §22; diez reglas BE05-DEC-014-R01–R10. |

**Observación de trazabilidad sobre BE05-DEC-008:** el registro documental y el historial conversacional consultados pasan de BE05-DEC-007 a BE05-DEC-009 y no contienen una entrada identificable con fuente, título, contenido o aprobación para BE05-DEC-008. Se registra como excepción de trazabilidad no recuperable en el corpus consultado. No se afirma que nunca haya existido ni que no pueda existir en otro repositorio; no se presume aprobación, descarte o reserva, no se le asigna contenido y se conserva la numeración posterior. Si aparece una fuente primaria, su incorporación requerirá una revisión documental controlada.

**Observación de trazabilidad sobre BE05-DEC-013:** su aprobación y alcance se recuperan mediante reconstrucción histórica controlada en §21.7; la literalidad original no está acreditada por ausencia de fuente normativa independiente.


## 10. Estado del alcance y próximos pasos

### 10.1 Estado consolidado en v2.6

| Área | Estado documental | Alcance exacto del estado |
|---|---|---|
| BE-PEND-005.a | RESUELTO EN DISEÑO DOCUMENTAL | Gestor independiente e inicio de Backend y ORION como procesos separados; se conserva la secuencia aprobada Backend→ORION y sus límites. |
| BE-PEND-005.b | RESUELTO EN DISEÑO DOCUMENTAL | Backend no inicia ORION internamente; supervisa disponibilidad funcional y se comunica mediante adaptador. |
| BE-PEND-005.c | CONTEXTO RELACIONADO | FE03-DEC-006; no amplía el alcance específico de este documento. |
| BE-PEND-005.d | RESUELTO EN DISEÑO DOCUMENTAL EN SU ALCANCE FUNCIONAL | Modelo funcional aprobado en BE05-DEC-015 a 029; mecanismos técnicos, permisos, verificación, recuperación por plataforma y pruebas transferidos a DT-BE-05/06/07. |
| BE05-DEC-013 | TRAZABILIDAD DOCUMENTAL RECUPERADA MEDIANTE RECONSTRUCCIÓN HISTÓRICA CONTROLADA | Aprobación recuperada del historial conversacional del 21/11/2026; no existe en el material auditado una transcripción normativa independiente literal. |
| BE05-DEC-008 | EXCEPCIÓN DE TRAZABILIDAD DOCUMENTAL REGISTRADA — NO RECUPERABLE EN EL CORPUS CONSULTADO | No se recuperó fuente, título, contenido ni aprobación identificable. No se afirma inexistencia absoluta, no se infiere contenido y no se renumera. |
| BE05-DEC-029 | RESUELTA EN DISEÑO DOCUMENTAL | Se mantiene el estado alcanzado en v2.4; no implica implementación ni pruebas. |
| Implementación e integración | NO ACREDITADAS | Este documento no contiene evidencia de ejecución. |
| Validación DT-BE-07 | ESTADO FORMAL POR VERIFICAR / EJECUCIÓN NO ACREDITADA | El catálogo de DT-BE v2.6 presenta el plan como aprobado, mientras que el encabezado/historial del Anexo G conserva “BORRADOR PARA REVISIÓN”. No cambiar metadatos sin localizar el registro formal de aprobación. La ejecución y sus evidencias son independientes. |

**Estado global:** BE-PEND-005 **RESUELTO EN DISEÑO DOCUMENTAL**. Las excepciones y dependencias externas quedan identificadas, justificadas y asignadas en §§24–27. El cierre no acredita implementación, integración, despliegue ni pruebas.

### 10.2 Trabajos posteriores al cierre documental

Los siguientes trabajos no reabren el cierre documental de BE-PEND-005; permanecen como dependencias técnicas, de gobernanza o de sincronización en sus documentos responsables:

1. **BE05-DEC-008:** queda registrada como excepción de trazabilidad no recuperable en el corpus consultado. Si en el futuro aparece una fuente primaria, deberá incorporarse mediante una nueva revisión controlada; hasta entonces no se reconstruye ni presume su contenido.
2. **DT-BE-07:** verificar el registro formal de aprobación del plan antes de armonizar el catálogo y el Anexo G en una futura versión de DT-BE. La discrepancia queda documentada como observación externa; no se afirma que el plan esté aprobado ni que se hayan ejecutado pruebas.
3. **DT-BE-05/06:** incorporar la distribución de responsabilidades aprobada en las próximas revisiones de esos documentos, manteniendo DT-BE-05 como propietario del modelo funcional y DT-BE-06 como propietario de los controles técnicos de seguridad/autorización.
4. **DT-BE-07:** mantener la responsabilidad sobre cobertura, ejecución, resultados y evidencias; la aprobación de un plan no equivale a pruebas realizadas ni a resultado PASS.
5. **DT-BE v2.6:** armonizar referencias y estados en una futura versión controlada, preservando el historial. DT-BE v2.6 no se modifica como parte de este cierre.
6. **Implementación técnica:** completar mecanismos, permisos, integración, despliegue y pruebas en los documentos y paquetes responsables. Estos trabajos están fuera del alcance de cierre documental de BE-PEND-005.

## 11. Bitácora de trabajo

| Fecha | Versión | Actividad | Resultado |
|---|---|---|---|
| 19/11/2026 | 0.1 | Creación del documento temporal y consolidación inicial de .a y .b. | Documento inicial preparado para revisión. |
| 20/11/2026 | 0.2 | Análisis conjunto inicial de los cinco temas del ciclo de vida. Selección del Modelo A como base de trabajo; incorporación de cotejo documental, límites de autoridad y pendientes conservados. | Alternativa de trabajo registrada; políticas operativas aún pendientes. |
| 20/11/2026 | 0.3 | Desarrollo, cotejo y aprobación expresa de BE05-DEC-004. Se incorpora la secuencia Backend→ORION y la condición de no avanzar a ORION si Backend no consigue iniciarse, con informe en pantalla de la causa. | BE05-DEC-004 APROBADA. Otros temas del ciclo de vida continúan pendientes. |
| 20/11/2026 | 0.4 | Desarrollo, cotejo y aprobación expresa de BE05-DEC-005. Se formaliza la separación entre supervisión de procesos por el gestor y supervisión funcional de ORION por Backend mediante adaptador. | BE05-DEC-005 APROBADA. Los mecanismos de supervisión y el resto del ciclo de vida continúan pendientes. |
| 20/11/2026 | 0.5 | Desarrollo, cotejo y aprobación expresa de BE05-DEC-006. Se formaliza que detectar fallos o finalizaciones no concede autoridad automática para ejecutar acciones correctivas. | BE05-DEC-006 APROBADA. Las políticas y facultades concretas de actuación correctiva continúan pendientes. |
| 20/11/2026 | 0.6 | Desarrollo, cotejo y aprobación expresa de BE05-DEC-007. Se asigna al gestor independiente la coordinación de las acciones de ciclo de vida de Backend y ORION; Backend no ejecuta directamente acciones sobre ORION. | BE05-DEC-007 APROBADA. Las políticas, condiciones, permisos y mecanismos concretos de cada acción continúan pendientes. |
| 21/11/2026 | 0.7 | Desarrollo, cotejo y aprobación expresa de BE05-DEC-009. Se formaliza la identidad única del ciclo de ejecución administrado y la clasificación de pertenencia de procesos Backend y ORION, incluida la categoría indeterminada. | BE05-DEC-009 APROBADA. Los mecanismos técnicos de identificación, vinculación, adopción y tratamiento operativo de procesos continúan pendientes. |
| 21/11/2026 | 1.0 | Recuperación del alcance conceptual de BE05-DEC-012, cotejo de coherencia con DT-BE v2.1, DT-BE-05, DT-BE-06 y SEG-DEC-012 a SEG-DEC-015; incorporación de la decisión y sus límites de desarrollo. | BE05-DEC-012 incorporada y aprobada en diseño documental. El desarrollo técnico detallado queda coordinado con DT-BE-06; no se modifica DT-BE v2.1. |
| 21/11/2026 | 1.1 | Revisión de trazabilidad de las referencias SEG citadas en §21.1 y §21.4. Se cotejan las denominaciones y contenidos de SEG-DEC-012 a SEG-DEC-016 directamente contra DT-BE v2.1 §11.32. Se corrige la tabla, se retira una afirmación no respaldada sobre la separación obligatoria de certificados TLS para firma de manifiestos y se documenta que el mecanismo de firma sigue pendiente. Se registra además el salto de numeración BE05-DEC-008 como observación no resuelta, sin inventar una decisión. | Corrección editorial de trazabilidad. BE05-DEC-012 conserva su alcance y estado APROBADA; no se modifica DT-BE v2.1 ni se cierra ningún pendiente técnico. |

## 12. Nota de preservación

Este documento reúne el trabajo de BE-PEND-005.a y BE-PEND-005.b para facilitar su desarrollo conjunto. No reabre FE03-DEC-007 ni altera su aprobación. Las decisiones posteriores deberán complementar la arquitectura aprobada, no reemplazarla por inferencia.

La versión 0.1 no declara resuelto el pendiente general BE-PEND-005 ni sus aspectos operativos. El estado de cada subpendiente deberá actualizarse únicamente cuando exista definición documental suficiente y aprobación correspondiente.


---

## 13. Análisis inicial del ciclo de vida — Modelo A

### 13.1 Alternativa seleccionada para el análisis

Se adopta el **Modelo A — Gestor persistente** como alternativa de trabajo para el desarrollo de BE-PEND-005.

Bajo este modelo, el gestor de arranque independiente:

- inicia Backend y ORION como procesos separados, conforme a FE03-DEC-007;
- permanece ejecutándose después de iniciar ambos procesos;
- puede supervisar el estado de ejecución de Backend y ORION;
- constituye el componente externo desde el cual se analizarán las operaciones de apagado coordinado y recuperación;
- no incorpora la lógica interna de Backend ni de ORION.

**Estado de esta selección:** ALTERNATIVA DE TRABAJO ACEPTADA PARA DESARROLLO Y EVALUACIÓN. No constituye todavía aprobación del diseño técnico definitivo del gestor ni de una política completa de supervisión, apagado, reinicio o recuperación.

### 13.2 Alcance del Modelo A

La selección del Modelo A habilita el análisis conjunto de los siguientes cinco temas:

| N.º | Tema | Alcance del análisis | Estado |
|---|---|---|---|
| 1 | Orden de inicio | Secuencia de inicio de Backend y ORION; dependencias y condiciones para considerar iniciado cada proceso. | PARCIALMENTE DEFINIDO: BE05-DEC-004 aprobada; quedan pendientes mecanismos y parámetros operativos. |
| 2 | Supervisión | Separación de responsabilidades: el gestor supervisa la ejecución de los procesos Backend y ORION; Backend supervisa la disponibilidad funcional de ORION mediante adaptador. Los mecanismos y parámetros continúan pendientes. | DELIMITACIÓN DE RESPONSABILIDADES APROBADA; MECANISMOS PENDIENTES |
| 3 | Apagado coordinado | Autoridad, solicitud, secuencia y coordinación del apagado de Backend y ORION. | COORDINACIÓN GENERAL ASIGNADA AL GESTOR POR BE05-DEC-007; política y mecanismo de apagado pendientes |
| 4 | Reinicio | Condiciones y autoridad para reiniciar Backend u ORION, tanto por solicitud como ante fallos. | COORDINACIÓN GENERAL ASIGNADA AL GESTOR POR BE05-DEC-007; condiciones, autorizaciones y mecanismos pendientes |
| 5 | Recuperación automática | Condiciones bajo las cuales el gestor podría intentar recuperar procesos y límites de esa actuación. | COORDINACIÓN GENERAL ASIGNADA AL GESTOR POR BE05-DEC-007; autorización y política de recuperación pendientes |

El análisis conjunto no implica que los cinco temas deban recibir una única decisión indivisible. Cada decisión conservará su identificador, alcance, trazabilidad y estado de aprobación.

### 13.3 Distinción entre dos niveles de supervisión

La arquitectura existente ya atribuye al Backend la supervisión de disponibilidad de ORION mediante un adaptador. La adopción del Modelo A agrega al análisis la supervisión de procesos por parte del gestor persistente.

Para evitar duplicar responsabilidades, se distinguen conceptualmente:

| Nivel | Componente | Objeto de observación | Límite conocido |
|---|---|---|---|
| Supervisión de procesos | Gestor de arranque independiente | Estado de ejecución de los procesos Backend y ORION. | El mecanismo, las señales, los intervalos y los umbrales no están definidos. |
| Supervisión funcional/de disponibilidad | Backend mediante adaptador | Disponibilidad de ORION y comunicación con él. | No confiere al Backend autoridad para iniciar ORION ni determina por sí sola la política de recuperación. |

Esta separación deja de ser únicamente conceptual: queda formalizada y aprobada mediante BE05-DEC-005 (§15). El contrato técnico, las señales, los eventos y el comportamiento ante resultados discrepantes permanecen pendientes en sus alcances correspondientes.

En particular, la existencia de un proceso no debe interpretarse automáticamente como evidencia de que el servicio correspondiente está funcionalmente disponible. Esta cautela es consistente con el modelo de estados de DT-BE-05, que no permite inferir `READY` únicamente por la existencia del proceso, del punto de entrada o del puerto.

### 13.4 Representación conceptual del Modelo A

```text
                 GESTOR DE ARRANQUE
                    (persistente)
                         |
             +-----------+-----------+
             |                       |
             v                       v
        PROCESO BACKEND         PROCESO ORION
             |                       |
             |                       |
             +---- estado de --------+
                   ejecución
                   observado por
                   el gestor

        BACKEND ------------------> ORION
                 adaptador
          supervisión funcional/
             disponibilidad
```

El diagrama representa únicamente las relaciones generales. No fija un protocolo de supervisión, un mecanismo de comunicación, una jerarquía de procesos, un orden de inicio ni una política de recuperación.

### 13.5 Límites de autoridad que se mantienen

La selección del Modelo A no modifica FE03-DEC-007:

1. El gestor independiente inicia Backend y ORION como procesos separados.
2. Backend no inicia ORION como módulo interno.
3. Backend no incorpora la lógica interna de ORION.
4. Backend supervisa la disponibilidad de ORION y se comunica mediante un adaptador.
5. La permanencia del gestor en ejecución no le atribuye automáticamente autoridad ilimitada sobre los procesos.
6. La coordinación general de las acciones de inicio, detención, reinicio y recuperación de Backend y ORION corresponde al gestor independiente, conforme a BE05-DEC-007. Esta asignación no define por sí sola las condiciones, permisos, secuencias ni mecanismos para ejecutar cada acción; deberán quedar establecidos mediante políticas específicas aprobadas.

Tampoco se altera FE03-DEC-008: la conversación individual directa con un agente especializado y la coordinación multiagente siguen siendo flujos diferentes. La indisponibilidad de ORION no supone automáticamente la indisponibilidad de toda conversación individual, siempre que se cumplan las condiciones ya establecidas en esa decisión.

### 13.6 Verificación de coherencia documental del Modelo A

| Fuente revisada | Referencia concreta | Resultado | Observación |
|---|---|---|---|
| DES-M01 / FE03-DEC-007 | Decisión aprobada sobre gestor independiente, procesos separados y límite de autoridad del Backend. | COHERENTE CON CONDICIONES | La persistencia del gestor es una ampliación propuesta para análisis; no está expresamente establecida por FE03-DEC-007 y no debe presentarse como parte ya aprobada de esa decisión. |
| DT-BE v2.1 | §3 y §4; §11, registro de decisiones; matriz maestra de BE-PEND-005. | COHERENTE CON CONDICIONES | El documento reconoce el gestor externo y mantiene pendientes las políticas de apagado, reinicio, recuperación y procesos huérfanos. El Modelo A no resuelve esos pendientes por sí solo. |
| DT-BE-05 v0.1 | §12.1–§12.4; DTBE05-PROP-009; BE05-PEND-008. | COHERENTE CON CONDICIONES | La propuesta de mantener el ciclo de vida de Backend y ORION bajo el gestor externo es consistente con el Modelo A. El orden, la coordinación, las señales y los tiempos siguen pendientes. |
| DT-BE-06 v0.1 | §10.1, restricciones consistentes; §10.2, BE06-PEND-010. | COHERENTE CON CONDICIONES | Se mantiene separada la recuperación del Backend de la política del gestor externo y se conserva pendiente la política de apagado/reinicio, huérfanos y recuperación del gestor. |
| DES-M16 v0.6 | Registro, ciclo de vida administrativo, disponibilidad y runtime. | COHERENTE CON CONDICIONES | La supervisión de procesos no sustituye los estados administrativos ni determina por sí sola la disponibilidad funcional de un agente. |
| DES-M20 v0.8 | ARC-002 y ARC-003. | COHERENTE | La permanencia del gestor no modifica la modularidad de ORION CORE ni la función del Message Broker en la comunicación multiagente. |
| DT-BE v2.1 | BE-PEND-007 y BE-PEND-012. | FUERA DE ALCANCE | El contrato de salud de ORION CORE/Broker y la integración específica de ORION-ROBOTICS no se resuelven mediante esta selección del gestor persistente. |

**Conclusión del cotejo:** no se identifica una contradicción directa con las fuentes consultadas. La selección es coherente como alternativa de trabajo, con la condición de no atribuirle autoridad operativa ni mecanismos que todavía no fueron definidos y aprobados.

### 13.7 Asuntos que no quedan decididos por seleccionar el Modelo A

Permanecen expresamente abiertos:

- mecanismos y parámetros operativos del inicio de Backend y ORION (el orden secuencial Backend→ORION ya quedó definido por BE05-DEC-004);
- mecanismo técnico para ejecutar y confirmar la secuencia Backend→ORION ya aprobada;
- dependencias entre ambos procesos y condiciones de disponibilidad;
- señales y mecanismos de supervisión del gestor;
- diferencia entre proceso iniciado, proceso vivo y servicio funcionalmente disponible;
- condiciones, permisos y procedimiento para autorizar y ejecutar cada apagado;
- orden de apagado y tratamiento de operaciones en curso;
- condiciones y permisos para reinicios individuales o conjuntos;
- reinicio automático y condiciones para intentarlo;
- límites de reintentos, esperas, timeouts y backoff;
- recuperación después de la caída del gestor;
- identificación, adopción o limpieza de procesos huérfanos;
- permisos efectivos del gestor y aislamiento de procesos;
- compatibilidad y comportamiento equivalente en Windows 11 y Ubuntu;
- registro, auditoría y trazabilidad de las operaciones del gestor.

No se asignan valores numéricos, comandos, señales del sistema operativo, protocolos ni tecnologías concretas en esta versión.

### 13.8 Relación con los pendientes existentes

| Identificador | Relación con este documento | Tratamiento |
|---|---|---|
| BE-PEND-007 | Contrato de runtime/salud de ORION CORE y Broker; indicadores observables y responsabilidades Backend/adaptador. | Se mantiene separado. Este documento no define el contrato funcional de salud de ORION. |
| BE05-PEND-007 | Autoridad y mecanismo para iniciar, detener, reiniciar o recuperar agentes especializados. | No se amplía a partir de la selección del Modelo A. |
| BE05-PEND-008 | Autoridad y ciclo de apagado/reinicio de Backend y ORION con el gestor externo. | Es una referencia directa para el desarrollo del ciclo de vida cubierto por este análisis. |
| BE06-PEND-010 | Apagado, reinicio, procesos huérfanos y recuperación del gestor de arranque. | Es una referencia directa para el desarrollo de políticas operativas y recuperación del gestor. |
| BE-PEND-012 / BE03-PEND-006 | Modo inicial de integración de ORION-ROBOTICS, preservando `main_multilinea.py`. | Se mantiene fuera de este alcance. |

La matriz de DT-BE v2.1 registra BE05-PEND-008 y BE06-PEND-010 como parcialmente resueltos en términos generales, pero identifica como pendientes la política de apagado/reinicio, las señales, los timeouts, el orden de procesos, los procesos huérfanos y la recuperación del gestor. Este documento no cambia esos estados.

### 13.9 Registro de decisión de trabajo

| Código | Definición | Estado | Alcance |
|---|---|---|---|
| BE05-DEC-003 | Adoptar el Modelo A — gestor de arranque persistente durante la operación — como alternativa de trabajo para desarrollar y evaluar el ciclo conjunto de inicio, supervisión, apagado, reinicio y recuperación. | ACEPTADA COMO BASE DE ANÁLISIS; NO APROBADA COMO DISEÑO TÉCNICO FINAL | Habilita el análisis. No aprueba mecanismos, parámetros, autoridad operativa detallada ni políticas automáticas. |

### 13.10 Estado de cierre de esta versión

La versión 0.6 conserva el análisis de las versiones anteriores e incorpora las aprobaciones de BE05-DEC-004 a BE05-DEC-007. El orden de inicio, la separación de responsabilidades de supervisión, la separación entre detección y actuación correctiva y la coordinación general de las acciones de ciclo de vida desde el gestor quedan definidos en diseño documental. La implementación de la supervisión continua, sus mecanismos y parámetros, las políticas concretas de apagado, reinicio y recuperación, sus condiciones de autorización y el tratamiento de procesos huérfanos permanecen abiertos.

**No se declara resuelto BE-PEND-005.** Tampoco se declaran resueltos BE05-PEND-008 ni BE06-PEND-010. El Modelo A continúa aceptado como base de análisis, no como diseño técnico final integral. Las aprobaciones de BE05-DEC-004 a BE05-DEC-007 son de diseño documental y no acreditan implementación, integración ni pruebas.



---

## 14. BE05-DEC-004 — Secuencia y condiciones de inicio

### 14.1 Identificación y estado

| Campo | Valor |
|---|---|
| **Código** | BE05-DEC-004 |
| **Título** | Secuencia y condiciones de inicio de Backend y ORION |
| **Estado** | **APROBADA** |
| **Fecha de aprobación** | 20/11/2026 |
| **Alcance** | Inicio inicial de los procesos Backend y ORION bajo responsabilidad del gestor independiente. |

### 14.2 Decisión aprobada

El gestor de arranque independiente iniciará los procesos de Backend y ORION mediante una secuencia ordenada: primero Backend y, una vez confirmado satisfactoriamente el lanzamiento de su proceso, ORION.

La confirmación del lanzamiento de Backend **no estará condicionada a que el servicio alcance disponibilidad funcional (`READY`)**. Por lo tanto, el gestor iniciará ORION sin esperar que Backend complete su inicialización funcional.

Backend y ORION conservarán sus respectivos ciclos de inicialización y disponibilidad. El gestor observará el estado de ejecución de ambos procesos, de acuerdo con el Modelo A aceptado como base de análisis. Backend conservará la responsabilidad de supervisar la disponibilidad funcional de ORION mediante el adaptador correspondiente, conforme a FE03-DEC-007.

### 14.3 Reglas normativas derivadas

| ID | Regla aprobada |
|---|---|
| BE05-DEC-004-R01 | El gestor inicia Backend antes que ORION. |
| BE05-DEC-004-R02 | El gestor debe confirmar satisfactoriamente el lanzamiento del proceso Backend antes de avanzar al lanzamiento de ORION. |
| BE05-DEC-004-R03 | La confirmación del lanzamiento de Backend no exige que Backend alcance `READY` ni otra condición de disponibilidad funcional. |
| BE05-DEC-004-R04 | Confirmado el lanzamiento de Backend, el gestor inicia ORION sin esperar que Backend complete su inicialización funcional. |
| BE05-DEC-004-R05 | Backend y ORION mantienen ciclos de inicialización y disponibilidad funcional independientes. |
| BE05-DEC-004-R06 | La solicitud de lanzamiento de ORION no equivale, por sí sola, a confirmar que su proceso se inició satisfactoriamente. |
| BE05-DEC-004-R07 | Si Backend no consigue iniciarse, el gestor no avanza al lanzamiento de ORION. |
| BE05-DEC-004-R08 | Ante el fallo de inicio de Backend, el gestor informa en pantalla que el inicio no pudo completarse y comunica la causa del fallo según la información disponible. |

### 14.4 Tratamiento del fallo de inicio de Backend

Si el gestor no consigue iniciar Backend:

1. La secuencia de inicio se considera incompleta.
2. El gestor no solicita el lanzamiento de ORION.
3. El gestor informa en pantalla el fallo y su causa, utilizando la información disponible del intento de inicio.
4. Si la causa concreta no puede determinarse, el informe debe indicarlo expresamente; no debe presentar una causa supuesta como un hecho.
5. El tratamiento posterior del fallo, incluidos reintentos o recuperación, no queda definido por esta decisión y deberá resolverse en la política correspondiente.

El requisito de informar en pantalla establece el resultado observable para el operador. No selecciona todavía el formato del mensaje, el subsistema de registro, el mecanismo técnico de captura del error ni una interfaz gráfica específica.

### 14.5 Secuencia lógica

```text
             GESTOR DE ARRANQUE
                     |
                     v
              Iniciar Backend
                     |
                     v
        ¿Lanzamiento de Backend confirmado?
                 /           \
               NO             SÍ
               |               |
               v               v
       Informar en pantalla   Iniciar ORION
       causa del fallo            |
               |                 v
               v          Supervisar ambos procesos
       No iniciar ORION
```

La confirmación de lanzamiento indicada en el diagrama corresponde al resultado satisfactorio de la operación de inicio del proceso. No equivale a `READY`, disponibilidad funcional o validación de salud del Backend.

### 14.6 Cotejo de coherencia documental

| Fuente revisada | Referencia | Resultado | Observación |
|---|---|---|---|
| DES-M01 | FE03-DEC-007 | **COHERENTE** | Mantiene el gestor independiente, los procesos separados y la prohibición de que Backend inicie ORION. |
| DES-M01 | FE03-DEC-008 | **COHERENTE** | No introduce una dependencia funcional universal de ORION para toda conversación individual. |
| DT-BE v2.1 | §3, §4 y matriz de BE-PEND-005 | **COHERENTE** | Desarrolla el orden de inicio que estaba pendiente; no altera el límite de autoridad aprobado. |
| DT-BE-05 | §13.4, DTBE05-PROP-005 y DTBE05-PROP-009 | **COHERENTE** | Distingue proceso iniciado de disponibilidad funcional y mantiene el ciclo de vida de Backend y ORION bajo el gestor externo. |
| DT-BE-05 | BE05-PEND-008 | **COHERENTE CON CONDICIONES** | Esta decisión resuelve el orden inicial, pero no la autoridad ni la política de apagado/reinicio. |
| DT-BE-06 | BE06-PEND-010 | **FUERA DEL ALCANCE** | La recuperación del gestor y el tratamiento general de procesos huérfanos permanecen pendientes. |

No se identifican contradicciones con las fuentes cotejadas. La decisión no fija comandos, señales, protocolos, timeouts, intervalos, reintentos ni mecanismos específicos de Windows o Ubuntu.

### 14.7 Límites y asuntos no resueltos

BE05-DEC-004 no define:

- cómo se implementa técnicamente la confirmación de lanzamiento del proceso;
- cómo se captura y presenta técnicamente la causa del fallo;
- cuánto tiempo se espera durante el lanzamiento;
- reintentos, backoff o recuperación automática;
- qué ocurre si ORION no consigue iniciarse después de que Backend sí se haya lanzado;
- supervisión continua, apagado coordinado o reinicio de los procesos;
- recuperación ante caída del gestor o tratamiento general de procesos huérfanos.

Estos aspectos permanecen sujetos a sus decisiones y pendientes correspondientes.

### 14.8 Aprobación

**BE05-DEC-004: APROBADA.** El usuario aprobó expresamente la secuencia Backend→ORION y añadió como condición que, si Backend no consigue iniciarse, el gestor no avance al lanzamiento de ORION e informe en pantalla por qué no pudo iniciarse.

La aprobación es de diseño documental. No acredita implementación, integración ni pruebas.

---

## 15. BE05-DEC-005 — Separación entre supervisión de procesos y supervisión funcional

### 15.1 Identificación y estado

| Campo | Valor |
|---|---|
| **Código** | BE05-DEC-005 |
| **Título** | Separación entre supervisión de procesos y supervisión funcional |
| **Estado** | **APROBADA** |
| **Fecha de aprobación** | 20/11/2026 |
| **Alcance** | Delimitación de responsabilidades de supervisión entre el gestor de arranque independiente y el Backend respecto de los procesos Backend y ORION. |

### 15.2 Decisión aprobada

Se establece una separación normativa entre dos niveles de supervisión:

1. **Supervisión de ejecución de procesos — Gestor de arranque:** el gestor observa el estado de ejecución de los procesos Backend y ORION. Su responsabilidad se limita a la dimensión de ejecución de los procesos; no determina ni declara por ello la disponibilidad funcional de los servicios.
2. **Supervisión funcional de ORION — Backend:** el Backend supervisa la disponibilidad funcional de ORION mediante el adaptador correspondiente. La determinación de esa disponibilidad corresponde al Backend y debe basarse en las evidencias obtenidas mediante esa integración, no en la mera existencia del proceso ORION.

Ambos niveles mantienen responsabilidades independientes. Ninguno sustituye al otro en su ámbito de supervisión.

### 15.3 Reglas normativas derivadas

| ID | Regla aprobada |
|---|---|
| BE05-DEC-005-R01 | El gestor de arranque supervisa el estado de ejecución de los procesos Backend y ORION. |
| BE05-DEC-005-R02 | La supervisión del gestor se limita a la dimensión de ejecución de los procesos; no constituye una determinación de disponibilidad funcional. |
| BE05-DEC-005-R03 | El gestor no declara la disponibilidad funcional de Backend u ORION por el solo hecho de observar sus procesos en ejecución. |
| BE05-DEC-005-R04 | Backend supervisa la disponibilidad funcional de ORION mediante el adaptador correspondiente. |
| BE05-DEC-005-R05 | La mera existencia o ejecución del proceso ORION no constituye, por sí sola, evidencia suficiente de disponibilidad funcional. |
| BE05-DEC-005-R06 | Backend conserva la responsabilidad de determinar y representar la disponibilidad funcional de ORION a partir de las evidencias obtenidas mediante su integración. |
| BE05-DEC-005-R07 | El gestor y Backend mantienen sus responsabilidades de supervisión independientes; ninguno sustituye al otro en su ámbito. |

### 15.4 Casos ilustrativos de la separación

| Situación | Supervisión del gestor | Supervisión funcional del Backend |
|---|---|---|
| Backend iniciado y ejecutándose | Observa el estado de ejecución del proceso. | La ejecución del proceso no determina por sí sola la disponibilidad funcional de Backend. |
| ORION iniciado y ejecutándose, pero sin disponibilidad funcional | Observa el estado de ejecución del proceso ORION. | Puede determinar que ORION no está funcionalmente disponible a partir de las evidencias del adaptador. |
| Proceso ORION finalizado | Observa la finalización del proceso en la medida en que esa información esté disponible. | Puede detectar indisponibilidad funcional mediante su integración; el mecanismo y los tiempos no se fijan aquí. |
| ORION funcionalmente disponible | No le corresponde certificar esa condición. | Determina la disponibilidad funcional mediante el adaptador y las evidencias correspondientes. |

Estos casos ilustran la separación de responsabilidades; no especifican señales, mecanismos de detección, estados adicionales ni tiempos de reacción.

### 15.5 Cotejo de coherencia documental

| Fuente revisada | Referencia | Resultado | Observación |
|---|---|---|---|
| DES-M01 | FE03-DEC-007 | **COHERENTE** | Mantiene al gestor independiente y atribuye al Backend la supervisión de disponibilidad de ORION mediante adaptador; no transfiere al Backend la función de iniciar ORION. |
| DES-M01 | FE03-DEC-008 | **COHERENTE** | No modifica la distinción entre conversación individual directa y coordinación multiagente. |
| DT-BE v2.1 | §3, §4, §11 y matriz BE-PEND-005 | **COHERENTE** | Respeta el límite de autoridad del gestor y Backend y la separación entre proceso/runtime y disponibilidad operativa. |
| DT-BE-05 v0.1 | §§2, 3, 4 y 6; BE05-PEND-006/008/009 | **COHERENTE** | El modelo distingue estado del proceso/runtime y estado operativo; advierte que un proceso activo no demuestra por sí solo que el agente esté listo. Los mecanismos concretos siguen pendientes. |
| DT-BE-06 v0.1 | Restricciones aplicables y BE06-PEND-010 | **COHERENTE CON CONDICIONES** | Conserva la autoridad del gestor independiente; no resuelve apagado, reinicio, procesos huérfanos ni recuperación. |
| DES-M16 v0.6 | Catálogos administrativos y operativos; separación de dimensiones | **COHERENTE** | No se agrega ni modifica ningún estado administrativo u operativo. |
| DES-M20 v0.8 | ARC-002 y ARC-003 | **COHERENTE** | No modifica la arquitectura modular de ORION CORE ni el papel del Message Broker en la comunicación entre agentes. |

**Conclusión del cotejo:** la decisión es coherente con las fuentes revisadas. Formaliza la separación de responsabilidades ya identificada en el análisis, sin seleccionar mecanismos ni ampliar el alcance de otros pendientes.

### 15.6 Límites y asuntos no resueltos

BE05-DEC-005 no define:

- mecanismos técnicos para observar la ejecución de procesos;
- señales de vida, eventos o consultas de supervisión;
- frecuencia o intervalos de supervisión;
- timeouts, umbrales o criterios cuantitativos;
- contrato de salud de ORION CORE o Message Broker;
- comportamiento detallado ante resultados discrepantes entre supervisión de procesos y supervisión funcional;
- reinicio automático, reintentos, apagado coordinado o recuperación;
- tratamiento de procesos huérfanos;
- mecanismos específicos de Windows 11 o Ubuntu.

El contrato de salud de ORION CORE y Message Broker permanece asignado a BE-PEND-007 / BE05-PEND-009. La autoridad y el ciclo de apagado/reinicio del gestor permanecen sujetos a BE05-PEND-008 y BE06-PEND-010. No se amplía BE05-PEND-007, relativo al ciclo de vida de agentes especializados, ni BE-PEND-012, relativo a ORION-ROBOTICS.

### 15.7 Aprobación

**BE05-DEC-005: APROBADA.** El usuario aprobó expresamente la separación de responsabilidades en estos términos: el gestor supervisa la ejecución de los procesos Backend y ORION; Backend supervisa la disponibilidad funcional de ORION mediante el adaptador correspondiente; ninguno debe inferir ni sustituir la responsabilidad de supervisión que corresponde al otro.

La aprobación es de diseño documental. No acredita implementación, integración ni pruebas.



---

## 16. BE05-DEC-006 — Separación entre detección de fallos y autorización de acciones correctivas

### 16.1 Identificación y estado

| Campo | Valor |
|---|---|
| **Código** | BE05-DEC-006 |
| **Título** | Separación entre detección de fallos y autorización de acciones correctivas |
| **Estado** | **APROBADA** |
| **Fecha de aprobación** | 20/11/2026 |
| **Ámbito** | Gestor de arranque independiente, Backend y ORION. |

### 16.2 Decisión aprobada

La detección de una condición anómala o de la finalización de un proceso no otorga, por sí misma, autoridad para ejecutar acciones correctivas sobre dicho proceso. La supervisión y la ejecución de acciones correctivas constituyen responsabilidades diferenciadas. Toda acción de detención, reinicio o recuperación deberá estar respaldada por una política expresamente definida y aprobada.

En consecuencia:

1. El gestor puede detectar y observar cambios en el estado de ejecución de Backend y ORION, conforme a BE05-DEC-005.
2. La detección de la finalización inesperada de un proceso no autoriza automáticamente al gestor a reiniciarlo.
3. La supervisión de disponibilidad funcional de ORION realizada por Backend tampoco le concede automáticamente autoridad para reiniciar ORION.
4. Ningún componente adquiere facultades correctivas por el solo hecho de disponer de información sobre un fallo o una condición anómala.
5. Las facultades, condiciones y mecanismos de actuación deberán definirse expresamente en el diseño correspondiente y contar con aprobación.

### 16.3 Reglas normativas derivadas

| ID | Regla aprobada |
|---|---|
| BE05-DEC-006-R01 | La detección de fallos y la ejecución de acciones correctivas son responsabilidades diferenciadas. |
| BE05-DEC-006-R02 | La observación de la finalización de un proceso no autoriza automáticamente su reinicio. |
| BE05-DEC-006-R03 | La supervisión funcional de ORION por parte del Backend no implica autoridad automática para reiniciarlo. |
| BE05-DEC-006-R04 | Toda acción correctiva requiere una política expresamente definida y aprobada. |
| BE05-DEC-006-R05 | Ningún componente adquiere autoridad operativa correctiva por el solo hecho de supervisar un proceso o servicio. |

### 16.4 Casos ilustrativos

| Situación | Detección / supervisión permitida | Autoridad correctiva derivada automáticamente |
|---|---|---|
| Backend deja de ejecutarse inesperadamente. | El gestor puede detectar la finalización del proceso conforme a sus capacidades de supervisión. | Ninguna. La detección no autoriza automáticamente al gestor a reiniciar Backend. |
| ORION deja de ejecutarse inesperadamente. | El gestor puede detectar la finalización del proceso conforme a sus capacidades de supervisión. | Ninguna. La detección no autoriza automáticamente al gestor a reiniciar ORION. |
| ORION continúa ejecutándose, pero Backend determina que no está funcionalmente disponible. | Backend puede determinar y representar la indisponibilidad funcional mediante las evidencias obtenidas por el adaptador. | Ninguna. La supervisión funcional no autoriza automáticamente a Backend a reiniciar ORION. |
| El gestor detecta una anomalía en Backend u ORION. | Puede observar y registrar el estado detectado, según los mecanismos que se definan. | Ninguna. La detección no habilita por sí sola una secuencia de recuperación. |

Los casos ilustran el límite de autoridad; no especifican mecanismos de detección, registro, comunicación ni reacción.

### 16.5 Cotejo de coherencia documental

| Fuente revisada | Referencia | Resultado | Observación |
|---|---|---|---|
| DES-M01 | FE03-DEC-007 | **COHERENTE** | Conserva la independencia del gestor y del Backend. La detección por el gestor no altera la prohibición de que Backend inicie ORION como módulo interno. |
| DES-M01 | FE03-DEC-008 | **COHERENTE** | No modifica las responsabilidades de ORION en coordinación multiagente ni la modalidad de conversación individual. |
| DT-BE v2.1 | §3, §4 y matriz de pendientes | **COHERENTE** | No anticipa ni cierra políticas operativas que el documento maestro mantiene pendientes. |
| DT-BE-05 v0.1 | §§12.3–12.4 y §21; BE05-PEND-007/008/009 | **COHERENTE** | La fuente distingue la supervisión de la autoridad para detener, reiniciar o recuperar; mantiene pendientes las políticas de ciclo de vida y el contrato de salud. |
| DT-BE-06 v0.1 | DTBE06-PROP-012 y BE06-PEND-010 | **COHERENTE** | Conserva la separación entre recuperación del Backend y política de recuperación del gestor externo; no define la política de apagado, reinicio o recuperación del gestor. |
| DES-M16 v0.6 | §20.6 | **COHERENTE** | Respeta que la supervisión ordinaria no reinicia ORION automáticamente y que las actualizaciones, restauraciones, recuperaciones y reinicios requieren controles especiales. |
| DES-M20 v0.8 | ARC-002 y ARC-003 | **SIN AFECTACIÓN** | La decisión no modifica la arquitectura modular de ORION CORE ni el papel del Message Broker. |

**Conclusión del cotejo:** no se identifican contradicciones con las fuentes revisadas. La decisión formaliza la separación entre detección y actuación correctiva, sin asignar autoridad operativa nueva ni resolver políticas que pertenecen a otros pendientes.

### 16.6 Límites y asuntos no resueltos

BE05-DEC-006 no define:

- qué componente tendrá autoridad para ordenar detenciones, reinicios o recuperaciones;
- las condiciones que habilitarían una recuperación automática;
- reintentos, reinicios automáticos, backoff o límites de recuperación;
- el tratamiento de procesos huérfanos;
- el comportamiento ante la falla o indisponibilidad del propio gestor;
- la secuencia ni la política de apagado coordinado;
- mecanismos técnicos específicos para Windows 11 o Ubuntu.

Estos aspectos permanecen sujetos a los pendientes y documentos responsables, en particular BE05-PEND-008 y BE06-PEND-010 para el ciclo de apagado, reinicio y recuperación del gestor, sin desplazar ni ampliar BE05-PEND-007, BE05-PEND-009 o BE-PEND-007.

### 16.7 Aprobación

**BE05-DEC-006: APROBADA.** El usuario aprobó expresamente la separación entre detección de fallos y autorización de acciones correctivas en los términos establecidos en esta sección.

La aprobación es de diseño documental. No acredita implementación, integración ni pruebas. Tampoco constituye autorización para que el gestor o Backend ejecuten acciones correctivas sin una política específica aprobada.

---

## 17. BE05-DEC-007 — Centralización de la coordinación de acciones de ciclo de vida de Backend y ORION

### 17.1 Identificación y estado

| Campo | Valor |
|---|---|
| **Código** | BE05-DEC-007 |
| **Título** | Centralización de la coordinación de acciones de ciclo de vida de Backend y ORION |
| **Estado** | **APROBADA** |
| **Fecha de aprobación** | 20/11/2026 |
| **Ámbito** | Gestor de arranque independiente, Backend y ORION. |

### 17.2 Decisión aprobada

Las acciones de inicio, detención, reinicio y recuperación de los procesos Backend y ORION deberán coordinarse desde el gestor de arranque independiente.

Backend conservará la responsabilidad de supervisar la disponibilidad funcional de ORION mediante su adaptador, pero esta responsabilidad no le otorga autoridad para ejecutar directamente acciones de ciclo de vida sobre el proceso ORION.

La coordinación de estas acciones deberá respetar la separación entre el gestor externo, Backend y ORION, sin trasladar al Backend las responsabilidades propias del gestor.

Esta decisión asigna al gestor la coordinación general de las acciones de ciclo de vida. No determina por sí sola las condiciones de autorización, los disparadores, el orden operativo, los tiempos, los mecanismos ni la política concreta aplicable a cada acción. Esos elementos requieren definiciones específicas y aprobación.

### 17.3 Reglas normativas derivadas

| ID | Regla aprobada |
|---|---|
| BE05-DEC-007-R01 | El gestor independiente constituye el componente de coordinación de las acciones de ciclo de vida de Backend y ORION. |
| BE05-DEC-007-R02 | Backend no inicia, detiene ni reinicia directamente el proceso ORION. |
| BE05-DEC-007-R03 | La supervisión funcional de ORION por Backend no modifica la responsabilidad de coordinación de ciclo de vida asignada al gestor. |
| BE05-DEC-007-R04 | Las acciones de ciclo de vida deberán respetar las políticas específicas que se definan y aprueben para cada proceso. |

### 17.4 Casos ilustrativos

| Situación | Responsabilidad de supervisión / coordinación | Límite de actuación establecido por esta decisión |
|---|---|---|
| Backend deja de ejecutarse. | El gestor puede detectar la situación y constituye el componente de coordinación de las acciones de ciclo de vida. | La detección no autoriza por sí sola un reinicio. La política concreta debe definirse y aprobarse. |
| ORION deja de ejecutarse. | El gestor puede detectar la situación y coordina las acciones de ciclo de vida que correspondan. | Backend no reinicia directamente ORION. La política concreta debe definirse y aprobarse. |
| ORION sigue ejecutándose, pero no está funcionalmente disponible. | Backend determina y representa la indisponibilidad mediante la supervisión por adaptador; el gestor conserva la coordinación de ciclo de vida. | Backend no adquiere autoridad para reiniciar ORION por detectar la indisponibilidad. |
| Se solicita reiniciar Backend y ORION. | La coordinación corresponde al gestor independiente. | Esta decisión no establece orden, secuencia, tiempos, condiciones ni procedimiento de reinicio. |
| Se requiere una acción de recuperación. | La coordinación corresponde al gestor independiente. | La autorización, los criterios de recuperación y el mecanismo deben definirse en una política específica aprobada. |

Los casos ilustran la asignación de responsabilidad y sus límites. No especifican mecanismos de detección, comunicación, autorización ni ejecución.

### 17.5 Cotejo de coherencia documental

| Fuente revisada | Referencia | Resultado | Observación |
|---|---|---|---|
| DES-M01 | FE03-DEC-007 | **COHERENTE** | Conserva al gestor independiente como iniciador de Backend y ORION y mantiene que Backend no inicia ORION como módulo interno. BE05-DEC-007 desarrolla la coordinación general del ciclo de vida sin alterar esa separación. |
| DES-M01 | FE03-DEC-008 | **COHERENTE** | No modifica la distinción entre conversación individual directa y coordinación multiagente, ni las responsabilidades de ORION. |
| BE-PEND-005 | BE05-DEC-004 | **COHERENTE** | La coordinación general desde el gestor no modifica la secuencia aprobada Backend→ORION ni la condición de no avanzar al lanzamiento de ORION si Backend no consigue iniciarse. |
| BE-PEND-005 | BE05-DEC-005 | **COHERENTE** | Backend conserva la supervisión funcional de ORION; el gestor conserva la supervisión de ejecución de procesos y la coordinación general del ciclo de vida. |
| BE-PEND-005 | BE05-DEC-006 | **COHERENTE** | La asignación de coordinación al gestor no convierte la detección de fallos en autorización automática para actuar. Cada acción requiere una política específica aprobada. |
| DT-BE v2.1 | §3, §4 y matriz de BE-PEND-005 | **COHERENTE CON PENDIENTES CONSERVADOS** | La matriz mantiene pendiente la secuencia de apagado, reinicio, recuperación del gestor y tratamiento de procesos huérfanos. Esta decisión asigna el componente coordinador, pero no cierra esos aspectos operativos. |
| DT-BE-05 v0.1 | §§12.1–12.4 y §21; BE05-PEND-007/008/009 | **COHERENTE** | Desarrolla el papel del gestor externo sin resolver la política de apagado/reinicio de Backend y ORION, la autoridad y mecanismos de ciclo de vida de agentes especializados ni el contrato de salud de ORION CORE/Broker. |
| DT-BE-06 v0.1 | DTBE06-PROP-012 y BE06-PEND-010 | **COHERENTE** | Mantiene separada la recuperación del Backend de la política de recuperación del gestor externo. BE06-PEND-010 continúa pendiente para apagado, reinicio, procesos huérfanos y recuperación del gestor. |
| DES-M16 v0.6 | §20.6 | **COHERENTE** | Respeta los controles especiales de actualización, restauración, recuperación y reinicio de ORION; la supervisión ordinaria no reinicia ORION automáticamente. |
| DES-M20 v0.8 | ARC-002 y ARC-003 | **SIN AFECTACIÓN** | No modifica el modelo modular inicial de ORION CORE ni la comunicación entre agentes especializados a través del Message Broker. |

**Conclusión del cotejo:** no se identifican contradicciones con las fuentes revisadas. La decisión asigna al gestor la coordinación general de las acciones de ciclo de vida de Backend y ORION, sin definir políticas operativas ni desplazar responsabilidades de supervisión funcional.

### 17.6 Límites y asuntos no resueltos

BE05-DEC-007 no define:

- los actores o mecanismos que pueden solicitar cada acción;
- los permisos, condiciones y criterios de autorización para iniciar, detener, reiniciar o recuperar;
- el orden de apagado de Backend y ORION;
- si las operaciones serán secuenciales o concurrentes;
- el tratamiento de tareas, solicitudes o transacciones en curso;
- tiempos de espera, timeouts, reintentos, backoff o límites de recuperación;
- condiciones para reinicio o recuperación automática;
- el comportamiento ante la falla o indisponibilidad del propio gestor;
- el tratamiento de procesos huérfanos;
- mecanismos técnicos específicos para Windows 11 o Ubuntu.

Estos aspectos continúan sujetos a BE05-PEND-008 y BE06-PEND-010, según corresponda. No se amplían BE05-PEND-007 (ciclo de vida de agentes especializados), BE05-PEND-009 / BE-PEND-007 (contrato de salud de ORION CORE y Message Broker) ni BE-PEND-012 (integración específica de ORION-ROBOTICS).

### 17.7 Aprobación

**BE05-DEC-007: APROBADA.** El usuario aprobó expresamente la centralización de la coordinación de las acciones de inicio, detención, reinicio y recuperación de Backend y ORION en el gestor independiente, así como el límite de que Backend no ejecute directamente acciones de ciclo de vida sobre ORION, en los términos establecidos en esta sección.

La aprobación es de diseño documental. No acredita implementación, integración ni pruebas. Tampoco establece por sí sola autorización para ejecutar acciones concretas sin las políticas específicas que deberán definirse y aprobarse.



---

## 18. BE05-DEC-009 — Identificación y clasificación de procesos según su ciclo de ejecución administrado

### 18.1 Identificación y estado

- **Código:** BE05-DEC-009
- **Fecha de aprobación:** 21/11/2026
- **Estado:** APROBADA
- **Ámbito:** Identidad del ciclo de ejecución administrado y clasificación de los procesos Backend y ORION.
- **Pendientes relacionados:** BE05-PEND-006.c, BE05-PEND-008.d y BE06-PEND-010.

### 18.2 Decisión aprobada

Cada ciclo de ejecución administrado deberá contar con una identidad única. Los procesos Backend y ORION deberán poder relacionarse de manera verificable con el ciclo de ejecución al que pertenecen.

La recuperación del proceso del gestor no generará automáticamente un nuevo ciclo de ejecución ni convertirá en anteriores los procesos que continúan ejecutándose.

El gestor deberá distinguir entre procesos pertenecientes al ciclo vigente, procesos pertenecientes a ciclos anteriores y procesos cuya identidad o pertenencia resulte indeterminada. Cuando no disponga de evidencias suficientes para establecer la pertenencia de un proceso, deberá conservar la clasificación como indeterminada.

La clasificación de un proceso como perteneciente a un ciclo anterior permitirá identificarlo como potencialmente huérfano cuando continúe ejecutándose y no tenga una relación válida con el ciclo vigente. Esta clasificación no autoriza por sí misma su adopción, detención, terminación ni reinicio.

### 18.3 Reglas normativas derivadas

| Código | Regla |
|---|---|
| BE05-DEC-009-R01 | Cada ciclo de ejecución administrado deberá contar con una identidad única. |
| BE05-DEC-009-R02 | Los procesos Backend y ORION deberán poder relacionarse de manera verificable con el ciclo de ejecución al que pertenecen. |
| BE05-DEC-009-R03 | La recuperación del proceso del gestor no generará automáticamente un nuevo ciclo de ejecución administrado. |
| BE05-DEC-009-R04 | El gestor deberá distinguir procesos pertenecientes al ciclo vigente, a ciclos anteriores y aquellos cuya pertenencia sea indeterminada. |
| BE05-DEC-009-R05 | Un proceso solo podrá clasificarse como perteneciente a un ciclo anterior cuando existan evidencias suficientes para establecer esa relación. |
| BE05-DEC-009-R06 | La ausencia de evidencias suficientes obligará a conservar la clasificación indeterminada. |
| BE05-DEC-009-R07 | La clasificación de un proceso como perteneciente a un ciclo anterior no autorizará automáticamente su adopción, detención, terminación o reinicio. |

### 18.4 Categorías de clasificación

| Categoría | Significado |
|---|---|
| **PERTENECIENTE AL CICLO VIGENTE** | Existe evidencia suficiente de que el proceso pertenece al ciclo de ejecución administrado que el gestor debe supervisar. |
| **PERTENECIENTE A UN CICLO ANTERIOR** | Existe evidencia suficiente de que el proceso pertenece a un ciclo de ejecución previamente finalizado y no al ciclo vigente. |
| **IDENTIDAD / PERTENENCIA INDETERMINADA** | No existen evidencias suficientes para establecer a qué ciclo pertenece el proceso. |

Se considerará **potencialmente huérfano** al proceso que continúe ejecutándose, esté identificado como perteneciente a un ciclo anterior ya finalizado y no tenga una relación válida con el ciclo vigente. El término expresa una clasificación para análisis y no una autorización de intervención.

### 18.5 Casos ilustrativos

| Situación | Clasificación esperada |
|---|---|
| El gestor se recupera y encuentra Backend ejecutándose, con pertenencia verificable al ciclo vigente. | PERTENECIENTE AL CICLO VIGENTE. |
| El gestor se recupera y encuentra ORION ejecutándose, con pertenencia verificable al ciclo vigente. | PERTENECIENTE AL CICLO VIGENTE. |
| El gestor encuentra un proceso Backend perteneciente a un ciclo anterior ya finalizado. | PERTENECIENTE A UN CICLO ANTERIOR; potencialmente huérfano. |
| El gestor encuentra un proceso cuyo origen o ciclo no puede verificar. | IDENTIDAD / PERTENENCIA INDETERMINADA. |
| El gestor encuentra dos procesos que aparentan corresponder al mismo componente. | La clasificación individual se realizará con las evidencias disponibles; el tratamiento de duplicados permanece pendiente. |

### 18.6 Cotejo de coherencia documental

| Fuente | Referencia | Resultado |
|---|---|---|
| DES-M01 v0.3 | FE03-DEC-007 | COHERENTE. Se mantiene la independencia del gestor de arranque. |
| BE-PEND-005 | BE05-DEC-005 | COHERENTE. No modifica las responsabilidades de supervisión de procesos y disponibilidad funcional. |
| BE-PEND-005 | BE05-DEC-006 | COHERENTE. Identificar o clasificar un fallo/proceso no autoriza acciones correctivas. |
| BE-PEND-005 | BE05-DEC-007 | COHERENTE. El gestor conserva la coordinación general del ciclo de vida. |
| DT-BE v2.1 | BE05-PEND-006.c y BE05-PEND-008.d | COHERENTE CON PENDIENTES CONSERVADOS. Se define el principio de clasificación, no los mecanismos de identidad ni la limpieza de procesos. |
| DT-BE-06 | BE06-PEND-010 | COHERENTE CON PENDIENTES CONSERVADOS. La política de recuperación del gestor continúa pendiente. |
| DES-M16 v0.6 | Distinción entre identidad/registro, estado administrativo, estado operativo y runtime | COHERENTE CON CONDICIONES. No se modifican los catálogos ni se confunde identidad del ciclo con identidad administrativa del agente. |
| DES-M20 v0.8 | ARC-002 y ARC-003 | SIN AFECTACIÓN. |

### 18.7 Límites y asuntos no resueltos

BE05-DEC-009 no define:

- el mecanismo técnico para generar y conservar la identidad del ciclo;
- cómo vincular esa identidad con cada proceso;
- qué atributos del sistema operativo permiten identificar inequívocamente un proceso;
- cómo detectar y resolver procesos duplicados;
- cómo resolver operativamente una identidad o pertenencia indeterminada;
- si el gestor podrá adoptar, reconectar o supervisar procesos existentes;
- las políticas de detención, terminación y limpieza de procesos potencialmente huérfanos;
- mecanismos específicos para Windows 11 o Ubuntu.

No se aprueba el uso de PID, archivos PID, locks, sockets, variables de entorno ni ningún otro mecanismo técnico particular. Esas alternativas requieren análisis, cotejo y aprobación propios.

Los aspectos de identidad de proceso y conexión permanecen relacionados con BE05-PEND-006.c. La detección/limpieza de procesos huérfanos y la recuperación ante caída del gestor permanecen en BE05-PEND-008.d y BE06-PEND-010, respectivamente.

### 18.8 Aprobación

**BE05-DEC-009: APROBADA.** El usuario aprobó expresamente la identidad única de cada ciclo de ejecución administrado, la relación verificable de los procesos Backend y ORION con su ciclo, la clasificación en ciclo vigente, ciclo anterior o pertenencia indeterminada, y la regla de que la recuperación del gestor no genera automáticamente un nuevo ciclo. También queda establecido que la clasificación no autoriza por sí misma acciones correctivas.

La aprobación es de diseño documental. No acredita implementación, integración ni pruebas y no selecciona mecanismos técnicos de identificación, persistencia, vinculación o recuperación.

---

## 19. BE05-DEC-010 — Modelo jerárquico de identidad de ciclos e instancias de proceso

### 19.1 Identificación y estado

- **Código:** BE05-DEC-010
- **Fecha de aprobación:** 21/11/2026
- **Estado:** APROBADA
- **Ámbito:** Separación de identidades de instalación, ciclo de ejecución e instancia concreta de proceso para Backend y ORION.
- **Pendientes relacionados:** BE05-PEND-006.c, BE05-PEND-008.d y BE06-PEND-010.

### 19.2 Decisión aprobada

Se establece un modelo jerárquico que distingue la identidad permanente de la instalación GIAR-ORION, la identidad de cada ciclo de ejecución administrado y la identidad de cada instancia concreta de proceso.

La identidad permanente de instalación (`instance_id`) se mantiene independiente de los ciclos de ejecución. Cada ciclo administrado dispondrá de una identidad propia (`execution_cycle_id`). Cada ejecución concreta de Backend u ORION dispondrá de una identidad propia (`process_instance_id`).

Cada proceso deberá poder vincularse de manera verificable con su instalación, ciclo de ejecución y componente correspondiente. Los identificadores asignados por el sistema operativo, como el PID, no constituirán por sí solos una identidad permanente del proceso.

La identidad de ejecución no reemplaza ni modifica las identidades criptográficas aprobadas en SEG-DEC-013.

### 19.3 Reglas normativas derivadas

| Código | Regla |
|---|---|
| BE05-DEC-010-R01 | La identidad permanente de instalación (`instance_id`) deberá mantenerse independiente de los ciclos de ejecución. |
| BE05-DEC-010-R02 | Cada ciclo de ejecución administrado deberá disponer de una identidad propia (`execution_cycle_id`). |
| BE05-DEC-010-R03 | Cada ejecución concreta de Backend u ORION deberá disponer de una identidad propia (`process_instance_id`). |
| BE05-DEC-010-R04 | Cada proceso deberá poder vincularse de manera verificable con su instalación, ciclo de ejecución y componente correspondiente. |
| BE05-DEC-010-R05 | Un identificador del sistema operativo, como el PID, no constituirá por sí solo una identidad permanente del proceso. |
| BE05-DEC-010-R06 | La identidad de ejecución no reemplazará ni modificará las identidades criptográficas aprobadas en SEG-DEC-013. |

### 19.4 Modelo conceptual

```text
GIAR-ORION
│
├── instance_id
│
├── Ciclo de ejecución A
│   └── execution_cycle_id
│       ├── Backend
│       │   └── process_instance_id
│       │
│       └── ORION
│           └── process_instance_id
│
└── Ciclo de ejecución B
    └── execution_cycle_id
        ├── Backend
        │   └── process_instance_id
        │
        └── ORION
            └── process_instance_id
```

El esquema representa la separación conceptual de identidades. No prescribe almacenamiento, estructura física, cardinalidades adicionales ni mecanismos de generación o verificación.

### 19.5 Cotejo de coherencia documental

| Fuente | Referencia | Resultado |
|---|---|---|
| DT-BE v2.1 | SEG-DEC-011 | **COHERENTE**. Se conserva `instance_id` como identidad permanente de instalación, independiente de IP y reinicios. |
| DT-BE v2.1 | SEG-DEC-013 | **COHERENTE**. Se mantienen las identidades criptográficas de Backend y agentes, vinculadas a las identidades lógicas ya aprobadas. |
| DT-BE v2.1 | BE05-PEND-006.c | **COHERENTE CON PENDIENTE CONSERVADO**. Se establece la separación conceptual de identidades, pero no se define el mecanismo completo de identidad de proceso/conexión. |
| DT-BE v2.1 | BE05-PEND-008.d y BE06-PEND-010 | **COHERENTE CON PENDIENTES CONSERVADOS**. La decisión no define detección, adopción, limpieza de procesos huérfanos ni recuperación del gestor. |
| BE-PEND-005 | BE05-DEC-009 | **COHERENTE**. Se desarrolla la identidad del ciclo sin alterar la clasificación de procesos en ciclo vigente, ciclo anterior o pertenencia indeterminada. |

**Conclusión del cotejo:** el modelo jerárquico distingue conceptos que ya tenían funciones diferentes y no sustituye identidades permanentes ni criptográficas. No se identifican contradicciones en el alcance cotejado.

### 19.6 Límites y asuntos no resueltos

BE05-DEC-010 no define:

- el algoritmo o procedimiento de generación de `execution_cycle_id` o `process_instance_id`;
- el formato concreto, almacenamiento, persistencia o ciclo de vida de esos identificadores;
- el mecanismo técnico para vincular y verificar cada proceso con su instalación, ciclo y componente;
- los atributos del sistema operativo que se utilizarán junto con la identidad lógica;
- el tratamiento de colisiones, duplicados o resultados de verificación contradictorios;
- la adopción, reconexión, detención o terminación de procesos existentes;
- la política de recuperación del gestor o de tratamiento de procesos potencialmente huérfanos;
- mecanismos específicos para Windows 11 o Ubuntu.

No se aprueba en esta decisión UUID, contador persistente, PID, archivos PID, locks, sockets, variables de entorno, argumentos de lanzamiento ni ningún otro mecanismo técnico particular. Las alternativas requieren análisis, cotejo y aprobación propios.

La recomendación de utilizar UUID aleatorios para los identificadores de ciclo y de instancia de proceso fue presentada como alternativa técnica inicial, pero no forma parte de los términos aprobados de BE05-DEC-010 y no se considera decisión adoptada.

Los mecanismos de identidad de proceso y conexión continúan relacionados con BE05-PEND-006.c. La detección/limpieza de procesos huérfanos y la recuperación ante caída del gestor permanecen en BE05-PEND-008.d y BE06-PEND-010.

### 19.7 Aprobación

**BE05-DEC-010: APROBADA.** El usuario aprobó expresamente el modelo jerárquico que mantiene `instance_id` independiente de los ciclos de ejecución, asigna una identidad propia a cada ciclo (`execution_cycle_id`) y a cada instancia concreta de proceso (`process_instance_id`), exige la vinculación verificable de los procesos con instalación, ciclo y componente, establece que el PID no constituye por sí solo una identidad permanente y preserva las identidades criptográficas aprobadas en SEG-DEC-013.

La aprobación es de diseño documental. No acredita implementación, integración ni pruebas y no selecciona algoritmos, formatos, almacenamiento ni mecanismos técnicos de generación, vinculación o verificación.

## 20. BE05-DEC-011 — Verificación compuesta de identidad y pertenencia de procesos

### 20.1 Identificación y estado

- **Código:** BE05-DEC-011
- **Fecha de aprobación:** 21/11/2026
- **Estado:** APROBADA
- **Ámbito:** Criterios de verificación de identidad y pertenencia de los procesos Backend y ORION a un ciclo de ejecución administrado, incluyendo la revalidación posterior a la recuperación del gestor.
- **Pendientes relacionados:** BE05-PEND-006.c, BE05-PEND-008.d y BE06-PEND-010.

### 20.2 Decisión aprobada

La identificación de un proceso no deberá depender exclusivamente de su PID. La vinculación de un proceso con un ciclo de ejecución deberá sustentarse en evidencias verificables. La verificación deberá distinguir la identidad lógica del componente de la identidad de su ejecución concreta.

Los datos de lanzamiento podrán aportar información de identificación, pero no constituirán por sí solos prueba suficiente de pertenencia. La identificación deberá contemplar mecanismos específicos de Windows 11 y Ubuntu, manteniendo un criterio funcional común.

Después de una recuperación del gestor, la pertenencia de un proceso deberá revalidarse antes de clasificarlo como perteneciente al ciclo vigente. Cuando las evidencias sean insuficientes o contradictorias, se conservará la clasificación indeterminada.

La verificación de identidad no otorgará autoridad para adoptar, detener, reiniciar o terminar procesos.

### 20.3 Reglas normativas derivadas

| Código | Regla |
|---|---|
| BE05-DEC-011-R01 | La identificación de un proceso no deberá depender exclusivamente de su PID. |
| BE05-DEC-011-R02 | La vinculación de un proceso con un ciclo deberá sustentarse en evidencias verificables. |
| BE05-DEC-011-R03 | La verificación deberá distinguir la identidad lógica del componente de la identidad de su ejecución concreta. |
| BE05-DEC-011-R04 | Los datos de lanzamiento podrán aportar información de identificación, pero no constituirán por sí solos prueba suficiente de pertenencia. |
| BE05-DEC-011-R05 | La identificación deberá contemplar mecanismos específicos de Windows 11 y Ubuntu, manteniendo un criterio funcional común. |
| BE05-DEC-011-R06 | Después de una recuperación del gestor, la pertenencia de un proceso deberá revalidarse antes de clasificarlo como perteneciente al ciclo vigente. |
| BE05-DEC-011-R07 | Cuando las evidencias sean insuficientes o contradictorias, se conservará la clasificación indeterminada. |
| BE05-DEC-011-R08 | La verificación de identidad no otorgará autoridad para adoptar, detener, reiniciar o terminar procesos. |

### 20.4 Criterio de verificación compuesta

La decisión establece que la pertenencia de un proceso deberá sustentarse en evidencias verificables y no en un único dato declarativo o identificador aislado. En el análisis técnico posterior deberán distinguirse, como mínimo, los siguientes aspectos conceptuales:

1. Evidencia de identidad del proceso proporcionada por el sistema operativo.
2. Evidencia de la asociación establecida durante el lanzamiento.
3. Verificación de la identidad lógica del componente.
4. Correspondencia con el registro persistente del ciclo de ejecución.

Esta enumeración organiza el análisis técnico y no prescribe una combinación obligatoria de mecanismos, una jerarquía de evidencias ni un protocolo específico. La selección y suficiencia de las evidencias concretas permanecen pendientes.

### 20.5 Cotejo de coherencia documental

| Fuente | Referencia | Resultado |
|---|---|---|
| BE-PEND-005 | BE05-DEC-009 | **COHERENTE**. Se preserva la clasificación de procesos en ciclo vigente, ciclo anterior o identidad/pertenencia indeterminada; la nueva decisión establece criterios de evidencia sin modificar las categorías aprobadas. |
| BE-PEND-005 | BE05-DEC-010 | **COHERENTE**. Se respeta el modelo jerárquico `instance_id`, `execution_cycle_id` y `process_instance_id`; la verificación no confunde identidad lógica, identidad de ejecución ni PID. |
| BE-PEND-005 | BE05-DEC-006 | **COHERENTE**. La detección y verificación de procesos no otorga autoridad para ejecutar acciones correctivas. |
| BE-PEND-005 | BE05-DEC-007 | **COHERENTE**. Se mantiene la coordinación de acciones de ciclo de vida en el gestor independiente; la decisión no asigna nuevas facultades operativas. |
| DT-BE v2.1 | BE05-PEND-006.c | **COHERENTE CON PENDIENTE CONSERVADO**. La decisión fija criterios de verificación, pero no cierra las señales, comprobaciones ni mecanismos de identidad de proceso/conexión por modalidad. |
| DT-BE v2.1 | BE05-PEND-008.d y BE06-PEND-010 | **COHERENTE CON PENDIENTES CONSERVADOS**. La revalidación tras recuperar el gestor no define adopción, limpieza, detención, terminación ni recuperación operativa de procesos. |
| DT-BE v2.1 | SEG-DEC-011 y SEG-DEC-013 | **COHERENTE CON LÍMITES**. Se preservan `instance_id` y las identidades criptográficas de componentes ya aprobadas. La decisión no extiende ni redefine certificados, SAN, protocolos o credenciales para identificar instancias de proceso. |
| DES-M01 | FE03-DEC-007 | **COHERENTE**. El gestor continúa siendo independiente y Backend no asume las funciones de ciclo de vida asignadas al gestor. |

**Conclusión del cotejo:** BE05-DEC-011 desarrolla los criterios de evidencia y revalidación requeridos por BE05-DEC-009 y BE05-DEC-010. No se identifican contradicciones en el alcance cotejado. Los mecanismos concretos y las políticas operativas permanecen en sus pendientes correspondientes.

### 20.6 Límites y asuntos no resueltos

BE05-DEC-011 no define:

- las APIs concretas de Windows 11 o Ubuntu que se utilizarán;
- el uso de PID, handles, pidfd u otros atributos o referencias específicas del sistema operativo;
- el mecanismo IPC o canal privado de inicialización;
- el formato, ubicación, atomicidad o política de persistencia del registro de ciclos y procesos;
- los certificados, credenciales, protocolos o algoritmos que se utilizarán para autenticar la identidad de ejecución;
- la jerarquía, ponderación, suficiencia o resolución de evidencias contradictorias;
- los procedimientos de adopción, reconexión, detención, reinicio, terminación o limpieza de procesos;
- los tiempos, reintentos, umbrales o políticas de recuperación del gestor;
- la implementación, integración o pruebas de estos mecanismos.

No se aprueba en esta decisión el uso de process handles, `pidfd`, `/proc`, archivos PID, locks, sockets, variables de entorno, argumentos de lanzamiento, certificados adicionales ni ningún otro mecanismo técnico particular. Las alternativas requieren análisis, cotejo y aprobación propios.

Los mecanismos de identidad de proceso y conexión continúan relacionados con BE05-PEND-006.c. La detección y limpieza de procesos huérfanos, así como la recuperación ante caída del gestor, permanecen en BE05-PEND-008.d y BE06-PEND-010.

### 20.7 Aprobación

**BE05-DEC-011: APROBADA.** El usuario aprobó expresamente que la identificación de procesos no dependa exclusivamente del PID; que la pertenencia a un ciclo se sustente en evidencias verificables; que se distingan identidad lógica e identidad de ejecución; que los datos de lanzamiento no sean prueba suficiente por sí solos; que se contemplen mecanismos específicos de Windows 11 y Ubuntu bajo un criterio funcional común; que la pertenencia se revalide después de recuperar el gestor; que se conserve la clasificación indeterminada ante evidencias insuficientes o contradictorias; y que la verificación no otorgue autoridad para adoptar, detener, reiniciar ni terminar procesos.

La aprobación es de diseño documental. No acredita implementación, integración ni pruebas y no selecciona APIs, mecanismos IPC, persistencia, certificados, algoritmos ni procedimientos operativos.

## 21. BE05-DEC-012 — Arquitectura mínima de protección frente a compromisos con privilegios elevados

### 21.1 Identificación y estado

- **Código:** BE05-DEC-012
- **Fecha de aprobación:** 21/11/2026
- **Estado:** APROBADA
- **Ámbito:** Principios mínimos de protección del gestor de arranque independiente y de su entorno de ejecución frente a escenarios de compromiso con privilegios elevados.
- **Documento de desarrollo técnico coordinado:** DT-BE-06.
- **Documentos y decisiones relacionados:** DT-BE v2.1, DT-BE-06 y SEG-DEC-012 a SEG-DEC-016.

### 21.2 Decisión aprobada

La arquitectura del gestor de arranque deberá contemplar una protección por capas frente a escenarios en los que el entorno de ejecución pueda encontrarse comprometido, incluidos escenarios con privilegios elevados. Como principios de esa arquitectura mínima se establecen:

1. **Secure Boot:** contemplar la protección de la cadena de arranque de la plataforma. Esta medida no se considerará prueba suficiente de la integridad de todos los archivos de GIAR-ORION durante la ejecución.
2. **TPM 2.0:** contemplar el uso de capacidades de confianza de plataforma para apoyar las verificaciones de integridad y confianza. La obligatoriedad, condiciones de disponibilidad y política de uso quedan pendientes de definición técnica.
3. **Verificación de integridad mediante manifiesto firmado:** contemplar un mecanismo de verificación de integridad de los componentes protegidos a partir de un manifiesto firmado. La verificación no deberá depender exclusivamente de la confianza en un verificador que pudiera encontrarse comprometido junto con el sistema en ejecución.
4. **Recuperación externa:** contemplar un medio o entorno externo de recuperación que no dependa obligatoriamente de la conectividad a Internet.
5. **Estados de confianza diferenciados:** distinguir, como mínimo, los estados `CONFIABLE`, `NO VERIFICADO` y `COMPROMETIDO`, sin confundirlos con los estados operativos, de disponibilidad o de ejecución definidos en otros documentos.

Estas medidas reducen riesgos y aportan mecanismos de detección y recuperación, pero no garantizan protección absoluta frente a un atacante que haya obtenido privilegios de administrador o `root`. La arquitectura deberá reconocer expresamente ese límite y no presentar una verificación local como garantía infalible cuando el entorno que la ejecuta pudiera estar comprometido.

El desarrollo técnico detallado de estos principios se realizará coordinadamente con DT-BE-06. BE-PEND-005 conserva la decisión por su relación directa con la seguridad del gestor de arranque, pero no duplicará las especificaciones técnicas asignadas a DT-BE-06.

### 21.3 Reglas normativas derivadas

| Código | Regla |
|---|---|
| BE05-DEC-012-R01 | La arquitectura del gestor deberá contemplar protección por capas frente a escenarios de compromiso del entorno de ejecución, incluidos aquellos con privilegios elevados. |
| BE05-DEC-012-R02 | Secure Boot se considerará una protección de la cadena de arranque y no una prueba suficiente de integridad de todos los archivos de GIAR-ORION durante la ejecución. |
| BE05-DEC-012-R03 | Se contemplará el uso de TPM 2.0 como capacidad de confianza de plataforma; su obligatoriedad y condiciones de uso quedan pendientes de definición técnica. |
| BE05-DEC-012-R04 | Se contemplará la verificación de integridad de los componentes protegidos mediante un manifiesto firmado. |
| BE05-DEC-012-R05 | La confianza en la verificación del manifiesto no deberá descansar exclusivamente en un verificador que pudiera estar comprometido dentro del mismo entorno de ejecución. |
| BE05-DEC-012-R06 | Se contemplará un medio o entorno externo de recuperación que no dependa obligatoriamente de Internet. |
| BE05-DEC-012-R07 | Los estados de confianza `CONFIABLE`, `NO VERIFICADO` y `COMPROMETIDO` deberán mantenerse conceptualmente diferenciados de los estados operativos y de disponibilidad. |
| BE05-DEC-012-R08 | Ninguna de las medidas definidas se presentará como garantía absoluta frente a un atacante con privilegios elevados. |
| BE05-DEC-012-R09 | El desarrollo técnico detallado se coordinará con DT-BE-06, evitando duplicaciones y contradicciones entre documentos. |

### 21.4 Cotejo de coherencia documental

| Fuente | Referencia | Resultado | Observación |
|---|---|---|---|
| DT-BE v2.1 | Arquitectura general, seguridad y recuperación del Backend | **COHERENTE** | La decisión añade principios de protección del gestor sin alterar la separación de procesos ni las responsabilidades ya aprobadas. |
| DT-BE-05 | Estados, supervisión y ciclo de vida | **COHERENTE CON LÍMITES** | Los estados de confianza se mantienen separados de los estados operativos y de disponibilidad. No se modifica el contrato de salud de ORION CORE/Broker. |
| DT-BE-06 | Seguridad de procesos, protección del entorno y recuperación | **COHERENTE; DESARROLLO COORDINADO** | DT-BE-06 conserva el desarrollo técnico detallado de los mecanismos, controles y procedimientos. Esta decisión no reemplaza ni duplica ese desarrollo. |
| SEG-DEC-012 | Separación de certificados por función y canal | **COHERENTE** | Se preserva la diferenciación de certificados TLS aprobada para las funciones y canales definidos. Esta decisión no asigna a dichos certificados funciones de firma de manifiestos. |
| SEG-DEC-013 | Identidad criptográfica de Backend y agentes | **COHERENTE CON LÍMITES** | Se preservan `instance_id`, `agent_id` y las identidades criptográficas vinculadas a ellos. Estas identidades de componentes no sustituyen las identidades de ejecución `execution_cycle_id` y `process_instance_id` definidas por BE05-DEC-010/011. TPM 2.0 no se considera por sí solo garantía de que el sistema operativo en ejecución no esté comprometido. |
| SEG-DEC-014 | Perfiles de uso KU/EKU | **COHERENTE** | La matriz de perfiles TLS define usos de certificados cliente/servidor. No establece una regla sobre el uso de certificados TLS para firmar manifiestos ni determina el mecanismo criptográfico de firma de manifiestos. |
| SEG-DEC-015 | Distribución de confianza de la CA | **COHERENTE CON LÍMITES** | Se preserva el modelo de distribución e incorporación de confianza de la CA. No se lo equipara con un modelo general de confianza de plataforma ni con la verificación de integridad del entorno de ejecución. |
| SEG-DEC-016 | Modelo integral del ciclo de vida y administración de certificados | **COHERENTE CON LÍMITES** | Se reconoce el modelo aprobado para el ciclo de vida de certificados. Sus aspectos técnicos pendientes no quedan resueltos por BE05-DEC-012; tampoco se deriva de esta decisión una regla sobre reutilización o separación de certificados TLS para firmar manifiestos. |
| BE05-DEC-006 y BE05-DEC-007 | Separación de detección, autoridad correctiva y coordinación del ciclo de vida | **COHERENTE** | La verificación de integridad o la detección de compromiso no concede por sí misma autoridad operativa para detener, reiniciar, adoptar o terminar procesos. |

**Conclusión del cotejo:** COMPATIBLE — SIN CONTRADICCIONES DOCUMENTALES DETECTADAS en el alcance revisado, una vez rectificadas las referencias de trazabilidad anteriores. La selección del mecanismo, algoritmo, certificado o material criptográfico que se utilizará para firmar manifiestos no queda determinada por SEG-DEC-012 a SEG-DEC-016 ni por BE05-DEC-012 y permanece pendiente de definición técnica coordinada con DT-BE-06. La decisión pertenece a BE-PEND-005 por su relación con la seguridad del gestor de arranque.

### 21.5 Límites y asuntos no resueltos

BE05-DEC-012 no define todavía:

- las condiciones en las que TPM 2.0 será obligatorio, opcional o sustituible;
- el modelo de custodia, protección, rotación y recuperación de la clave privada utilizada para firmar manifiestos;
- el mecanismo que permitirá verificar de forma confiable el manifiesto cuando el sistema operativo o el verificador local pudieran estar comprometidos;
- el formato, contenido, versionado, distribución y política de actualización del manifiesto;
- los criterios de evaluación y las transiciones entre `CONFIABLE`, `NO VERIFICADO` y `COMPROMETIDO`;
- el procedimiento operativo de recuperación externa y sus variantes específicas para Windows 11 y Ubuntu;
- los componentes exactos que deberán verificarse, la frecuencia de verificación y las respuestas ante discrepancias;
- los algoritmos, formatos criptográficos, almacenes de claves, APIs, herramientas o dispositivos concretos.

Estos aspectos deberán desarrollarse en coordinación con DT-BE-06 y con las decisiones de seguridad aplicables. Su inclusión como asuntos pendientes no implica que queden resueltos por esta decisión ni que se asignen unilateralmente a BE-PEND-005.

La decisión tampoco establece una política automática de detención, reinicio o recuperación del gestor ante una verificación fallida. La detección de un estado `COMPROMETIDO` o `NO VERIFICADO` no concede por sí misma autoridad correctiva, conforme a BE05-DEC-006 y BE05-DEC-007.

### 21.6 Aprobación

**BE05-DEC-012: APROBADA.** Se aprueba incorporar a la arquitectura del gestor de arranque los principios mínimos de protección por capas aquí establecidos, incluyendo Secure Boot, la consideración de TPM 2.0, la verificación de integridad mediante manifiesto firmado, un medio externo de recuperación sin dependencia obligatoria de Internet y la diferenciación de estados de confianza. Se acepta expresamente que estas medidas no constituyen protección absoluta frente a un atacante con privilegios elevados.

La aprobación es de diseño documental. No acredita implementación, integración ni pruebas; tampoco cierra los aspectos técnicos pendientes, cuyo desarrollo deberá coordinarse con DT-BE-06. DT-BE v2.1 permanece sin modificar.


---


## 21.7 BE05-DEC-013 — Supervisión nativa del gestor de arranque independiente

**Identificación y estado**

- **Código:** BE05-DEC-013.
- **Denominación recuperada:** “Supervisión nativa del gestor de arranque independiente”.
- **Fecha de aprobación recuperada:** 21/11/2026.
- **Estado:** APROBADA, según evidencia del historial conversacional recuperado; incorporada aquí mediante reconstrucción documental controlada.
- **Procedencia:** conversación previa del proyecto GIAR-ORION. En el registro recuperado consta la aprobación expresa del usuario el 21/11/2026 (marca temporal registrada: 10:18:25 UTC) y la respuesta de registro inmediatamente posterior (10:18:28 UTC).
- **Limitación de fuente:** no se dispone en el conjunto documental auditado de un archivo normativo original ni de una transcripción literal íntegra de la decisión. Por ello, el texto y las reglas siguientes son una reconstrucción de alcance basada en el registro conversacional; no deben citarse como reproducción literal.

**Alcance aprobado recuperado**

La supervisión externa del gestor de arranque independiente se realiza mediante los servicios nativos del sistema operativo. El gestor permanece como proceso independiente y persistente. Los servicios nativos supervisan al gestor, pero no reciben por ello autoridad para administrar directamente los procesos Backend y ORION. La recuperación o reinicio del gestor no permite presumir que los procesos Backend u ORION hayan finalizado.

**Reglas reconstruidas (R01–R05)**

| Regla | Formulación reconstruida a partir del alcance aprobado |
|---|---|
| BE05-DEC-013-R01 | El gestor de arranque es un componente independiente y persistente respecto de Backend y ORION. |
| BE05-DEC-013-R02 | El inicio del gestor se realiza mediante los servicios nativos del sistema operativo. |
| BE05-DEC-013-R03 | Los servicios nativos del sistema operativo supervisan el proceso del gestor de arranque. |
| BE05-DEC-013-R04 | La solución contempla Windows 11 y Ubuntu, utilizando los servicios nativos correspondientes a cada plataforma. |
| BE05-DEC-013-R05 | La supervisión o recuperación del gestor por parte del sistema operativo no concede al sistema operativo administración directa del ciclo de vida de Backend y ORION. |

**Límites y relación con BE05-DEC-014**

1. La supervisión nativa se aplica al gestor; no sustituye la supervisión de procesos Backend/ORION que corresponde al gestor.
2. El sistema operativo no asume la coordinación del ciclo de vida de Backend y ORION.
3. La recuperación del gestor no demuestra la finalización de Backend ni ORION; su identidad, ciclo y pertenencia deben verificarse conforme a BE05-DEC-009, DEC-010 y DEC-011 y al marco de recuperación posterior.
4. BE05-DEC-014 conserva su identidad, aprobación y diez reglas R01–R10. Su referencia a BE05-DEC-013 queda ahora trazada, sin fusionar ambas decisiones.
5. La reconstrucción no define servicios, unidades, comandos, APIs, parámetros, políticas de reinicio ni mecanismos específicos de Windows 11 o Ubuntu. Esos detalles permanecen en el desarrollo técnico responsable.

**Criterio de trazabilidad:** RESUELTO EN TRAZABILIDAD DOCUMENTAL MEDIANTE RECONSTRUCCIÓN HISTÓRICA CONTROLADA. La literalidad histórica continúa no acreditada por ausencia de fuente normativa original independiente.

## 22. BE05-DEC-014 — Responsabilidades y límites de autoridad del gestor de arranque

### 22.1 Identificación y estado

- **Código:** BE05-DEC-014
- **Fecha de aprobación:** 21/11/2026
- **Estado:** APROBADA
- **Ámbito:** Modelo arquitectónico de responsabilidades y límites de autoridad del gestor independiente.
- **Pendientes relacionados:** BE05-PEND-007, BE05-PEND-008, BE06-PEND-010 y los pendientes técnicos de supervisión, recuperación e integración por plataforma que correspondan.

### 22.2 Decisión aprobada

El gestor de arranque GIAR-ORION será el componente responsable de coordinar el ciclo de ejecución de Backend y ORION como procesos independientes.

Su responsabilidad comprenderá:

1. Coordinar el inicio de Backend y ORION conforme a la secuencia aprobada en BE05-DEC-004.
2. Supervisar el estado de ejecución de ambos procesos.
3. Mantener la relación entre la identidad de instalación, el ciclo de ejecución y las instancias concretas de proceso.
4. Clasificar los procesos según su pertenencia al ciclo vigente, a ciclos anteriores o cuando esta resulte indeterminada.
5. Coordinar las operaciones de ciclo de vida de Backend y ORION conforme a las políticas específicas aprobadas.
6. Mantener su independencia respecto de la lógica interna de Backend y ORION.
7. Permitir su supervisión externa mediante el mecanismo nativo del sistema operativo, conforme a BE05-DEC-013.

### 22.3 Reglas normativas aprobadas

| Código | Regla |
|---|---|
| BE05-DEC-014-R01 | El gestor será el coordinador central del ciclo de ejecución de Backend y ORION. |
| BE05-DEC-014-R02 | El gestor supervisará el estado de ejecución de los procesos Backend y ORION. |
| BE05-DEC-014-R03 | El gestor no determinará ni declarará la disponibilidad funcional de ORION. |
| BE05-DEC-014-R04 | Backend conservará la responsabilidad de determinar la disponibilidad funcional de ORION mediante su adaptador. |
| BE05-DEC-014-R05 | El gestor no incorporará ni ejecutará la lógica funcional interna de Backend u ORION. |
| BE05-DEC-014-R06 | El gestor coordinará las acciones de ciclo de vida de Backend y ORION, sin que la detección de anomalías autorice automáticamente su ejecución. |
| BE05-DEC-014-R07 | La supervisión externa del gestor corresponderá al mecanismo nativo del sistema operativo. |
| BE05-DEC-014-R08 | El mecanismo nativo del sistema operativo no asumirá directamente la coordinación del ciclo de vida de Backend y ORION. |
| BE05-DEC-014-R09 | La recuperación del gestor deberá preservar las reglas de identidad y pertenencia establecidas en BE05-DEC-009, BE05-DEC-010 y BE05-DEC-011. |
| BE05-DEC-014-R10 | La coordinación del ciclo de vida no modificará la responsabilidad de ORION sobre la coordinación multiagente. |

### 22.4 Delimitación de responsabilidades

| Operación | Responsable | Límite |
|---|---|---|
| Iniciar el gestor | Sistema operativo | Conforme a BE05-DEC-013. |
| Supervisar el gestor | Sistema operativo | No administra directamente Backend ni ORION. |
| Iniciar Backend | Gestor | Conforme a la política de inicio aprobada. |
| Iniciar ORION | Gestor | Respetando BE05-DEC-004. |
| Supervisar ejecución de Backend | Gestor | No determina su disponibilidad funcional interna. |
| Supervisar ejecución de ORION | Gestor | No determina su disponibilidad funcional. |
| Determinar disponibilidad funcional de ORION | Backend | Mediante adaptador. |
| Coordinar multiagente | ORION CORE | Conforme a ARC-002 y ARC-003. |
| Coordinar detención, reinicio y recuperación | Gestor | Sujeto a políticas específicas aprobadas. |

La responsabilidad de coordinar una operación no implica que estén definidos sus permisos, mecanismos de ejecución o condiciones de autorización. Estos aspectos requieren políticas específicas expresamente definidas y aprobadas.

### 22.5 Límites y asuntos no resueltos

BE05-DEC-014 no define:

- los procedimientos de apagado;
- las condiciones y políticas de reinicio;
- los reintentos y tiempos de espera;
- la recuperación automática del gestor;
- la adopción y reconexión de procesos existentes;
- la terminación de procesos huérfanos;
- los mecanismos concretos de Windows 11 y Ubuntu;
- el ciclo de vida individual de cada agente especializado;
- los permisos técnicos, mecanismos de autorización y condiciones de ejecución de cada acción;
- el comportamiento detallado del mecanismo nativo del sistema operativo ante la caída o el compromiso del gestor.

La decisión tampoco implica que el sistema operativo reiniciará automáticamente el gestor ante cualquier fallo. Esa política requiere definición específica.

La referencia a BE05-DEC-013 se conserva en sus términos aprobados. Su trazabilidad se recupera en §21.7 mediante reconstrucción histórica controlada; no se afirma disponer de una transcripción literal ni se amplía el alcance aprobado.

### 22.6 Cotejo de coherencia documental

| Fuente | Referencia | Resultado |
|---|---|---|
| DES-M01 | FE03-DEC-007 | **COHERENTE**. Se mantiene el gestor independiente y Backend no inicia ORION como módulo interno. |
| DES-M01 | FE03-DEC-008 | **COHERENTE**. No se modifica la separación entre conversación individual y coordinación multiagente. |
| DES-M20 | ARC-002 | **COHERENTE**. Se conserva ORION CORE como aplicación modular y su responsabilidad de coordinación. |
| DES-M20 | ARC-003 | **COHERENTE**. No se introduce un canal alternativo de coordinación entre agentes. |
| BE-PEND-005 | BE05-DEC-004 | **COHERENTE**. El gestor coordina el inicio respetando la secuencia aprobada Backend→ORION. |
| BE-PEND-005 | BE05-DEC-005 | **COHERENTE**. Se conserva la separación entre supervisión de procesos y disponibilidad funcional. |
| BE-PEND-005 | BE05-DEC-006 | **COHERENTE**. La detección de anomalías no concede autoridad correctiva automática. |
| BE-PEND-005 | BE05-DEC-007 | **COHERENTE**. Se mantiene la coordinación central de acciones de ciclo de vida desde el gestor. |
| BE-PEND-005 | BE05-DEC-009 a BE05-DEC-011 | **COHERENTE**. Se preservan identidad, clasificación y verificación de pertenencia de procesos. |
| BE-PEND-005 | BE05-DEC-012 | **COHERENTE**. No se alteran los principios de protección por capas ni se atribuyen nuevas facultades correctivas. |
| BE-PEND-005 | BE05-DEC-013 | **COHERENTE; trazabilidad recuperada mediante reconstrucción histórica controlada (§21.7)**. Se conserva la salvedad de que no se dispone de transcripción normativa literal independiente. |

**Conclusión del cotejo:** COMPATIBLE EN EL ALCANCE REVISADO. No se identifican contradicciones con las decisiones y arquitecturas citadas. La trazabilidad de BE05-DEC-013 se recupera en §21.7; permanece la salvedad de que no se dispone de transcripción normativa literal independiente.

### 22.7 Aprobación

**BE05-DEC-014: APROBADA.** El usuario aprobó expresamente las diez reglas normativas BE05-DEC-014-R01 a BE05-DEC-014-R10, junto con el modelo de responsabilidades y los límites de autoridad del gestor de arranque establecidos en esta sección.

La aprobación es de diseño documental. No acredita implementación, integración ni pruebas. Tampoco cierra las políticas operativas ni los mecanismos técnicos que se mantienen expresamente pendientes.



---

# 23. Consolidación de decisiones posteriores — BE05-DEC-015 a BE05-DEC-029

**Fecha de consolidación:** 21/11/2026.  
**Naturaleza:** integración de decisiones aprobadas en el desarrollo documental de BE-PEND-005.  
**Regla de autoridad:** la aprobación funcional/documental no acredita implementación, integración ejecutable ni pruebas. Los mecanismos técnicos expresamente diferidos permanecen pendientes.

## 23.1 Registro consolidado de decisiones

| Código | Título / alcance | Estado | Fecha |
|---|---|---|---|
| BE05-DEC-015 | Principio de apagado ordenado y finalización prioritaria de trabajos en curso. | APROBADA | 21/11/2026 |
| BE05-DEC-016 | Cierre de admisión de nuevos trabajos durante el apagado. | APROBADA | 21/11/2026 |
| BE05-DEC-017 | Secuencia de apagado ORION → Backend. | APROBADA | 21/11/2026 |
| BE05-DEC-018 | Confirmaciones explícitas de finalización y preparación para detenerse. | APROBADA | 21/11/2026 |
| BE05-DEC-019 | Tratamiento de falta de respuesta y errores durante el apagado. | APROBADA | 21/11/2026 |
| BE05-DEC-020 | Comportamiento ante vencimiento de plazos de espera durante el apagado. | APROBADA | 21/11/2026 |
| BE05-DEC-021 | Política funcional de reintentos durante el apagado coordinado. | APROBADA | 21/11/2026 |
| BE05-DEC-022 | Política de cancelación del apagado coordinado. | APROBADA | 21/11/2026 |
| BE05-DEC-023 | Declaración de apagado incompleto y recuperación posterior. | APROBADA | 21/11/2026 |
| BE05-DEC-024 | Identificación y tratamiento de procesos potencialmente huérfanos. | APROBADA | 21/11/2026 |
| BE05-DEC-025 | Política de adopción y reconexión de procesos existentes. | APROBADA | 21/11/2026 |
| BE05-DEC-026 | Inicio de un nuevo ciclo ante procesos residuales. | APROBADA | 21/11/2026 |
| BE05-DEC-027 | Marco de autorización para detención y terminación de procesos residuales. | APROBADA | 21/11/2026 |
| BE05-DEC-028 | Política integral de autorización y ejecución de terminaciones forzadas de procesos residuales. | APROBADA | 21/11/2026 |
| BE05-DEC-029 | Política de recuperación del gestor de arranque después de una caída o reinicio inesperado. | RESUELTA EN DISEÑO DOCUMENTAL — formulaciones recuperadas/reconstruidas, aprobadas y validadas; implementación, integración y pruebas fuera del alcance del cierre. | 21/11/2026 |

## 23.2 BE05-DEC-015 — Apagado ordenado

Se aprueba el principio de apagado ordenado: los trabajos en curso deben tener prioridad de finalización antes de detener los procesos. Esta decisión establece el principio funcional, pero no determina por sí sola la secuencia detallada, el cierre de admisión, el tratamiento de trabajos no finalizables, los tiempos, la cancelación ni la terminación forzada.

## 23.3 BE05-DEC-016 — Cierre de admisión

Una vez iniciado el procedimiento de apagado, Backend y ORION dejan de admitir nuevos trabajos. Los trabajos admitidos previamente pueden continuar hasta su finalización conforme a las políticas aplicables. La decisión no determina el protocolo de coordinación, el tratamiento de trabajos que no puedan finalizar, los plazos ni la terminación forzada.

## 23.4 BE05-DEC-017 — Secuencia ORION → Backend

El apagado coordinado respeta la secuencia ORION → Backend:

1. ORION dispone de la oportunidad de finalizar los trabajos en curso, especialmente la coordinación multiagente.
2. Una vez finalizados sus trabajos y confirmado que está preparado, el gestor coordina la detención de ORION.
3. Backend permanece operativo mientras ORION completa sus tareas y durante la detención de ORION.
4. Después de la finalización de los trabajos de Backend, el gestor coordina su detención.

La decisión no define protocolo, mensajes, confirmaciones técnicas, tiempos ni terminación forzada.

## 23.5 BE05-DEC-018 — Confirmaciones explícitas

ORION y Backend informan explícitamente al gestor cuando han finalizado los trabajos admitidos y están preparados para detenerse:

- ORION confirma el cierre de admisión, la finalización de las tareas multiagente y su preparación para detenerse.
- Backend confirma el cierre de admisión, la finalización de solicitudes/operaciones y su preparación para detenerse.
- El gestor solicita/recibe las confirmaciones y registra sus resultados.

La actividad o inactividad observada no sustituye una confirmación explícita. Protocolo, formato, tiempos y tratamiento de falta de respuesta permanecen sujetos a decisiones específicas.

## 23.6 BE05-DEC-019 — Falta de respuesta y errores

Se distinguen la finalización normal, la falta de respuesta y el error informado que impide completar el apagado.

| Regla | Contenido aprobado |
|---|---|
| R01 | Mantener espera controlada cuando existan trabajos pendientes. |
| R02 | Registrar la falta de respuesta de un componente. |
| R03 | Registrar y clasificar los errores informados que impidan el apagado. |
| R04 | Preservar la secuencia ORION → Backend. |
| R05 | Mantener separadas la detección de fallos y la autoridad para ejecutar acciones correctivas. |
| R06 | Tratar las condiciones excepcionales mediante políticas específicas aprobadas. |

Solo una confirmación explícita de finalización permite continuar el apagado normal. Falta de respuesta o error informado generan estados excepcionales; no autorizan terminación forzada ni alteración automática de la secuencia. Se emplean los estados procedimentales `WAITING`, `DEGRADED` y `FAILED`, que no son estados administrativos de DES-M16.

## 23.7 BE05-DEC-020 — Vencimiento de plazos de espera

El vencimiento de un plazo de espera es una condición excepcional, no una confirmación de finalización ni de detención satisfactoria. Se distinguen los plazos asociados a respuesta, finalización de trabajos y detención de procesos. La actividad observada no reinicia por sí sola los plazos. El vencimiento no autoriza automáticamente terminación forzada, reinicio ni otra acción correctiva; se conserva la secuencia ORION → Backend y la supervisión.

Permanecen pendientes los valores numéricos máximos, cantidad de reintentos, intervalos, cancelación, terminación forzada y recuperación.

## 23.8 BE05-DEC-021 — Reintentos durante el apagado

Se distinguen reintentos de comunicación, consulta de estado, finalización de trabajos y detención:

- Los reintentos de comunicación pueden realizarse mientras el procedimiento de apagado siga vigente.
- Se permiten nuevas consultas de estado.
- No deben duplicarse ni contradecirse solicitudes de finalización de trabajos.
- La detención solo puede reintentarse cuando existan evidencias suficientes y no se genere una operación duplicada o incompatible.
- Los reintentos no reinician ni extienden automáticamente los plazos.
- Se registran intentos y resultados.
- Los reintentos no amplían la autoridad del gestor.
- Se preserva la secuencia ORION → Backend.
- El agotamiento de reintentos genera una condición excepcional; no autoriza terminación forzada ni reinicio.

Cantidad máxima, intervalos, timeout por intento, criterios de agotamiento e identificadores/idempotencia quedan pendientes.

## 23.9 BE05-DEC-022 — Cancelación del apagado

La cancelación requiere una solicitud explícita; la solicitud no equivale a autorización. Antes de solicitar la detención de ORION puede evaluarse la cancelación. La cancelación requiere confirmaciones de Backend y ORION de que pueden retomar la operación normal. La reapertura de admisión requiere esas confirmaciones.

Una vez solicitada la detención de ORION, el apagado continúa. Si ORION ya está detenido, corresponde recuperación o un nuevo inicio, no cancelar el ciclo anterior. Se registran solicitudes, autorizaciones, condiciones y resultados. Un apagado incompleto no autoriza cancelación ni reanudación automática.

Permanecen pendientes la autoridad solicitante, el mecanismo de autorización, solicitudes concurrentes, reapertura técnica, tratamiento de trabajos y recuperación ante cancelación parcial o fallida.

## 23.10 BE05-DEC-023 — Apagado incompleto y recuperación posterior

Se declara apagado incompleto cuando no puede confirmarse la finalización ordenada de todos los procesos. Los resultados del procedimiento son:

- `APAGADO COMPLETADO`
- `APAGADO INCOMPLETO`
- `ESTADO INDETERMINADO`

El registro conserva el ciclo, componentes, confirmaciones, operaciones, errores/vencimientos y procesos cuya finalización no pudo confirmarse. La declaración no genera un nuevo ciclo automáticamente. Antes de recuperar se verifican identidad y pertenencia; la información indeterminada permanece como tal. Se distingue recuperar un ciclo incompleto de iniciar un ciclo nuevo. La recuperación no concede acciones correctivas implícitas. El gestor coordina la recuperación y esta queda asociada al ciclo correspondiente.

Permanecen pendientes el procedimiento de recuperación, adopción/reconexión, tratamiento de huérfanos, abandono de ciclo, inicio de nuevos ciclos, plazos/reintentos, caída o compromiso del gestor y mecanismos específicos del sistema operativo.

## 23.11 BE05-DEC-024 — Procesos potencialmente huérfanos

Los procesos se clasifican conforme a BE05-DEC-009. Un proceso es potencialmente huérfano cuando continúa ejecutándose, pertenece a un ciclo anterior y no mantiene una relación válida con el ciclo vigente. No se adopta ni termina automáticamente. Los casos indeterminados permanecen indeterminados. Se registran evidencias e historial. La detección no impide por sí sola la recuperación del gestor; identificar, clasificar y supervisar no concede autoridad. Adopción, reconexión, detención o terminación requieren política específica aprobada.

## 23.12 BE05-DEC-025 — Adopción y reconexión

La adopción/reconexión exige verificar identidad y pertenencia:

- Se permite reconexión administrativa de procesos verificados que ya pertenecen al ciclo vigente.
- Procesos de ciclos anteriores no se adoptan automáticamente.
- Procesos indeterminados no se adoptan ni reconectan administrativamente.
- La supervisión del proceso se mantiene separada de la disponibilidad funcional; Backend determina la disponibilidad de ORION.
- Deben evitarse instancias duplicadas.
- Recuperar no implica adoptar, iniciar un ciclo nuevo ni terminar procesos residuales.
- Se preservan `instance_id`, `execution_cycle_id` y `process_instance_id`.
- Se registran verificaciones y resultados.
- La reconexión no amplía la autoridad del gestor.

La reconexión administrativa restablece la supervisión de un proceso verificado del ciclo vigente. La adopción incorpora un proceso no vigente o cuya relación administrativa debe establecerse nuevamente y requiere política específica.

## 23.13 BE05-DEC-026 — Nuevo ciclo ante procesos residuales

Antes de iniciar un nuevo ciclo se verifica la existencia, identidad y pertenencia de procesos Backend/ORION anteriores. El ciclo anterior debe finalizar o su situación debe resolverse mediante política aprobada; el apagado incompleto no habilita un nuevo ciclo. No se inicia una instancia duplicada mientras la anterior siga ejecutándose y su situación no esté resuelta. Procesos anteriores conservan su clasificación. La posible identidad/pertenencia indeterminada de procesos que podrían ser Backend u ORION bloquea el nuevo ciclo hasta resolver la incertidumbre. El nuevo ciclo tiene su propio `execution_cycle_id`.

El inicio no implica adopción, reconexión, detención o terminación de residuales. El gestor habilita el inicio conforme a políticas aprobadas y registra verificaciones/evidencias. Se comunica cuando el inicio no está habilitado.

## 23.14 BE05-DEC-027 — Autorización para intervenir procesos residuales

La intervención requiere autorización explícita y política aprobada. Antes de intervenir se verifica identidad conforme a BE05-DEC-010/011 y pertenencia al ciclo. El PID aislado es insuficiente. Procesos de ciclos anteriores pueden evaluarse bajo política específica; procesos indeterminados no se detienen ni terminan automáticamente. Se separan autorización y ejecución. Los procesos del ciclo vigente quedan excluidos de la política de residuales.

Toda intervención se registra. Se prohíbe terminar indiscriminadamente por nombre, PID, ubicación ejecutable, usuario, antigüedad o falta de respuesta. La autorización para intervenir no implica adopción, reconexión ni inicio de ciclo. Se distingue detención ordenada de terminación forzada. BE05-DEC-027 no habilita automáticamente terminación forzada.

## 23.15 BE05-DEC-028 — Terminación forzada de procesos residuales

### 23.15.1 Modelo de autoridad

- La detección y verificación corresponden al gestor.
- La autorización corresponde a una autoridad independiente.
- La ejecución corresponde al gestor.
- En la primera versión operativa se requiere autorización humana explícita.
- Una automatización futura requiere política específica aprobada.
- Los privilegios del sistema operativo no equivalen a autoridad funcional.

### 23.15.2 Circunstancias excepcionales

La terminación forzada solo puede evaluarse ante circunstancias expresamente contempladas:

| Código | Circunstancia excepcional |
|---|---|
| E01 | El proceso no completa la detención ordenada. |
| E02 | Se agotaron plazos y reintentos aprobados. |
| E03 | La continuidad del proceso impide recuperar el sistema o iniciar un nuevo ciclo. |
| E04 | Existe un riesgo identificado y respaldado por evidencias disponibles para la seguridad o integridad del entorno. |

Estas circunstancias no constituyen por sí mismas autorización. No se utiliza terminación forzada para acelerar el apagado, resolver demoras ordinarias ni evitar la detención ordenada.

### 23.15.3 Reglas normativas aprobadas R01–R30

| Código | Regla |
|---|---|
| R01 | La detección de una anomalía o de un proceso residual no concede autoridad para terminarlo forzosamente. |
| R02 | El gestor no puede autorizarse a sí mismo. |
| R03 | La primera versión operativa requiere autorización humana explícita. |
| R04 | La autoridad humana debe ser independiente del gestor. |
| R05 | El gestor ejecuta únicamente intervenciones con autorización válida y correspondiente a la operación solicitada. |
| R06 | La autorización automática futura requiere una política específica definida y aprobada. |
| R07 | Los privilegios administrativos del sistema operativo no otorgan autoridad funcional. |
| R08 | La terminación forzada solo puede evaluarse ante circunstancias excepcionales expresamente contempladas. |
| R09 | La circunstancia excepcional no constituye autorización por sí misma. |
| R10 | Cada circunstancia se somete a verificaciones y autorización. |
| R11 | No se utiliza para acelerar el apagado, resolver demoras ordinarias ni evitar la detención ordenada. |
| R12 | Toda solicitud debe estar precedida por verificación de identidad del proceso. |
| R13 | La identidad contempla conjuntamente `instance_id`, `execution_cycle_id` y `process_instance_id`. |
| R14 | La pertenencia a un ciclo anterior debe sustentarse en evidencias suficientes y verificables. |
| R15 | Debe comprobarse que el proceso no mantiene una relación válida con el ciclo vigente. |
| R16 | Antes de solicitar autorización se verifican las circunstancias, condiciones operativas e intentos previos aplicables. |
| R17 | No se solicita autorización con evidencias insuficientes o contradictorias sobre identidad/pertenencia. |
| R18 | Los procesos verificados del ciclo vigente quedan excluidos de las intervenciones bajo esta política. |
| R19 | La identidad o pertenencia indeterminada impide autorizar la terminación. |
| R20 | Las evidencias contradictorias obligan a suspender la intervención hasta resolver la incertidumbre. |
| R21 | La pérdida temporal de supervisión no convierte un proceso vigente en residual. |
| R22 | La recuperación del gestor no modifica automáticamente identidad ni pertenencia. |
| R23 | PID, nombre de proceso, ubicación ejecutable o indicador aislado no constituyen evidencia suficiente. |
| R24 | Toda solicitud genera un registro de auditoría. |
| R25 | El registro conserva identidad de instalación, ciclo y proceso. |
| R26 | El registro incluye evidencias de identificación y pertenencia. |
| R27 | El registro incluye circunstancia excepcional y verificaciones previas. |
| R28 | El registro identifica autorización, resultado y autoridad humana. |
| R29 | El registro identifica operación autorizada, ejecución y resultado. |
| R30 | Se registran solicitudes rechazadas, intervenciones no ejecutadas y verificaciones no completadas. |

Permanecen pendientes la identidad/rol concreto de la autoridad, autenticación y protección de autorizaciones, protección frente a entorno comprometido, mecanismo técnico de terminación, verificación posterior, formato/protección/retención de auditoría, privilegios y mecanismos Windows 11/Ubuntu.

## 23.16 BE05-DEC-029 — Recuperación del gestor después de caída o reinicio inesperado

**Estado:** RESUELTA EN DISEÑO DOCUMENTAL. Las formulaciones reconstruidas P01–P07 y A01–A06 fueron aprobadas expresamente el 23/11/2026; los bloques reconstruidos C–E y ESC-E01–ESC-E08 fueron sometidos a validación de consistencia documental. No se atribuye literalidad histórica a las reconstrucciones. Implementación, integración y pruebas permanecen fuera de este cierre.  
**Fecha de aprobación de los bloques y reglas:** 21/11/2026.

### 23.16.1 Principios de información persistida P01–P15

P01–P07 fueron aprobados como marco inicial de persistencia y reconstrucción. Sus formulaciones normativas individuales se incorporan a continuación como **reconstrucción documental controlada**, aprobada expresamente el 23/11/2026. No se presentan como transcripciones literales ni se atribuye a la fuente histórica una correspondencia individual de códigos y subtemas que no pudo verificarse. La asignación que sigue constituye la formulación normativa aprobada para esta consolidación.

| Código | Ámbito de reconstrucción | Principio aprobado |
|---|---|---|
| P01 | Identidad y ciclo | La información persistida deberá permitir identificar la instalación y distinguir los ciclos de ejecución mediante identificadores propios, conservando las relaciones entre ellos cuando puedan verificarse confiablemente. |
| P02 | Etapas | El gestor deberá conservar información suficiente para reconstruir las etapas y transiciones relevantes de cada ciclo de ejecución, sin presumir que una etapa fue completada cuando no exista evidencia verificable. |
| P03 | Reconciliaciones | Las operaciones de reconciliación deberán registrar las evidencias consideradas, las relaciones examinadas y los resultados obtenidos, preservando las contradicciones y evitando establecer precedencias automáticas entre fuentes. |
| P04 | Procesos | La información persistida deberá permitir identificar los procesos asociados a cada ciclo mediante identidades de proceso y evidencias de pertenencia verificables. El PID del sistema operativo no será considerado por sí solo una identidad permanente ni evidencia suficiente de pertenencia. |
| P05 | Operaciones | Las operaciones del gestor deberán conservar información que permita reconstruir su identificación, alcance, estado de ejecución y resultado, diferenciando las operaciones solicitadas, iniciadas, completadas, fallidas o cuyo resultado permanezca indeterminado. |
| P06 | Confirmaciones | Las confirmaciones relevantes para el ciclo de vida deberán persistirse de forma explícita, identificando el componente que las emite, la condición que confirman y el contexto al que corresponden. La ausencia de una confirmación no podrá interpretarse como confirmación positiva. |
| P07 | Auditoría | El gestor deberá conservar información suficiente para reconstruir y auditar los acontecimientos relevantes de cada ciclo, incluyendo las identidades involucradas, las operaciones realizadas, las evidencias disponibles y sus resultados, sin eliminar la trazabilidad de antecedentes contradictorios o incompletos. |

**Estado documental P01–P07:** APROBADOS — RECONSTRUCCIÓN DOCUMENTAL VALIDADA Y CERRADA. La aprobación recae sobre las formulaciones incorporadas en esta versión; no certifica que sean literalmente idénticas a las formulaciones históricas no recuperadas.

P08–P15, aprobados el 21/11/2026:

| Código | Principio aprobado |
|---|---|
| P08 | Toda información persistida utilizada durante la recuperación deberá someterse a verificaciones de integridad, consistencia, identidad y pertenencia, según corresponda. |
| P09 | La información dañada o incompleta no podrá considerarse válida en los aspectos cuya confiabilidad no pueda verificarse. |
| P10 | Las contradicciones entre registros deberán conservarse y resolverse mediante evidencias suficientes, sin establecer precedencias automáticas. |
| P11 | La información cuya integridad no pueda verificarse deberá tratarse como `NO VERIFICADO`, sin presumir automáticamente un compromiso del entorno. |
| P12 | La información perteneciente a ciclos anteriores deberá conservarse como histórica y no utilizarse como evidencia del estado operativo del ciclo vigente. |
| P13 | Las operaciones cuyo resultado no pueda reconstruirse confiablemente deberán permanecer como `RESULTADO INDETERMINADO` y no podrán repetirse automáticamente. |
| P14 | Las evidencias originales, incluidos los registros dañados, incompletos o contradictorios, deberán conservarse para permitir su análisis y auditoría. |
| P15 | Ninguna anomalía de integridad, consistencia o confianza concederá por sí misma autoridad al gestor para adoptar, reconectar, detener, reiniciar o terminar procesos. |

Los principios P08–P15 complementan P01–P07 y no los reemplazan ni modifican. La aprobación es funcional/documental; no define algoritmos, criptografía, formatos, TPM obligatorio, procedimientos técnicos de recuperación, retención ni implementación por plataforma.

### 23.16.2 Bloques A–E aprobados

Los cinco bloques funcionales de BE05-DEC-029 fueron aprobados el 21/11/2026. Se preserva el alcance y la identificación local de sus reglas. Para el Bloque A se conservaron las seis denominaciones originales recuperadas y se incorporaron las formulaciones normativas reconstruidas A01–A06, aprobadas expresamente el 23/11/2026; el bloque queda cerrado documentalmente como reconstrucción controlada, sin atribuir literalidad histórica. Para el Bloque B se recuperaron e incorporaron individualmente las formulaciones B01–B11; su correspondencia, numeración y coherencia fueron verificadas y el bloque se declara cerrado documentalmente en ese alcance. La recuperación e incorporación de B01–B11 no se presenta como transcripción literal palabra por palabra de una fuente distinta del registro recuperado. Para los bloques C–E, las formulaciones normativas individuales están incorporadas en §23.16.4 como reconstrucción documental consolidada a partir de los alcances funcionales aprobados y las precisiones posteriores; su consistencia documental fue validada en esta versión, sin atribuir literalidad histórica. Esta tabla es un índice de trazabilidad y no sustituye las fuentes normativas originales.

| Bloque | Alcance aprobado | Reglas | Estado |
|---|---|---|---|
| A | Criterios para restablecer confianza del gestor recuperado. Denominaciones originales recuperadas: A01 «Verificación independiente de integridad»; A02 «Procedencia confiable»; A03 «Confiabilidad del mecanismo de verificación»; A04 «Evaluación de evidencias de compromiso»; A05 «Clasificación independiente de la identidad histórica»; A06 «Declaración de confianza». `CONFIABLE` se refiere al componente recuperado y no acredita registros históricos, ciclos, procesos ni habilitación operativa. Las denominaciones están recuperadas y las formulaciones reconstruidas fueron aprobadas y cerradas documentalmente en v2.4. | A01–A06 | APROBADO — RECONSTRUCCIÓN DOCUMENTAL VALIDADA Y CERRADA |
| B | Separación entre autorización, ejecución y verificación de recuperación; resultados diferenciados; la autorización no habilita automáticamente iniciar o supervisar Backend/ORION. | B01–B11 | APROBADO — CERRADO DOCUMENTALMENTE |
| C | Tratamiento de identidad histórica y persistente: conservación de identidad verificable, mantenimiento de indeterminación, prohibición de reconstrucción por inferencia, preservación de antecedentes y separación entre identidad y confianza. Formulaciones individuales incorporadas como reconstrucción documental consolidada. | BC-C01–BC-C08 | APROBADO FUNCIONALMENTE — RECONSTRUCCIÓN DOCUMENTAL VALIDADA Y CERRADA |
| D | Establecimiento excepcional de nueva identidad, sujeto a autorización independiente, evaluación previa, identificador propio, asociación verificable, registro de ruptura histórica y preservación de antecedentes. Formulaciones individuales incorporadas como reconstrucción documental consolidada. | D01–D10 | APROBADO FUNCIONALMENTE — RECONSTRUCCIÓN DOCUMENTAL VALIDADA Y CERRADA |
| E | Integración independiente de confianza, identidad, autorización, ejecución, verificación y habilitación operativa. Se incorporan las doce reglas con codificación H06 `E-R01`–`E-R12` y la matriz de ocho escenarios como reconstrucción documental consolidada. | E-R01–E-R12; ESC-E01–ESC-E08 | APROBADO FUNCIONALMENTE — RECONSTRUCCIÓN DOCUMENTAL VALIDADA Y CERRADA |

**Bloque A — Criterios para restablecer la confianza del gestor recuperado**

Las denominaciones siguientes se conservan exactamente como fueron recuperadas. Las formulaciones normativas son reconstrucciones documentales controladas, aprobadas expresamente el 23/11/2026. No se presentan como transcripciones literales de la fuente histórica.

| Código | Denominación original recuperada | Formulación normativa reconstruida y aprobada |
|---|---|---|
| A01 | Verificación independiente de integridad | La integridad del gestor recuperado deberá verificarse mediante un mecanismo independiente del propio gestor. La verificación deberá abarcar los componentes comprendidos en el alcance de recuperación y producir evidencias que puedan evaluarse sin depender exclusivamente de declaraciones o resultados generados por el gestor examinado. |
| A02 | Procedencia confiable | Los componentes y elementos utilizados para recuperar el gestor deberán contar con procedencia verificable y sustentada en fuentes consideradas confiables e independientes del entorno cuya integridad se está evaluando. La procedencia no podrá darse por acreditada únicamente por información proporcionada por el gestor recuperado. |
| A03 | Confiabilidad del mecanismo de verificación | La confiabilidad del mecanismo utilizado para verificar la integridad deberá evaluarse independientemente del gestor recuperado. Sus resultados no podrán considerarse suficientes cuando no existan evidencias que permitan establecer la confiabilidad del propio mecanismo de verificación. |
| A04 | Evaluación de evidencias de compromiso | Las evidencias obtenidas durante la recuperación deberán evaluarse para determinar si existen indicios suficientes de alteración o compromiso del gestor o del entorno comprendido en el análisis. La falta de evidencias suficientes para establecer confianza deberá conducir a `NO VERIFICADO`; la clasificación `COMPROMETIDO` requerirá evidencias suficientes conforme a los criterios aprobados. |
| A05 | Clasificación independiente de la identidad histórica | La clasificación de confianza del gestor recuperado deberá mantenerse independiente de la determinación de la identidad histórica de la instalación, de sus ciclos de ejecución y de los procesos asociados. La condición `CONFIABLE` del gestor no permitirá presumir que las identidades, relaciones o registros históricos también son confiables. |
| A06 | Declaración de confianza | La declaración formal de confianza del gestor recuperado deberá sustentarse en verificaciones independientes y evidencias suficientes, y ser emitida por la autoridad competente conforme al marco aprobado. La declaración deberá identificar el gestor evaluado, el alcance de la evaluación, las evidencias consideradas y la autoridad que la emite. La declaración de `CONFIABLE` no concederá por sí misma habilitación operativa ni autoridad para adoptar, reconectar, detener, reiniciar o terminar procesos. |

**Estado documental A01–A06:** APROBADOS — RECONSTRUCCIÓN DOCUMENTAL VALIDADA Y CERRADA. Se conserva la distinción entre denominaciones históricas recuperadas y cuerpos normativos reconstruidos y aprobados.

### 23.16.3 Grupos G01–G07 aprobados

**G01 — Criterios para determinar que el gestor no es confiable**

| Código | Regla aprobada |
|---|---|
| G01-R01 | La ausencia de respuesta o caída del gestor no demuestra por sí sola compromiso. |
| G01-R02 | La imposibilidad de verificar integridad conduce a `NO VERIFICADO`. |
| G01-R03 | Evidencias suficientes de alteración o compromiso permiten clasificar `COMPROMETIDO`. |
| G01-R04 | El gestor no puede determinar ni modificar su condición de confianza como única fuente de verificación. |
| G01-R05 | La clasificación de confianza es independiente del estado de ejecución. |
| G01-R06 | Ninguna situación autoriza automáticamente detención, terminación, adopción o reinicio de Backend, ORION o agentes especializados. |

**G02 — Autoridad para declarar pérdida de confianza**

| Código | Regla aprobada |
|---|---|
| G02-R01 | La declaración es independiente del gestor. |
| G02-R02 | El mecanismo independiente detecta anomalías, recopila evidencias y evalúa integridad/confianza. |
| G02-R03 | En la primera versión operativa, la declaración formal `NO VERIFICADO` o `COMPROMETIDO` requiere intervención humana independiente. |
| G02-R04 | El mecanismo no puede concederse a sí mismo autoridad para autorizar intervenciones sobre procesos. |
| G02-R05 | La declaración identifica gestor afectado, evidencias, condición de confianza y autoridad. |
| G02-R06 | La declaración no autoriza por sí misma detención, terminación, adopción, reconexión o reinicio de Backend, ORION o agentes. |
| G02-R07 | La declaración automática futura requiere política específica aprobada. |
| G02-R08 | La declaración formal de pérdida de confianza no autoriza por sí misma la recuperación del gestor. |

**G03 — Componentes que pueden continuar funcionando**

| Código | Regla aprobada |
|---|---|
| G03-R01 | La pérdida de confianza del gestor no detiene automáticamente toda la plataforma. |
| G03-R02 | El sistema operativo y sus servicios nativos pueden continuar si conservan condiciones de confianza suficientes. |
| G03-R03 | Backend no sustituye al gestor ni asume el ciclo de vida. |
| G03-R04 | ORION no sustituye al gestor ni asume el ciclo de vida. |
| G03-R05 | Backend, ORION y agentes se evalúan según su propio estado de ejecución, integridad y disponibilidad. |
| G03-R06 | La continuidad de procesos existentes no autoriza inicio de nuevos procesos ni nuevos ciclos. |
| G03-R07 | La suspensión se limita a operaciones dependientes de la confianza afectada cuando ese alcance puede determinarse confiablemente. |
| G03-R08 | Ningún componente asume automáticamente facultades del gestor durante su indisponibilidad o pérdida de confianza. |

**G04 — Independencia del mecanismo de verificación**

| Código | Regla aprobada |
|---|---|
| G04-R01 | La integridad del gestor se verifica mediante un mecanismo independiente. |
| G04-R02 | El gestor no puede modificar, sustituir ni controlar unilateralmente elementos de verificación. |
| G04-R03 | La confianza del verificador no depende exclusivamente de archivos, registros o resultados generados/controlados por el gestor. |
| G04-R04 | El verificador puede evaluar sin depender de que el gestor esté operativo. |
| G04-R05 | Si no puede verificarse la confiabilidad del mecanismo independiente, sus resultados no bastan para declarar confiable al gestor. |
| G04-R06 | El verificador preserva evidencias para evaluación independiente. |
| G04-R07 | La verificación no concede autoridad para detener, terminar, adoptar, reconectar o reiniciar procesos. |

**G05 — Autoridad y límites del mecanismo externo de recuperación**

| Código | Regla aprobada |
|---|---|
| G05-R01 | El mecanismo externo verifica las condiciones necesarias para recuperar el gestor. |
| G05-R02 | Recopila y preserva evidencias sobre el estado de confianza. |
| G05-R03 | Puede impedir que un gestor no confiable continúe ejecutando operaciones que requieran confianza. |
| G05-R04 | Puede verificar componentes necesarios para recuperar el gestor mediante fuentes confiables e independientes. |
| G05-R05 | La recuperación del gestor requiere autorización explícita de la autoridad correspondiente. |
| G05-R06 | El mecanismo externo no asume las responsabilidades ordinarias de supervisión y coordinación del gestor. |
| G05-R07 | No puede iniciar, detener, adoptar, reconectar ni terminar Backend, ORION o agentes por el solo hecho de recuperar el gestor. |
| G05-R08 | Toda intervención registra evidencias, autorización, operaciones y resultados. |
| G05-R09 | El gestor recuperado se somete nuevamente a verificaciones de integridad y confianza antes de retomar responsabilidades. |
| G05-R10 | El mecanismo externo puede aplicar medidas preventivas para impedir operaciones que requieran condiciones de confianza no acreditadas. |
| G05-R11 | Las medidas preventivas no constituyen por sí mismas declaración formal de `COMPROMETIDO`. |
| G05-R12 | Las medidas preventivas no otorgan autoridad automática para detener o terminar el proceso del gestor. |
| G05-R13 | Las medidas preventivas se registran con causa, alcance, evidencias y resultado. |
| G05-R14 | Las medidas preventivas no modifican identidades ni pertenencia de procesos existentes. |
| G05-R15 | La recuperación requiere autorización explícita e independiente de la declaración de pérdida de confianza. |
| G05-R16 | La autorización identifica gestor afectado, condiciones justificantes y alcance autorizado. |
| G05-R17 | El mecanismo externo ejecuta únicamente operaciones comprendidas en la autorización. |
| G05-R18 | La autorización de recuperación no habilita automáticamente inicio, reinicio, detención, adopción o reconexión de Backend, ORION o agentes. |
| G05-R19 | Declaración, autorización, operaciones ejecutadas y resultados conservan registros diferenciados y trazables. |

**G06 — Preservación de identidades y ciclos anteriores**

| Código | Regla aprobada |
|---|---|
| G06-R01 | La recuperación no modifica la identidad de instalación (`instance_id`). |
| G06-R02 | No modifica ni reutiliza automáticamente identificadores de ciclos anteriores (`execution_cycle_id`). |
| G06-R03 | Los procesos existentes conservan `process_instance_id` cuando pueda verificarse confiablemente. |
| G06-R04 | La recuperación reconstruye relaciones instalación/ciclos/procesos mediante evidencias verificables. |
| G06-R05 | La pérdida de información de un ciclo anterior no autoriza reconstruir identidad por inferencia. |
| G06-R06 | La identidad o pertenencia no verificable permanece indeterminada. |
| G06-R07 | La recuperación no implica adopción, reconexión o terminación automática. |
| G06-R08 | Un nuevo ciclo requiere cumplir BE05-DEC-026. |
| G06-R09 | Identidades, evidencias y relaciones reconstruidas conservan trazabilidad y auditoría. |

**G07 — Identidad del gestor y sus ejecuciones**

| Código | Regla aprobada |
|---|---|
| G07-R01 | Cada instalación GIAR-ORION tiene una identidad persistente del gestor. |
| G07-R02 | `boot_manager_instance_id` se conserva durante recuperaciones y reinicios cuando su integridad sea verificable. |
| G07-R03 | Cada nueva ejecución del gestor tiene un `boot_manager_execution_id` nuevo. |
| G07-R04 | Cada proceso concreto del gestor tiene un `boot_manager_process_instance_id`. |
| G07-R05 | El PID del sistema operativo no es identidad permanente ni suficiente. |
| G07-R06 | La recuperación conserva la identidad de instalación y registra nuevas ejecuciones sin sobrescribir la historia. |
| G07-R07 | La identidad o pertenencia no verificable permanece indeterminada. |
| G07-R08 | La identidad del gestor y sus ejecuciones se diferencia de `instance_id`, `execution_cycle_id` y `process_instance_id`. |
| G07-R09 | Toda creación, recuperación, reinicio o finalización de ejecución del gestor se registra y vincula con su identidad. |
| G07-R10 | Cada `boot_manager_instance_id` se asocia con el `instance_id` de la instalación GIAR-ORION en la que opera. |
| G07-R11 | `boot_manager_instance_id` y `instance_id` son identidades diferentes y no se sustituyen ni usan indistintamente. |
| G07-R12 | Los registros de ejecución conservan la relación entre `instance_id`, `boot_manager_instance_id` y `boot_manager_execution_id`. |
| G07-R13 | La relación entre una ejecución del gestor y los `execution_cycle_id` que supervisa se establece mediante evidencias verificables, sin presumir equivalencias ni relaciones automáticas. |
| G07-R14 | `boot_manager_process_instance_id` se mantiene diferenciado de `process_instance_id`, utilizado para Backend y ORION. |
| G07-R15 | Si no puede verificarse la asociación entre la identidad del gestor y la instalación, la relación permanece indeterminada y no se reconstruye por inferencia. |

### 23.16.4 Bloques A–E: formulaciones normativas recuperadas y reconstruidas

Se registran los bloques funcionales aprobados, diferenciando las formulaciones recuperadas de las reconstruidas. A01–A06 conservan sus denominaciones originales recuperadas y sus cuerpos normativos reconstruidos y aprobados el 23/11/2026. B01–B11 se mantienen como formulaciones recuperadas e incorporadas, con cierre documental previo. BC-C01–BC-C08, D01–D10, E-R01–E-R12 y ESC-E01–ESC-E08 se mantienen como reconstrucciones documentales consolidadas a partir de los alcances funcionales aprobados y de las precisiones posteriores aprobadas. La validación de esta versión comprueba su correspondencia con dichos alcances, coherencia interna, identificadores, límites de autoridad y referencias cruzadas. Ninguna reconstrucción se presenta como transcripción literal de los registros originales.

- **Bloque A (A01–A06):** denominaciones originales recuperadas y registradas exactamente: A01 «Verificación independiente de integridad»; A02 «Procedencia confiable»; A03 «Confiabilidad del mecanismo de verificación»; A04 «Evaluación de evidencias de compromiso»; A05 «Clasificación independiente de la identidad histórica»; A06 «Declaración de confianza». Los cuerpos normativos se incorporan como reconstrucción documental controlada y aprobada el 23/11/2026. El bloque queda cerrado documentalmente en ese alcance, sin atribución de literalidad histórica. `CONFIABLE` se limita al componente recuperado y no implica confianza de registros históricos, ciclos, procesos, Backend/ORION ni habilitación operativa.

- **Bloque B (B01–B11):** las once formulaciones recuperadas se incorporan individualmente:
  - **B01:** Ninguna operación de recuperación podrá ejecutarse sin autorización válida.
  - **B02:** La autorización deberá limitarse expresamente a las operaciones que comprende.
  - **B03:** La autorización no implica que la recuperación haya sido ejecutada ni que su resultado sea satisfactorio.
  - **B04:** El resultado de la ejecución deberá registrarse independientemente de la autorización.
  - **B05:** Una ejecución incompleta o fallida no habilita automáticamente nuevos intentos de recuperación.
  - **B06:** Cuando el resultado sea indeterminado, no podrán presumirse operaciones completadas ni repetirse automáticamente operaciones cuyo resultado anterior no pueda establecerse.
  - **B07:** La verificación deberá realizarse independientemente de la ejecución de la recuperación.
  - **B08:** La verificación deberá evaluar las condiciones necesarias para determinar la integridad y confiabilidad del gestor recuperado.
  - **B09:** La imposibilidad de verificar no implica automáticamente que el gestor esté comprometido.
  - **B10:** Las evidencias contradictorias deberán conservarse y analizarse sin establecer precedencias automáticas.
  - **B11:** La ejecución completada no demuestra por sí sola que la recuperación haya sido satisfactoria.

  El Bloque B está aprobado y **CERRADO DOCUMENTALMENTE** en el alcance de estas once formulaciones recuperadas. La autorización, la ejecución y la verificación se mantienen como dimensiones independientes. La autorización de una operación de recuperación no habilita automáticamente iniciar, reiniciar o supervisar Backend u ORION. Este cierre no acredita implementación, integración ni pruebas.

#### Bloque C — Conservación y determinación de identidad histórica

**Alcance:** BC-C01–BC-C08. Las siguientes formulaciones desarrollan normativamente el alcance funcional aprobado. Son reconstrucciones documentales consolidadas, no transcripciones literales recuperadas del registro original. Su consistencia fue validada en v2.4 contra el alcance funcional aprobado y las precisiones posteriores; no se certifica literalidad histórica.

**Nota de trazabilidad de identificadores:** para eliminar la colisión contextual, se aplica la convención aprobada el 21/11/2026: `BC-C01`–`BC-C08` identifica las reglas del Bloque C y `SUSP-C01`–`SUSP-C06` identifica las condiciones de suspensión. Los códigos locales originales C01–C08 y C01–C06 se conservan como identificadores dentro de sus respectivos conjuntos; los calificadores se utilizan en títulos, matrices y referencias cruzadas. Esta convención no renumera reglas ni modifica su contenido o aprobación. Las reglas de comportamiento durante suspensión conservan `SUSP-R01`–`SUSP-R05`.

| Código | Regla consolidada |
|---|---|
| BC-C01 | La identidad histórica de la instalación deberá conservarse cuando existan evidencias suficientes que permitan verificarla. |
| BC-C02 | Cuando no sea posible verificar la identidad histórica, esta deberá permanecer como `INDETERMINADA`. No podrá declararse continuidad por ausencia de evidencias en contrario. |
| BC-C03 | La identidad histórica no podrá reconstruirse exclusivamente mediante inferencias basadas en nombres de directorios, rutas, archivos presentes, fechas, identificadores locales o características del entorno. |
| BC-C04 | Los registros históricos y las evidencias de ciclos anteriores deberán conservarse, incluso cuando no sea posible establecer su relación con la instalación o el ciclo vigente. |
| BC-C05 | La identidad de instalación, la identidad del gestor, la identidad de ejecución y la identidad de los procesos deberán mantenerse como dimensiones diferenciadas. La verificación de una no demuestra automáticamente las restantes. |
| BC-C06 | La suspensión se limita a las operaciones que requieren establecer una identidad histórica no verificada. No se extiende a operaciones independientes cuyos requisitos puedan verificarse por separado. |
| BC-C07 | Las identidades de instalación y de procesos deberán protegerse contra sustituciones, reutilizaciones o asociaciones no verificadas. La coincidencia de identificadores no constituye por sí sola prueba de identidad o pertenencia. |
| BC-C08 | La recuperación del software del gestor no implica continuidad histórica de la instalación, del gestor, de sus ejecuciones ni de los procesos supervisados. La continuidad deberá establecerse independientemente mediante evidencias verificables. |

#### Bloque D — Establecimiento excepcional de una nueva identidad

**Alcance:** D01–D10. Las siguientes formulaciones desarrollan normativamente el alcance funcional aprobado. Son reconstrucciones documentales consolidadas, no transcripciones literales recuperadas del registro original. Su consistencia fue validada en v2.4 contra el alcance funcional aprobado y las precisiones posteriores; no se certifica literalidad histórica.

| Código | Regla consolidada |
|---|---|
| D01 | El establecimiento de una nueva identidad de instalación constituye una operación excepcional y diferenciada de la recuperación ordinaria de la identidad histórica. |
| D02 | La creación de una nueva identidad requiere autorización explícita e independiente. La imposibilidad de verificar la identidad anterior no constituye por sí misma autorización para crear otra. |
| D03 | Antes de establecer una nueva identidad deberán evaluarse las evidencias disponibles, la identidad anterior, la información persistida y las posibles relaciones con ciclos y procesos existentes. |
| D04 | La nueva identidad deberá generarse mediante un identificador propio, diferente de los identificadores históricos cuya continuidad no pudo verificarse. Antes de considerarla establecida, deberán comprobarse posibles colisiones o reutilizaciones respecto de identidades conocidas y antecedentes persistidos. Si esa comprobación no puede realizarse de manera confiable, la nueva identidad no se considerará establecida. |
| D05 | La nueva identidad deberá asociarse de manera verificable a la instalación del gestor para la cual fue creada, conservando la trazabilidad de esa asociación. Esta asociación no establece automáticamente la identidad ni la pertenencia de instancias de ejecución, ciclos o procesos anteriores. |
| D06 | El establecimiento de una nueva identidad deberá registrar explícitamente la ruptura de continuidad histórica respecto de la identidad anterior no recuperada o no verificable. |
| D07 | Los registros, identificadores y evidencias anteriores deberán conservarse como antecedentes históricos. La creación de una nueva identidad no autoriza su eliminación ni su modificación retroactiva. |
| D08 | La nueva identidad de instalación no podrá utilizarse para atribuir automáticamente pertenencia a ciclos, ejecuciones o procesos anteriores. |
| D09 | La creación y utilización de una nueva identidad deberán mantener trazabilidad entre la identidad anterior, las evidencias disponibles, la autorización, la nueva identidad y la operación que la estableció. |
| D10 | El establecimiento de una nueva identidad no habilita automáticamente el inicio, reinicio, adopción, reconexión, supervisión funcional ni detención de Backend u ORION. Cada operación deberá cumplir sus condiciones y autorizaciones correspondientes. |

#### Bloque E — Integración de confianza, identidad y habilitación operativa

**Alcance:** E-R01–E-R12, conforme a la corrección H06. Las siguientes formulaciones desarrollan normativamente el alcance funcional aprobado. Son reconstrucciones documentales consolidadas, no transcripciones literales recuperadas del registro original. Su consistencia fue validada en v2.4 contra el alcance funcional aprobado y las precisiones posteriores; no se certifica literalidad histórica.

| Código | Regla consolidada |
|---|---|
| E-R01 | La confianza, la identidad histórica, la autorización, la ejecución, la verificación y la habilitación operativa deberán evaluarse como dimensiones independientes. El resultado favorable de una dimensión no determina automáticamente el resultado de las restantes. |
| E-R02 | Ninguna operación podrá considerarse habilitada por la sola existencia de una autorización, una ejecución completada, una identidad asignada o una declaración de confianza. La habilitación deberá comprobar las condiciones correspondientes a la operación. |
| E-R03 | La declaración de confianza del gestor deberá respetar los criterios del Bloque A. La confianza del gestor no implica automáticamente confianza en los registros históricos, las identidades, los ciclos, los procesos ni los componentes Backend y ORION. |
| E-R04 | La continuidad de una instalación o de un ciclo anterior solamente podrá reconocerse cuando su identidad y pertenencia hayan sido verificadas mediante evidencias suficientes. |
| E-R05 | El establecimiento de una nueva identidad deberá respetar el Bloque D y registrar expresamente la ruptura de continuidad histórica. No podrá utilizarse para reconstruir o atribuir pertenencia a ciclos anteriores. |
| E-R06 | La habilitación de operaciones deberá condicionarse a la verificación de las identidades, la integridad de la información, las autorizaciones y los resultados requeridos para cada operación. |
| E-R07 | La información clasificada como `NO VERIFICADO` no podrá fundamentar operaciones que dependan de su integridad o confiabilidad. La imposibilidad de verificar no deberá interpretarse automáticamente como evidencia de compromiso. |
| E-R08 | La información clasificada como `CONTRADICTORIA` deberá conservarse y analizarse. No podrá seleccionarse automáticamente una versión como válida ni utilizarse la información contradictoria para fundamentar operaciones dependientes mientras no se resuelva la contradicción. |
| E-R09 | Cuando la identidad o pertenencia se encuentre `INDETERMINADA`, no podrán ejecutarse operaciones que requieran dar por establecida esa identidad o pertenencia. La indeterminación no concede autoridad para adoptar, reconectar, detener, reiniciar o terminar procesos. |
| E-R10 | La recuperación del gestor deberá respetar las identidades de instalación, gestor, ejecución y procesos, así como la pertenencia a ciclos. No podrá utilizarse la recuperación para modificar automáticamente la identidad o el estado de Backend, ORION o sus procesos. |
| E-R11 | Las operaciones de recuperación deberán respetar los principios P01–P15 y mantener registros diferenciados de autorización, ejecución, verificación, identidad, confianza y resultado. |
| E-R12 | Las operaciones cuya identidad, integridad, autorización o resultado no puedan verificarse deberán permanecer `NO HABILITADAS`. Cuando concurra una condición de suspensión definida para el alcance afectado, esas operaciones deberán además permanecer `SUSPENDIDAS` conforme a la política de suspensión. `NO HABILITADA` identifica la falta de requisitos para ejecutar una operación; `SUSPENDIDA` identifica la aplicación de una condición de suspensión. La falta de habilitación o la suspensión no implica compromiso automático ni autoriza acciones correctivas no aprobadas. |

#### Matriz de escenarios ESC-E01–ESC-E08

La siguiente matriz desarrolla los ocho escenarios aprobados funcionalmente y los vincula con los Bloques A–E, B01–B11 y P01–P15. Las descripciones constituyen una reconstrucción documental consolidada, no una transcripción literal recuperada del registro original. Su consistencia fue validada en v2.4 contra los alcances funcionales aprobados y las precisiones posteriores; no se certifica literalidad histórica.

| Escenario | Situación | Tratamiento funcional | Restricciones |
|---|---|---|---|
| **ESC-E01** | Identidad histórica de instalación verificada e información persistida íntegra y consistente. | Se conserva la identidad histórica. La recuperación puede continuar respecto de las operaciones cuyos requisitos estén verificados. | La identidad verificada no implica por sí sola confianza del gestor ni habilitación de Backend u ORION. |
| **ESC-E02** | Identidad histórica no verificable, pero sin evidencias suficientes de compromiso. | La identidad permanece `INDETERMINADA`. Se conservan los antecedentes y se evalúan las operaciones que no dependan de esa identidad. | No se presume continuidad ni se crea automáticamente una nueva identidad. |
| **ESC-E03** | Información persistida parcialmente verificable, con componentes o registros dañados o incompletos. | Se utiliza exclusivamente la información cuyos aspectos relevantes hayan sido verificados. La información no verificable se conserva y se excluye de las operaciones dependientes. | No se considera válida la totalidad de la información por el hecho de que una parte haya sido verificada. |
| **ESC-E04** | Existen registros contradictorios sobre identidad, ciclo, operaciones anteriores o estado del gestor. | Se conservan las evidencias contradictorias y se procura resolverlas mediante verificaciones independientes y evidencias suficientes. | No se establece precedencia automática ni se ejecutan operaciones dependientes de la información contradictoria no resuelta. |
| **ESC-E05** | Se identifican indicios de posible compromiso del entorno o de los mecanismos de integridad y verificación. | Se evalúa el alcance de los indicios y se suspenden preventivamente las operaciones que dependan de la integridad o confianza afectadas, según las condiciones aplicables. | Los indicios no permiten declarar automáticamente `COMPROMETIDO`; esa clasificación requiere evidencias suficientes conforme a G01-R03. Tampoco se declara confiable el componente por el solo hecho de haber completado su recuperación. |
| **ESC-E06** | La identidad histórica no puede recuperarse y se propone establecer una nueva identidad de instalación. | Se aplica el Bloque D: evaluación previa, autorización independiente, generación de identificador propio, asociación verificable y registro de ruptura histórica. | No se crea una nueva identidad automáticamente ni se atribuye continuidad a ciclos o procesos anteriores. |
| **ESC-E07** | El gestor recuperado presenta verificadas su identidad como componente y las condiciones de integridad correspondientes a su alcance; persisten incertidumbres sobre la identidad histórica de la instalación, ciclos, procesos u operaciones anteriores. | Se permite continuar únicamente con las operaciones cuyos requisitos estén verificados de manera independiente. Se mantienen indeterminadas las identidades y pertenencias históricas que no pudieron establecerse. | La confianza e integridad verificadas del gestor no resuelven por sí solas las incertidumbres históricas ni autorizan adoptar, reconectar, iniciar, reiniciar, detener o terminar Backend u ORION. |
| **ESC-E08** | La identidad, integridad, confianza y condiciones de recuperación han sido verificadas para el alcance correspondiente. | Se registra el resultado de la recuperación y se evalúa separadamente la habilitación de las operaciones posteriores conforme a sus condiciones y autorizaciones. | La recuperación completada no habilita automáticamente el inicio o supervisión funcional de Backend u ORION ni modifica las políticas de ciclo de vida. |

**Correspondencia de aplicación de escenarios:**

| Escenario | Conjuntos / reglas relacionados | Relación de trazabilidad |
|---|---|---|
| ESC-E01 | Bloque C | Continuidad histórica verificable. |
| ESC-E02 | BC-C02, BC-C03, E-R09 | Identidad histórica indeterminada y prohibición de reconstrucción por inferencia. |
| ESC-E03 | P08, P09, E-R07 | Integridad y uso limitado de información parcialmente verificable. |
| ESC-E04 | P10, E-R08 | Conservación y resolución de contradicciones. |
| ESC-E05 | Bloque A, P11, E-R03, G01-R03 | Evaluación de indicios y clasificación de compromiso solo con evidencias suficientes. |
| ESC-E06 | Bloque D | Establecimiento excepcional de nueva identidad. |
| ESC-E07 | E-R09, E-R10, E-R11, G06, G07 | Separación entre confianza del gestor e identidad/pertenencia histórica de instalación, ciclos y procesos. |
| ESC-E08 | E-R06, E-R12 | Habilitación independiente de operaciones posteriores. |

Esta correspondencia no crea reglas ni autorizaciones adicionales.

**Nota transversal — operaciones con resultado indeterminado:** en cualquiera de los escenarios ESC-E01–ESC-E08, cuando una operación de recuperación tenga resultado `RESULTADO INDETERMINADO`, se conserva esa clasificación; no se presume que la operación haya concluido ni se repite automáticamente. Se aplican P13 y B06 con independencia del escenario. Si además concurre una condición SUSP-C01–SUSP-C06, se aplican las reglas de suspensión al alcance afectado. Esta nota no crea un nuevo escenario ni modifica la numeración existente.

**Límite documental:** la incorporación desarrolla los alcances aprobados de C–E y de la matriz, pero no acredita literalidad palabra por palabra respecto del chat original. No modifica la aprobación funcional de los bloques ni declara su cierre documental por cotejo de fuente.

### 23.16.5 Condiciones de suspensión y supervisión durante suspensión

Se aprobaron seis condiciones de suspensión:

| Código | Condición | Precisión de aplicación |
|---|---|---|
| SUSP-C01 | Identidad de instalación o ciclo indeterminada. | Suspende las operaciones que requieren establecer esa identidad; no impide automáticamente operaciones independientes. |
| SUSP-C02 | Integridad de información esencial no verificable o comprometida. | Se distinguen `NO VERIFICADO` y `COMPROMETIDO`; la imposibilidad de verificar no demuestra por sí sola compromiso. |
| SUSP-C03 | Contradicciones no resueltas. | Impide fundamentar operaciones dependientes de información contradictoria mientras no se resuelva. |
| SUSP-C04 | Identidad o pertenencia de procesos indeterminada. | Impide las operaciones que requieren esa identidad o pertenencia; no necesariamente la observación. |
| SUSP-C05 | Estado de operaciones anteriores no reconstruible. | Se aplica junto con P13 y B06; no se presume completitud ni se repite automáticamente una operación de resultado indeterminado. |
| SUSP-C06 | Indicios de compromiso del entorno. | Activa evaluación y suspensión preventiva del alcance dependiente; no permite declarar automáticamente `COMPROMETIDO`. |

Las reglas locales R06–R14 de suspensión se identifican mediante los códigos cualificados `SUSP-R06`–`SUSP-R14`. La cualificación se deduce por continuidad de la convención ya establecida para `SUSP-R01`–`SUSP-R05`, evita la colisión con R06–R14 de BE05-DEC-028 y no modifica el contenido ni la numeración local de las reglas.

| Código cualificado | Código local | Regla aprobada |
|---|---|---|
| SUSP-R06 | R06 | Suspender operaciones que requieren identidad de instalación/ciclo no establecida. |
| SUSP-R07 | R07 | Información sin integridad, consistencia o pertenencia verificadas no fundamenta operaciones dependientes; información parcialmente verificada solo se utiliza en sus aspectos verificados. |
| SUSP-R08 | R08 | Las contradicciones esenciales deben resolverse antes de operaciones dependientes. |
| SUSP-R09 | R09 | Identidad/pertenencia indeterminada impide operaciones que afecten el ciclo de vida, pero no necesariamente la observación/supervisión. |
| SUSP-R10 | R10 | Operaciones previas con resultado indeterminado no se repiten automáticamente. |
| SUSP-R11 | R11 | Indicios de compromiso suspenden operaciones dependientes de la integridad/confianza afectada. |
| SUSP-R12 | R12 | La suspensión se limita al alcance afectado, salvo incertidumbre sobre la reconstrucción general. |
| SUSP-R13 | R13 | La suspensión no autoriza detención, terminación, adopción, reconexión o reinicio. |
| SUSP-R14 | R14 | La suspensión no genera nuevo ciclo ni modifica identidad/pertenencia automáticamente. |

Comportamiento aprobado del gestor durante la suspensión:

| Código | Función | Regla aprobada |
|---|---|---|
| SUSP-R01 | Supervisión | Puede observar procesos, consultar estados cuando sean confiables, registrar cambios y recopilar evidencias. La observación no modifica estados y no es confiable automáticamente si el mecanismo supervisor está comprometido. |
| SUSP-R02 | Conservación | Conserva registros originales, incluidos dañados, incompletos y contradictorios; causas de suspensión; evidencias y observaciones nuevas; evita sobrescritura. La información nueva también se verifica. |
| SUSP-R03 | Operaciones | Permite observación, consultas confiables, recopilación de evidencias, registro de anomalías y verificaciones adicionales bajo condiciones confiables. Prohíbe iniciar Backend/ORION, reiniciar, detener, terminar, adoptar procesos anteriores, reconectar administrativamente procesos indeterminados o generar un nuevo ciclo como parte de la recuperación suspendida. |
| SUSP-R04 | Comunicación y registro | Registra instalación, ciclo si se estableció, momento, condiciones SUSP-C01–SUSP-C06, operaciones suspendidas, procesos supervisados, evidencias, incertidumbres y cambios observados. Comunica la suspensión; la falta de comunicación no autoriza continuar. |
| SUSP-R05 | Reanudación | La desaparición de la causa no habilita reanudación automática. Requiere nuevas verificaciones de identidad, integridad, consistencia, pertenencia, reconstrucción confiable y ausencia de condiciones de compromiso impeditivas. La reanudación se registra y no crea nuevo ciclo ni cambia pertenencia; los resultados indeterminados no se resuelven automáticamente. |

**Registro de identificadores de suspensión:** `SUSP-C01`–`SUSP-C06` identifica condiciones; `SUSP-R01`–`SUSP-R14` identifica reglas de comportamiento y tratamiento de suspensión. Los códigos locales R06–R14 se conservan en la columna correspondiente. `BC-C01`–`BC-C08` continúa reservado al Bloque C.

### 23.16.6 Grupos G08–G12 aprobados y corrección H06

**G08 — Autoridad para restablecer confianza**

| Código | Regla aprobada |
|---|---|
| G08-R01 | El restablecimiento de `CONFIABLE` se sustenta en verificaciones realizadas mediante mecanismo independiente del gestor recuperado. |
| G08-R02 | El gestor recuperado no determina ni modifica unilateralmente su condición de confianza. |
| G08-R03 | En la primera versión operativa, el restablecimiento formal requiere declaración expresa de autoridad humana independiente. |
| G08-R04 | La declaración se respalda en evidencias suficientes de integridad, procedencia y confiabilidad del mecanismo de verificación. |
| G08-R05 | La autorización de recuperación y la declaración de restablecimiento de confianza son actos diferenciados. |
| G08-R06 | La ejecución satisfactoria de la recuperación no implica por sí misma restablecimiento de `CONFIABLE`. |
| G08-R07 | La falta de evidencias suficientes impide declarar `CONFIABLE`, sin demostrar automáticamente `COMPROMETIDO`. |
| G08-R08 | La declaración identifica gestor afectado, evidencias examinadas, resultado y autoridad emisora. |

**G09 — Correspondencia entre verificación y confianza**

| Código | Regla aprobada |
|---|---|
| G09-R01 | Los resultados de verificación y los estados de confianza son dimensiones diferenciadas. |
| G09-R02 | `VERIFICADA` puede aportar evidencia para `CONFIABLE`, pero no produce declaración automática. |
| G09-R03 | `NO VERIFICADA` impide declarar `CONFIABLE` respecto de condiciones esenciales no verificadas. |
| G09-R04 | `CONTRADICTORIA` impide declarar `CONFIABLE` mientras persistan contradicciones relevantes. |
| G09-R05 | `CONTRADICTORIA` no implica automáticamente `COMPROMETIDO`. |
| G09-R06 | `COMPROMETIDO` requiere evidencias suficientes de compromiso del componente o entorno evaluado. |
| G09-R07 | La confianza se evalúa separadamente de continuidad de identidad y reconstrucción histórica. |
| G09-R08 | Cada verificación identifica el componente, información o relación examinados; el resultado no se extiende a elementos no evaluados. |

**G10 — Instancias anteriores y procesos existentes**

| Código | Regla aprobada |
|---|---|
| G10-R01 | Antes de establecer una nueva instancia del gestor se evalúa la existencia de instancias/procesos anteriores que puedan corresponder al gestor de la instalación. |
| G10-R02 | La evaluación considera identidades persistentes conocidas y evidencias disponibles sobre procesos anteriores. |
| G10-R03 | No poder verificar identidad anterior no permite presumir que dejó de existir. |
| G10-R04 | No poder verificar identidad anterior tampoco permite presumir que continúa ejecutándose. |
| G10-R05 | Con evidencias suficientes se conserva identidad histórica y relaciones verificables con la instalación. |
| G10-R06 | Existencia o identidad indeterminada se mantiene explícitamente como tal. |
| G10-R07 | La recuperación no adopta, reconecta, detiene ni termina automáticamente procesos anteriores. |
| G10-R08 | La continuidad de una instancia anterior solo se establece mediante evidencias verificables. |
| G10-R09 | Si no puede determinarse la situación de una instancia anterior, no se establece automáticamente otra como sustituta operativa; se requiere política específica aprobada. |

**G11 — Unicidad de la nueva identidad**

| Código | Regla aprobada |
|---|---|
| G11-R01 | La identidad persistente del gestor se conserva cuando su continuidad puede verificarse confiablemente. |
| G11-R02 | Si la identidad persistente anterior no puede verificarse, su continuidad permanece indeterminada. |
| G11-R03 | La identidad anterior no se reconstruye por inferencia ni se sustituye silenciosamente. |
| G11-R04 | Establecer una nueva identidad requiere política explícita y autorización independiente. |
| G11-R05 | Toda nueva identidad cumple unicidad respecto de identidades de gestor cuya existencia se establezca mediante evidencias confiables. |
| G11-R06 | No recuperar un identificador histórico no permite presumir que la nueva identidad es equivalente a la anterior. |
| G11-R07 | Toda nueva identidad se asocia con un `instance_id` de instalación verificable. |
| G11-R08 | Establecer nueva identidad no modifica ni sustituye el `instance_id` de instalación. |
| G11-R09 | Toda nueva identidad conserva trazabilidad de la situación anterior, incluida la ruptura de continuidad cuando corresponda. |

**G12 — Revocación durante la recuperación**

Estados de autorización: `PENDIENTE DE AUTORIZACIÓN`, `AUTORIZADA`, `RECHAZADA`, `REVOCADA`. La vigencia temporal es una condición de validez; no se incorpora un estado `VENCIDA`.

Estados de ejecución: `NO INICIADA`, `EN CURSO`, `COMPLETADA`, `INCOMPLETA`, `FALLIDA`, `RESULTADO INDETERMINADO`.

| Código | Regla aprobada |
|---|---|
| G12-R01 | Toda recuperación requiere autorización explícita, válida y correspondiente a la intervención solicitada. |
| G12-R02 | La autorización identifica gestor afectado, alcance y operaciones autorizadas. |
| G12-R03 | Una autorización rechazada o revocada no habilita nuevas operaciones de recuperación. |
| G12-R04 | La revocación se registra y comunica al mecanismo externo. |
| G12-R05 | Ante revocación durante la ejecución, no se inician nuevas operaciones comprendidas en la autorización revocada. |
| G12-R06 | Las operaciones en curso se tratan según su seguridad y posibilidad de interrupción; no se presume que puedan cancelarse de forma segura. |
| G12-R07 | La revocación no autoriza por sí misma terminación forzada ni reversión automática de operaciones completadas. |
| G12-R08 | Una intervención interrumpida o de resultado no determinable se registra como `INCOMPLETA` o `RESULTADO INDETERMINADO`, según evidencias. |
| G12-R09 | Una autorización revocada no se reutiliza. |
| G12-R10 | Continuación o nueva intervención requiere nueva autorización explícita. |
| G12-R11 | La revocación no modifica automáticamente identidades de instalación, gestor, ejecución o procesos. |
| G12-R12 | Revocación, operaciones ejecutadas, pendientes y resultados conservan trazabilidad independiente. |

**H06 — Corrección de identificadores:** se aprueba la nomenclatura `ESC-E01` a `ESC-E08` para escenarios y `E-R01` a `E-R12` para reglas del Bloque E. La corrección es documental y no modifica contenido funcional.

### 23.16.7 Límites de BE05-DEC-029

Los siguientes aspectos permanecen fuera de la definición funcional de BE05-DEC-029:

| Área | Aspectos técnicos pendientes |
|---|---|
| Autoridad | Identidad y rol concretos de autoridades humanas. |
| Autorización | Autenticación y protección de autorizaciones. |
| Criptografía | Algoritmos criptográficos y custodia/rotación de claves. |
| Verificación independiente | Mecanismo concreto del verificador independiente. |
| Persistencia y auditoría | Formato y persistencia de registros/manifiestos. |
| Identidades | Generación técnica de identidades. |
| Interfaces | APIs y protocolos. |
| Ejecución | Procedimiento técnico de interrupción segura. |
| Procesos residuales | Adopción y terminación de procesos residuales. |
| Recuperación | Recuperación automática del gestor. |
| Plataformas | Mecanismos específicos de Windows 11 y Ubuntu. |
| Validación | Implementación, integración y pruebas. |

### 23.16.8 Estado documental y auditoría

La aprobación funcional de BE05-DEC-029 está registrada y su cierre documental se declara en v2.4. Los grupos G01–G12, P01–P15 (P01–P07 reconstruidos y aprobados en v2.4), condiciones SUSP-C01–SUSP-C06, reglas de suspensión SUSP-R01–SUSP-R14, comportamiento del gestor durante suspensión y la corrección H06 se encuentran documentados. La aprobación expresa del 21/11/2026 resolvió la colisión entre B01–B05 y el comportamiento del gestor durante suspensión mediante SUSP-R01–SUSP-R05. En esta revisión se completa la cualificación de las reglas locales R06–R14 de suspensión como SUSP-R06–SUSP-R14, sin modificar las reglas R01–R30 de BE05-DEC-028. Las once formulaciones B01–B11 fueron recuperadas e incorporadas individualmente en §23.16.4; se verificaron su correspondencia con el alcance aprobado, numeración, separación entre autorización/ejecución/verificación y coherencia interna. **El Bloque B está APROBADO y CERRADO DOCUMENTALMENTE** en el alcance de las formulaciones recuperadas e incorporadas. Este cierre no implica implementación, integración ni pruebas.

**Registro de auditoría de consistencia documental (revisado el 23/11/2026):**

| Hallazgo | Tratamiento documental | Estado |
|---|---|---|
| HALL-01 — §23.16.2 confundía desarrollo documental con cotejo de literalidad pendiente. | Se aclara que las formulaciones C–E están incorporadas como reconstrucción documental; la v2.4 registra su validación sin atribuir literalidad histórica. | RESUELTO — v2.0 |
| HALL-02 — título e introducción de §23.16.4 describían imprecisamente todas las reglas como recuperadas. | Se sustituye por «formulaciones normativas recuperadas y reconstruidas» y se distingue el origen documental de A, B y C–E. | RESUELTO — v2.0 |
| HALL-03 — coexistencia de identificadores locales C01–C06 entre el Bloque C y las condiciones de suspensión. | Se incorporan los calificadores aprobados `BC-C01`–`BC-C08` y `SUSP-C01`–`SUSP-C06`; `SUSP-R01`–`SUSP-R05` permanece sin cambios. | RESUELTO EN IDENTIFICACIÓN DOCUMENTAL — v2.1 |
| HALL-04 — persistían referencias cruzadas no cualificadas a los identificadores locales C01–C08 y C01–C06 en el índice, alcance, auditoría y matriz. | Se completan las referencias con `BC-C01`–`BC-C08` para el Bloque C y `SUSP-C01`–`SUSP-C06` para las condiciones de suspensión. Los códigos locales originales se conservan solo cuando se explicita que se describen como códigos locales o en el historial de versiones. | RESUELTO — v2.2 |
| HALL-05 — diagnóstico preliminar: aprobaciones P01–P07 y A01–A06 supuestamente ausentes. | Se rectifica el diagnóstico: ambas aprobaciones funcionales ya constaban en v2.2. Se conserva la distinción entre aprobación funcional y formulaciones normativas; P01–P07 y A01–A06 se reconstruyen, aprueban y cierran documentalmente en v2.4. | RESUELTO — v2.4. |
| HALL-06 — formulaciones aprobadas posteriores a v2.2 no incorporadas. | Se incorporan las precisiones aprobadas para BC-C06, D04, D05, E-R12, ESC-E05 y ESC-E07, además de la nota transversal sobre `RESULTADO INDETERMINADO`. | RESUELTO EN LA PASADA FINAL DE ESTA REVISIÓN. |
| HALL-07 — §3.1 mantenía DT-BE v2.1 como fuente normativa principal. | §3.1 identificó DT-BE v2.5 como documento maestro de referencia en la revisión v2.3. La v2.5 de BE-PEND-005 actualiza ahora la referencia de trabajo a DT-BE v2.6, sin alterar el registro histórico de la resolución anterior. | RESUELTO EN v2.3; referencia actualizada en v2.5. |
| HALL-08 — riesgo de confundir aprobación funcional con cierre documental. | Se mantienen estados diferenciados: aprobación funcional, formulación recuperada/reconstruida, validación documental, cierre de diseño documental e implementación/pruebas. BE05-DEC-029 se declara cerrada en diseño documental en v2.4. | RESUELTO — v2.4. |
| HALL-09 — colisión R06–R14 entre las reglas de terminación forzada (BE05-DEC-028) y las reglas de suspensión. | Se cualifican las reglas de suspensión como `SUSP-R06`–`SUSP-R14`, conservando R06–R14 como códigos locales. La cualificación se deriva de la convención `SUSP-R01`–`SUSP-R05` y no altera las reglas R01–R30 de BE05-DEC-028. | RESUELTO EN LA PASADA FINAL DE ESTA REVISIÓN. |
| HALL-10 — seis formulaciones aprobadas no reflejadas en v2.2. | Se actualizan BC-C06, D04, D05, E-R12, ESC-E05 y ESC-E07 conforme a las precisiones aprobadas. | RESUELTO EN LA PASADA FINAL DE ESTA REVISIÓN. |
| HALL-11 — nota transversal de resultado indeterminado ausente. | Se incorpora una nota aplicable a ESC-E01–ESC-E08 que remite a P13 y B06 y conserva la clasificación sin repetición automática. | RESUELTO EN LA PASADA FINAL DE ESTA REVISIÓN. |
| HALL-12 — ambigüedad sobre finalización de trabajos antes/después del cierre de admisión. | §23.17.1 aclara que se completan después del cierre los trabajos admitidos previamente; el cierre impide nuevas admisiones, no interrumpe por sí mismo trabajos ya admitidos. | RESUELTO EN LA PASADA FINAL DE ESTA REVISIÓN. |

**Matriz de identificación normativa y códigos cualificados:**

| Conjunto | Identificadores de uso en referencias | Códigos locales / observaciones | Estado de identificación |
|---|---|---|---|
| Bloque A | A01–A06 | Denominaciones originales recuperadas; formulaciones reconstruidas y aprobadas; cierre documental completado en v2.4. | Sin colisión identificada; literalidad histórica no atribuida. |
| Bloque B | B01–B11 | Autorización, ejecución y verificación de recuperación. | Cerrado documentalmente en el alcance incorporado. |
| Bloque C | BC-C01–BC-C08 | Se conservan C01–C08 como códigos locales; usar el calificador en referencias. | Desambiguado en v2.1/v2.2. |
| Bloque D | D01–D10 | Reglas de nueva identidad. | Sin colisión identificada. |
| Bloque E | E-R01–E-R12 | Codificación H06. | Sin colisión identificada. |
| Escenarios | ESC-E01–ESC-E08 | Codificación H06. | Sin colisión identificada. |
| Condiciones de suspensión | SUSP-C01–SUSP-C06 | Códigos cualificados aprobados; códigos locales C01–C06 se conservan dentro del conjunto. | Desambiguado. |
| Reglas de suspensión | SUSP-R01–SUSP-R14 | SUSP-R01–R05 preexistentes; SUSP-R06–R14 cualificación deducida en esta revisión. | Desambiguado en esta revisión. |
| Grupos | G01–G12, con reglas Gxx-Ryy | Cada grupo conserva numeración interna propia. | Sin colisión contextual detectada en las referencias revisadas. |
| Terminación forzada | R01–R30 | Reglas de BE05-DEC-028; mantener identificadas por su sección/decisión. | Se preservan sin renumerar. |
| Persistencia | P01–P15 | P01–P07 reconstruidos y aprobados en v2.4; P08–P15 incorporados previamente. | Sin colisión identificada; literalidad histórica de P01–P07 no atribuida. |

Las referencias a reglas R01–R30 de BE05-DEC-028 deberán conservar siempre su contexto de decisión. Las referencias a reglas locales de suspensión R06–R14 deberán utilizar `SUSP-R06`–`SUSP-R14`. La cualificación no crea reglas sustantivas nuevas ni altera el contenido aprobado.

Las correcciones HALL-01 y HALL-02 son editoriales: no crean decisiones, reglas ni aprobaciones. La corrección HALL-03 aplica una convención de identificación expresamente aprobada; no altera los identificadores locales, las formulaciones normativas ni el alcance funcional. La cualificación `SUSP-R06`–`SUSP-R14` resuelve HALL-09 por continuidad de la convención `SUSP-R01`–`SUSP-R05`; se trata de una desambiguación de referencias, no de nuevas reglas ni de una nueva aprobación funcional. Las reconstrucciones se identifican expresamente como tales; no se mantiene un pendiente artificial de literalidad histórica cuando el texto original no está disponible y existe una reconstrucción controlada aprobada y validada.

El Bloque A conserva las denominaciones originales recuperadas y contiene las formulaciones reconstruidas A01–A06 aprobadas expresamente el 23/11/2026. P01–P07 contiene las siete formulaciones reconstruidas y aprobadas en la misma fecha. Los Bloques C–E y ESC-E01–ESC-E08 permanecen identificados como reconstrucciones documentales y fueron validados contra los alcances funcionales aprobados, las decisiones posteriores, las precisiones expresas (BC-C06, D04, D05, E-R12, ESC-E05 y ESC-E07), las reglas P08–P15 y G01–G12, la nota transversal P13/B06 y las restricciones de autoridad. La validación no convierte las reconstrucciones en transcripciones históricas.

**BE05-DEC-029: RESUELTA EN DISEÑO DOCUMENTAL.** El cierre comprende la integridad del contenido documental, la identificación de su procedencia (recuperada o reconstruida), la aprobación de las formulaciones reconstruidas P01–P07 y A01–A06, la validación de consistencia de los bloques C–E y ESC-E01–ESC-E08, la conservación de las decisiones aprobadas, la trazabilidad de identificadores y la actualización de matrices y referencias. No acredita implementación, integración, pruebas ni funcionamiento técnico. Los límites técnicos enumerados en §23.16.7 permanecen fuera del alcance de esta decisión.

**BE-PEND-005 permanece PARCIALMENTE RESUELTO** porque conserva asuntos de implementación, integración, mecanismos de plataforma y pruebas que no forman parte del cierre documental de BE05-DEC-029.


**Límite de esta pasada:** la validación documental no certifica literalidad histórica de los textos reconstruidos ni acredita implementación, integración o pruebas. Esos límites no impiden el cierre de diseño documental porque la procedencia y el carácter reconstruido de cada conjunto quedan expresamente registrados.

---

## 23.17 Modelo funcional integrado de transiciones del apagado coordinado

**Relación normativa:** desarrollo complementario de BE05-DEC-015 a BE05-DEC-022.  
**Estado:** criterios funcionales A–D aprobados e incorporados en esta consolidación.  
**Alcance:** organización de estados, eventos, confirmaciones y condiciones de transición. Los criterios A–D fueron aprobados como política funcional integrada. No constituyen una nueva decisión numerada ni modifican el contenido aprobado de BE05-DEC-015 a BE05-DEC-022.

### 23.17.1 Principio de modelado

El apagado coordinado se modela mediante un procedimiento general y dos trayectorias de finalización independientes, una para ORION y otra para Backend. La independencia corresponde a la finalización de los trabajos admitidos y a la confirmación de preparación; no elimina la secuencia obligatoria de detención ORION → Backend.

El cierre de admisión de Backend y ORION se produce como consecuencia del mismo evento lógico de inicio del apagado. «Simultáneo» significa que ambos reciben la orden asociada al mismo inicio del procedimiento, no que sus operaciones internas deban ejecutarse físicamente en el mismo instante.

Cada componente completa, después del cierre de admisión, los trabajos que habían sido admitidos previamente. El cierre impide admitir nuevos trabajos, pero no interrumpe por sí mismo los trabajos ya admitidos. ORION conserva prioridad de finalización por su responsabilidad en la coordinación multiagente. Backend permanece operativo mientras ORION finaliza sus trabajos y durante la detención de ORION.

### 23.17.2 Estados generales del procedimiento

| Estado | Significado |
|---|---|
| `RUNNING` | Backend y ORION se encuentran en operación normal; no se ha iniciado el apagado coordinado. |
| `SHUTDOWN_INITIATED` | El gestor inició el procedimiento de apagado coordinado y registró el evento de inicio. |
| `ADMISSION_CLOSING` | El gestor comunicó a Backend y ORION el cierre de admisión asociado al mismo evento lógico de inicio. |
| `WAITING_FOR_COMPLETION` | Se esperan las confirmaciones de finalización de trabajos y preparación de los componentes. |
| `ORION_STOPPING` | El gestor solicitó la detención de ORION. |
| `ORION_STOPPED` | La detención de ORION fue verificada mediante supervisión externa del proceso y comprobación de identidad/pertenencia aplicable. |
| `BACKEND_STOPPING` | El gestor solicitó la detención de Backend después de verificar la detención de ORION y comprobar que Backend está preparado. |
| `BACKEND_STOPPED` | La detención de Backend fue verificada mediante supervisión externa del proceso y comprobación de identidad/pertenencia aplicable. |
| `SHUTDOWN_COMPLETED` | Se verificó la finalización del apagado coordinado de los dos procesos. |

Los estados generales no sustituyen los estados procedimentales `WAITING`, `DEGRADED` y `FAILED` establecidos en BE05-DEC-019. Estos últimos representan condiciones excepcionales y no son estados administrativos de DES-M16.

Cada componente mantiene además su propio estado de preparación, que puede evolucionar de manera independiente:

| Estado del componente | Significado |
|---|---|
| `ADMISSION_CLOSED` | El componente confirmó explícitamente que dejó de admitir nuevos trabajos. |
| `COMPLETING_WORK` | El componente continúa procesando trabajos admitidos antes del cierre de admisión. |
| `READY_TO_STOP` | El componente confirmó explícitamente que finalizó sus trabajos y está preparado para detenerse. Para ORION incluye la finalización de la coordinación multiagente; para Backend, la finalización de solicitudes y operaciones. |
| `STOP_REQUESTED` | El gestor solicitó la detención del proceso. |
| `STOP_VERIFIED` | El gestor verificó externamente que el proceso dejó de ejecutarse, con identidad/pertenencia suficientemente verificadas. |
| `STATE_INDETERMINATE` | No hay evidencias suficientes para determinar de forma confiable el estado actual del componente/proceso. |

Los estados de componente no sustituyen el estado general del procedimiento. En particular, Backend puede alcanzar `READY_TO_STOP` mientras ORION permanece en `COMPLETING_WORK`; el gestor conserva la preparación de Backend, pero no solicita su detención hasta que ORION alcance `STOP_VERIFIED`.

Los resultados finales del procedimiento continúan siendo los definidos por BE05-DEC-023: `APAGADO COMPLETADO`, `APAGADO INCOMPLETO` y `ESTADO INDETERMINADO`. `SHUTDOWN_COMPLETED` representa la condición operativa de transición; no reemplaza el registro del resultado final ni sus criterios.

### 23.17.3 Confirmación independiente del cierre de admisión

El gestor comunica el inicio del apagado a Backend y ORION y solicita el cierre de admisión de ambos. Cada componente debe informar explícitamente cuando dejó de admitir nuevos trabajos.

Esta confirmación inmediata del cierre de admisión es independiente de la confirmación posterior de finalización de trabajos y preparación para detenerse. No se presume que un componente cerró la admisión por el solo hecho de que el gestor haya enviado la solicitud.

La confirmación posterior de preparación continúa incluyendo, conforme a BE05-DEC-018, el cierre de admisión, la finalización de los trabajos admitidos y la condición de estar preparado para detenerse. Para ORION incluye la finalización de las tareas de coordinación multiagente; para Backend incluye la finalización de solicitudes y operaciones.

Si un componente no recibe o no confirma el cierre de admisión, el gestor registra una condición excepcional. No presume que el cierre se produjo y no avanza sobre la base de una confirmación inexistente.

### 23.17.4 Trayectorias paralelas de finalización

Una vez solicitado el cierre de admisión, Backend y ORION pueden completar sus trabajos admitidos en momentos diferentes.

**Trayectoria ORION:**

1. Confirma el cierre de admisión.
2. Completa los trabajos admitidos previamente, con atención a la coordinación multiagente.
3. Informa explícitamente que finalizó sus trabajos y que está preparado para detenerse.
4. El gestor registra la confirmación y, si no existe una condición excepcional impeditiva, solicita la detención de ORION.

**Trayectoria Backend:**

1. Confirma el cierre de admisión.
2. Completa las solicitudes y operaciones admitidas previamente.
3. Puede finalizar esos trabajos antes que ORION.
4. Si ya terminó sus trabajos, informa explícitamente que está preparado para detenerse.
5. El gestor conserva esa confirmación, pero no solicita la detención de Backend mientras ORION no tenga su detención verificada.

La preparación anticipada de Backend es válida y puede conservarse durante la espera de finalización y detención de ORION. No altera la secuencia de detención aprobada en BE05-DEC-017.

### 23.17.5 Secuencia de detención y verificación externa

La secuencia normal queda organizada de la siguiente manera:

1. El gestor verifica que ORION confirmó explícitamente la finalización de sus trabajos y su preparación para detenerse.
2. El gestor solicita la detención de ORION y registra la operación.
3. El gestor verifica externamente que el proceso ORION dejó de ejecutarse. La verificación debe corresponder a la identidad del proceso y a su pertenencia, conforme a BE05-DEC-010 y BE05-DEC-011; un PID aislado no es suficiente.
4. Solo después de verificar la detención de ORION, el gestor puede avanzar con la detención de Backend, siempre que Backend haya confirmado la finalización de sus trabajos y su preparación para detenerse.
5. El gestor solicita la detención de Backend y registra la operación.
6. El gestor verifica externamente que el proceso Backend dejó de ejecutarse, con la comprobación de identidad/pertenencia aplicable.
7. Una vez verificadas ambas detenciones, registra el resultado final conforme a BE05-DEC-023.

La confirmación de preparación para detenerse no demuestra que el proceso haya terminado. La verificación externa de detención constituye una comprobación diferenciada y necesaria para declarar completada la secuencia.

«Externa» significa independiente de la confirmación funcional emitida por el propio componente. No selecciona una API, servicio, mecanismo del sistema operativo ni tecnología concreta; esos aspectos permanecen pendientes.

### 23.17.6 Tabla integrada de transiciones normales

| Estado / condición de origen | Evento o condición requerida | Acción / estado resultante | Responsable |
|---|---|---|---|
| `RUNNING` | Inicio del apagado conforme a las condiciones aplicables | Registrar inicio y pasar a `SHUTDOWN_INITIATED` | Gestor |
| `SHUTDOWN_INITIATED` | Comunicación de cierre de admisión a ambos componentes | Pasar a `ADMISSION_CLOSING` | Gestor |
| `ADMISSION_CLOSING` | Confirmaciones independientes de cierre de admisión | Registrar ambas confirmaciones y pasar a `WAITING_FOR_COMPLETION` | Gestor, Backend y ORION |
| `WAITING_FOR_COMPLETION` | ORION confirma finalización de trabajos y preparación | Registrar preparación de ORION; habilitar evaluación de detención ORION | ORION / gestor |
| `WAITING_FOR_COMPLETION` | Backend confirma finalización de trabajos y preparación antes que ORION | Registrar y conservar `BACKEND_READY`; continuar esperando ORION | Backend / gestor |
| `WAITING_FOR_COMPLETION` | ORION preparado y Backend aún con trabajos pendientes | Solicitar detención de ORION; mantener Backend operativo | Gestor |
| `WAITING_FOR_COMPLETION` | ORION preparado y Backend ya preparado | Solicitar detención de ORION; conservar preparación de Backend | Gestor |
| `ORION_STOPPING` | Verificación externa positiva de que ORION dejó de ejecutarse | Pasar a `ORION_STOPPED` | Gestor |
| `ORION_STOPPED` | Backend confirmó finalización y preparación | Solicitar detención de Backend y pasar a `BACKEND_STOPPING` | Gestor |
| `ORION_STOPPED` | Backend aún no confirmó finalización/preparación | Esperar la confirmación de Backend; no solicitar su detención | Gestor / Backend |
| `BACKEND_STOPPING` | Verificación externa positiva de que Backend dejó de ejecutarse | Pasar a `BACKEND_STOPPED` | Gestor |
| `BACKEND_STOPPED` | Ambas detenciones verificadas y registro final completo | Pasar a `SHUTDOWN_COMPLETED` y registrar `APAGADO COMPLETADO` | Gestor |

La tabla describe únicamente el recorrido normal. La falta de respuesta, los errores, los vencimientos, el agotamiento de reintentos, la pérdida de comunicación y los resultados indeterminados se tratan mediante BE05-DEC-019, BE05-DEC-020, BE05-DEC-021 y BE05-DEC-023; no se interpretan como transiciones normales.

### 23.17.7 Política funcional integrada ante pérdida de comunicación

La pérdida de comunicación entre el gestor y Backend u ORION durante el apagado constituye una condición excepcional de supervisión y coordinación. Por sí sola no demuestra que el componente haya cerrado la admisión, finalizado sus trabajos, recibido una solicitud de detención, dejado de ejecutarse ni sufrido un fallo o compromiso. Tampoco amplía la autoridad del gestor.

La política se aplica durante todo el procedimiento, no solamente después de enviar una solicitud de detención. Comprende la pérdida de comunicación antes de solicitar la detención, después de emitir la solicitud, después de recibir la confirmación de preparación y durante la verificación externa del proceso.

**a. Separación de confirmaciones y evidencias**

| Confirmación o evidencia | Qué permite establecer | Qué no permite establecer |
|---|---|---|
| Confirmación de cierre de admisión | El componente informó explícitamente que dejó de admitir nuevos trabajos. | Que finalizó los trabajos admitidos previamente. |
| Confirmación de finalización y preparación (`READY_TO_STOP`) | El componente informó explícitamente que finalizó los trabajos admitidos y está preparado para detenerse. | Que el proceso dejó de ejecutarse. |
| Solicitud de detención emitida | El gestor registró que emitió la solicitud. | Que el componente la recibió o ejecutó. |
| Verificación externa de detención | Existe evidencia externa suficiente de que el proceso identificado dejó de ejecutarse. | Que se recibieron las confirmaciones funcionales de cierre de admisión o finalización, ni que los trabajos concluyeron ordenadamente. |

La verificación externa de detención no reemplaza ni reconstruye una confirmación funcional que no haya sido recibida. Si el componente había confirmado previamente su finalización y preparación, esa confirmación se conserva como evidencia funcional independiente; la verificación externa posterior acredita la detención efectiva del proceso.

**b. Pérdida de comunicación antes de solicitar la detención**

Si se pierde la comunicación antes de que el gestor solicite la detención de un componente:

- no se presume que el componente recibió la orden de cierre de admisión;
- no se presume el cierre de admisión si no existe confirmación explícita;
- no se considera finalizado el trabajo pendiente sin la confirmación funcional correspondiente;
- se conservan las confirmaciones válidas recibidas previamente;
- se intenta restablecer la comunicación y obtener información actualizada, dentro de los límites de BE05-DEC-020 y BE05-DEC-021;
- no se solicita la detención mientras no se cumplan las condiciones funcionales exigibles.

**c. Pérdida de comunicación después de emitir la solicitud de detención**

Si la comunicación se pierde después de que el gestor emitió una solicitud de detención:

- se registra que la solicitud fue emitida, sin presumir que fue recibida o ejecutada;
- no se presume que el proceso dejó de ejecutarse ni que la detención fracasó;
- no se repite automáticamente la solicitud;
- se consulta el estado del proceso mediante supervisión externa, cuando sea posible, verificando identidad y pertenencia conforme a BE05-DEC-010 y BE05-DEC-011;
- cualquier reintento queda sujeto a BE05-DEC-021 y requiere evidencias suficientes y ausencia de una operación duplicada o incompatible.

**d. Pérdida de comunicación después de recibir la confirmación de preparación**

Si el componente confirmó explícitamente que finalizó sus trabajos y está preparado para detenerse, pero se pierde la comunicación antes de verificar la detención:

- se conserva la confirmación funcional recibida;
- no se interpreta esa confirmación como prueba de detención;
- se verifica externamente el estado del proceso;
- la detención no se considera completada hasta contar con evidencia externa suficiente;
- se conserva la preparación anticipada de Backend aprobada en el criterio C, sin alterar la secuencia ORION → Backend.

**e. Proceso verificado como detenido sin comunicación funcional**

Si el gestor perdió la comunicación, pero verifica externamente que el proceso dejó de ejecutarse, registra la pérdida de comunicación y la evidencia externa de detención. Puede considerar cumplida la condición de detención efectiva del proceso. Sin embargo, no puede considerar recibidas ni satisfechas confirmaciones funcionales que no existan.

En particular, si ORION había confirmado previamente la finalización de sus trabajos y su preparación, y luego se verifica externamente que dejó de ejecutarse, el gestor puede considerar cumplida la condición de detención de ORION y avanzar con Backend cuando Backend también haya confirmado su finalización y preparación. Si ORION nunca confirmó la finalización funcional exigida por BE05-DEC-019, la verificación externa de que el proceso dejó de ejecutarse no habilita a declarar cumplido el apagado normal.

**f. Proceso verificado como todavía en ejecución**

Si la supervisión externa determina que el proceso continúa ejecutándose:

- el gestor registra la pérdida de comunicación y la evidencia de ejecución;
- no considera cumplida la detención;
- no avanza a una etapa que dependa de la detención efectiva de ese proceso;
- no ejecuta una terminación forzada por el solo hecho de no poder comunicarse con el componente.

Si el proceso es ORION, no se solicita la detención de Backend mientras ORION no tenga su detención verificada.

**g. Estado del proceso no verificable**

Si no existe comunicación y tampoco puede verificarse externamente si el proceso continúa ejecutándose, el estado del proceso permanece indeterminado. El gestor conserva las últimas evidencias válidas, no presume que el proceso está detenido ni que continúa ejecutándose y no inicia operaciones que dependan de conocer ese estado.

**h. Estados de comunicación y ejecución diferenciados**

La condición de comunicación se mantiene separada del estado de ejecución. A efectos del modelo funcional se distinguen los siguientes valores descriptivos, sin convertirlos en identificadores normativos nuevos ni sustituir los estados de BE05-DEC-019 o los catálogos de DES-M16:

| Dimensión | Valor descriptivo | Significado |
|---|---|---|
| Comunicación | `COMMUNICATION_AVAILABLE` | Existe comunicación con el componente. |
| Comunicación | `COMMUNICATION_LOST` | Se perdió la comunicación con el componente. |
| Solicitud | `STOP_REQUEST_SENT` | El gestor registró la emisión de la solicitud de detención. |
| Ejecución | `PROCESS_RUNNING` | Se verificó externamente que el proceso continúa ejecutándose. |
| Ejecución | `PROCESS_STOPPED` | Se verificó externamente que el proceso dejó de ejecutarse. |
| Ejecución | `PROCESS_STATE_INDETERMINATE` | No existe evidencia suficiente para determinar el estado actual del proceso. |

Las dimensiones pueden coexistir. Por ejemplo, `COMMUNICATION_LOST` puede coexistir con `PROCESS_STOPPED` cuando se perdió la comunicación funcional, pero el mecanismo externo verificó la detención. Estos valores no reemplazan `WAITING`, `DEGRADED` y `FAILED` de BE05-DEC-019 ni los resultados finales de BE05-DEC-023.

**i. Restablecimiento de la comunicación**

Cuando se restablece la comunicación, el gestor registra el restablecimiento, verifica la identidad y pertenencia del proceso según corresponda, obtiene información actualizada y la contrasta con las evidencias anteriores. Las contradicciones se conservan y no se resuelven mediante precedencias automáticas. El restablecimiento no implica reanudación automática del procedimiento ni repetición automática de operaciones. Las operaciones cuyo resultado no pueda reconstruirse confiablemente permanecen como `RESULTADO INDETERMINADO` y no se repiten automáticamente, conforme a BE05-DEC-029, especialmente P08–P15.

**j. Aplicación a la secuencia ORION → Backend**

| Situación de ORION | Tratamiento respecto de Backend |
|---|---|
| ORION confirmó finalización/preparación y su detención fue verificada externamente. | Puede avanzarse con la detención de Backend si Backend también confirmó finalización/preparación. |
| ORION no responde, pero su detención fue verificada externamente; existe confirmación funcional previa de finalización/preparación. | Puede avanzarse con Backend si se cumplen sus condiciones funcionales. |
| ORION no confirmó finalización/preparación, aunque se verificó externamente que dejó de ejecutarse. | La detención del proceso está verificada, pero no se considera cumplida la condición funcional de apagado normal exigida por BE05-DEC-019. No se avanza con la detención de Backend dentro del recorrido normal. Se aplica la clasificación de resultado de BE05-DEC-023. |
| ORION no responde y continúa ejecutándose. | No se solicita la detención de Backend. |
| ORION no responde y el estado del proceso es indeterminado. | No se solicita la detención de Backend. |

La misma separación entre confirmación funcional y verificación externa se aplica a Backend en la etapa final.

**k. Resultado del procedimiento y límites de autoridad**

La pérdida de comunicación no determina por sí sola el resultado final. Se aplican los resultados de BE05-DEC-023:

- `APAGADO COMPLETADO`: se cumplieron las condiciones funcionales exigibles y se verificó externamente la detención de Backend y ORION.
- `APAGADO INCOMPLETO`: las evidencias permiten establecer que no pudo completarse ordenadamente la detención de todos los procesos o que faltó una confirmación funcional exigida.
- `ESTADO INDETERMINADO`: las evidencias disponibles no permiten reconstruir confiablemente el estado o resultado relevante.

La clasificación concreta debe basarse en las evidencias disponibles y no en la mera existencia de pérdida de comunicación.

La pérdida de comunicación, por sí sola, no autoriza terminación forzada, reinicio, adopción, reconexión administrativa, inicio de un nuevo ciclo ni ninguna otra acción correctiva. Tampoco modifica la secuencia ORION → Backend ni amplía la autoridad del gestor. Las intervenciones sobre procesos residuales permanecen sujetas a BE05-DEC-027 y BE05-DEC-028.

### 23.17.8 Cancelación del apagado dentro del modelo integrado

La cancelación puede evaluarse antes de que el gestor solicite la detención de ORION. La solicitud de cancelación no equivale a autorización.

Para cancelar y reanudar la operación normal, Backend y ORION deben confirmar explícitamente que pueden retomar la operación normal. La reapertura de admisión de ambos componentes requiere esas confirmaciones. La forma técnica de reabrir la admisión y la autoridad/mecanismo de autorización permanecen pendientes.

Una vez que el gestor solicitó la detención de ORION, el apagado continúa conforme a BE05-DEC-022. Si ORION ya está detenido, no se cancela el ciclo anterior: corresponde el tratamiento de recuperación o un nuevo inicio bajo las políticas aprobadas. Un apagado incompleto tampoco habilita cancelación o reanudación automática.

### 23.17.9 Condiciones que impiden avanzar en el recorrido normal

| Situación | Tratamiento funcional |
|---|---|
| No existe confirmación de cierre de admisión de uno de los componentes | No se presume el cierre; se registra condición excepcional y se aplica BE05-DEC-019. |
| ORION no confirmó finalización de trabajos y preparación | No se solicita su detención. |
| Backend no confirmó finalización de trabajos y preparación | No se solicita su detención, aunque ORION ya esté detenido. |
| ORION no tiene detención verificada | No se solicita la detención de Backend. |
| Identidad o pertenencia del proceso no puede verificarse | La detención no se considera verificada; se conserva el estado indeterminado aplicable. |
| Vence un plazo o se agotan reintentos | Se activa el tratamiento excepcional; no equivale a confirmación ni autoriza terminación forzada o reinicio. |
| Se pierde comunicación durante la detención | El resultado permanece indeterminado hasta contar con verificación suficiente; no se repite automáticamente la solicitud. |
| Se informa un error que impide continuar | Se registra y clasifica el error; no se altera automáticamente la secuencia ni se amplía la autoridad del gestor. |

### 23.17.10 Límites técnicos conservados

Este modelo no define los siguientes aspectos técnicos:

| Área | Definiciones pendientes |
|---|---|
| Comunicación | Protocolo, mensajes, endpoints, payloads y canales de comunicación entre gestor, Backend y ORION. |
| Correlación e idempotencia | Formato, identificadores de correlación y mecanismos de idempotencia de solicitudes y confirmaciones. |
| Supervisión de procesos | APIs, servicios, comandos y mecanismos específicos de Windows 11 o Ubuntu. |
| Parámetros temporales | Valores de timeout, plazos máximos, intervalos, cantidad de reintentos y criterios cuantitativos de agotamiento. |
| Trabajos en curso | Tratamiento técnico de trabajos no finalizables, cancelación de trabajos e interrupción segura. |
| Cancelación | Autoridad solicitante y mecanismo de autorización para cancelar. |
| Admisión | Mecanismo técnico de reapertura de admisión. |
| Recuperación | Procedimiento ante apagado incompleto o estado indeterminado. |
| Verificación de detención | Criterios técnicos completos para declarar una detención verificada. |
| Ciclo de desarrollo | Implementación, integración, despliegue y pruebas.

Estas cuestiones permanecen en los pendientes y documentos responsables: DT-BE-05 es propietario del modelo funcional y sus secuencias; DT-BE-06 desarrolla seguridad, permisos, autorización, verificación confiable, limpieza segura y recuperación técnica; DT-BE-07 planifica, ejecuta y evidencia las pruebas. La incorporación del modelo funcional no acredita implementación ni resuelve los mecanismos técnicos.

### 23.17.11 Trazabilidad y no regresión

El modelo organiza conjuntamente BE05-DEC-015 a BE05-DEC-022 y conserva sus contenidos aprobados:

| Decisión | Contenido conservado en el modelo integrado |
|---|---|
| BE05-DEC-015 | Prioridad de finalización ordenada de trabajos. |
| BE05-DEC-016 | Cierre de admisión al iniciarse el apagado. |
| BE05-DEC-017 | Secuencia de detención ORION → Backend y permanencia operativa de Backend durante la finalización/detención de ORION. |
| BE05-DEC-018 | Confirmaciones explícitas de finalización y preparación. |
| BE05-DEC-019 | Tratamiento de falta de respuesta y errores; la verificación externa de detención no sustituye la confirmación funcional explícita de finalización. |
| BE05-DEC-020 | Vencimientos como condiciones excepcionales, sin autoridad correctiva implícita. |
| BE05-DEC-021 | Reintentos diferenciados, sin duplicidad ni ampliación de autoridad. |
| BE05-DEC-022 | Cancelación sujeta a solicitud, autorización y condiciones; no cancelable después de solicitar la detención de ORION. |

Los criterios funcionales integrados A–D quedan aprobados: A) confirmación independiente del cierre de admisión; B) verificación externa de detención; C) conservación de la preparación anticipada de Backend; D) política integrada ante pérdida de comunicación. En particular, D preserva la diferencia entre finalización funcional y detención efectiva, y no permite que la segunda sustituya a la primera.

No se asigna un nuevo código BE05-DEC. Los criterios integrados se documentan como desarrollo funcional complementario de las decisiones ya aprobadas. La incorporación no declara resuelto el pendiente ni acredita implementación o pruebas.

---

## 24. Matriz de trazabilidad actualizada

| Decisión / conjunto | Fuente / relación | Estado documental en v2.6 | Pendientes conservados / propietario |
|---|---|---|---|
| FE03-DEC-007 | DES-M01; DT-BE v2.6 §11.33 | APROBADA; fundamento de BE-PEND-005.a/.b | Sincronización de referencias en futura versión DT-BE. |
| BE05-DEC-004 a 007 | FE03-DEC-007/008; §§14–17 | APROBADAS | Mecanismos, parámetros, integración y pruebas; DT-BE-05/07 según materia. |
| BE05-DEC-008 | Salto de numeración entre DEC-007 y DEC-009; búsquedas documentales e históricas registradas en la revisión integrada | EXCEPCIÓN DE TRAZABILIDAD DOCUMENTAL REGISTRADA — no recuperable en el corpus consultado | No se reconstruye contenido ni se asigna aprobación; si aparece fuente primaria, se incorporará mediante revisión futura. No se afirma inexistencia absoluta ni se renumera. |
| BE05-DEC-009 a 012 | DT-BE v2.6 §11.33; DES-M01; DT-BE-06 | APROBADAS | Mecanismos de identidad, verificación, confianza, custodia y recuperación técnica; DT-BE-05/06 según distribución. |
| BE05-DEC-013 | Historial conversacional del 21/11/2026; referencia interna en DEC-014; §21.7 | APROBADA; trazabilidad recuperada mediante reconstrucción histórica controlada. No existe transcripción normativa independiente literal en el corpus auditado. | Procedencia y salvedad de literalidad preservadas; mecanismos por plataforma en DT-BE-05/06. |
| BE05-DEC-014 | §22; diez reglas R01–R10 | APROBADA | Detalles técnicos del servicio nativo y supervisión por plataforma. |
| BE05-DEC-015 a 022 | Política de apagado coordinado; desarrollo funcional integrado en §23.17 | APROBADAS; modelo funcional y criterios integrados A–D incorporados | Protocolos, mensajes, APIs, mecanismos de supervisión, parámetros temporales, idempotencia, reapertura técnica, autorización concreta y pruebas; DT-BE-05 primario, DT-BE-06 para controles técnicos, DT-BE-07 para validación. |
| BE05-DEC-023 a 028 | Recuperación, residuales y terminación forzada | APROBADAS | Modelo funcional/estados: DT-BE-05; autorización, seguridad, limpieza e intervención técnica: DT-BE-06; pruebas: DT-BE-07. |
| BE05-DEC-029 | Recuperación del gestor; §23.16 | RESUELTA EN DISEÑO DOCUMENTAL — v2.4, preservada en v2.5 y v2.6 | Implementación, integración, mecanismos técnicos y pruebas permanecen fuera del cierre. |
| BE05-DEC-030 | Tratamiento de resultados `NO_CONCLUYENTE` durante `RUNNING`; §28 | APROBADA — 23/11/2026; incorporada en v2.7 | Parámetros cuantitativos, ventanas temporales y acciones de supervisión no aprobados; se mantienen pendientes en los documentos técnicos responsables. |
| P01–P15 / Bloques A–E / ESC-E01–E08 / G01–G12 / H06 | Desarrollo de BE05-DEC-029 | Estados aprobados/validados según §23.16 y matrices históricas | Persistencia, confianza, mecanismos técnicos, integración y pruebas según DT-BE-05/06/07. |
| SUSP-C01–SUSP-C06 / SUSP-R01–SUSP-R14 | Marco de suspensión asociado a DEC-029 | APROBADOS con cualificación de identificadores y continuidad de convención | Aplicación técnica por plataforma. |
| BE05-DEC-028-R01–R30 | Terminación forzada de procesos residuales | APROBADAS; códigos originales conservados | Mecanismos técnicos y autorización concreta pendientes en DT-BE-06; cobertura y pruebas en DT-BE-07. |
| BE05-PEND-008 | DT-BE-05 | PARCIALMENTE RESUELTO | DT-BE-05: modelo funcional; protocolos, parámetros, mecanismos e implementación pendientes. |
| BE06-PEND-010 | DT-BE-06 | PARCIALMENTE RESUELTO | DT-BE-06: seguridad, autorización, verificación y recuperación técnica; no duplicar ciclo funcional de DT-BE-05. |
| BE06-PEND-012 / BE07-PEND-004/008 | DT-BE-06 / DT-BE-07 | Según estados del documento maestro; no absorbidos por BE-PEND-005 | DT-BE-07 conserva plan/cobertura/ejecución/evidencias; verificar discrepancia de metadatos del Anexo G antes de armonizar. |

### 24.1 Interfaz y transferencia de responsabilidades DT-BE-05/06/07

| Tema | Responsable primario | Participación / límite |
|---|---|---|
| Ciclo de vida Backend/ORION: inicio, apagado, reinicio, estados, secuencias y transiciones | DT-BE-05 | DT-BE-06 referencia el modelo; no lo redefine. |
| Clasificación funcional, identidad/membresía de procesos, ciclo nuevo y recuperación funcional | DT-BE-05 | DT-BE-06 desarrolla controles de autorización, verificación confiable, limpieza segura y recuperación técnica. |
| Seguridad, permisos, autorización, verificación confiable, custodia de claves, limpieza/intervención | DT-BE-06 | Se limita a controles técnicos y de seguridad; no duplica el ciclo funcional. |
| Cobertura, plan, ejecución, resultados y evidencias de prueba | DT-BE-07 | DT-BE-06 aporta controles de seguridad que deben verificarse; aprobación del plan no acredita ejecución ni PASS. |
| BE05-PEND-008.a–b / BE06-PEND-010.a–b | FE03-DEC-007 como fundamento común | Preservar la separación/autoridad aprobada; evitar duplicación entre documentos. |
| BE05-PEND-008.c | DT-BE-05 | DT-BE-06 participa en autorización y controles técnicos de seguridad. |
| BE05-PEND-008.d | DT-BE-05 | DT-BE-06 cubre autorización, limpieza segura y recuperación técnica. |
| BE06-PEND-010.c–d | DT-BE-06 en los aspectos de seguridad/técnicos asignados | Secuencia funcional, clasificación y reglas del ciclo pertenecen a DT-BE-05. |
| BE06-PEND-012 / BE07-PEND-004/008 | DT-BE-07 para pruebas y evidencia; DT-BE-06 para controles de seguridad | Mantener los alcances especializados y sus referencias cruzadas. |

La distribución de esta tabla fue aprobada por el usuario como criterio de asignación documental. No crea una nueva decisión funcional ni modifica por sí misma DT-BE v2.6.

## 25. Matriz de pendientes actualizada

| Pendiente / aspecto | Estado | Tratamiento y condición restante |
|---|---|---|
| BE-PEND-005 | RESUELTO EN DISEÑO DOCUMENTAL | Alcance funcional, responsabilidades, límites de autoridad, decisiones, trazabilidad recuperable, matrices y transferencias consolidados. Excepciones y dependencias externas documentadas en §27. No implica implementación ni pruebas. |
| BE05-PEND-008.a–b | DEFINIDOS por FE03-DEC-007 | Mantener la separación de procesos y autoridad; no duplicar. |
| BE05-PEND-008.c | PARCIALMENTE RESUELTO | DT-BE-05 define modelo funcional de apagado/reinicio; señales, protocolos, parámetros, permisos y mecanismos técnicos permanecen pendientes según responsabilidad. |
| BE05-PEND-008.d | PARCIALMENTE RESUELTO | DT-BE-05 define reglas funcionales de residuales, ciclo nuevo y recuperación; DT-BE-06 define controles técnicos, autorización, limpieza segura y recuperación técnica. |
| BE06-PEND-010.a–b | DEFINIDOS por FE03-DEC-007 | Preservar FE03-DEC-007 y evitar duplicación. |
| BE06-PEND-010.c | PARCIALMENTE RESUELTO | DT-BE-06: seguridad, permisos, autorización y verificación técnica; secuencia funcional pertenece a DT-BE-05. |
| BE06-PEND-010.d | PARCIALMENTE RESUELTO | DT-BE-06: limpieza segura, intervención, permisos y recuperación técnica; clasificación y ciclo funcional pertenecen a DT-BE-05. |
| BE05-DEC-008 / AUD-005 | EXCEPCIÓN DE TRAZABILIDAD DOCUMENTAL REGISTRADA | No recuperable en el corpus consultado; no se reconstruye contenido ni se afirma inexistencia absoluta. Una eventual fuente primaria futura requerirá revisión controlada. |
| DT-BE-07 — estado del plan / Anexo G | OBSERVACIÓN EXTERNA DOCUMENTADA — VERIFICACIÓN FORMAL PENDIENTE | El catálogo v2.6 dice “APROBADO — PLAN DE PRUEBAS”; encabezado/historial de Anexo G dice “BORRADOR PARA REVISIÓN”. No se adopta ninguna de las dos afirmaciones como estado definitivo; verificar acta/registro antes de cambiar metadatos. No bloquea el cierre documental de BE-PEND-005. |
| DT-BE-07 — ejecución de pruebas | NO ACREDITADA | Requiere ejecución, resultados y evidencias; la aprobación del plan no equivale a PASS. |
| DT-BE-06 — aspectos técnicos | PENDIENTES según asignación | Seguridad, permisos, autorización, verificación confiable, claves, mecanismos externos, limpieza y recuperación técnica. |
| BE-PEND-007 / BE05-PEND-009 | Separado; según matriz maestra | Contrato de salud de ORION CORE/Message Broker no se absorbe en BE-PEND-005. |
| BE-PEND-012 / BE03-PEND-006 | Separado; según matriz maestra | Integración específica de ORION-ROBOTICS no se absorbe en BE-PEND-005. |
| DT-BE v2.6 — sincronización | DEPENDENCIA DE GOBERNANZA DOCUMENTAL PARA FUTURA VERSIÓN | Aclarar estados históricos frente a estado actual (incluida discrepancia de §12 con §11.33) y reflejar interfaz DT-BE-05/06/07; preservar la versión v2.6 sin modificación. La asignación y su interfaz quedan trazadas en este documento. |
| Resultados `NO_CONCLUYENTE` durante `RUNNING` | REGLA FUNCIONAL APROBADA — BE05-DEC-030 | Registro diagnóstico y acumulación trazable por agente, instancia y capacidad; sin transición automática. Umbrales, ventanas y acciones de supervisión pendientes. |
| Implementación, integración y despliegue | NO ACREDITADOS | Fuera del alcance de cierre documental de esta consolidación. |

## 26. Bitácora de consolidación

| Fecha | Actividad | Resultado |
|---|---|---|
| 21/11/2026 | Integración de BE05-DEC-015 a BE05-DEC-028 y sus alcances aprobados. | Incorporadas en el registro consolidado. |
| 21/11/2026 | Integración de P08–P15 y recuperación del estado de aprobación de P01–P07. | Incorporados; literalidad de P01–P07 pendiente de cotejo. |
| 21/11/2026 | Integración de Bloques A–E, G01–G12, condiciones de suspensión y H06. | Aprobaciones y grupos registrados; literalidad A01–E12 pendiente de cotejo. |
| 21/11/2026 | Actualización de matrices de trazabilidad y pendientes. | Estados técnicos externos conservados; BE-PEND-005 continúa parcialmente resuelto. |
| 21/11/2026 | Auditoría de cierre. | No se declara DEC029 resuelta documentalmente por las limitaciones explícitas de literalidad indicadas en §23.16.8. |
| 21/11/2026 | Consolidación v1.5 del modelo funcional integrado de apagado coordinado. | Se incorporan las transiciones normales, confirmaciones independientes de cierre de admisión, trayectorias paralelas de finalización, preparación anticipada de Backend, verificación externa de detención, pérdida de comunicación y cancelación. No se crean nuevas decisiones numeradas ni se alteran BE05-DEC-015 a BE05-DEC-022. |
| 21/11/2026 | Consolidación v1.6 de la política funcional integrada de apagado coordinado. | Se incorporan los criterios A–D aprobados y se desarrolla integralmente la pérdida de comunicación. Se explicita que la verificación externa de detención no sustituye la confirmación funcional explícita de finalización exigida por BE05-DEC-019. Se actualizan trazabilidad y pendientes; no se crea una nueva decisión numerada ni se modifican las decisiones aprobadas o DT-BE v2.5. |
| 21/11/2026 | Consolidación v1.7 y auditoría de trazabilidad del Bloque A de BE05-DEC-029. | Se incorporan las seis denominaciones originales recuperadas de A01–A06 y se registra expresamente que el bloque está aprobado, pero no cerrado documentalmente, por la falta de fidelidad de las denominaciones en v1.6 y porque aún no se dispone de la formulación normativa completa cotejada. No se crean reglas ni se modifica el contenido aprobado. |
| 21/11/2026 | Consolidación v1.8 y auditoría de cierre documental del Bloque B de BE05-DEC-029. | Se incorporan individualmente las formulaciones recuperadas B01–B11. Se verifican correspondencia temática, numeración, separación entre autorización/ejecución/verificación y coherencia interna. Se declara el Bloque B aprobado y cerrado documentalmente en ese alcance. Se preserva la distinción respecto de SUSP-R01–SUSP-R05. No se crean reglas nuevas ni se modifica la aprobación funcional. |
| 21/11/2026 | Consolidación v1.9 de los Bloques C–E y matriz ESC-E01–ESC-E08 de BE05-DEC-029. | Se incorporan C01–C08, D01–D10, E-R01–E-R12 y ocho escenarios como reconstrucción documental normativa basada en los alcances funcionales aprobados. Se preservan la aprobación funcional y H06. Se declara expresamente que las formulaciones no son transcripciones literales recuperadas del chat y que el cotejo de literalidad permanece pendiente. Se actualizan tablas, estado documental y trazabilidad. No se modifica DT-BE v2.5 ni se declara DEC029 resuelta en diseño documental. |
| 21/11/2026 | Auditoría de consistencia y consolidación v2.0. | Se corrige §23.16.2 para distinguir desarrollo reconstruido de cotejo de literalidad pendiente y se corrige el título/introducción de §23.16.4 para diferenciar formulaciones recuperadas y reconstruidas. Se registran HALL-01 y HALL-02 como resueltos editorialmente. No se modifican decisiones, reglas, aprobaciones ni identificadores. |
| 21/11/2026 | Aprobación e incorporación de la convención de identificadores cualificados — v2.1. | Se aplican `BC-C01`–`BC-C08` al Bloque C y `SUSP-C01`–`SUSP-C06` a las condiciones de suspensión. Se actualizan referencias cruzadas, matrices y auditoría; `SUSP-R01`–`SUSP-R05` permanece sin cambios. Se registra HALL-03 como resuelto en identificación documental. No se renumeran los códigos locales ni se modifica contenido normativo. |
| 21/11/2026 | Auditoría complementaria de identificadores y actualización de presentación — v2.2. | Se revisan el índice de bloques, alcance, auditoría y matrices; se cualifican las referencias restantes del Bloque C y de las condiciones de suspensión. Se registra HALL-04 como resuelto. Se recupera para el HTML la hoja de estilo personalizada de DT-BE v2.5 y se corrige el tratamiento de tablas mediante contenedores desplazables. No se modifican formulaciones normativas, decisiones ni aprobaciones. |
| 23/11/2026 | Consolidación documental v2.3 y pasada final de referencias cruzadas y estados. | Se integran las modificaciones de la auditoría integral; HALL-09–HALL-12 quedan resueltos en el alcance documentado. Se verifican tablas, códigos cualificados, referencias, estados y preservación de decisiones. No se declara BE05-DEC-029 resuelta en diseño documental ni BE-PEND-005 totalmente resuelto: permanecen pendientes los cotejos de literalidad y los desarrollos técnicos/validaciones externos al alcance documental. DT-BE v2.5 permanece intacto. |
| 23/11/2026 | Aprobación expresa de las formulaciones reconstruidas P01–P07 y A01–A06. | El usuario aprueba las formulaciones normativas propuestas para su incorporación en la consolidación v2.4. Se registra su carácter reconstruido y no literal; no se modifican las aprobaciones funcionales históricas ni se crean decisiones numeradas nuevas. |
| 23/11/2026 | Consolidación documental v2.4 y cierre de BE05-DEC-029 en diseño documental. | Se incorporan P01–P07 y A01–A06 como formulaciones reconstruidas y aprobadas expresamente; se validan las reconstrucciones C–E y ESC-E01–ESC-E08 contra los alcances funcionales, decisiones y precisiones aprobadas. Se actualizan matrices, estados, referencias y trazabilidad. BE05-DEC-029 se declara RESUELTA EN DISEÑO DOCUMENTAL. No se atribuye literalidad histórica a las reconstrucciones ni se acredita implementación, integración o pruebas. DT-BE v2.5 permanece intacto. |
| 23/11/2026 | Consolidación documental v2.5 y actualización integrada de alcance, responsabilidades, estados, matrices y trazabilidad. | Se incorpora BE05-DEC-013 mediante reconstrucción histórica controlada con procedencia conversacional explícita y salvedad de literalidad; DEC-008 permanece como brecha abierta. Se actualizan los estados de .d y de los pendientes BE05/BE06, se separa diseño funcional de mecanismos técnicos y ejecución de pruebas, se incorpora la interfaz de responsabilidades DT-BE-05/06/07 y se registra la discrepancia formal de DT-BE-07. Se conserva BE-PEND-005 PARCIALMENTE RESUELTO en esa versión. DT-BE v2.6 no se modifica. |
| 23/11/2026 | Cierre documental v2.6 de BE-PEND-005. | Se cierra AUD-005 como excepción de trazabilidad documental no recuperable en el corpus consultado, sin inferir contenido ni afirmar inexistencia absoluta. Se verifica la consistencia de §§3, 4, 6, 10, 21.7, 22, 23–27; se sincronizan estados, matrices, referencias y transferencias; se conserva la procedencia reconstruida de DEC-013 y la reserva de literalidad; se documenta la discrepancia DT-BE-07 y la sincronización futura de DT-BE v2.6 como dependencias externas no bloqueantes. Se declara BE-PEND-005 RESUELTO EN DISEÑO DOCUMENTAL. No se acredita implementación, integración, despliegue ni pruebas. DT-BE v2.6 permanece intacto. |
| 23/11/2026 | Consolidación acumulativa v2.7 e incorporación de BE05-DEC-030. | Se incorpora la regla aprobada para resultados `NO_CONCLUYENTE` durante `RUNNING`, con registro diagnóstico y acumulación trazable por agente, instancia y capacidad; se establece que un resultado satisfactorio interrumpe la secuencia de esa capacidad. Se actualizan matrices y trazabilidad. No se fijan umbrales, ventanas temporales, acciones de supervisión ni transiciones automáticas. Se conserva el cierre en diseño documental y no se acredita implementación ni pruebas. |

## 27. Cierre documental de BE-PEND-005

**Estado:** RESUELTO EN DISEÑO DOCUMENTAL  
**Versión de cierre:** 2.6  
**Fecha:** 23/11/2026

### 27.1 Declaración de cierre

BE-PEND-005 se declara **RESUELTO EN DISEÑO DOCUMENTAL**. En esta versión quedan consolidados y trazados el alcance del gestor de arranque independiente, la separación de procesos Backend/ORION, las responsabilidades y límites de autoridad, el inicio secuencial, la supervisión, el apagado coordinado, la cancelación, el tratamiento de apagado incompleto, la clasificación de procesos residuales, las condiciones para un nuevo ciclo, la intervención excepcional y la recuperación del gestor.

La declaración se limita al diseño documental y a la asignación verificable de los desarrollos que exceden este documento. No significa que todos los mecanismos técnicos estén especificados ni que el sistema se encuentre implementado, integrado, desplegado o probado.

### 27.2 Verificación de los criterios de cierre

| Criterio | Resultado | Evidencia / tratamiento |
|---|---|---|
| CG-01 — Delimitación vigente del alcance | CUMPLIDO | §§3.3, 4, 5–7 y 10 distinguen reglas funcionales incorporadas de mecanismos técnicos transferidos. |
| CG-02 — Trazabilidad de decisiones | CUMPLIDO CON EXCEPCIÓN DOCUMENTADA | DEC-013 se incorpora mediante reconstrucción histórica controlada y procedencia explícita (§21.7). DEC-008 queda registrada como excepción no recuperable en el corpus consultado; no se inventa contenido ni se afirma inexistencia absoluta (§24–25). |
| CG-03 — Cobertura funcional integral | CUMPLIDO | Inicio, supervisión, apagado, cancelación, apagado incompleto, procesos residuales, intervención, recuperación y suspensión quedan cubiertos o delimitados en §§14–23. |
| CG-04 — Coherencia interna | CUMPLIDO | Estados, alcance, decisiones, matrices y bitácora se armonizan en §§3, 4, 10, 21–27. La reserva de literalidad de DEC-013 se mantiene explícita. |
| CG-05 — Transferencias completas | CUMPLIDO | La matriz §24.1 identifica responsable primario, participación y límites de DT-BE-05/06/07; §25 conserva el estado de cada pendiente y su receptor. |
| CG-06 — Matrices y estados sincronizados | CUMPLIDO EN EL ÁMBITO DE BE-PEND-005 | §§24–25 separan cierre de diseño documental, pendientes técnicos y validación. Las diferencias históricas del DT-BE v2.6 y la discrepancia de metadatos DT-BE-07 quedan registradas como dependencias externas, sin alterar sus fuentes. |
| CG-07 — Auditoría y control de versiones | CUMPLIDO | v2.6 es acumulativa respecto de v2.5; la bitácora es aditiva; las versiones anteriores y DT-BE v2.6 se preservan sin sobrescritura. |
| CG-08 — Aprobación formal del cierre | CUMPLIDO | El usuario solicitó expresamente cerrar BE-PEND-005 a nivel documental en esta interacción; esta versión materializa ese cierre. |

### 27.3 Excepciones y reservas preservadas

1. **BE05-DEC-008:** no se recuperó un registro identificable de fuente, contenido o aprobación en el corpus documental e histórico consultado. Se cierra la observación como excepción de trazabilidad no recuperable en dicho corpus. Esto no demuestra que la decisión nunca haya existido ni descarta que aparezca una fuente primaria en otro repositorio. No se reconstruye, renumera ni atribuye contenido.
2. **BE05-DEC-013:** su aprobación histórica del 21/11/2026 se recuperó del historial conversacional y se incorporó como reconstrucción documental controlada. No se dispone de transcripción normativa independiente literal; esta reserva permanece visible en §21.7 y en las matrices.
3. **DT-BE-07:** se conserva la discrepancia entre el catálogo de DT-BE v2.6 y el encabezado/historial del Anexo G. No se afirma un estado formal definitivo del plan hasta verificar el registro de aprobación. Tampoco se afirma ejecución, resultados ni PASS.
4. **DT-BE v2.6:** las diferencias de estado histórico de su matriz maestra y la incorporación material de la interfaz DT-BE-05/06/07 quedan para una futura versión controlada. La fuente v2.6 no se modifica en este cierre.
5. **Desarrollos técnicos y pruebas:** APIs, servicios nativos, protocolos, parámetros, permisos, mecanismos de seguridad, persistencia, integración, despliegue y pruebas permanecen en DT-BE-05/06/07 y pendientes receptores relacionados, según la matriz de transferencia.

### 27.4 Efecto del cierre

- BE-PEND-005: **RESUELTO EN DISEÑO DOCUMENTAL**.
- BE-PEND-005.a y .b: **RESUELTOS EN DISEÑO DOCUMENTAL**.
- BE-PEND-005.d: **RESUELTO EN DISEÑO DOCUMENTAL EN SU ALCANCE FUNCIONAL**; mecanismos técnicos transferidos.
- BE05-PEND-008 y BE06-PEND-010: conservan sus estados parciales en los documentos receptores para los aspectos técnicos que les corresponden.
- DT-BE-07: mantiene pendientes la verificación de metadatos y la ejecución/evidencia de pruebas.
- Implementación, integración, despliegue y pruebas: **NO ACREDITADOS POR ESTE DOCUMENTO**.

El cierre de BE-PEND-005 no cancela ni absorbe los pendientes técnicos asignados a los documentos receptores, ni autoriza acciones operativas que no estén definidas y aprobadas en sus respectivos ámbitos.



## 28. BE05-DEC-030 — Tratamiento de resultados NO_CONCLUYENTE durante RUNNING

### 28.1 Registro formal

| Campo | Valor |
|---|---|
| **Identificador** | BE05-DEC-030 |
| **Tema** | Tratamiento de resultados `NO_CONCLUYENTE` obtenidos durante la supervisión funcional de disponibilidad mientras el agente se encuentra en `RUNNING`. |
| **Aprobación** | Aprobada expresamente por el usuario en la conversación del 23/11/2026. |
| **Estado** | APROBADA — incorporada en diseño documental v2.7. |
| **Ámbito** | Supervisión funcional de disponibilidad realizada por Backend mediante el adaptador correspondiente. No altera la responsabilidad del gestor independiente sobre la supervisión de ejecución de procesos. |

### 28.2 Regla para un resultado individual

Un resultado individual `NO_CONCLUYENTE` obtenido mientras el agente permanece en `RUNNING`:

1. No modifica por sí solo el estado operativo principal del agente.
2. No constituye, por sí solo, evidencia suficiente de funcionamiento correcto.
3. Tampoco constituye, por sí solo, evidencia de falla.
4. Se conserva como información diagnóstica y trazable, sin convertirlo en un estado operativo adicional.

La regla se aplica al resultado de la comprobación y no presupone una causa técnica determinada para su carácter no concluyente.

### 28.3 Acumulación y trazabilidad

Los resultados `NO_CONCLUYENTE` sucesivos durante `RUNNING` se acumulan como observaciones diagnósticas trazables. La trazabilidad deberá permitir distinguir, como mínimo:

- el agente al que corresponde el resultado;
- la instancia concreta de ejecución a la que corresponde;
- la capacidad funcional comprobada.

La acumulación se mantiene diferenciada por la combinación agente–instancia–capacidad. Un resultado satisfactorio para una capacidad interrumpe la secuencia de resultados no concluyentes correspondiente a esa misma capacidad, sin borrar el historial previamente registrado ni alterar secuencias de otras capacidades.

Esta regla define el criterio de continuidad y trazabilidad, pero no establece una cantidad de resultados, un contador normativo, una ventana temporal ni una condición cuantitativa de escalamiento.

### 28.4 Autoridad y ausencia de transiciones automáticas

La acumulación de resultados `NO_CONCLUYENTE` no produce por sí misma una transición automática del estado operativo, ni autoriza al Backend o al gestor de arranque a iniciar, detener, reiniciar, recuperar o terminar procesos.

Se preserva la separación aprobada entre:

- supervisión de ejecución de procesos, a cargo del gestor independiente;
- supervisión de disponibilidad funcional, a cargo del Backend mediante adaptador;
- registro diagnóstico, que no equivale a una decisión de ciclo de vida ni sustituye el estado operativo principal.

Cualquier acción posterior requerirá una política explícita, aprobada y asignada al documento responsable. Esta decisión no crea dicha política.

### 28.5 Cuestiones expresamente pendientes

No quedan definidos ni aprobados en BE05-DEC-030:

1. Umbrales o cantidades de resultados `NO_CONCLUYENTE`.
2. Ventanas temporales, intervalos o períodos de observación.
3. Reglas de vencimiento, reinicio o retención de acumulaciones.
4. Acciones de supervisión, escalamiento, notificación o intervención asociadas.
5. Protocolos, señales, payloads, timeouts, reintentos o parámetros del adaptador.
6. Transiciones de estado operativo derivadas de la acumulación.

Estos aspectos requieren análisis, cotejo de dependencias y aprobación específica en los documentos técnicos responsables. No se completan por inferencia en esta versión.

### 28.6 Cotejo de coherencia documental

| Fuente / decisión | Aspecto cotejado | Resultado |
|---|---|---|
| BE05-DEC-005 | Separación entre supervisión de procesos y disponibilidad funcional. | COHERENTE: el resultado funcional corresponde al Backend; no se traslada al gestor la determinación de disponibilidad funcional. |
| BE05-DEC-006 | Detección de anomalías y autorización de acciones correctivas. | COHERENTE: el resultado diagnóstico no concede autoridad correctiva. |
| BE05-DEC-007 | Coordinación de acciones de ciclo de vida por el gestor independiente. | COHERENTE: no se habilitan acciones automáticas ni se altera la autoridad del gestor. |
| BE05-DEC-014 | Responsabilidades y límites del gestor de arranque. | COHERENTE: se conserva la separación entre ejecución de procesos y disponibilidad funcional. |
| BE06-DEC-006 | Estado operativo principal separado de información diagnóstica. | COHERENTE: `NO_CONCLUYENTE` se conserva como diagnóstico y no como estado adicional. |
| DT-BE-05/06/07 | Parámetros, acciones, controles técnicos y pruebas. | PENDIENTE DE DESARROLLO EN LOS DOCUMENTOS RESPONSABLES; esta decisión no fija sus contenidos. |

### 28.7 Efecto sobre el estado documental

BE05-DEC-030 queda **APROBADA EN DISEÑO DOCUMENTAL**. Se incorpora a la consolidación de BE-PEND-005 sin reabrir ni invalidar el cierre documental de las decisiones y alcances anteriores.

El estado global de BE-PEND-005 permanece **RESUELTO EN DISEÑO DOCUMENTAL**. La aprobación no acredita implementación, integración, despliegue ni pruebas. Los parámetros cuantitativos y las acciones de supervisión expresamente pendientes permanecen asignados a los documentos técnicos responsables.
