# GIAR-ORION — BE-PEND-008
## Gestión de configuración, atomicidad y concurrencia

**Identificador:** BE-PEND-008  
**Versión:** 0.1  
**Fecha:** 29/11/2026  
**Estado:** DISEÑO DOCUMENTAL CONSOLIDADO — DECISIONES TÉCNICAS APROBADAS  
**Línea base:** DT-BE — Diseño Técnico Integral del Backend GIAR-ORION v3.2  
**Documento de referencia principal:** DT-BE v3.2, Anexo D (DT-BE-04 v0.1), y Anexo G (DT-BE-07 v0.1).

---

## Control documental

| Campo | Valor |
|---|---|
| Código | BE-PEND-008 |
| Título | Gestión de configuración, atomicidad y concurrencia |
| Versión | 0.2 |
| Estado | Consolidación revisada; hallazgos de auditoría registrados |
| Fecha de emisión | 29/11/2026 |
| Línea base documental | DT-BE v3.2 |
| Responsable funcional de aprobación | Usuario / dirección del proyecto GIAR-ORION |
| Implementación | No acreditada por este documento |
| Pruebas ejecutadas | No acreditadas por este documento |

### Historial de versiones

| Versión | Fecha | Descripción |
|---|---|---|
| 0.2 | 29/11/2026 | Revisión integral de v0.1. Incorpora AUD-BE-PEND-008, registra ocho hallazgos, precisa sus tratamientos y formalizaciones receptoras pendientes. Conserva sin cambios los 30 criterios funcionales y las 14 decisiones técnicas aprobadas. No acredita implementación ni ejecución de pruebas. |
| 0.1 | 29/11/2026 | Primera consolidación de BE-PEND-008. Incorpora los criterios funcionales A-01 a E-05 y las decisiones técnicas T-01 a T-14 aprobadas expresamente. Establece alcance, responsabilidades, límites y criterios de verificación. No acredita implementación ni ejecución de pruebas. |

### Convenciones de estado

- **APROBADO:** decisión aprobada expresamente dentro del alcance indicado.
- **PENDIENTE DE FORMALIZACIÓN EN DOCUMENTO RELACIONADO:** aspecto cuya responsabilidad corresponde a otro documento.
- **PLANIFICADO / NO EJECUTADO:** prueba definida pero sin evidencia de ejecución.
- **NO ACREDITADO:** no existe evidencia suficiente en esta consolidación para declarar implementación, integración o conformidad empírica.

---

# 1. Objetivo

Definir los requisitos funcionales y las decisiones técnicas aprobadas para gestionar la configuración global del Backend de GIAR-ORION, garantizando:

- validación de candidatas antes de su aplicación;
- preservación de la última configuración efectiva válida;
- consistencia de operaciones que afectan varios archivos;
- control de concurrencia y prevención de sobrescrituras silenciosas;
- detección y evaluación de cambios externos;
- conservación y reconstrucción de versiones;
- separación entre persistencia y aplicación;
- trazabilidad de cada operación;
- verificación de garantías en Windows 11 y Ubuntu.

BE-PEND-008 consolida las decisiones aprobadas para este pendiente. No sustituye ni reescribe las fuentes normativas de DT-BE v3.2, DES-M01, REG-001 ni los documentos especializados relacionados.

# 2. Alcance

## 2.1. Incluido

1. Gestión de configuración candidata, persistida y efectiva.
2. Validación de archivos y conjuntos lógicos.
3. Escritura segura de archivos individuales.
4. Transacciones lógicas multiarchivo.
5. Versionado lógico, huellas SHA-256 y control de versión base.
6. Serialización de escrituras y lecturas consistentes.
7. Detección de cambios externos.
8. Tratamiento de eventos duplicados y escrituras incompletas.
9. Conservación de versiones recuperables.
10. Tratamiento de archivos físicos ante cambios externos inválidos.
11. Aplicación dinámica y comportamiento ante fallos.
12. Representación reconstruible de candidatas.
13. Trazabilidad estructurada por operación.
14. Verificación multiplataforma y plan de pruebas.

## 2.2. Fuera del alcance

Este documento no define ni reemplaza:

- contratos REST, endpoints, payloads ni códigos HTTP;
- autenticación, autorización, gestión de secretos ni endurecimiento de seguridad;
- política general de auditoría operativa, destino físico, rotación, retención y permisos de logs;
- política general de backups, retención, cifrado y restauración;
- ciclo de vida operativo de agentes;
- política de arranque ante configuración ausente o inválida;
- permisos de escritura sobre `avatar_config.json` y `voice_config.json`;
- implementación, despliegue o resultados de pruebas.

Estos asuntos se derivan a los documentos responsables indicados en §5.

# 3. Fuentes normativas y antecedentes

## 3.1. Línea base

La línea base de esta primera versión es **DT-BE v3.2**. En particular:

- **Anexo D — DT-BE-04 v0.1:** gestión de configuración global, autoridad de escritura, modelo de validación, persistencia, cambios externos, concurrencia, aplicación dinámica y trazabilidad.
- **Anexo G — DT-BE-07 v0.1:** plan de pruebas y validación multiplataforma del Backend.
- **DES-M01 v0.3:** decisiones funcionales y autoridad sobre configuración global.
- **REG-001 v1.4:** especificación funcional maestra, en lo que resulte aplicable.

## 3.1.1. Identificación del pendiente general y de los subpendientes de DT-BE-04

`BE-PEND-008` identifica el pendiente general del Backend registrado en DT-BE-01/DT-BE. No debe confundirse con los identificadores subordinados `BE04-PEND-*` utilizados dentro de DT-BE-04. En particular, `BE04-PEND-008` es un subpendiente del documento especializado y no es el mismo artefacto documental que `BE-PEND-008`.

## 3.2. Autoridad y ubicación de configuración

La configuración global conserva la ubicación aprobada:

```text
GIAR-ORION/
└── Interfaces/
    └── Configuration/
        ├── agents_registry.json
        ├── agents_display.json
        └── Schemas/
            ├── agent.schema.json
            ├── agents_registry.schema.json
            └── agents_display.schema.json
```

Se mantienen los límites de autoridad:

