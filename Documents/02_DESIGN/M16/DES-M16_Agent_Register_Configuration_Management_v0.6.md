# GIAR-ORION — Agent Registry & Configuration Management

**Código:** DES-M16  
**Archivo:** `DES-M16_Agent_Register_Configuration_Management_v0.6.md`  
**Versión:** 0.6  
**Fecha:** 14/11/2026  
**Módulo:** 16 — Administration & Configuration Manager  
**Estado:** DRAFT — diseño funcional ampliado para revisión  
**Trazabilidad:** REG-001 v1.3, Módulo 16; decisiones M16-DEC-001 a M16-DEC-047 (46 APROBADAS y M16-DEC-037 RECHAZADA); decisiones REG-DEC-001 a REG-DEC-024.

---

## Control de versiones

| Versión | Fecha | Cambios | Estado |
| 0.6 | 14/11/2026 | Se aprueba la convención `Configuration/Schemas/` y se formaliza la semántica de ORION como punto de entrada permanente, protegido de deshabilitación ordinaria, sin impedir conversaciones directas con agentes especializados. Se distingue la función arquitectónica del campo runtime aún no implementado. | Aprobación funcional incorporada; contratos/implementación pendientes |
|---|---|---|---|
| 0.1 | 13/11/2026 | Primera consolidación del diseño de registro, identidad, runtime, estados, visualización, validaciones e integridad de configuración. | DRAFT |
| 0.2 | 13/11/2026 | Se amplía el diseño de M16 con la organización del Administration Center, Dashboard, navegación persistente y criterio documental gráfico: diagramas funcionales, wireframes y mockups de alta fidelidad. Se incorpora la relación Backend–Frontend mediante eventos y consultas periódicas. | DRAFT — pendiente de revisión |
| 0.3 | 13/11/2026 | Se incorpora el mockup visual integral M16 v0.4 como referencia de alta fidelidad y se especifica el tratamiento del logotipo GIAR-ORION de mayor calidad. Se aclara que las cifras y estados ilustrados son datos de maqueta. | DRAFT — pendiente de revisión |
| 0.4 | 13/11/2026 | Reorganización integral del documento maestro; integración de la consolidación funcional M16-DEC-001 a M16-DEC-047 y de DES-M16.1 v0.3; corrección de numeración, metadatos, alcance, acciones, pestañas y referencias; incorporación de auditoría de coherencia. Se preservan los contenidos funcionales previos. | DRAFT — revisión consolidada |
| 0.5 | 14/11/2026 | Actualización acumulativa y de integridad: trazabilidad con REG-001 v1.3; actualización del estado de revisión de los tres esquemas y resultados de validación estructural de Configuration_revisionada.zip; registro de validaciones semánticas/físicas pendientes; incorporación de la tecnología inicial aprobada del Backend M01 como dependencia de implementación, sin definir endpoints ni modificar el alcance funcional de M16. Se preserva el contenido anterior. | DRAFT — revisión consolidada; esquemas revisados y pruebas estructurales PASS; aprobación/instalación y Backend pendientes |

## 1. Propósito

Definir el documento maestro funcional del Módulo 16 — Administration & Configuration Manager, con desarrollo específico del alcance M16.1 — Agent Registry & Configuration Management, responsable de mantener el registro administrativo de agentes de GIAR-ORION y la configuración que determina la presentación de los agentes especializados en la interfaz.

Este documento formaliza y organiza el trabajo funcional realizado hasta la fecha. Desarrolla el registro y la gestión de agentes y consolida las decisiones funcionales generales de M16. No declara implementado el Backend ni completa los diseños técnicos de todos los subdominios administrativos.

## 2. Referencias y trazabilidad

- `REG-001-GIAR-ORION_Especificacion_Funcional_Maestra_v1.3.md`, Módulo 16 (referencia maestra vigente para esta revisión).
- Decisiones `REG-DEC-001` a `REG-DEC-024`.
- `agent.schema.json` — revisión aprobada `agent.schema.revised.json`.
- `agents_registry.schema.json`.
- `agents_display.schema.json`.
- `agents_registry.json`.
- `agents_display.json`.

La aprobación funcional de una decisión no implica que exista implementación ni que se hayan superado pruebas de integración.

## 3. Alcance

### 3.1 Incluido
1. Identidad y registro de agentes.
2. Clasificación de agentes coordinadores y especializados.
3. Estado administrativo y habilitación.
4. Declaración de runtime y rutas.
5. Declaración de capacidades, requisitos y dependencias.
6. Configuración de visibilidad y orden de agentes especializados.
7. Validación estructural, semántica y física.
8. Integridad, actualización controlada y recuperación de la última configuración válida.
9. Responsabilidad del Backend sobre las modificaciones del registro.

### 3.2 Fuera de alcance
No se especifican todavía la administración completa de modelos, recursos, secretos, roles, permisos, integraciones, dispositivos, actualizaciones ni el sistema integral de auditoría y aprobaciones. Son responsabilidades del Módulo 16 que requieren diseños posteriores.

## 4. Principios de diseño

- ORION es el coordinador central.
- ORION no puede deshabilitarse mediante administración ordinaria.
- El registro administrativo es centralizado.
- La interfaz no modifica directamente los archivos de configuración.
- El Backend valida y realiza las modificaciones del registro.
- Visibilidad, habilitación, ciclo de vida y estado operativo son conceptos independientes.
- Los agentes pueden estar registrados aunque aún no tengan implementación ejecutable.
- Las rutas del registro son relativas a la raíz de GIAR-ORION.
- Una configuración inválida no debe reemplazar ni destruir la última configuración válida.
- Los cambios deben poder aplicarse dinámicamente sin reiniciar el Backend; el mecanismo concreto queda pendiente.
- Se preservan originales y versiones aprobadas.

## 5. Arquitectura lógica y responsabilidades

### 5.1 Archivos

| Archivo | Responsabilidad |
|---|---|
| `agents_registry.json` | Registro administrativo de todos los agentes reconocidos. |
| `agents_display.json` | Selección y orden de los agentes especializados visibles. |
| `agent.schema.json` | Estructura de un objeto agente. |
| `agents_registry.schema.json` | Estructura del registro completo. |
| `agents_display.schema.json` | Estructura de la configuración de visualización. |

