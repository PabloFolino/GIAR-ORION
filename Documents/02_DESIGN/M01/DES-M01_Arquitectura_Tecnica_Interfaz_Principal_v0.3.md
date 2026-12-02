# GIAR-ORION — Technical Design

## DES-M01 — Arquitectura Técnica de la Interfaz Principal

**Código:** DES-M01  
**Versión:** 0.3  
**Fecha:** 14/11/2026  
**Estado:** Borrador técnico inicial para revisión  
**Documento funcional de referencia:** REG-001 — GIAR-ORION, Especificación Funcional Maestra v1.3  
**Alcance:** Arquitectura técnica inicial de la interfaz principal, organización de configuración, responsabilidades de Frontend y Backend, registro de agentes, selección de agentes visibles, validación y aplicación dinámica de cambios.  
**Ubicación prevista en el repositorio:** `GIAR-ORION/02_DESIGN/M01/`

> **Nota de estado:** este documento desarrolla técnicamente las decisiones funcionales aprobadas M01-DEC-001 a M01-DEC-005. La aprobación funcional no significa que los contratos, esquemas, servicios o mecanismos descritos como pendientes estén implementados ni probados. Las estructuras JSON de esta versión son orientativas cuando se identifican expresamente como ejemplos.

------------------------------------------------------------------------

# Control documental

## Historial de versiones

| Versión | Fecha | Cambios | Estado |
| 0.3 | 14/11/2026 | Se alinea la estructura de configuración con `Schemas/` y se especifica el acceso conversacional directo e individual a agentes especializados, manteniendo a ORION como punto de entrada y coordinador para tareas multiagente. Los contratos REST siguen pendientes. | Aprobación funcional incorporada; contratos/implementación pendientes |
|:--|:--|:--|:--|
| 0.1 | 13/11/2026 | Primera versión de la arquitectura técnica del Módulo 1. Se establecen límites Frontend/Backend, configuración global, registro de agentes, selección de cinco agentes visibles, validación y aplicación dinámica de cambios. | Borrador técnico inicial para revisión |
| 0.2 | 14/11/2026 | Se incorpora FE03-DEC-001: Python + FastAPI + Uvicorn y API REST local como tecnología inicial del Backend. Se establecen compatibilidad obligatoria con Windows 11 y Ubuntu, operación local, escucha inicial en `127.0.0.1` y JSON como formato de intercambio. Se aclara la separación respecto de ORION-ROBOTICS y ORION CORE. Se preservan los contenidos previos y los contratos no definidos continúan pendientes. | Borrador técnico actualizado; tecnología inicial aprobada; contratos e implementación pendientes |

## Convenciones de estado

- **APROBADA:** decisión aceptada expresamente.
- **PROPUESTA:** solución técnica planteada que requiere aprobación.
- **PENDIENTE:** definición que debe resolverse.
- **BORRADOR:** contenido sujeto a revisión.
- **NO IMPLEMENTADO:** no debe interpretarse como funcionalidad existente.
- **NO PROBADO:** no existen resultados de pruebas que permitan afirmar conformidad.

## Documentos y decisiones de referencia

- `REG-001-GIAR-ORION_Especificacion_Funcional_Maestra_v1.3`.
- Decisiones funcionales M01-DEC-001 a M01-DEC-005.
- Estructura de carpetas `GIAR-ORION/Interfaces/` acordada.
- Prototipo Frontend responsive v0.3, como referencia visual y de comportamiento existente.

## Relación entre diseño funcional y diseño técnico

REG-001 establece el comportamiento funcional aprobado. DES-M01 define responsabilidades, límites, organización de datos y mecanismos técnicos necesarios para implementarlo. Cuando una decisión técnica no esté aprobada expresamente, se identifica como propuesta o pendiente.

------------------------------------------------------------------------

# Registro de decisiones