- `agents_registry.json`: Backend es el único escritor autorizado, conforme a M01-DEC-004.
- `agents_display.json`: Backend administra las modificaciones autorizadas; los cambios externos deben detectarse y evaluarse.
- Esquemas globales: su definición y versionado son controlados; el mecanismo de actualización no queda resuelto por este pendiente.
- `avatar_config.json` y `voice_config.json`: permanecen en `Interfaces/Avatars/<AGENT_ID>/`. No se extiende automáticamente a estos archivos la autoridad de escritura definida para el registro global.
- Frontend solicita operaciones mediante Backend/API y no modifica directamente los archivos.

## 3.3. Distinciones de estado

Se mantienen diferenciados:

- **Configuración persistida:** contenido actualmente almacenado en los archivos.
- **Configuración candidata:** contenido recibido o detectado que aún debe completar validación y aplicación.
- **Configuración efectiva:** última versión validada que utiliza el Backend.
- **Última configuración válida recuperable:** versión válida conservada para recuperación cuando la persistida resulte inválida, incompleta o inaccesible.

La configuración efectiva no se sustituye antes de completar satisfactoriamente las validaciones y la aplicación controlada.

# 4. Criterios funcionales aprobados

Los siguientes 30 criterios fueron aprobados expresamente y constituyen requisitos funcionales rectores de BE-PEND-008.

## 4.1. Bloque A — Validación, candidata y aplicación dinámica

| ID | Criterio aprobado |
|---|---|
| A-01 | Toda modificación genera una candidata diferenciada de la configuración efectiva. |
| A-02 | La candidata debe superar los niveles de validación aplicables. |
| A-03 | Una candidata inválida se rechaza sin reemplazar la configuración efectiva. |
| A-04 | Validación, persistencia y aplicación son etapas diferenciadas e identificables. |
| A-05 | La configuración efectiva cambia únicamente después de una aplicación satisfactoria. |
| A-06 | Los cambios externos pasan por el mismo proceso de evaluación y validación que las modificaciones administrativas, respetando sus diferencias de origen y autorización. |
| A-07 | Ante un fallo de aplicación se conserva la configuración efectiva anterior; el tratamiento de persistencia y recuperación se coordina con las decisiones de atomicidad y con DT-BE-06. |

## 4.2. Bloque B — Atomicidad y persistencia

| ID | Criterio aprobado |
|---|---|
| B-01 | Una escritura incompleta no sustituye una versión válida. |
| B-02 | Una modificación que afecta varios archivos de una unidad lógica preserva la consistencia del conjunto. |
| B-03 | Una operación no se considera efectiva si sólo se persistió una parte del conjunto. |
| B-04 | Ante un fallo de persistencia no se reconoce una combinación parcial como configuración efectiva válida. |
| B-05 | Debe poder determinarse la versión persistida y la versión efectiva de forma independiente. |
| B-06 | Las garantías de escritura y reemplazo deben verificarse en Windows 11 y Ubuntu. |

## 4.3. Bloque C — Concurrencia y control de versiones

| ID | Criterio aprobado |
|---|---|
| C-01 | Cada modificación identifica la versión sobre la que fue preparada. |
| C-02 | Antes de persistir se verifica que la versión base continúe vigente. |
| C-03 | Se impiden sobrescrituras silenciosas de cambios posteriores. |
| C-04 | Un conflicto se identifica como no aplicado y se distingue de un rechazo de validación o un fallo de persistencia. |
| C-05 | Los cambios externos participan del mismo control de concurrencia. |
| C-06 | Las lecturas son coherentes y no mezclan datos de versiones distintas de una misma unidad lógica. |

## 4.4. Bloque D — Trazabilidad

| ID | Criterio aprobado |
|---|---|
| D-01 | Cada operación tiene identificación individual. |
| D-02 | Debe poder reconstruirse la versión de configuración de origen. |
| D-03 | Debe poder reconstruirse la configuración candidata evaluada. |
| D-04 | Debe poder determinarse el resultado de las validaciones aplicables. |
| D-05 | Deben distinguirse los resultados de persistencia y aplicación, incluyendo las etapas no alcanzadas. |
| D-06 | Deben poder determinarse independientemente la versión persistida y la versión efectivamente aplicada. |

## 4.5. Bloque E — Multiplataforma

| ID | Criterio aprobado |
|---|---|
| E-01 | No se presumen garantías equivalentes de escritura, reemplazo y sincronización entre Windows 11 y Ubuntu. |
| E-02 | Los mecanismos técnicos deben tener garantías documentadas para las plataformas objetivo. |
| E-03 | Un mecanismo que no satisface la garantía requerida no es válido sin una solución alternativa aprobada. |
| E-04 | Las diferencias internas de implementación no deben producir resultados funcionales incompatibles. |
| E-05 | La conformidad requiere evidencia identificable por plataforma. |

# 5. Responsabilidades y límites documentales

| Documento | Responsabilidad relacionada | Límite para BE-PEND-008 |
|---|---|---|
| DT-BE-03 | Contratos API, endpoints, payloads, respuestas y códigos HTTP. | BE-PEND-008 fija requisitos funcionales de concurrencia y resultados; DT-BE-03 formaliza los contratos API. |
| DT-BE-04 | Gestión de configuración global. | Es el antecedente técnico directo; las decisiones de este pendiente complementan y precisan sus aspectos parciales. |
| DT-BE-05 / DES-M16 | Ciclo de vida, arranque, detención y supervisión de agentes. | No se redefinen estados ni transiciones operativas. |
| DT-BE-06 | Seguridad, autorización, secretos, auditoría operativa, backups y recuperación. | Recibe los aspectos de seguridad, almacenamiento/retención de trazabilidad y política de recuperación que le corresponden. |
| DT-BE-07 | Pruebas y evidencias técnicas. | Recibe la cobertura y los criterios de verificación; la ejecución debe registrarse en ese marco. |

No se absorben en BE-PEND-008 los pendientes independientes de autenticación/autorización/secretos, catálogo de errores y recuperación general, ciclo de vida ni salud funcional de ORION CORE/Message Broker.

# 6. Decisiones técnicas aprobadas

Las decisiones T-01 a T-14 fueron aprobadas expresamente. Su aprobación corresponde al diseño documental y no acredita implementación ni pruebas satisfactorias.