### 5.2 Responsabilidades

**Backend**
- Cargar las configuraciones.
- Validar JSON y esquemas.
- Aplicar validaciones semánticas y físicas.
- Ser el único responsable de modificar el registro general.
- Gestionar actualizaciones y recuperación.
- Exponer operaciones mediante contratos/API que se definirán posteriormente.

**Frontend**
- Consultar y presentar agentes y estados.
- Enviar solicitudes administrativas al Backend.
- No escribir directamente en los JSON ni eludir validaciones.

**Sistema de archivos**
- Alojar configuraciones y directorios de agentes.
- Resolver las rutas configuradas desde la raíz del proyecto GIAR-ORION.

## 6. Modelo de registro de agentes

### 6.1 Agentes iniciales

| ID | Tipo | Función |
|---|---|---|
| `ORION` | `coordinator` | Coordinador central de GIAR-ORION. |
| `ORION-ROBOTICS` | `specialized` | Robótica, simulación, RL e investigación. |
| `ORION-SOFTWARE` | `specialized` | Programación e ingeniería de software. |
| `ORION-SECURITY` | `specialized` | Seguridad informática y análisis de amenazas. |
| `ORION-LANGUAGES` | `specialized` | Idiomas, traducción e interpretación. |
| `ORION-MARKETING` | `specialized` | Investigación de mercado y análisis comercial. |

### 6.2 Campos

Obligatorios: `agent_id`, `agent_name`, `agent_version`, `agent_type`, `description`, `registration_date`, `enabled`, `lifecycle_state` y `runtime`.

Opcionales: `capabilities`, `requirements` y `dependencies`.

### 6.3 Runtime

`runtime` contiene `agent_root`, `entry_point`, `working_directory` y `execution_mode`.

Las rutas se expresan relativas a la raíz GIAR-ORION. No deben permitir escapar del directorio raíz mediante rutas absolutas no autorizadas o traversal (`..`).

`entry_point` admite una ruta relativa o `null` para agentes todavía no implementados. Un agente `ACTIVE` debe tener un punto de entrada de tipo string y el Backend debe verificar su existencia física.

Modos declarados: `local_process`, `local_embedded`, `remote` y `container`.

La modalidad inicial prevista para los seis agentes es `local_process`. Es una declaración de configuración, no evidencia de ejecución real.

## 7. Estados del agente

### 7.1 Ciclo de vida administrativo

| Estado | Significado |
|---|---|
| `REGISTERED` | Agente registrado, aún no habilitado para operar. |
| `ACTIVE` | Agente habilitado administrativamente. |
| `DISABLED` | Agente deshabilitado. |
| `DEPRECATED` | Agente obsoleto, en proceso de retirada. |
| `RETIRED` | Agente retirado. |

Reglas de coherencia:
- `REGISTERED`, `DISABLED`, `DEPRECATED` y `RETIRED` corresponden a `enabled: false`.
- `ACTIVE` corresponde a `enabled: true`.

### 7.2 Estado operativo

El estado operativo es dinámico y lo determina el Backend; no debe confundirse con `lifecycle_state`.

Valores: `INITIALIZING`, `READY`, `BUSY`, `DEGRADED`, `UNAVAILABLE` y `ERROR`.

El mecanismo de almacenamiento, actualización y publicación de este estado queda pendiente de contrato técnico.

## 8. Capacidades, requisitos y dependencias

### 8.1 Capacidades

Las capacidades se declaran estructuradamente. Tipos de operación definidos: `inference`, `execution`, `analysis`, `research`, `management` y `communication`.

Declarar una capacidad no concede permisos para ejecutarla.

### 8.2 Requisitos

Se contemplan requisitos de software, hardware y plataforma. Su esquema detallado y la política de satisfacción se definirán posteriormente.

### 8.3 Dependencias

Tipos definidos: `component`, `agent`, `service` y `software`.

Cada dependencia contempla si es requerida (`required`) y una restricción de versión. El Backend debe comprobar que las dependencias requeridas sean resolubles y detectar ciclos obligatorios.

## 9. Configuración de visualización

`agents_display.json` determina el orden de presentación de los cinco agentes especializados. No controla su habilitación ni sustituye al registro.

Orden inicial aprobado:

| Orden | ID |
|---:|---|
| 1 | `ORION-ROBOTICS` |
| 2 | `ORION-SOFTWARE` |
| 3 | `ORION-SECURITY` |
| 4 | `ORION-LANGUAGES` |
| 5 | `ORION-MARKETING` |

ORION no aparece en `visible_agents`: su condición de coordinador central se gestiona separadamente.

Reglas:
- exactamente cinco entradas;
- IDs permitidos y únicos;
- órdenes únicos y consecutivos del 1 al 5;
- presencia de los cinco IDs especializados;
- el Backend comprueba que cada ID exista en `agents_registry.json` y tenga tipo `specialized`.

## 10. Validación

Se distinguen tres niveles.

### 10.1 Estructural
- Sintaxis JSON.
- Conformidad con JSON Schema Draft 2020-12.
- Tipos, campos obligatorios, enumeraciones y restricciones declaradas.

### 10.2 Semántica
- Unicidad de IDs.
- Coherencia entre `enabled` y `lifecycle_state`.
- Exactamente un coordinador ORION.
- Correspondencia entre registro y lista de visualización.
- Unicidad y continuidad de posiciones.
- Dependencias requeridas resolubles y detección de ciclos.
- Coherencia de versiones y tipos.

### 10.3 Física
- Existencia de `agent_root` y `working_directory` cuando corresponda.
- Resolución segura de rutas dentro de la raíz del proyecto.
- Existencia del `entry_point` para agentes `ACTIVE`.
- Compatibilidad de ruta y entorno de ejecución con la plataforma.

La validación estructural no sustituye a la semántica ni a la física.

## 11. Carga, actualización e integridad

### 11.1 Carga inicial
El Backend debe cargar los archivos, validar estructura y coherencia y solo entonces publicar la configuración como válida para el resto de la plataforma.

### 11.2 Actualización dinámica
Se requiere detectar cambios y aplicarlos sin reiniciar el Backend. Antes de publicar una modificación se debe validar el conjunto afectado y comprobar su coherencia con los demás archivos.