| Código | Decisión | Estado |
|:--|:--|:--|
| M01-DEC-001 | Configuración de los cinco agentes especializados visibles desde la interfaz administrativa y mediante archivos. | APROBADA |
| M01-DEC-002 | Aplicación de cambios sin reinicio, con detección automática y validación. | APROBADA |
| M01-DEC-003 | Ubicación de la configuración global en `Interfaces/Configuration/`. | APROBADA |
| M01-DEC-004 | El Backend es el único responsable de modificar el registro general de agentes. | APROBADA |
| M01-DEC-005 | Se conservan `avatar_config.json` y `voice_config.json` en la carpeta individual de cada agente. | APROBADA |
| FE03-DEC-001 | Python + FastAPI + Uvicorn y API REST local para el Backend inicial de M01/FE-03; compatibilidad Windows 11/Ubuntu, operación local, JSON y escucha inicial en `127.0.0.1`. | APROBADA |

------------------------------------------------------------------------

# DT-01 — Arquitectura técnica general del Módulo 1

**Estado:** Borrador para revisión  
**Versión:** 0.3

## 1. Objetivo

Definir la arquitectura técnica inicial del Módulo 1 — Interfaz Principal, estableciendo la separación de responsabilidades entre Frontend, Backend y archivos de configuración; la gestión de agentes; la selección de agentes especializados visibles; y el ciclo de validación y aplicación de cambios.

## 2. Alcance

Este diseño comprende:

- Organización técnica de `Interfaces/`.
- Responsabilidades del Frontend, Backend y Configuration.
- Registro general de agentes.
- Configuración de agentes especializados visibles.
- Configuración individual de avatar y voz.
- Validación, detección y aplicación dinámica de cambios.
- Gestión de errores, consistencia y recuperación de configuraciones.
- Interfaces de comunicación entre Frontend y Backend a nivel conceptual.

La tecnología inicial del Backend queda seleccionada: Python + FastAPI + Uvicorn, mediante API REST local. No se define todavía el framework del Frontend, los endpoints, métodos, payloads, códigos de error, autenticación ni los contratos API completos o esquemas JSON finales.

## 3. Principios técnicos

1. **Separación de responsabilidades:** cada componente tendrá una función delimitada.
2. **Backend como autoridad de escritura:** solo el Backend podrá modificar el registro general de agentes.
3. **Frontend desacoplado:** no escribirá directamente archivos globales ni accederá al sistema de archivos del Backend.
4. **Configuración declarativa:** los datos configurables se conservarán en archivos JSON versionables.
5. **Validación previa:** ninguna configuración inválida reemplazará a la última configuración válida.
6. **Aplicación dinámica:** los cambios válidos se aplicarán sin reiniciar la plataforma.
7. **Consistencia:** las modificaciones se aplicarán de forma controlada, evitando estados parciales.
8. **Trazabilidad:** las modificaciones administrativas y los errores relevantes deberán registrarse.
9. **Compatibilidad:** diseño multiplataforma para Windows 11 y Ubuntu.
10. **Operación local:** la funcionalidad básica no dependerá obligatoriamente de servicios externos.
11. **Evolución progresiva:** no introducir microservicios ni infraestructura adicional sin necesidad demostrable.
12. **Preservación del prototipo:** la modularización y conexión con Backend no deberán alterar el diseño visual y responsive aprobado del Frontend v0.3 sin una decisión específica.

## 4. Arquitectura lógica

La arquitectura inicial se compone de tres bloques:

### 4.1 Frontend

Responsabilidades:

- Presentar agentes, conversaciones, estados y paneles.
- Permitir seleccionar el agente o modo de interacción.
- Presentar la interfaz administrativa de configuración.
- Solicitar al Backend la consulta y modificación de configuraciones.
- Mostrar el resultado de validaciones, cambios aplicados y errores.
- Actualizar la vista cuando el Backend notifique o devuelva cambios de configuración.