## 6.1. T-01 — Escritura segura de un archivo individual

**Estado: APROBADA.**

Adoptar escritura temporal, sincronización, validación y reemplazo mediante un adaptador específico por plataforma. Las garantías efectivas quedan sujetas a la verificación definida en T-13.

Límites:
- el temporal se prepara sin sustituir anticipadamente el archivo válido;
- la candidata temporal se relee y valida antes del reemplazo;
- el reemplazo se ejecuta mediante la operación apropiada de la plataforma;
- el éxito de una operación de reemplazo no se interpreta automáticamente como prueba de durabilidad ante cualquier tipo de interrupción;
- T-01 no implica atomicidad multiarchivo.

## 6.2. T-02 — Transacción lógica multiarchivo

**Estado: APROBADA.**

Adoptar una transacción lógica multiarchivo mediante preparación, diario de operaciones, versiones recuperables, publicación controlada y recuperación.

La unidad lógica debe:
1. identificar todos los archivos afectados;
2. obtener revisión y huella de la versión base;
3. preparar los nuevos contenidos;
4. validar archivos y conjunto;
5. registrar la operación y su estado en el diario;
6. conservar referencias recuperables a la versión anterior;
7. aplicar los reemplazos bajo exclusión de escrituras;
8. verificar el conjunto persistido;
9. confirmar la transacción;
10. publicar la nueva instantánea efectiva;
11. permitir recuperación determinista ante interrupciones.

La atomicidad es lógica y depende del protocolo de coordinación y recuperación. No se afirma que el sistema de archivos proporcione una transacción física multiarchivo.

La posible evolución hacia generaciones inmutables y un manifiesto de publicación no modifica por sí misma las rutas aprobadas; cualquier cambio de resolución de rutas requiere evaluación y aprobación arquitectónica independiente.

## 6.3. T-03 — Identificación de versiones y huellas

**Estado: APROBADA.**

Adoptar una revisión lógica creciente junto con una huella SHA-256. La revisión identifica el orden lógico de las versiones; la huella permite verificar la identidad e integridad del contenido.

La forma exacta de canonicalización, representación de huella de conjunto y contrato API debe respetar las fuentes normativas y formalizarse en los documentos responsables cuando corresponda. No se declara aprobado un algoritmo de canonicalización no incluido expresamente en esta decisión.

## 6.4. T-04 — Exclusión y serialización de escrituras

**Estado: APROBADA.**

Adoptar publicación serializada y control optimista de versión base. Se deben impedir sobrescrituras silenciosas incluso cuando intervengan procesos diferentes.

La serialización protege las operaciones de publicación; el control optimista detecta que la versión sobre la que se preparó una candidata dejó de ser vigente.

## 6.5. T-05 — Lectura consistente

**Estado: APROBADA.**

Adoptar instantáneas inmutables para lecturas coherentes. Una operación de lectura utiliza una única instantánea y no combina archivos pertenecientes a versiones distintas de una misma unidad lógica.

## 6.6. T-06 — Detección de cambios externos

**Estado: APROBADA.**

Adoptar un mecanismo híbrido: observador de eventos del sistema de archivos más reconciliación periódica.

El observador actúa como mecanismo de notificación, no como autoridad definitiva sobre el contenido. La reconciliación compara el estado real con el estado conocido y permite detectar eventos perdidos o cambios no notificados.

## 6.7. T-07 — Eventos duplicados y escrituras externas incompletas

**Estado: APROBADA.**

Adoptar agrupamiento y estabilización de eventos, lectura completa, verificación mediante huellas y reconciliación ante eventos perdidos.

Una notificación no demuestra por sí sola que un archivo terminó de escribirse. La estabilidad debe comprobarse antes de procesar la candidata. Los eventos repetidos que representan el mismo contenido no deben generar modificaciones independientes.

## 6.8. T-08 — Conservación de versiones recuperables

**Estado: APROBADA.**

Adoptar conservación de versiones históricas inmutables y recuperables. Cada versión conservada debe permitir verificar su contenido y su relación con la operación que la generó.

La ubicación, cantidad, retención, permisos, protección y política de restauración se coordinan con DT-BE-06. La recuperación de una versión anterior se registra como una operación nueva; no modifica el historial original.

## 6.9. T-09 — Archivos físicos ante cambios externos inválidos

**Estado: APROBADA.**

Ante un cambio externo inválido:
- se conserva el archivo físico modificado;
- se rechaza su contenido como candidata;
- se mantiene la última configuración efectiva válida;
- se conserva la información necesaria para reconstruir la evaluación;
- no se restaura automáticamente el archivo físico anterior.

La restauración física automática no se realiza silenciosamente. Cualquier mecanismo de restauración posterior deberá constituir una operación explícita, trazable y coordinada con DT-BE-06.

## 6.10. T-10 — Fallo durante la aplicación dinámica

**Estado: APROBADA.**

Adoptar preparación previa de las estructuras internas y publicación controlada de la nueva configuración efectiva.

Ante un fallo:
- no se declara efectiva la candidata;
- se conserva la configuración efectiva anterior;
- se mantiene identificada la versión persistida;
- se mantiene identificada la versión efectiva;
- se registra el resultado fallido de aplicación;
- se conserva la información necesaria para recuperación.

La persistencia satisfactoria no equivale a aplicación satisfactoria. La recuperación se ejecuta como operación controlada y trazable.

## 6.11. T-11 — Representación y reconstrucción de candidatas

**Estado: APROBADA.**

Cada candidata evaluada cuenta con una representación inmutable, identificable y reconstruible, que permita recuperar:
- contenido exacto de los archivos evaluados o referencia inmutable verificable;
- origen de la modificación;
- versión base;
- versión candidata;
- archivos afectados;
- huellas individuales y del conjunto;
- versiones de esquemas utilizadas;
- resultados de validación;
- resultados de persistencia y aplicación.

Una corrección posterior constituye una nueva candidata y una nueva operación. No se modifica retroactivamente la representación histórica.

## 6.12. T-12 — Formato y almacenamiento de trazabilidad

**Estado: APROBADA.**