El mecanismo de detección, sincronización, bloqueo y resolución de modificaciones concurrentes está pendiente.

### 11.3 Transaccionalidad y recuperación
- La configuración nueva se prepara y valida antes de sustituir la activa.
- Un error crítico impide publicar la configuración nueva.
- Se conserva la última configuración válida.
- La sustitución debe ser atómica o disponer de un mecanismo equivalente.
- Se registra la operación y su resultado.
- La recuperación no habilita agentes ni restaura permisos de forma implícita.

La tecnología concreta de almacenamiento, backup y rollback queda pendiente.

## 12. Clasificación de errores

- **Crítico:** invalida el registro completo o compromete la integridad; se rechaza la nueva configuración.
- **Mayor:** afecta a un agente; debe aislarse ese agente según las reglas de validación, sin comprometer el resto cuando sea seguro.
- **Menor:** permite continuar con advertencia o degradación controlada.

La taxonomía exhaustiva de códigos, mensajes, acciones y contratos de respuesta queda pendiente.

## 13. Seguridad, autorización y auditoría

El diseño debe integrarse con las políticas transversales de GIAR-ORION y el alcance completo del Módulo 16:
- el Backend controla las escrituras;
- no se permite eludir validaciones;
- ORION no se deshabilita mediante administración ordinaria;
- los cambios administrativos deben quedar trazables;
- capacidad técnica no implica autorización;
- cambios críticos, permisos y operaciones destructivas requieren autorización reforzada según REG-001.

El modelo completo de roles, permisos, secretos, aprobaciones y estructura de auditoría no se define aquí; queda pendiente de especificación del Módulo 16.

## 14. Estructura de archivos y directorios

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

Directorio de agentes:

```text
GIAR-ORION/
└── Agents/
    ├── ORION/
    ├── ORION-LANGUAGES/
    ├── ORION-MARKETING/
    ├── ORION-ROBOTICS/
    ├── ORION-SECURITY/
    └── ORION-SOFTWARE/
```

Cada agente dispone de los subdirectorios previstos `Configuration/`, `Core/`, `Knowledge/`, `Logs/`, `Memory/` y `Tools/`. Su existencia no implica que contengan implementaciones.

## 15. Artefactos y estado

| Artefacto | Estado documental |
|---|---|
| `agent.schema.json` | Revisión técnica aplicada en `Configuration_revisionada.zip`: `runtime.entry_point` admite `null` para agentes no implementados; `ACTIVE` exige una ruta relativa no nula. Pendiente aprobación formal e instalación definitiva. |
| `agents_registry.schema.json` | Sin cambios; revisión estructural PASS dentro del paquete de revisión. Pendiente aprobación formal e instalación definitiva. |
| `agents_display.schema.json` | Patrones de versión unificados a `MAJOR.MINOR.PATCH`; revisión estructural PASS. Pendiente aprobación formal e instalación definitiva. |
| `agents_registry.json` | Conservado sin cambios respecto del ZIP original; validación estructural PASS contra el esquema revisado. |
| `agents_display.json` | Conservado sin cambios respecto del ZIP original; validación estructural PASS contra el esquema revisado. |

La revisión controlada informó PASS para el registro, la visualización y los seis agentes; rechazó correctamente `ACTIVE` con `entry_point: null`, aceptó estructuralmente un `entry_point` relativo no nulo y rechazó el patrón de versión `1.0.`. También verificó que los dos JSON de datos permanecen byte a byte idénticos al ZIP original. Estas pruebas son estructurales y no acreditan la existencia física de rutas, ejecución de agentes ni implementación del Backend.

**Convención de directorio aprobada:** se establece `Configuration/Schemas/` (S mayúscula) como nombre canónico. La estructura documental, los paquetes de configuración y todas las referencias deberán utilizar exactamente esta capitalización, tanto en Windows 11 como en Ubuntu.

## 16. Contratos e interfaces pendientes

La tecnología inicial del Backend de la plataforma M01 quedó aprobada como Python + FastAPI + Uvicorn mediante API REST local (FE03-DEC-001, REG-001 v1.3 y DES-M01 v0.2). Esta selección no constituye un contrato de API ni define endpoints. Los contratos técnicos de M16.1 continúan pendientes y deberán consumir la interfaz REST del Backend de M01, sin duplicar la autoridad de escritura del registro. Como mínimo, deberán cubrir:
- consultar registro y configuración de visualización;
- consultar detalle y estado de un agente;
- registrar un agente;
- modificar metadatos y configuración permitidos;
- habilitar y deshabilitar agentes, respetando la protección de ORION;
- actualizar el orden de visualización;
- validar una configuración antes de aplicarla;
- obtener el resultado de una operación administrativa;
- consultar errores y auditoría.

Esta lista identifica operaciones necesarias para diseñar; no constituye un contrato aprobado ni una API existente.

## 17. Criterios de aceptación del diseño

1. Se distingue registro administrativo de configuración de visualización.
2. ORION se identifica como único coordinador y queda protegido frente a deshabilitación ordinaria.
3. Se registran cinco agentes especializados además de ORION.
4. Se separan ciclo de vida y estado operativo.
5. `entry_point: null` es admisible para agentes no implementados; ACTIVE exige punto de entrada válido.
6. Las rutas son relativas y se validan de forma segura.
7. La visualización contiene exactamente los cinco IDs especializados, sin duplicados.
8. Se especifican validaciones estructurales, semánticas y físicas.
9. Se contempla rechazo de configuraciones inválidas y conservación de la última configuración válida.
10. Se diferencian reglas aprobadas de mecanismos técnicos pendientes.
11. No se afirma implementación ni pruebas de integración no realizadas.

## 18. Pendientes para DES-M16 v0.6 o documentos relacionados

- Formalizar aprobación e instalación definitiva de los tres esquemas revisados.
- Aplicar la convención aprobada `Configuration/Schemas/` en todos los paquetes, rutas y entornos.
- Resolver la referencia `$ref` con nombres y rutas locales definitivos.
- Definir contratos/API y modelos de solicitud/respuesta.
- Definir transacciones, bloqueo y concurrencia.
- Definir observación de cambios y actualización dinámica.
- Definir códigos de error y políticas de aislamiento.
- Especificar auditoría, roles, permisos, secretos y aprobaciones en coordinación con M16 y M17.
- Definir pruebas automatizadas y de integración en Windows 11 y Ubuntu.
- Verificar comportamiento real del Backend cuando exista implementación.