El Frontend no podrá escribir directamente `agents_registry.json`, `agents_display.json`, `avatar_config.json` ni `voice_config.json`.

### 4.2 Backend

Responsabilidades:

- Ser la autoridad de lectura/escritura para la configuración global.
- Mantener y validar el registro general de agentes.
- Mantener y validar la selección de agentes visibles.
- Leer y validar las configuraciones individuales de avatar y voz cuando corresponda.
- Recibir solicitudes administrativas del Frontend.
- Detectar cambios externos en los archivos de configuración.
- Validar y aplicar cambios sin reinicio.
- Rechazar cambios inválidos y conservar la última configuración válida.
- Publicar el estado de configuración vigente y los resultados de aplicación.
- Registrar cambios, errores y resultados de validación.

El Backend será el único componente autorizado para modificar el registro general. Otros componentes deberán utilizar sus interfaces.

**Tecnología inicial aprobada:** Python + FastAPI + Uvicorn, expuesta mediante API REST local. El servicio se ejecutará como proceso local independiente del Frontend y escuchará inicialmente en `127.0.0.1`. El intercambio de datos será JSON. La selección tecnológica no sustituye la definición de contratos REST, que permanece pendiente en DT-02.

### 4.3 Configuration

Directorio de archivos de configuración globales:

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

Responsabilidad de los archivos:

| Archivo | Responsabilidad |
|:--|:--|
| `agents_registry.json` | Registro general de agentes reconocidos por la interfaz/plataforma. |
| `agents_display.json` | Configuración de los cinco agentes especializados que se muestran en la interfaz. |
| `agent.schema.json` | Esquema de validación de la entidad agente. |
| `agents_registry.schema.json` | Esquema de validación del registro general. |
| `agents_display.schema.json` | Esquema de validación de la selección y orden de agentes visibles. |

Los nombres y ubicación indicados están aprobados funcionalmente. Los campos y restricciones de los esquemas permanecen pendientes de formalización.

## 5. Organización de carpetas de agentes

Se conserva la siguiente estructura de referencia:

```text
Interfaces/
├── Avatars/
│   ├── ORION/
│   │   ├── avatar_config.json
│   │   └── voice_config.json
│   ├── ORION-ROBOTICS/
│   │   ├── avatar_config.json
│   │   └── voice_config.json
│   ├── ORION-SOFTWARE/
│   ├── ORION-SECURITY/
│   ├── ORION-LANGUAGES/
│   └── ORION-MARKETING/
├── Frontend/
├── Backend/
├── UI/
└── Configuration/
```

Cada agente mantiene sus archivos individuales de avatar y voz en su propia carpeta. Estos archivos no sustituyen al registro general ni a la selección de agentes visibles.

El Backend deberá comprobar la coherencia entre `agent_id` del registro y la carpeta individual correspondiente. La ausencia de recursos visuales o de voz no deberá provocar, por sí sola, que un agente válido desaparezca del registro; el tratamiento concreto de recursos faltantes queda pendiente.

## 6. Modelo de agentes y visibilidad

### 6.1 Identidad y selección

La plataforma contempla ORION como coordinador central y cinco agentes especializados iniciales:

- `ORION-ROBOTICS`
- `ORION-SOFTWARE`
- `ORION-SECURITY`
- `ORION-LANGUAGES`
- `ORION-MARKETING`

ORION permanece como coordinador central y no integra la selección administrativa de cinco agentes especializados visibles.

### 6.2 Separación de dimensiones

Se deberán mantener diferenciados:

- **Registrado:** el agente existe en el registro general.
- **Visible:** el agente está seleccionado para mostrarse en la interfaz.
- **Habilitado:** el agente está autorizado para operar.
- **Disponible:** el agente puede aceptar trabajo en ese momento.
- **Estado operativo:** disponible, ocupado, comunicándose, desconectado, deshabilitado o error.