Adoptar trazabilidad estructurada, correlacionada e inmutable por operación, con eventos diferenciados por etapa y capacidad de reconstrucción histórica.

La trazabilidad debe permitir distinguir:
- etapas iniciadas y completadas;
- etapas rechazadas o fallidas;
- etapas no alcanzadas;
- versión base, candidata, persistida y efectiva;
- origen y resultado de la operación.

El formato físico, almacenamiento, seguridad, destino, rotación y retención se coordinan con DT-BE-06. No se registran secretos ni se copia innecesariamente contenido sensible.

Los nombres de eventos y ejemplos de registros que se utilicen durante la implementación son identificadores conceptuales hasta su formalización en los documentos responsables. No constituyen contratos API ni códigos HTTP.

## 6.13. T-13 — Verificación de garantías reales por plataforma

**Estado: APROBADA.**

Adoptar validación diferenciada por plataforma de las garantías de escritura, sincronización, reemplazo, metadatos y recuperación en Windows 11 y Ubuntu.

La verificación debe identificar, al menos:
- versión y compilación del sistema operativo;
- sistema de archivos;
- tipo de almacenamiento y condiciones relevantes del entorno;
- versión de Python y dependencias;
- API o biblioteca utilizada;
- permisos y configuración;
- procedimiento de escritura, sincronización y reemplazo;
- comportamiento ante interrupciones y recuperación;
- limitaciones y resultados observados.

No se presume equivalencia entre plataformas. Si una garantía requerida no se demuestra, el mecanismo no se declara conforme sin una alternativa aprobada.

## 6.14. T-14 — Pruebas de concurrencia, fallos parciales y consistencia

**Estado: APROBADA.**

Adoptar una suite de pruebas que cubra concurrencia, interrupciones, fallos parciales, consistencia, aplicación dinámica, cambios externos, reconstrucción y recuperación.

Las pruebas deben ejecutarse en entornos controlados, sin utilizar datos reales de producción. La suite específica propuesta en §10 complementa la cobertura de DT-BE-07 y no reemplaza ni renumera sus casos existentes.

# 7. Modelo operativo integrado

## 7.1. Flujo general

```text
CAMBIO ADMINISTRATIVO O EXTERNO
              |
              v
      DETECCIÓN / RECEPCIÓN
              |
              v
       AGRUPAMIENTO DE EVENTOS
              |
              v
      VERIFICACIÓN DE ESTABILIDAD
              |
              v
          LECTURA COMPLETA
              |
              v
       REVISIÓN + SHA-256
              |
              v
       CREACIÓN DE CANDIDATA
              |
              v
       REPRESENTACIÓN INMUTABLE
              |
              v
       VALIDACIÓN DEL CONJUNTO
              |
         +----+----+
         |         |
       INVÁLIDA   VÁLIDA
         |         |
         v         v
       RECHAZO   CONTROL DE VERSIÓN BASE
         |         |
         |      +--+--+
         |      |     |
         |   CONFLICTO SIN CONFLICTO
         |      |     |
         |      v     v
         |    NO APLICAR PREPARAR TRANSACCIÓN
         |              |
         |              v
         |         DIARIO / RECUPERACIÓN
         |              |
         |              v
         |         PERSISTENCIA CONTROLADA
         |              |
         |              v
         |         VERIFICACIÓN DEL CONJUNTO
         |              |
         |              v
         |         PREPARACIÓN INTERNA
         |              |
         |              v
         |         PUBLICACIÓN CONTROLADA
         |              |
         |              v
         |         NUEVA CONFIGURACIÓN EFECTIVA
         |              |
         +--------------+
                        |
                        v
               TRAZABILIDAD POR ETAPA
```

## 7.2. Invariantes

1. Una candidata inválida no sustituye la configuración efectiva.
2. Una versión base obsoleta no se persiste silenciosamente.
3. Una operación multiarchivo no publica un conjunto parcial como efectivo.
4. Una lectura utiliza una instantánea coherente.
5. La versión persistida y la versión efectiva se identifican independientemente.
6. Un fallo de aplicación no sustituye la configuración efectiva anterior.
7. Un cambio externo inválido no provoca restauración física automática.
8. Los eventos duplicados no se interpretan como cambios de contenido cuando las huellas demuestran identidad.
9. Una candidata evaluada y sus resultados históricos no se modifican retroactivamente.
10. Toda operación conserva trazabilidad suficiente para reconstruir las etapas alcanzadas y no alcanzadas.

# 8. Modelo de validación

Se mantienen los niveles de validación establecidos por DT-BE-04:

| Nivel | Comprobación |
|---|---|
| V1 — Lectura | El archivo existe, es accesible y puede leerse completamente. |
| V2 — Sintaxis | El contenido es JSON válido y está correctamente codificado. |
| V3 — Esquema | Se cumplen propiedades, tipos, campos obligatorios y restricciones del esquema. |
| V4 — Semántica | Se cumplen las reglas funcionales, incluyendo identificadores y referencias. |
| V5 — Integridad referencial | Se verifica la coherencia entre archivos y recursos relacionados. |
| V6 — Compatibilidad | La versión de configuración y esquema es admitida por el Backend. |

Los nombres de campos, enumeraciones y restricciones deben proceder de los esquemas y fuentes normativas aprobados. BE-PEND-008 no inventa estructuras de configuración adicionales.

# 9. Trazabilidad de operaciones

## 9.1. Información mínima

La representación de una operación debe permitir identificar, cuando corresponda:

| Dato | Finalidad |
|---|---|
| `operation_id` | Identificación individual de la operación. |
| `event_id` | Identificación individual de cada evento de trazabilidad. |
| `timestamp` | Fecha y hora del evento. |
| `source` | Origen: Frontend, cambio externo o proceso interno autorizado. |
| `actor_id` | Usuario o proceso responsable, cuando esté disponible. |
| `config_files` | Archivos afectados. |
| `base_version` | Versión sobre la que se preparó el cambio. |
| `candidate_version` | Versión candidata. |
| `persisted_version` | Versión persistida resultante, si existe. |
| `effective_version` | Versión utilizada efectivamente por Backend. |
| `file_hashes` | Huellas de los archivos afectados. |
| `set_hash` | Huella identificadora del conjunto, si está definida por la implementación aprobada. |
| `schema_versions` | Versiones de esquemas utilizadas. |
| `validation_result` | Resultado y errores de validación. |
| `persistence_result` | Resultado de persistencia. |
| `apply_result` | Resultado de aplicación. |
| `reason` | Motivo o diagnóstico resumido. |
| `stage_status` | Etapas alcanzadas, no alcanzadas, fallidas o en recuperación. |