---

# PARTE II — ADMINISTRATION CENTER Y GESTIÓN ADMINISTRATIVA DE M16

## 19. Alcance general del Administration Center

M16 — Administration & Configuration Manager es el módulo administrativo general de GIAR-ORION. Administra agentes, modelos, recursos, permisos, seguridad, integraciones, conocimiento/memoria, dispositivos, configuración, actualizaciones, auditoría y autonomía configurable.

La presente versión desarrolla el marco funcional del Administration Center y profundiza en la gestión de agentes. No completa todavía las especificaciones particulares de todos los subdominios administrativos. La gestión detallada de modelos, recursos, integraciones/servicios y configuración/autonomía global deberá desarrollarse en documentos específicos.

### 19.1 Acceso y navegación

- El acceso `ADMINISTRATION` desde la barra superior de la interfaz principal abre `ADMINISTRATION CENTER` en pantalla completa.
- El centro administrativo dispone de navegación lateral propia y persistente, área central de trabajo e identificación de la sección activa.
- El menú lateral permanece visible al recorrer secciones y fichas.
- Las subsecciones pueden expandirse o contraerse.
- Existe un acceso permanente para regresar a la interfaz principal de GIAR-ORION.
- La navegación administrativa no debe interrumpir conversaciones ni detener agentes.

Áreas administrativas:
1. Dashboard.
2. Agentes.
3. Modelos.
4. Recursos.
5. Permisos y seguridad.
6. Configuración y autonomía.
7. Auditoría y actualizaciones.

### 19.2 Dashboard

El Dashboard es la pantalla inicial del Administration Center. Incluye seis tarjetas resumen:
- Agentes.
- Modelos.
- Recursos.
- Seguridad.
- Servicios.
- Aprobaciones.

Cada tarjeta permite acceder directamente a la sección correspondiente. El Dashboard también presenta actividad administrativa reciente y alertas/notificaciones.

La información procede del Backend. El Frontend no genera, completa ni simula estados operativos.

### 19.3 Actualización de información

Se adopta un mecanismo híbrido:
- recepción de eventos del sistema;
- consultas periódicas de respaldo.

La frecuencia, el protocolo de eventos, la reconexión, la sincronización y los contratos técnicos quedan pendientes del diseño técnico. Esta especificación no presupone endpoints ni tecnologías concretas.

### 19.4 Principios transversales

- El Backend valida y ejecuta las operaciones administrativas.
- El Frontend presenta datos proporcionados por el Backend y solicita operaciones mediante las interfaces definidas.
- Las operaciones relevantes son trazables y auditables.
- Las operaciones críticas requieren controles reforzados.
- ORION, como coordinador central, dispone de protecciones especiales.
- La supervisión no altera configuraciones ni ejecuta acciones correctivas no autorizadas.
- La aprobación funcional no implica implementación ni pruebas superadas.

## 20. Gestión de agentes — interfaz administrativa

Esta sección desarrolla la interfaz de gestión de agentes. Se interpreta junto con la Parte I, que define el registro, los esquemas, la validación y la integridad de la configuración.

### 20.1 Listado centralizado

El listado administrativo incluye los seis agentes iniciales: ORION y los cinco agentes especializados. Los datos se obtienen del Backend a partir del registro general.

Columnas:
- ID (`agent_id`).
- Nombre (`agent_name`).
- Tipo (`agent_type`).
- Versión (`agent_version`).
- Estado administrativo (`lifecycle_state` y, cuando corresponda, `enabled`).
- Estado operativo.
- Modo de ejecución (`execution_mode`).
- Acciones disponibles.

ORION se muestra para consulta y supervisión, pero no forma parte de la selección de cinco agentes especializados de la interfaz principal. La presencia de una identidad en el registro no demuestra que el agente esté implementado o en ejecución.

### 20.2 Búsqueda, filtros y ordenación

La búsqueda aprobada permite localizar agentes por `agent_id` y `agent_name`. La búsqueda por descripción puede ofrecerse como ampliación de interfaz, pero no se considera parte del mínimo aprobado en M16-DEC-010.

Filtros combinables:
- tipo de agente;
- estado administrativo;
- estado operativo;
- modo de ejecución.

Ordenación:
- identificador;
- nombre;
- versión;
- estado administrativo;
- estado operativo.

La búsqueda, los filtros y la ordenación afectan únicamente a la presentación y no modifican el registro ni los estados. Debe existir una acción para restablecer los filtros.

### 20.3 Ficha individual

La ficha individual utiliza una estructura común y presenta:
1. General.
2. Ejecución.
3. Capacidades.
4. Modelos.
5. Herramientas.
6. Dependencias.
7. Recursos.
8. Actividad.
9. Configuración.

Solo muestra información disponible y validada. Las modificaciones se solicitan al Backend y respetan permisos, reglas de integridad y auditoría.

La configuración de Core, Avatar y Voz se mantiene separada. Para respetar la estructura de nueve pestañas aprobada, Avatar/Apariencia y Voz se presentan como apartados diferenciados dentro del área de Configuración, salvo que una decisión posterior apruebe su conversión en pestañas principales.

### 20.4 Acciones administrativas

Las ocho acciones funcionales aprobadas son:
1. `Ver`.
2. `Configurar`.
3. `Habilitar`.
4. `Deshabilitar`.
5. `Consultar actividad`.
6. `Consultar dependencias`.
7. `Validar`.
8. `Actualizar`.

La interfaz podrá distribuirlas entre el listado y la ficha individual. La ubicación visual concreta debe ser consistente y explícita. Las acciones disponibles dependen del agente, su estado, la integridad de la configuración y los permisos del usuario.

El Frontend no decide unilateralmente que una operación es válida. El Backend verifica las condiciones antes de ejecutarla y registra las operaciones correspondientes. Las actualizaciones requieren controles de integridad y compatibilidad.