La visibilidad no debe inferirse a partir del estado operativo ni modificarlo. Ocultar un agente no equivale a deshabilitarlo o detenerlo.

### 6.3 Configuración de visualización

`agents_display.json` definirá qué cinco agentes especializados se presentan y en qué orden. La regla de cinco elementos deberá validarse en el Backend.

Queda pendiente decidir si la configuración admitirá temporalmente menos de cinco agentes cuando alguno esté ausente o deshabilitado, o si se mantendrá la selección de cinco identificadores aunque alguno no pueda operar. No se debe resolver esta cuestión mediante una regla implícita.

## 7. Flujo de lectura y modificación

### 7.1 Carga inicial

1. El Backend localiza los archivos globales de configuración.
2. Lee los archivos y comprueba que existan y puedan interpretarse.
3. Valida su estructura y coherencia.
4. Comprueba las referencias entre agentes, selección visible y carpetas individuales.
5. Construye el estado efectivo de configuración.
6. El Frontend solicita y recibe la configuración necesaria para representar la interfaz.
7. Los errores se informan y registran; no se debe presentar como válido un estado que no haya superado la validación.

La política de arranque ante ausencia o corrupción de archivos, incluidos valores por defecto y recuperación, queda pendiente.

### 7.2 Modificación desde la interfaz administrativa

1. El usuario modifica una propiedad mediante el Frontend.
2. El Frontend envía una solicitud al Backend.
3. El Backend comprueba autorización y valida la solicitud.
4. El Backend construye una nueva versión candidata de la configuración.
5. Valida el conjunto afectado y sus referencias.
6. Si la validación es satisfactoria, persiste el cambio de forma controlada.
7. Actualiza el estado efectivo y notifica el resultado.
8. El Frontend actualiza la presentación.

El Frontend no deberá escribir directamente archivos de configuración.

### 7.3 Modificación externa de archivos

1. El mecanismo de observación detecta que un archivo cambió.
2. El Backend vuelve a leer el archivo completo.
3. Valida sintaxis, esquema y coherencia con los demás archivos.
4. Si es válido, aplica la nueva configuración y actualiza el estado efectivo.
5. Si es inválido, conserva la última configuración válida, registra el error y comunica la incidencia.

El mecanismo concreto de observación de archivos y la estrategia para evitar lecturas durante escrituras incompletas quedan pendientes.

## 8. Validación y consistencia

La validación deberá contemplar, como mínimo:

- JSON sintácticamente válido.
- Versión de esquema reconocida.
- Campos obligatorios presentes.
- Tipos de datos correctos.
- Identificadores únicos y normalizados.
- Referencias a agentes existentes.
- Ausencia de identificadores duplicados en la selección visible.
- Cumplimiento de la regla de cinco agentes especializados seleccionados, según la política que se apruebe para agentes no disponibles.
- Rutas relativas controladas y sin escape del directorio permitido.
- Compatibilidad de la configuración con la versión de la aplicación.

Una modificación inválida no deberá sobrescribir la última versión válida. La escritura atómica, las copias de recuperación y el control de concurrencia se detallarán en DT-03.

## 9. Comunicación Frontend–Backend

Se adopta como principio que el Frontend se comunica con el Backend mediante una interfaz definida. No se establece todavía el protocolo ni el transporte.

Operaciones conceptuales necesarias:

| Operación | Finalidad |
|:--|:--|
| Consultar registro | Obtener los agentes reconocidos. |
| Consultar visualización | Obtener la selección y el orden de agentes visibles. |
| Consultar configuración individual | Obtener los datos de avatar/voz que la interfaz necesite presentar. |
| Solicitar modificación | Proponer cambios de configuración desde la interfaz administrativa. |
| Recibir resultado | Conocer si el cambio fue validado, rechazado o aplicado. |
| Recibir actualización | Actualizar la interfaz ante cambios detectados externamente. |