## 9.2. Eventos conceptuales por etapa

Los siguientes nombres ilustran la separación de eventos requerida. No constituyen todavía un catálogo API ni una codificación HTTP definitiva:

- `CONFIG_OPERATION_RECEIVED`
- `CONFIG_CANDIDATE_CREATED`
- `CONFIG_VALIDATION_STARTED`
- `CONFIG_VALIDATION_COMPLETED`
- `CONFIG_VALIDATION_REJECTED`
- `CONFIG_VERSION_CONFLICT`
- `CONFIG_PERSISTENCE_STARTED`
- `CONFIG_PERSISTENCE_COMPLETED`
- `CONFIG_PERSISTENCE_FAILED`
- `CONFIG_APPLY_STARTED`
- `CONFIG_APPLY_COMPLETED`
- `CONFIG_APPLY_FAILED`
- `CONFIG_RECOVERY_STARTED`
- `CONFIG_RECOVERY_COMPLETED`
- `CONFIG_RECOVERY_FAILED`

Una etapa que no se inició debe registrarse como no alcanzada o no ejecutada, no como fallida.

## 9.3. Códigos conceptuales existentes

DT-BE-04 identifica, entre otros, los siguientes códigos conceptuales:

- `CONFIG_CONFLICT`
- `CONFIG_PERSISTENCE_FAILED`
- `CONFIG_APPLY_FAILED`
- `CONFIG_RECOVERY_REQUIRED`

Su codificación REST y correspondencia HTTP se mantienen bajo responsabilidad de DT-BE-03 y DT-BE-06.

# 10. Verificación y pruebas

## 10.1. Plataformas obligatorias

Las pruebas de compatibilidad deben ejecutarse en:
- Windows 11.
- Ubuntu.

Cada ejecución debe identificar el entorno concreto. Una prueba ejecutada en una plataforma no acredita automáticamente la otra.

## 10.2. Escenarios específicos propuestos para BE-PEND-008

Los siguientes 27 escenarios son la cobertura específica aprobada en T-14. Son escenarios de diseño y planificación; permanecen **PLANIFICADOS / NO EJECUTADOS** hasta que exista evidencia registrada.

### A. Concurrencia

| ID | Escenario | Resultado esperado |
|---|---|---|
| T14-01 | Dos solicitudes administrativas simultáneas. | Publicaciones serializadas. |
| T14-02 | Dos solicitudes preparadas sobre la misma versión base. | La operación obsoleta detecta conflicto y no sobrescribe. |
| T14-03 | Modificación administrativa y externa simultáneas. | No se sobrescriben cambios silenciosamente. |
| T14-04 | Dos procesos intentan modificar la configuración. | Se impide una publicación concurrente incompatible. |
| T14-05 | Lectura durante una transacción multiarchivo. | La lectura no devuelve una combinación de versiones distintas. |
| T14-06 | Eventos duplicados del observador. | El mismo contenido no genera modificaciones independientes. |

### B. Interrupciones durante persistencia

| ID | Escenario | Resultado esperado |
|---|---|---|
| T14-07 | Interrupción durante la escritura del temporal. | La versión válida anterior permanece disponible. |
| T14-08 | Interrupción después de escribir y antes de sincronizar. | No se reconoce el contenido incompleto como persistido válido. |
| T14-09 | Interrupción después de sincronizar y antes del reemplazo. | La versión anterior sigue siendo recuperable. |
| T14-10 | Interrupción durante el reemplazo. | El estado resultante puede identificarse y recuperarse. |
| T14-11 | Interrupción después del primer archivo de una transacción multiarchivo. | No se publica una combinación parcial como efectiva. |
| T14-12 | Interrupción durante el registro del diario. | La recuperación identifica la operación incompleta. |
| T14-13 | Interrupción después de persistir y antes de confirmar. | Se determina de forma reproducible si corresponde completar o recuperar. |

### C. Aplicación dinámica

| ID | Escenario | Resultado esperado |
|---|---|---|
| T14-14 | Falla la preparación de estructuras internas. | Se conserva la configuración efectiva anterior. |
| T14-15 | Falla la publicación del nuevo estado. | La candidata no se declara efectiva. |
| T14-16 | Persistencia satisfactoria y aplicación fallida. | Se identifican independientemente la versión persistida y la efectiva. |
| T14-17 | Recuperación de una versión anterior. | Se genera una operación nueva y trazable. |

### D. Cambios externos

| ID | Escenario | Resultado esperado |
|---|---|---|
| T14-18 | Archivo modificado externamente mediante escritura incompleta. | No se procesa hasta estabilización y validación completas. |
| T14-19 | Archivo JSON externo inválido. | Se rechaza y se conserva la configuración efectiva. |
| T14-20 | Modificación externa de dos archivos relacionados. | Se valida el conjunto como unidad lógica. |
| T14-21 | Pérdida de eventos del observador. | La reconciliación periódica detecta el cambio. |
| T14-22 | Archivo reemplazado mediante operación externa. | Se detecta y evalúa la nueva versión. |

### E. Reconstrucción y trazabilidad

| ID | Escenario | Resultado esperado |
|---|---|---|
| T14-23 | Reconstrucción de una candidata rechazada. | Se recupera exactamente el contenido evaluado. |
| T14-24 | Reconstrucción de una operación satisfactoria. | Se identifican origen, base, candidata y resultados. |
| T14-25 | Reconstrucción de una operación interrumpida. | Se identifican etapas alcanzadas y no alcanzadas. |
| T14-26 | Verificación de huellas. | Se detectan diferencias de contenido. |
| T14-27 | Consulta del historial de versiones. | Se recuperan versiones conservadas y sus relaciones. |

Estos escenarios no sustituyen los casos de prueba existentes de DT-BE-07 ni alteran sus identificadores.

## 10.3. Registro obligatorio de ejecución