Para ORION, las operaciones ordinarias de deshabilitación o eliminación están protegidas. El Backend aplica esta restricción independientemente de lo que presente el Frontend.

### 20.5 Alta de agentes

El alta administrativa registra un agente previamente desarrollado. No crea código fuente ni genera automáticamente la estructura interna del agente.

El agente debe existir previamente en `Agents/<AGENT_ID>/`. El asistente organiza el alta en cuatro pasos:

1. **Identificación:** ID, nombre, tipo, versión y descripción.
2. **Ubicación e integración:** `agent_root`, `entry_point`, `working_directory` y `execution_mode`.
3. **Capacidades y dependencias:** capacidades, tipos de operación, requisitos y dependencias.
4. **Validación y registro:** resumen, resultados de validación y confirmación del usuario.

El Backend verifica rutas, archivos, directorios, identidad, coherencia de estados, dependencias y compatibilidad con el registro general. Si la validación falla, se informan los errores y no se deja un registro parcial o inconsistente. Un agente nuevo se incorpora inicialmente como `REGISTERED` y `enabled:false`, de acuerdo con las reglas del registro.

### 20.6 Protección de ORION

ORION aparece en el listado administrativo y dispone de ficha consultable. No puede deshabilitarse ni eliminarse mediante operaciones ordinarias.

Los cambios críticos requieren autorización reforzada. Las actualizaciones, restauraciones, recuperaciones y reinicios de ORION deben aplicar controles especiales. La supervisión ordinaria no reinicia ORION automáticamente.

### 20.7 Estados

Se presentan por separado:

**Estado administrativo / ciclo de vida**
- `REGISTERED`
- `ACTIVE`
- `DISABLED`
- `DEPRECATED`
- `RETIRED`

**Estado operativo**
- `INITIALIZING`
- `READY`
- `BUSY`
- `DEGRADED`
- `UNAVAILABLE`
- `ERROR`

El estado operativo es dinámico y lo informa el Backend. No se deduce de `enabled` ni de `lifecycle_state`. Un agente administrativamente `ACTIVE` puede encontrarse temporalmente en estados operativos distintos.

### 20.8 Avatar y Voz

La configuración del avatar es independiente del runtime del Core. Se conserva `avatar_config.json` y la configuración/recursos visuales propios del agente en su ubicación correspondiente dentro de `Interfaces/Avatars/`.

La configuración de voz también es independiente del Core y de la apariencia. Se conserva `voice_config.json` como archivo de configuración individual.

La selección de motores, modelos, licencias, formatos y recursos visuales/vocales se especificará en los documentos correspondientes. El registro de un agente no implica que tenga avatar o voz configurados.

## 21. Historial, validación y actualización de versiones

Cada modificación administrativa registra, como mínimo, identificador de operación, agente o recurso afectado, responsable, fecha/hora, parámetros modificados, valores anterior/nuevo y resultado.

La pestaña Actividad permite consultar el historial disponible. Los registros históricos no se modifican desde la interfaz ordinaria. Se distinguen operaciones administrativas de eventos operativos.

Las validaciones individuales o globales pueden comprobar:
- integridad del registro;
- existencia de directorios y archivos;
- validez del punto de entrada;
- compatibilidad de configuración;
- disponibilidad de dependencias;
- cumplimiento de requisitos.

Resultados funcionales: `PASS`, `WARNING` y `FAIL`. Una validación fallida no cambia automáticamente la configuración.

Las actualizaciones verifican identidad, versiones, integridad, compatibilidad de plataforma y dependencias; generan copia de seguridad; se ejecutan de forma controlada; permiten recuperar la versión anterior y quedan auditadas. ORION dispone de protección especial.

## 22. Supervisión, alertas y recuperación

La supervisión consulta disponibilidad, detecta fallos de inicialización/ejecución, revisa requisitos de recursos, errores y advertencias, identifica estados degradados/no disponibles/error y genera informes.

La supervisión periódica:
- es ejecutada por Backend;
- tiene frecuencia configurable y controles específicos por agente;
- revisa disponibilidad, estado, dependencias y recursos;
- alimenta alertas y conserva historial;
- da prioridad especial a ORION;
- no realiza acciones correctivas salvo política explícita y autorizada.

Las alertas contemplan fallos de inicialización/ejecución, pérdida de disponibilidad, dependencias no disponibles, recursos insuficientes, cambios inesperados de estado, fallos de validación y problemas de actualización.

Severidades:
- `INFO`
- `WARNING`
- `ERROR`
- `CRITICAL`

Estados de alerta:
- `OPEN`
- `ACKNOWLEDGED`
- `RESOLVED`
- `CLOSED`

Reconocer una alerta no equivale a resolverla. El cierre exige resolución o justificación y queda registrado. Las alertas críticas no desaparecen sin registro.

La recuperación o el reinicio requiere permisos y autorización. El Backend verifica estado y dependencias, registra motivo, responsable, fecha/hora, estado previo y resultado, verifica el estado posterior y genera una alerta si falla. ORION requiere un procedimiento especial.

## 23. Comunicación y visualización de la arquitectura multiagente

Se consultan relaciones entre agentes, servicios utilizados, disponibilidad de canales, errores, interrupciones y demoras. El Backend registra eventos relevantes. La información aparece en la ficha y en una vista general.

La vista gráfica muestra ORION como coordinador y los cinco agentes especializados, sus relaciones, canales, dependencias y estados. Permite seleccionar agentes y alternar entre vista general y detallada.

La vista es informativa: no modifica arquitectura, conexiones ni rutas. La supervisión tampoco modifica conexiones automáticamente.

## 24. Exportación, importación y plantillas

### 24.1 Exportación

Se contempla exportar:
- listado;
- configuración individual;
- informes de validación, supervisión y diagnóstico;
- actividad;
- alertas.

Formatos previstos: `JSON`, `CSV`, `HTML` y `PDF`. Los permisos protegen información sensible y las exportaciones quedan auditadas.

### 24.2 Importación y restauración de configuraciones

Antes de importar o restaurar se valida estructura, versión, compatibilidad e identidad. Se muestra una vista previa y se requiere autorización. El usuario puede cancelar sin alterar la configuración. La operación queda auditada y mantiene las protecciones especiales de ORION.