La definición de endpoints, métodos, payloads, códigos de error, autenticación, eventos y versionado corresponde a DT-02. La tecnología y el transporte inicial ya están seleccionados: FastAPI sobre HTTP/REST local; los detalles del contrato siguen pendientes.

## 10. Seguridad y permisos

- Las operaciones de administración deberán estar protegidas por autorización.
- El Frontend no tendrá acceso de escritura directo al directorio `Configuration/`.
- El Backend validará los datos recibidos antes de persistirlos.
- Las rutas y nombres de archivo se resolverán dentro de directorios autorizados.
- Los cambios deberán quedar registrados con fecha, origen, resultado y versión afectada.
- No se permitirá que un agente modifique por sí mismo el registro general sin autorización del Backend y las políticas correspondientes.

El modelo detallado de autenticación, autorización y roles administrativos queda pendiente.

## 11. Gestión de errores y recuperación

Se deberán distinguir, al menos:

- Archivo inexistente.
- JSON mal formado.
- Esquema incompatible.
- Campo obligatorio ausente.
- Identificador duplicado o desconocido.
- Referencia a agente inexistente.
- Ruta no permitida.
- Conflicto entre modificaciones concurrentes.
- Error de persistencia.
- Error al aplicar la nueva configuración.
- Recurso individual de avatar/voz ausente o no disponible.

Ante una configuración inválida, se conservará la última configuración válida en memoria y en almacenamiento recuperable. La estrategia exacta de backup, rollback y reparación automática queda pendiente.

## 12. Registro y trazabilidad

Cada modificación deberá poder asociarse, como mínimo, con:

- Identificador de operación.
- Fecha y hora.
- Origen (interfaz administrativa o cambio externo de archivo).
- Archivo o conjunto de configuración afectado.
- Resultado de validación.
- Resultado de aplicación.
- Identidad del usuario o proceso responsable, cuando esté disponible.
- Referencia a la versión anterior y nueva.

No se define aún el formato definitivo del log ni su política de retención.

## 13. Compatibilidad y despliegue

La solución deberá funcionar en Windows 11 y Ubuntu. Las rutas internas deberán gestionarse mediante mecanismos multiplataforma, evitando concatenaciones dependientes del separador de directorios.

El despliegue inicial será local. No se requiere un servicio remoto ni una infraestructura distribuida para el funcionamiento del Módulo 1.

## 14. Aspectos pendientes

1. Contrato definitivo de `agents_registry.json`.
2. Contrato definitivo de `agents_display.json`.
3. Campos y enumeraciones del objeto agente.
4. Política exacta cuando falte o se deshabilite uno de los cinco agentes seleccionados.
5. Esquemas JSON definitivos y estrategia de versionado.
6. Tecnología de observación de archivos y debounce.
7. Escritura atómica, control de concurrencia y rollback.
8. API Frontend–Backend: endpoints, métodos, eventos, payloads, códigos de respuesta, autenticación y versionado.
9. Autenticación, roles y autorización administrativa.
10. Política de arranque ante configuración ausente o inválida.
11. Política de recursos faltantes de avatar y voz.
12. Registro, retención y auditoría.
13. Pruebas unitarias, integración, recuperación y compatibilidad.
14. Decisión sobre modularización final del JavaScript del Frontend, preservando el prototipo v0.3.

## 15. Criterios de aceptación

DT-01 podrá considerarse consolidado cuando:

- Las responsabilidades de Frontend, Backend y Configuration estén delimitadas.
- Se formalice el modelo de registro de agentes.
- Se formalice la selección de cinco agentes especializados visibles.
- Se definan las reglas de validación y aplicación dinámica.
- Se especifiquen los flujos de modificación desde interfaz y desde archivos.
- Se defina el comportamiento ante errores y conflictos.
- Se establezcan las interfaces Frontend–Backend.
- No existan contradicciones con REG-001 v0.8 ni con las decisiones M01-DEC-001 a M01-DEC-005.