Cada ejecución deberá registrar, como mínimo:

| Campo | Contenido |
|---|---|
| `test_id` | Identificador del escenario. |
| `execution_id` | Identificador de la ejecución. |
| `platform` | Windows 11 o Ubuntu. |
| `os_version` | Versión concreta del sistema operativo. |
| `filesystem` | Sistema de archivos utilizado. |
| `python_version` | Versión de Python. |
| `backend_version` | Versión del Backend. |
| `configuration_version` | Configuración utilizada. |
| `initial_state` | Estado inicial. |
| `procedure` | Procedimiento ejecutado. |
| `expected_result` | Resultado esperado. |
| `actual_result` | Resultado observado. |
| `evidence` | Artefactos verificables. |
| `status` | Estado de la prueba. |

Se conservan los estados definidos por DT-BE-07: `PLANIFICADA`, `BLOCKED`, `PASS`, `FAIL`, `NOT RUN` y `NO APLICA`.

No se asigna `PASS` sin evidencia reproducible que identifique sistema operativo, versión, dependencias, configuración, agente real o simulado, procedimiento, resultado y artefacto de evidencia. Las pruebas destructivas no se ejecutan sobre datos reales.

## 10.4. Criterios de aceptación técnica

La validación deberá demostrar, mediante evidencia, que:

1. No existen sobrescrituras silenciosas.
2. No se publica una configuración parcial.
3. Se conserva la última configuración efectiva válida.
4. Las lecturas son coherentes.
5. Los cambios externos inválidos no sustituyen la configuración efectiva.
6. Las operaciones interrumpidas pueden identificarse.
7. Las operaciones recuperables pueden reconstruirse.
8. Persistencia y aplicación se registran de forma independiente.
9. Las garantías requeridas se verifican en Windows 11 y Ubuntu.
10. Las evidencias permiten repetir y auditar las pruebas.

Una falla en una propiedad crítica impide declarar conformidad global, aunque otras pruebas hayan resultado satisfactorias.

# 11. Aspectos que permanecen bajo formalización de documentos relacionados

La aprobación de las 14 decisiones no elimina la necesidad de formalizar los detalles en los documentos responsables.

| Aspecto | Documento responsable | Límite |
|---|---|---|
| Endpoints, payloads, respuestas y HTTP | DT-BE-03 | No se fijan contratos API en BE-PEND-008. |
| Algoritmo contractual de versión/ETag/If-Match y respuestas de conflicto | DT-BE-03, coordinado con DT-BE-04 | T-03 y T-04 fijan requisitos de revisión, huella y control optimista, no contratos REST. |
| Seguridad, autorización y secretos | DT-BE-06 | No se redefine el modelo de seguridad. |
| Destino, protección, rotación y retención de trazabilidad | DT-BE-06 | T-12 fija requisitos de trazabilidad, no almacenamiento físico final. |
| Backups, retención, permisos y recuperación | DT-BE-06 | T-08 fija conservación inmutable y recuperable, no la política general de backup. |
| Política de arranque y recuperación ante configuración ausente o inválida | DT-BE-06 | No se define el comportamiento de arranque. |
| Permisos de edición de configuración individual de avatar/voz | DES-M01 / DT-BE-06 | No se amplía autoridad del Backend a esos archivos. |
| Ciclo de vida de agentes | DT-BE-05 / DES-M16 | No se redefinen estados ni transiciones. |
| Casos, procedimientos y evidencias de ejecución | DT-BE-07 | BE-PEND-008 no acredita ejecución. |

# 12. Matriz consolidada de decisiones técnicas

| ID | Decisión | Estado |
|---|---|---|
| T-01 | Escritura temporal, sincronización, validación y reemplazo mediante adaptador por plataforma. | APROBADA |
| T-02 | Transacción lógica multiarchivo con preparación, diario, versiones recuperables, publicación controlada y recuperación. | APROBADA |
| T-03 | Revisión lógica creciente y huella SHA-256. | APROBADA |
| T-04 | Publicación serializada y control optimista de versión base. | APROBADA |
| T-05 | Instantáneas inmutables para lecturas coherentes. | APROBADA |
| T-06 | Observador de eventos más reconciliación periódica. | APROBADA |
| T-07 | Agrupamiento, estabilización, huellas y reconciliación ante eventos perdidos. | APROBADA |
| T-08 | Versiones históricas inmutables y recuperables. | APROBADA |
| T-09 | Ante cambio externo inválido, conservar archivo físico y configuración efectiva; no restaurar automáticamente. | APROBADA |
| T-10 | Preparación previa y publicación controlada; ante fallo, conservar la efectiva anterior. | APROBADA |
| T-11 | Representación inmutable y reconstruible de cada candidata evaluada. | APROBADA |
| T-12 | Trazabilidad estructurada, correlacionada e inmutable por operación. | APROBADA |
| T-13 | Verificación diferenciada de garantías reales en Windows 11 y Ubuntu. | APROBADA |
| T-14 | Suite de pruebas de concurrencia, fallos parciales, interrupciones, consistencia y recuperación. | APROBADA |

# 13. Estado y límites del cierre

## 13.1. Estado documental

**BE-PEND-008 v0.1 consolida las 30 definiciones funcionales y las 14 decisiones técnicas aprobadas.**

La aprobación de las decisiones significa que el diseño documental de este pendiente cuenta con una definición acordada dentro de los alcances descritos.

## 13.2. Lo que este documento no declara

Este documento no declara:

- que los mecanismos estén implementados;
- que la integración esté completada;
- que Windows 11 y Ubuntu hayan superado las pruebas;
- que las garantías de durabilidad estén empíricamente demostradas;
- que los 27 escenarios T14 hayan sido ejecutados;
- que los documentos relacionados hayan sido modificados;
- que los detalles asignados a DT-BE-03, DT-BE-06 o DT-BE-07 estén formalizados por el solo hecho de esta aprobación.

## 13.3. Próximas acciones documentales

1. Revisar BE-PEND-008 v0.1 como documento autónomo.
2. Verificar su consistencia con DT-BE v3.2 y los documentos relacionados.
3. Incorporar las referencias y transferencias correspondientes en las revisiones futuras de los documentos responsables.
4. Preparar la incorporación normativa en DT-BE, una vez aprobada la versión del pendiente.
5. Planificar la implementación y las pruebas mediante DT-BE-07, sin anticipar resultados.