### 24.3 Plantillas

Se permite crear y consultar plantillas reutilizables, asociarlas a tipo/modalidad y utilizarlas como punto de partida. Deben adaptarse y validarse antes del registro, versionarse y auditarse. Aplicar una plantilla no modifica automáticamente agentes existentes.

## 25. Permisos, roles y autorización

### 25.1 Permisos de agente

Se contemplan los siguientes permisos:
- `AGENT_VIEW`
- `AGENT_CREATE`
- `AGENT_CONFIGURE`
- `AGENT_ENABLE`
- `AGENT_DISABLE`
- `AGENT_VALIDATE`
- `AGENT_UPDATE`
- `AGENT_RESTORE`
- `AGENT_EXPORT`
- `AGENT_DELETE`
- `AGENT_RECOVER`

`AGENT_DELETE` permite solicitar una eliminación, pero no elimina las protecciones de ORION ni las reglas de integridad. El Backend verifica los permisos efectivos. La asignación y los cambios se auditan.

### 25.2 Roles

Roles funcionales propuestos:
- `SYSTEM_ADMIN`: administración general.
- `AGENT_ADMIN`: administración de agentes.
- `AGENT_OPERATOR`: operaciones habituales y supervisión.
- `AGENT_VIEWER`: consulta sin modificaciones.
- `SECURITY_ADMIN`: permisos y políticas de seguridad.

Un usuario puede tener varios roles. Se permiten permisos adicionales específicos cuando estén autorizados. El Backend determina los permisos efectivos. Las operaciones críticas requieren autorización reforzada independientemente del rol.

### 25.3 Autorización reforzada

Aplica a eliminación de agentes, cambios de roles/permisos, cambios de seguridad, actualizaciones críticas, restauraciones que puedan afectar la integridad y operaciones críticas sobre ORION.

La autorización se vincula a una operación concreta y no se reutiliza. Se registra responsable, autorizador, fecha, motivo y resultado. ORION tiene controles adicionales.

### 25.4 Permisos temporales — decisión rechazada

**M16-DEC-037 — RECHAZADA.**

No se implementan permisos temporales ni vencimiento automático. Los permisos permanecen vigentes hasta modificación o revocación por administrador autorizado. Toda modificación o revocación se audita.

Esta regla sustituye la mención heredada a permisos temporales que permanecía en REG-001 v1.0. REG-001 v1.2 incorporó la regla vigente y conservó la formulación anterior únicamente como antecedente histórico.

## 26. Auditoría

### 26.1 Accesos

Se registran usuario, fecha/hora, inicio/finalización de sesión, resultado de autenticación y origen de conexión cuando corresponda.

### 26.2 Operaciones

Se registran responsable, fecha/hora, sección, tipo de operación, recurso/agente afectado, resultado y motivo cuando corresponda.

### 26.3 Consulta y conservación

Los registros no se modifican desde la interfaz ordinaria. El acceso está restringido por permisos. Se registran intentos no autorizados. Las operaciones críticas tienen trazabilidad reforzada y la auditoría de ORION tiene protección especial.

Se permite buscar por usuario, agente, fecha, tipo y resultado. Las consultas y exportaciones también quedan auditadas.

Los registros tienen conservación persistente; no se eliminan automáticamente por antigüedad sin una política aprobada. Se prevén almacenamiento y archivo histórico. Las copias de seguridad incluyen auditoría. Una eliminación excepcional requiere autorización reforzada y documentación.

### 26.4 Integridad

Se contemplan protección contra modificación/manipulación, ID único y referencia temporal, detección de alteraciones/inconsistencias, trazabilidad y orden cronológico, permisos específicos y verificación de integridad. ORION no modifica ni elimina unilateralmente registros de auditoría.

## 27. Copias de seguridad y restauración

### 27.1 Generación

El Backend genera copias antes de modificaciones importantes. Se permiten copias manuales desde Administration Center. Cada copia incluye ID, fecha/hora, responsable y descripción. Incluye archivos necesarios para restaurar configuración y se verifica su integridad. Restaurar requiere autorización. Copias y restauraciones quedan auditadas. Las copias de ORION tienen protección especial.

### 27.2 Restauración

Antes de restaurar se verifica integridad y compatibilidad con la versión actual, se muestra una vista previa de archivos/configuraciones afectados y se genera una copia del estado actual. La restauración es transaccional. Si falla, se recupera el estado anterior. Después se valida la integridad. ORION requiere controles especiales. Toda la operación se audita.

### 27.3 Almacenamiento y retención

Las copias se almacenan en un directorio específico de GIAR-ORION, organizadas por agente, fecha y versión, conservando metadatos e inventario consultable. La política es configurable. No se eliminan automáticamente hasta aprobar una política de retención. ORION tiene protección especial. La eliminación requiere permisos y auditoría.

### 27.4 Verificación periódica programable

Se comprueba integridad, completitud y legibilidad; correspondencia de metadatos con agente/versión; y se detectan copias dañadas, incompletas o inconsistentes.

La programación puede configurarse por intervalos horarios, diarios, semanales o mensuales, con fecha/hora de inicio y verificaciones manuales bajo demanda. Backend administra y ejecuta. Un administrador autorizado puede modificar o desactivar la programación. Se conserva historial y se auditan programación y ejecuciones. La verificación no modifica ni elimina copias originales.

Resultados: `PASS`, `WARNING`, `FAIL`. Los fallos generan alertas.

### 27.5 Notificaciones

Se notifica la finalización satisfactoria, fallos de generación, fallos de integridad, finalización/error de restauración, próximas verificaciones, incumplimiento de programación y falta de espacio. Las notificaciones tienen severidad y se vinculan al sistema general de alertas.

## 28. Planificador de tareas administrativas

Se contempla un gestor centralizado reutilizable por módulos. Permite crear tareas, definir fecha/hora/frecuencia, consultar tareas, modificar/desactivar programaciones, revisar historial, identificar tareas pendientes/en ejecución/finalizadas/fallidas, generar alertas y auditar cambios/ejecuciones.

Cada módulo administra sus tareas mediante este mecanismo. Ejemplos: verificación de copias, supervisión de agentes y validaciones periódicas.

### 28.1 Prioridades

