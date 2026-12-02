# GIAR-ORION — Agent Registry & Configuration Management

**Código:** DES-M16  
**Archivo:** `DES-M16_Agent_Register_Configuration_Management_v0.1.md`  
**Versión:** 0.1  
**Fecha:** 13/11/2026  
**Módulo:** 16 — Administration & Configuration Manager  
**Estado:** DRAFT — diseño parcial para revisión  
**Trazabilidad:** REG-001 v0.8, Módulo 16; decisiones REG-DEC-001 a REG-DEC-024.

---

## Control de versiones

| Versión | Fecha | Cambios | Estado |
|---|---|---|---|
| 0.1 | 13/11/2026 | Primera consolidación del diseño de registro, identidad, runtime, estados, visualización, validaciones e integridad de configuración. | DRAFT |

## 1. Propósito

Definir el diseño del alcance M16.1 — Agent Registry & Configuration Management, responsable de mantener el registro administrativo de agentes de GIAR-ORION y la configuración que determina la presentación de los agentes especializados en la interfaz.

Este documento formaliza el trabajo realizado hasta la fecha. No declara implementado el Backend ni completa la especificación de todo el Módulo 16.

## 2. Referencias y trazabilidad

- `REG-001-GIAR-ORION_Especificacion_Funcional_Maestra_v0.8.md`, Módulo 16.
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
        └── schemas/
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
| `agent.schema.revised.json` | Revisión aprobada; debe instalarse con nombre/ruta coherente con la referencia del registro. |
| `agents_registry.schema.json` | Generado y revisado; cerrar aprobación formal y referencia local definitiva. |
| `agents_display.schema.json` | Borrador propuesto; falta aprobación formal y validación completa. |
| `agents_registry.json` | Generado y validado contra los esquemas disponibles durante el trabajo. |
| `agents_display.json` | Generado y validado contra el esquema disponible durante el trabajo. |

Estas validaciones corresponden a los archivos generados, no a un Backend implementado. La referencia `$ref` debe resolverse localmente con los nombres definitivos instalados en `Interfaces/Configuration/schemas/`.

## 16. Contratos e interfaces pendientes

Los contratos técnicos/API del Backend aún no están definidos. Como mínimo, deberán cubrir:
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

## 18. Pendientes para DES-M16 v0.2 o documentos relacionados

- Formalizar aprobación y versionado definitivo de los tres esquemas.
- Resolver la referencia `$ref` con nombres y rutas locales definitivos.
- Definir contratos/API y modelos de solicitud/respuesta.
- Definir transacciones, bloqueo y concurrencia.
- Definir observación de cambios y actualización dinámica.
- Definir códigos de error y políticas de aislamiento.
- Especificar auditoría, roles, permisos, secretos y aprobaciones en coordinación con M16 y M17.
- Definir pruebas automatizadas y de integración en Windows 11 y Ubuntu.
- Verificar comportamiento real del Backend cuando exista implementación.

## 19. Dictamen de esta versión

DES-M16 v0.1 consolida el diseño inicial del registro de agentes y su configuración de visualización a partir de las decisiones y artefactos disponibles al 13/11/2026.

**Estado: DRAFT.** El alcance está documentado parcialmente. No se declara implementado, integrado ni probado en la plataforma. El resto del Módulo 16 permanece pendiente de especificación.

---
**Fin — DES-M16_Agent_Register_Configuration_Management_v0.1.md**