# 14. Auditoría integral de BE-PEND-008 v0.1 — AUD-BE-PEND-008

## 14.1. Identificación y alcance de la auditoría

| Campo | Valor |
|---|---|
| Identificador | AUD-BE-PEND-008 |
| Documento auditado | BE-PEND-008 v0.1 (Markdown y HTML) |
| Línea base | DT-BE v3.2 |
| Fuentes cotejadas | DT-BE v3.2, Anexo D (DT-BE-04) y Anexo G (DT-BE-07); DES-M01 v0.3; REG-001 v1.4 |
| Resultado | Consistencia documental suficiente para consolidación, con observaciones técnicas pendientes de formalización |
| Alcance de la auditoría | Consistencia de criterios, decisiones, responsabilidades, escenarios, estados y presentación documental; no constituye auditoría de implementación ni ejecución de pruebas |

La auditoría no modifica el contenido ni el alcance de las decisiones T-01 a T-14. Los hallazgos identifican precisiones y formalizaciones necesarias para que los documentos responsables puedan desarrollar los mecanismos sin inferir decisiones no aprobadas.

## 14.2. Resultado de verificaciones

| Elemento | Resultado |
|---|---|
| 30 criterios funcionales A-01 a E-05 | CONSISTENTES |
| 14 decisiones técnicas T-01 a T-14 | CONSISTENTES dentro de sus alcances aprobados |
| Autoridad y ubicación de configuración | CONSISTENTES con DES-M01 y DT-BE-04 |
| Modelo de validación V1–V6 | CONSISTENTE con DT-BE-04 |
| Separación entre persistencia y aplicación | CONSISTENTE |
| Gestión de cambios externos | CONSISTENTE |
| Responsabilidades DT-BE-03 a DT-BE-07 | CONSISTENTES, con formalizaciones receptoras identificadas |
| Delimitación respecto de BE-PEND-009 y BE-PEND-010 | CONSISTENTE |
| 27 escenarios T14-01 a T14-27 | Cobertura coherente; criterios de aceptación detallados pendientes |
| Codificación, estructura e índice HTML | Verificados en la versión HTML corregida de v0.1; v0.2 debe conservar el mismo patrón de presentación |

## 14.3. Registro de hallazgos

### AUD-008-001 — Identificación de pendientes de distinto nivel

**Severidad:** MEDIA.  
**Observación:** DT-BE-04 contiene identificadores subordinados `BE04-PEND-*`, mientras que este documento corresponde al pendiente general `BE-PEND-008`. La coincidencia del sufijo numérico puede inducir a confusión.  
**Tratamiento incorporado:** se establece expresamente que `BE-PEND-008` es el pendiente general del Backend y no debe confundirse con `BE04-PEND-008` ni con otros identificadores subordinados de DT-BE-04.  
**Estado:** ACLARADO DOCUMENTALMENTE.

### AUD-008-002 — Formalización del diario de transacciones multiarchivo

**Severidad:** ALTA.  
**Observación:** T-02 aprueba el protocolo de transacción lógica, diario, versiones recuperables, publicación controlada y recuperación, pero no fija el catálogo técnico completo de estados del diario ni la regla de decisión para cada interrupción.  
**Tratamiento:** T-02 se mantiene aprobada. DT-BE-04 deberá formalizar el ciclo de vida del diario, sus estados, los puntos de recuperación, la detección de operaciones incompletas y las condiciones verificables para completar o recuperar una transacción. La formalización deberá demostrar coherencia entre diario, archivos persistidos y versión efectiva.  
**Límite:** este registro no introduce nombres de estados ni un algoritmo de recuperación nuevos.  
**Estado:** PENDIENTE DE FORMALIZACIÓN EN DT-BE-04; coordinación con DT-BE-06 para recuperación general.

### AUD-008-003 — Exclusión de escrituras entre procesos

**Severidad:** ALTA.  
**Observación:** T-04 exige publicación serializada incluso entre procesos, pero el mecanismo concreto de exclusión interproceso y su recuperación ante terminación inesperada no están especificados.  
**Tratamiento:** DT-BE-04 deberá especificar el alcance de la exclusión, la coordinación entre procesos, la liberación o recuperación tras terminación inesperada y la verificación de versión base inmediatamente antes de publicar.  
**Límite:** no se selecciona biblioteca, primitiva del sistema operativo ni tecnología concreta en esta versión.  
**Estado:** PENDIENTE DE FORMALIZACIÓN EN DT-BE-04.

### AUD-008-004 — Semántica de revisiones y huellas

**Severidad:** MEDIA-ALTA.  
**Observación:** T-03 aprueba revisión lógica creciente y SHA-256, pero permanecen por formalizar el ámbito de la revisión, su asignación, la relación entre revisiones individuales y de conjunto y la representación exacta utilizada para calcular la huella del conjunto.  
**Tratamiento:** DT-BE-04 deberá especificar la semántica del versionado y las reglas de cálculo/verificación de huellas sin introducir canonicalización implícita. DT-BE-03 deberá formalizar la representación contractual que exponga versiones o condiciones de actualización, incluidos los mecanismos HTTP que correspondan.  
**Límite:** no se considera aprobado un algoritmo de canonicalización ni un contrato ETag/If-Match por el presente hallazgo.  
**Estado:** PENDIENTE DE FORMALIZACIÓN EN DT-BE-04 Y DT-BE-03.

### AUD-008-005 — Ciclo de vida de instantáneas inmutables

**Severidad:** MEDIA-ALTA.  
**Observación:** T-02 y T-05 son coherentes, pero debe formalizarse cuándo una instantánea se considera publicada, cómo se asegura que los lectores observen una sola versión, cómo se tratan los lectores que conservan una instantánea anterior y bajo qué condiciones pueden liberarse versiones históricas.  
**Tratamiento:** DT-BE-04 deberá definir el ciclo de vida y las garantías de publicación/lectura coherente, así como las condiciones de conservación y liberación. Las reglas de retención y recuperación histórica se coordinan con DT-BE-06.  
**Límite:** no se prescribe una técnica concreta de intercambio de punteros, manifiestos o almacenamiento.  
**Estado:** PENDIENTE DE FORMALIZACIÓN EN DT-BE-04 Y DT-BE-06.