Niveles:
- `CRITICAL`
- `HIGH`
- `NORMAL`
- `LOW`

Cada tarea tiene prioridad configurable. El planificador ordena tareas pendientes según prioridad. Se pueden establecer prioridades por módulo y tipo. Las tareas críticas de integridad/recuperación tienen tratamiento prioritario. Se evita que tareas de baja prioridad bloqueen indefinidamente las críticas. Los cambios de prioridad se auditan.

## 29. Representaciones gráficas y referencias visuales

Los documentos de diseño M16 incorporan tres niveles complementarios:
1. Diagrama funcional/arquitectura: componentes, responsabilidades, relaciones y circulación de información.
2. Wireframe de baja fidelidad: distribución, jerarquía y organización de cada pantalla.
3. Mockup de alta fidelidad: apariencia visual prevista.

Pueden añadirse diagramas de flujo, estados e interacción cuando el proceso lo requiera.

La identidad visual de referencia conserva el tema oscuro grafito/azul, bordes y acentos cian, paneles delimitados, tipografía clara, iconografía tecnológica e indicadores de estado diferenciados.

![Interfaz principal GIAR-ORION — referencia visual](GIAR-ORION_Interfaz_Principal_Referencia.png)

### 29.1 Mockup integral M16 v0.4

![Mockup integral M16 v0.4](GIAR-ORION_M16_Mockup_Alta_Fidelidad_v0.4.png)

Se incorpora como referencia visual el artefacto `GIAR-ORION_M16_Mockup_Alta_Fidelidad_v0.4.png`. La lámina ofrece una visión conjunta de las áreas administrativas y sus relaciones. Orienta la producción posterior de pantallas individuales, pero no sustituye wireframes ni define por sí sola el comportamiento funcional.

El logotipo triangular luminoso se toma como referencia de calidad visual. La imagen no constituye el archivo maestro/vectorial del logotipo ni autoriza a reemplazar el activo oficial sin aprobación.

Los valores numéricos, versiones, nombres de modelos, consumos, indicadores y estados visibles en la lámina son ilustrativos. No deben interpretarse como información real, configuración aprobada, disponibilidad efectiva ni evidencia de implementación.

### 29.2 Mockups de la sección AGENTES

La referencia visual integral permite visualizar el listado, la ficha, el asistente de alta, la navegación lateral y la separación Core/Avatar/Voz. Los mockups específicos son propuestas visuales y deben revisarse y aprobarse antes de implementar cada pantalla.

## 30. Registro de decisiones M16

Se mantiene la trazabilidad de las decisiones funcionales adoptadas. El registro consolidado comprende:

- **M16-DEC-001 a M16-DEC-008 — APROBADAS:** acceso y navegación de Administration Center; Dashboard inicial; seis tarjetas; acceso directo; actividad y alertas; Backend como fuente; actualización híbrida.
- **M16-DEC-009 a M16-DEC-015 — APROBADAS:** listado centralizado; búsqueda/filtros/ordenación; ficha individual; acciones administrativas; asistente de alta; protección de ORION; Backend como único modificador del registro.
- **M16-DEC-016 a M16-DEC-036 — APROBADAS:** estados administrativos/operativos; actualización dinámica; gestión de errores; historial y trazabilidad; validación de integridad; actualización de versiones; configuración individual; separación configuración/operación; supervisión y diagnóstico; alertas y ciclo de vida; supervisión automática; recuperación/reinicio controlado; comunicación entre agentes; visualización de arquitectura multiagente; exportación/informes; importación/restauración; perfiles/plantillas; permisos sobre agentes; roles administrativos; autorización reforzada.
- **M16-DEC-037 — RECHAZADA:** permisos temporales. No existe vencimiento automático; los permisos permanecen hasta modificación o revocación autorizada y auditada.
- **M16-DEC-038 a M16-DEC-047 — APROBADAS:** auditoría de accesos y operaciones; conservación e integridad de registros; copias de seguridad; gestión y verificación de restauraciones; almacenamiento y retención de copias; verificación periódica programable; notificaciones; gestor centralizado de tareas; prioridades de tareas programadas.

La aprobación funcional de estas decisiones no acredita que los mecanismos estén implementados, integrados o probados.

## 31. Matriz de coherencia documental y auditoría

Esta versión fue revisada contra:
- `DES-M16_Agent_Register_Configuration_Management_v0.3.html`;
- `DES-M16.1_Agent_Management_Interface_v0.3.html`;
- `DES-M16.1_Consolidacion_Funcional_v0.1.html`;
- `REG-001-GIAR-ORION_Especificacion_Funcional_Maestra_v1.0`;
- los acuerdos y decisiones M01, REG y M16 registrados en el contexto de trabajo.

### 31.1 Correcciones aplicadas

| ID | Hallazgo | Tratamiento en v0.4 |
|---|---|---|
| AUD-001 | Numeración duplicada en DES-M16 v0.3 por anexado de secciones 13–17 después de la sección 19. | Se reorganizó la numeración en una secuencia continua. |
| AUD-002 | El título y el alcance de la consolidación M16.1 no representaban su contenido, que cubría buena parte de M16. | Se integró el contenido en el documento maestro DES-M16, manteniendo separada la sección específica de gestión de agentes. |
| AUD-003 | REG-001 v1.0 conserva una referencia a permisos temporales, rechazada por M16-DEC-037. | Se incorporó la regla vigente y se dejó registrada la actualización pendiente de REG-001. |
| AUD-004 | `Validar` y `Actualizar` no estaban ubicadas claramente entre las acciones de la interfaz. | Se incorporaron las ocho acciones y se dejó explícito que su distribución visual entre listado y ficha debe ser consistente. |
| AUD-005 | Avatar y Voz estaban descritos separadamente, pero su posición frente a las nueve pestañas aprobadas no estaba cerrada. | Se mantienen como apartados diferenciados dentro de Configuración; no se crean nuevas pestañas principales sin decisión aprobatoria. |
| AUD-006 | Metadatos y referencias internas de versión desactualizados. | Se actualizaron los metadatos de la nueva versión y el nombre del archivo. |
| AUD-007 | La búsqueda por descripción aparecía como requisito adicional sin trazabilidad clara con M16-DEC-010. | Se distingue la búsqueda aprobada por ID/nombre de la ampliación opcional por descripción. |
| AUD-008 | Trazabilidad decisión–requisito–interfaz–API–prueba incompleta. | Se conserva como pendiente de ingeniería; no se inventan contratos ni pruebas. |