------------------------------------------------------------------------

# DT-02 — Contratos de configuración y comunicación

**Estado:** Pendiente de especificación detallada  
**Versión prevista:** 0.1

Este bloque formalizará los contratos de datos y la interfaz entre Frontend y Backend. No se consideran aprobados en esta versión los nombres de campos, tipos, enumeraciones ni payloads definitivos.

## 1. Contrato de registro general

`agents_registry.json` contendrá la colección de agentes registrados y metadatos de versión del documento. Como mínimo deberá poder representar:

- Identificador estable del agente.
- Nombre visible.
- Especialidad o descripción.
- Versión/configuración del agente cuando corresponda.
- Referencia a la carpeta de configuración individual.
- Capacidades o referencias a capacidades, si forman parte del alcance del registro.
- Estado administrativo de habilitación, separado de disponibilidad operativa.

El conjunto exacto de campos queda pendiente.

## 2. Contrato de visualización

`agents_display.json` contendrá la selección y el orden de los cinco agentes especializados visibles. Deberá referenciar agentes mediante identificadores estables, no mediante nombres de presentación.

El formato exacto y la política de sustitución quedan pendientes.

## 3. Esquemas JSON

Se prevén tres esquemas:

- `agent.schema.json`
- `agents_registry.schema.json`
- `agents_display.schema.json`

Se deberá definir la versión de JSON Schema utilizada, la política de compatibilidad y la estrategia para migrar configuraciones.

## 4. Interfaz Frontend–Backend

La interfaz deberá ofrecer operaciones de lectura, solicitud de cambios, respuesta de validación y notificación de actualizaciones. Los contratos completos se definirán antes de implementar la integración.

------------------------------------------------------------------------

# DT-03 — Aplicación dinámica y persistencia segura de configuración

**Estado:** Pendiente de especificación detallada  
**Versión prevista:** 0.1

Este diseño detallará:

- Observación de cambios en archivos.
- Detección de escrituras completas y prevención de lecturas parciales.
- Validación de configuración candidata.
- Aplicación atómica del nuevo estado efectivo.
- Control de concurrencia entre cambios administrativos y externos.
- Persistencia segura y copias de recuperación.
- Rollback ante fallos.
- Conservación de la última configuración válida.
- Auditoría de cambios y errores.

La aprobación funcional de la aplicación dinámica no selecciona por sí sola una biblioteca ni una estrategia concreta de implementación.

------------------------------------------------------------------------

# DT-04 — Integración visual y estados de interfaz

**Estado:** Pendiente de especificación detallada  
**Versión prevista:** 0.1

Este diseño detallará cómo la interfaz representa:

- Agentes visibles y su orden.
- Estados operativos.
- Agentes registrados pero no visibles.
- Agentes deshabilitados o desconectados.
- Cambios de configuración aplicados y rechazados.
- Errores de carga y recursos faltantes.
- Adaptación responsive en escritorio y móvil.

La integración deberá conservar la línea visual y el comportamiento responsive del prototipo v0.3, salvo decisiones posteriores expresas.

------------------------------------------------------------------------

# DT-05 — Plan de verificación y pruebas

**Estado:** Pendiente de especificación detallada  
**Versión prevista:** 0.1

Las pruebas deberán cubrir como mínimo:

1. Carga de configuraciones válidas.
2. Rechazo de JSON mal formado.
3. Rechazo de esquemas incompatibles.
4. Detección de agentes desconocidos o duplicados.
5. Validación de la selección visible.
6. Modificación desde la interfaz administrativa.
7. Detección de modificación externa de archivos.
8. Aplicación sin reinicio.
9. Conservación de la última configuración válida ante errores.
10. Conflictos entre modificaciones simultáneas.
11. Ausencia de permisos de escritura del Frontend sobre los archivos globales.
12. Compatibilidad Windows 11 y Ubuntu.
13. Conservación del diseño responsive del prototipo.
14. Trazabilidad de operaciones y errores.