### AUD-008-006 — Estabilización y observación de cambios externos

**Severidad:** MEDIA.  
**Observación:** T-06 y T-07 aprueban observador de eventos, agrupamiento, estabilización, lectura completa, huellas y reconciliación periódica. No fijan umbrales ni el mecanismo concreto por sistema operativo.  
**Tratamiento:** DT-BE-04 deberá establecer criterios verificables de estabilidad, tratamiento de eventos perdidos/duplicados y requisitos del adaptador de observación para Windows 11 y Ubuntu. DT-BE-07 deberá cubrir esos comportamientos mediante pruebas identificables por plataforma.  
**Límite:** no se selecciona una biblioteca de observación ni se presume equivalencia entre sistemas operativos.  
**Estado:** PENDIENTE DE FORMALIZACIÓN EN DT-BE-04 Y DT-BE-07.

### AUD-008-007 — Alcance de la inmutabilidad de trazabilidad

**Severidad:** MEDIA.  
**Observación:** T-12 aprueba trazabilidad estructurada, correlacionada e inmutable por operación, pero debe distinguirse la inmutabilidad lógica frente a operaciones ordinarias de la protección frente a actores con permisos superiores.  
**Tratamiento:** DT-BE-06 deberá definir el nivel de protección, permisos, almacenamiento, integridad, retención y controles frente a modificación o eliminación. DT-BE-008 no fija una solución criptográfica ni un destino físico de logs.  
**Estado:** PENDIENTE DE FORMALIZACIÓN EN DT-BE-06.

### AUD-008-008 — Criterios de aceptación de escenarios T14

**Severidad:** ALTA.  
**Observación:** los 27 escenarios cubren las familias aprobadas, pero algunos resultados esperados —en especial T14-10, T14-12, T14-13 y T14-25— requieren condiciones iniciales, puntos de interrupción, evidencias y criterios de aceptación inequívocos.  
**Tratamiento:** DT-BE-07 deberá completar procedimientos reproducibles, condiciones iniciales, puntos de inyección de fallos, evidencias esperadas y criterios de aceptación por escenario y plataforma. Se conservan los identificadores T14-01 a T14-27; no se renumeran ni sustituyen casos existentes de DT-BE-07.  
**Estado:** PENDIENTE DE FORMALIZACIÓN EN DT-BE-07.

## 14.4. Observaciones documentales complementarias

1. DES-M01 v0.3 conserva una referencia a REG-001 v1.3, mientras que esta consolidación utiliza REG-001 v1.4 como referencia vigente. Las decisiones M01-DEC-001 a M01-DEC-005 relevantes para este pendiente se mantienen como fundamento; la sincronización de la referencia documental de DES-M01 corresponde a una revisión de ese documento y no se realiza unilateralmente aquí.
2. Los estados de diseño aprobado, implementación, integración y ejecución de pruebas permanecen separados. Ningún hallazgo convierte una prueba planificada en ejecutada ni acredita conformidad empírica.
3. Los hallazgos que asignan formalizaciones a documentos receptores no trasladan a BE-PEND-008 la autoridad para definir contratos API, seguridad, retención, recuperación general o procedimientos de prueba.

## 14.5. Matriz consolidada de hallazgos y responsables

| ID | Severidad | Tratamiento | Documento receptor | Estado |
|---|---|---|---|---|
| AUD-008-001 | MEDIA | Aclarar identificación de pendientes de distinto nivel. | BE-PEND-008 | ACLARADO EN v0.2 |
| AUD-008-002 | ALTA | Formalizar diario, estados y recuperación de transacción. | DT-BE-04 / DT-BE-06 | PENDIENTE |
| AUD-008-003 | ALTA | Formalizar exclusión interproceso y recuperación. | DT-BE-04 | PENDIENTE |
| AUD-008-004 | MEDIA-ALTA | Formalizar semántica de versiones/huellas y contrato expuesto. | DT-BE-04 / DT-BE-03 | PENDIENTE |
| AUD-008-005 | MEDIA-ALTA | Formalizar publicación, lectura y ciclo de vida de instantáneas. | DT-BE-04 / DT-BE-06 | PENDIENTE |
| AUD-008-006 | MEDIA | Formalizar estabilización y observación multiplataforma. | DT-BE-04 / DT-BE-07 | PENDIENTE |
| AUD-008-007 | MEDIA | Formalizar nivel de protección de trazabilidad. | DT-BE-06 | PENDIENTE |
| AUD-008-008 | ALTA | Completar procedimientos y criterios de aceptación de T14. | DT-BE-07 | PENDIENTE |

## 14.6. Dictamen de auditoría

**DICTAMEN: CONSISTENCIA DOCUMENTAL SUFICIENTE PARA CONSOLIDACIÓN, CON OBSERVACIONES TÉCNICAS PENDIENTES DE FORMALIZACIÓN.**

El cotejo no identificó contradicciones que obliguen a reabrir los 30 criterios funcionales A-01 a E-05 ni las 14 decisiones técnicas T-01 a T-14. Los ocho hallazgos se incorporan como precisiones, aclaraciones o transferencias de formalización a los documentos responsables. Los hallazgos no constituyen decisiones técnicas nuevas ni amplían el alcance de las aprobaciones existentes.

## 14.7. Estado resultante de BE-PEND-008 v0.2

BE-PEND-008 v0.2 incorpora la auditoría de v0.1 y registra los tratamientos y las formalizaciones receptoras pendientes. La consolidación no implica que los detalles asignados a DT-BE-03, DT-BE-04, DT-BE-06 o DT-BE-07 hayan sido incorporados a esos documentos, ni acredita implementación, integración, despliegue o pruebas.

La incorporación normativa de BE-PEND-008 en DT-BE queda sujeta a la aprobación expresa de esta versión y a la actualización coordinada del documento rector.

---

**Fin de BE-PEND-008 v0.2**  
**Estado:** consolidación revisada con auditoría documental incorporada.  
**Implementación y pruebas:** no acreditadas por este documento.