### 31.2 Coherencia conservada

Se mantiene la coherencia entre:
- ORION como coordinador y los cinco agentes especializados;
- `agents_registry.json` y `agents_display.json`;
- Backend como único responsable de modificar los archivos de registro;
- estado administrativo y estado operativo como dimensiones independientes;
- `entry_point` del Core separado de Avatar y Voz;
- `entry_point: null` para agentes no implementados y requisito de punto de entrada válido para `ACTIVE`;
- validación estructural, semántica y física;
- alta de agentes previamente existentes;
- protección especial de ORION;
- actualización dinámica sin afirmar implementación.

### 31.3 Límites de la auditoría

La auditoría es documental y de coherencia funcional. No constituye:
- validación de implementación del Backend o Frontend;
- prueba de contratos API;
- prueba de seguridad;
- prueba de ejecución de agentes;
- validación visual pixel-perfect;
- certificación de todos los archivos JSON en el equipo del usuario.

Los contenidos funcionales previos se preservan; las reglas nuevas no aprobadas se identifican como pendientes o propuestas y no se presentan como decisiones aprobadas.

## 32. Pendientes para diseño técnico y cierre de M16

Permanecen pendientes:
1. Contratos/API del Backend y esquemas de solicitud/respuesta.
2. Versionado definitivo de archivos de configuración.
3. Protocolo de eventos y sincronización Frontend–Backend.
4. Frecuencias por defecto y límites de programación.
5. Máquina formal de estados y transiciones.
6. Concurrencia, bloqueos y ejecución simultánea de tareas.
7. Matriz rol–permiso y semántica de permisos efectivos.
8. Mecanismo técnico de autorización reforzada y autenticación.
9. Protección criptográfica, almacenamiento e inmutabilidad de auditoría.
10. Retención cuantitativa y capacidad de almacenamiento de auditoría/copias.
11. Estrategia de copias, cifrado, destinos, deduplicación y recuperación ante desastre.
12. Comportamiento ante apagado/suspensión del equipo durante tareas programadas.
13. Métricas, umbrales y pruebas de supervisión.
14. Modelo técnico de comunicación entre agentes y visualización.
15. Formatos, límites y tratamiento de datos sensibles en exportaciones.
16. Actualización y rollback de agentes y componentes administrativos.
17. Especificaciones detalladas de M16.2 — Modelos, M16.3 — Recursos e integraciones/servicios y M16.5 — Configuración/autonomía.
18. Trazabilidad completa decisión–requisito–pantalla–API–prueba.
19. Revisión y aprobación documental de los mockups específicos.
20. Mantener la trazabilidad con REG-001 v1.3 y verificar que futuras revisiones preserven la correspondencia de M16-DEC-001 a M16-DEC-047.

## 33. Estado del documento y próximos pasos

**Documento:** `DES-M16_Agent_Register_Configuration_Management_v0.6`  
**Estado:** DRAFT — revisión consolidada.  
**Alcance:** documento maestro funcional de M16, con desarrollo específico de M16.1 — Agent Registry & Configuration Management y de la interfaz administrativa de agentes.  
**Estado de implementación:** no se declara implementado ni probado el Backend, los contratos API, las pantallas administrativas ni las operaciones descritas.

Próximos pasos:
1. Revisión y aprobación formal del documento maestro v0.6.
2. Aprobación formal, instalación y versionado definitivo de los tres esquemas revisados.
3. Verificar la aplicación de `Configuration/Schemas/` en los paquetes de instalación y despliegue multiplataforma.
4. Cierre de los detalles funcionales pendientes de M16.1.
5. Desarrollo de la trazabilidad decisión–requisito–interfaz–API–prueba.
6. Diseño de contratos REST de M16.1 sobre el Backend M01 aprobado; no se presuponen endpoints implementados.
7. Continuación con los restantes bloques de M16.

---

## 34. Alineación técnica e integridad — actualización v0.6

La tecnología Python + FastAPI + Uvicorn + API REST local aprobada en FE03-DEC-001 corresponde al Backend inicial de la plataforma M01. M16.1 utilizará los contratos que se definan para ese Backend; esta decisión no significa que los endpoints, modelos de solicitud/respuesta o funciones administrativas de M16.1 ya estén implementados.

La revisión estructural de los esquemas se realizó sobre `Configuration_revisionada.zip`. Los JSON `agents_registry.json` y `agents_display.json` no se modificaron. La validación PASS de JSON Schema no sustituye las verificaciones semánticas y físicas descritas en este documento.

ORION es el punto de entrada permanente de GIAR-ORION y su coordinador central. Su arranque y disponibilidad como punto de entrada no dependen del indicador administrativo ordinario `enabled` ni de su estado de ciclo de vida. ORION no puede deshabilitarse ni eliminarse mediante operaciones administrativas ordinarias. El registro de agentes especializados y su habilitación se gestionan separadamente. El campo `runtime.entry_point` de ORION seguirá siendo `null` en el archivo de configuración actual mientras no se haya definido e implementado su archivo ejecutable concreto; esta condición documental no revoca su condición arquitectónica de punto de entrada y no autoriza a inventar una ruta.

El estado de aprobación funcional, la revisión técnica de esquemas, la instalación física de los esquemas y la implementación del Backend son estados distintos y deben mantenerse separados.

**Fin — DES-M16_Agent_Register_Configuration_Management_v0.6**


### Regla aprobada — ORION como punto de entrada y acceso directo

ORION es el punto de entrada permanente de la plataforma y no puede deshabilitarse ni eliminarse mediante administración ordinaria. Esta regla no implica que el usuario deba conversar exclusivamente con ORION: podrá abrir conversaciones individuales directamente con cada agente especializado. La protección de ORION se refiere a su función estructural de plataforma y no bloquea ni intercepta las conversaciones directas. El registro deberá representar por separado la condición de coordinador/punto de entrada y los estados administrativos aplicables a los agentes especializados.