No se afirma que estas pruebas estén implementadas ni ejecutadas.

------------------------------------------------------------------------

# Estado general del diseño

DES-M01 v0.3 establece la arquitectura técnica inicial y registra la tecnología aprobada para el Backend: Python + FastAPI + Uvicorn + API REST local. Los contratos JSON/REST completos, la estrategia de observación y persistencia, la seguridad detallada y las pruebas permanecen pendientes.

La siguiente actividad es completar DT-02 y DT-03 —contratos REST, modelos JSON, validación, aplicación dinámica y persistencia segura— antes de implementar la integración. La implementación deberá probarse en Windows 11 y Ubuntu. La selección tecnológica no autoriza a modificar la arquitectura interna de ORION-ROBOTICS: su integración deberá realizarse mediante un adaptador y preservar `main_multilinea.py`.

# DT-06 — Selección tecnológica inicial del Backend

**Estado:** Tecnología APROBADA; diseño detallado de contratos e implementación PENDIENTES  
**Versión:** 0.1  
**Trazabilidad:** FE03-DEC-001; REG-001 v1.3.

## 1. Decisión aprobada

El Backend inicial de la plataforma M01 se implementará con:
- **Lenguaje:** Python.
- **Framework API:** FastAPI.
- **Servidor ASGI:** Uvicorn.
- **Interfaz de comunicación:** API REST local sobre HTTP.
- **Formato de intercambio:** JSON.
- **Ejecución:** proceso local independiente del Frontend.

## 2. Requisitos de plataforma y operación

1. Compatibilidad obligatoria con Windows 11 y Ubuntu.
2. Escucha inicial en `127.0.0.1`; no exponer el servicio a la red local por defecto.
3. No depender obligatoriamente de servicios externos ni de conexión a Internet durante la operación normal.
4. Resolver rutas desde la raíz del proyecto y utilizar mecanismos multiplataforma.
5. Mantener dependencias declaradas y reproducibles en un entorno virtual.
6. Mantener separación entre Frontend y Backend: el Frontend consume la API y no accede directamente a los archivos globales.
7. Mantener desacoplamiento respecto de ORION-ROBOTICS; no reemplazar ni alterar su punto de entrada oficial `main_multilinea.py`.

## 3. Límites de la decisión

La decisión no define endpoints, métodos, payloads, códigos de estado, autenticación, autorización, versionado de API, eventos ni mecanismos de concurrencia. Esos elementos se especificarán en DT-02 y DT-03. Tampoco selecciona la tecnología de ORION CORE, del Message Broker ni de M20.

## 4. Criterios de aceptación

- El Backend inicia localmente en Windows 11 y Ubuntu.
- La API responde únicamente en loopback en la configuración inicial.
- Las operaciones REST intercambian JSON conforme a contratos documentados.
- La interfaz puede consumir el Backend sin acceder directamente al sistema de archivos.
- La instalación y ejecución no requieren servicios externos obligatorios.
- Se ejecutan pruebas automatizadas y de integración en ambos sistemas operativos.

**Estado de implementación:** no implementado ni probado por el solo hecho de aprobar la tecnología.


## Aclaración de interacción — ORION y acceso directo a agentes

ORION es el punto de entrada permanente de la plataforma y conserva la coordinación global. La interfaz también permitirá que el usuario seleccione un agente especializado e inicie o continúe una conversación individual directamente con ese agente. La selección directa determina el interlocutor de esa conversación y no exige que ORION procese cada mensaje. ORION interviene como coordinador cuando se solicite una tarea multiagente, derivación, supervisión o consolidación. La navegación y el acceso a conversaciones individuales deberán mantenerse disponibles desde la interfaz unificada.

Esta definición establece el comportamiento funcional; los endpoints, mensajes, sesiones y contratos REST necesarios siguen sujetos a especificación técnica.
