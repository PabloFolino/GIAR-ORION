# DT-BE-04 — Servicio de gestión y validación de configuración

| Campo | Valor |
|---|---|
| **Código** | DT-BE-04 |
| **Título** | Servicio de gestión y validación de configuración |
| **Iniciativa** | FE-03.1 — Backend |
| **Versión** | 0.1 |
| **Fecha** | 14/11/2026 |
| **Estado** | **BORRADOR PARA REVISIÓN** |
| **Documento arquitectónico de referencia** | DT-BE-01 — Arquitectura general del Backend, v0.3 |
| **Organización de código** | DT-BE-02 — Organización de directorios y componentes del Backend, v0.1 (APROBADO) |
| **Contratos de comunicación** | DT-BE-03 — Contratos REST y modelos JSON, v0.1 (borrador para revisión) |
| **Referencias funcionales/técnicas** | DES-M01 v0.3; DES-M16 v0.4; M01-DEC-001 a M01-DEC-005; FE03-DEC-001 |
| **Ubicación documental** | `GIAR-ORION/Documents/02_DESIGN/M01/FE-03_Backend/` |
| **Artefacto fuente** | Este archivo Markdown (`.md`) |

> **Nota de estado:** las decisiones M01-DEC-001 a M01-DEC-005 están aprobadas funcionalmente. Este documento desarrolla una propuesta técnica para su implementación en Backend. Las estrategias concretas de lectura, observación de archivos, escritura atómica, concurrencia, recuperación y endpoints que no estén aprobadas expresamente se identifican como propuestas. No se afirma que el servicio esté implementado ni probado.

## 1. Propósito

Definir el servicio del Backend responsable de gestionar la configuración de GIAR-ORION, con especial atención a:

- El registro general de agentes (`agents_registry.json`).
- La selección y orden de los cinco agentes especializados visibles (`agents_display.json`).
- Los esquemas globales de validación ubicados en `Interfaces/Configuration/Schemas/`.
- La lectura de configuraciones individuales de avatar y voz cuando corresponda, respetando su ubicación individual.
- La detección y evaluación de cambios realizados externamente en los archivos.
- La validación previa, aplicación dinámica, persistencia controlada y conservación de la última configuración válida.
- La comunicación con el Frontend y la trazabilidad de las operaciones administrativas.

El Backend es la autoridad de lectura y escritura de la configuración global. El Frontend solicita operaciones mediante la API; no modifica directamente los archivos.

## 2. Alcance y límites

### 2.1 Incluido

1. Responsabilidades y límites del servicio de configuración.
2. Fuentes de configuración y sus ubicaciones aprobadas.
3. Modelo de carga y estado efectivo.
4. Validación sintáctica, estructural y semántica.
5. Aplicación de cambios sin reinicio.
6. Detección de cambios externos.
7. Persistencia controlada y consistencia.
8. Concurrencia y prevención de sobrescrituras accidentales.
9. Rechazo de cambios inválidos y conservación de la última configuración válida.
10. Interfaz conceptual con el Frontend.
11. Registro de auditoría y resultados.
12. Recuperación ante archivos inválidos, incompletos o inaccesibles.

### 2.2 Fuera del alcance

- Redefinir la estructura aprobada de `Interfaces/Configuration/`.
- Definir el contenido completo de cada campo de los esquemas JSON cuando no esté especificado en DES-M01/DES-M16.
- Administrar el runtime, arranque, detención o supervisión de agentes: DT-BE-05 y documentos de M16.
- Definir el modelo completo de autenticación, autorización, roles y secretos: DT-BE-06.
- Definir la política general de logging, retención y seguridad operativa: DT-BE-06.
- Definir el framework o la lógica interna del Frontend.
- Modificar los archivos `avatar_config.json` o `voice_config.json` trasladándolos a otra ubicación.
- Implementar el servicio o afirmar que ya existe.

## 3. Referencias y decisiones aplicables

### 3.1 Decisiones funcionales aprobadas

| Código | Decisión | Aplicación en este documento | Estado |
|---|---|---|---|
| M01-DEC-001 | Configuración de los cinco agentes especializados visibles desde la interfaz administrativa y mediante archivos. | El servicio debe gestionar la selección de cinco agentes visibles. | APROBADA |
| M01-DEC-002 | Los cambios se aplican sin reiniciar la plataforma, con detección automática y validación. | Se define el ciclo de detección, validación y aplicación dinámica. | APROBADA |
| M01-DEC-003 | La configuración global se ubica en `Interfaces/Configuration/`. | Se conserva esa ubicación como fuente de verdad. | APROBADA |
| M01-DEC-004 | Backend es el único responsable de modificar el registro general de agentes. | Toda escritura administrativa del registro pasa por Backend. | APROBADA |
| M01-DEC-005 | `avatar_config.json` y `voice_config.json` permanecen en la carpeta individual de cada agente. | El servicio respeta esas ubicaciones; no centraliza ni duplica los archivos. | APROBADA |

### 3.2 Restricciones de arquitectura

- Python + FastAPI + Uvicorn, REST local, JSON, Windows 11 y Ubuntu, y escucha inicial en `127.0.0.1`: FE03-DEC-001, APROBADA.
- El código del servicio se ubica dentro de `GIAR-ORION/Interfaces/Backend/`, conforme a DT-BE-02 v0.1.
- La configuración global no se duplica dentro del paquete Backend.
- La organización interna de los archivos de configuración no se altera en este documento.
- Los contratos HTTP de administración deben mantener coherencia con DT-BE-03; sus endpoints aún deben revisarse/aprobarse.

## 4. Fuentes de configuración y autoridad

### 4.1 Organización global aprobada

```text
GIAR-ORION/
└── Interfaces/
    ├── Avatars/
    │   ├── ORION/
    │   ├── ORION-ROBOTICS/
    │   ├── ORION-SOFTWARE/
    │   ├── ORION-SECURITY/
    │   ├── ORION-LANGUAGES/
    │   └── ORION-MARKETING/
    ├── Frontend/
    ├── Backend/
    ├── UI/
    └── Configuration/
        ├── agents_registry.json
        ├── agents_display.json
        └── Schemas/
            ├── agent.schema.json
            ├── agents_registry.schema.json
            └── agents_display.schema.json
```

La estructura anterior es la ubicación de diseño aprobada. No se crea una segunda carpeta de configuración dentro de Backend.

### 4.2 Responsabilidad de cada archivo

| Archivo | Responsabilidad documentada | Autoridad de modificación |
|---|---|---|
| `agents_registry.json` | Registro general e identidad de los agentes reconocidos por la plataforma. | Backend como único escritor autorizado. |
| `agents_display.json` | Selección y orden de los cinco agentes especializados visibles. | Backend para cambios administrativos; edición externa detectada y validada conforme a M01-DEC-001/002. |
| `Schemas/agent.schema.json` | Esquema de validación de la entidad agente. | Definición/versionado controlados; mecanismo de actualización pendiente. |
| `Schemas/agents_registry.schema.json` | Esquema del registro general. | Definición/versionado controlados; mecanismo de actualización pendiente. |
| `Schemas/agents_display.schema.json` | Esquema de selección y orden de agentes visibles. | Definición/versionado controlados; mecanismo de actualización pendiente. |
| `Avatars/<AGENT_ID>/avatar_config.json` | Configuración individual de presentación/avatar. | Permisos y flujo de edición específicos pendientes; no se centraliza aquí. |
| `Avatars/<AGENT_ID>/voice_config.json` | Configuración individual de voz. | Permisos y flujo de edición específicos pendientes; no se centraliza aquí. |

**Límite importante:** M01-DEC-004 establece expresamente que Backend es el único autorizado a modificar el registro general. No se amplía automáticamente esa decisión a todos los archivos individuales de avatar/voz. El servicio podrá leerlos cuando corresponda, pero su autoridad de escritura deberá definirse en el alcance funcional/técnico específico.

### 4.3 Fuente de verdad y estado efectivo

Se propone distinguir:

- **Configuración persistida:** contenido actualmente almacenado en los archivos.
- **Configuración candidata:** contenido leído o recibido que todavía no fue validado y aplicado.
- **Configuración efectiva:** última versión validada que utiliza el Backend.
- **Última configuración válida recuperable:** versión válida conservada para recuperación cuando la persistida resulte inválida o inaccesible.

La configuración efectiva no debe reemplazarse hasta completar satisfactoriamente las validaciones y la aplicación controlada.

## 5. Responsabilidades del servicio

El servicio deberá:

1. Resolver la ubicación de los archivos desde la raíz del proyecto.
2. Leer los archivos globales y sus esquemas.
3. Validar sintaxis JSON, estructura, tipos y reglas semánticas.
4. Construir una representación interna consistente.
5. Exponer operaciones de consulta a través de la capa de aplicación/API.
6. Recibir solicitudes administrativas del Frontend.
7. Verificar autorización mediante los mecanismos definidos en DT-BE-06.
8. Generar una configuración candidata sin alterar inmediatamente la versión efectiva.
9. Validar el conjunto afectado y sus referencias.
10. Persistir el cambio de forma controlada.
11. Aplicar el cambio en memoria sin reiniciar la plataforma.
12. Detectar cambios externos y evaluarlos.
13. Rechazar configuraciones inválidas y conservar la última válida.
14. Registrar el origen, validación, resultado y versión de cada modificación.
15. Comunicar al Frontend el estado de la operación.

El servicio no decide si un agente está disponible para ejecutar tareas. La configuración administrativa y el estado operativo son dimensiones distintas.

## 6. Modelo de validación

### 6.1 Niveles de validación

| Nivel | Comprobación | Ejemplos |
|---|---|---|
| V1 — Lectura | El archivo existe, es accesible y puede leerse. | Archivo inexistente, permisos insuficientes, lectura incompleta. |
| V2 — Sintaxis | El contenido es JSON válido y codificado correctamente. | Coma sobrante, comillas inválidas, codificación no admitida. |
| V3 — Esquema | Se cumplen propiedades, tipos, campos obligatorios y restricciones del esquema correspondiente. | Campo requerido ausente, tipo incorrecto, propiedad con formato inválido. |
| V4 — Semántica | Los datos son coherentes con las reglas funcionales. | IDs duplicados, referencias desconocidas, selección visible inconsistente. |
| V5 — Integridad referencial | Las referencias entre archivos y recursos son coherentes. | Agente visible no registrado, ID que no corresponde a una carpeta cuando esa referencia sea requerida. |
| V6 — Compatibilidad | La versión de configuración es admitida por la versión del Backend. | Versión de esquema futura o incompatible. |

La validación debe informar el nivel, archivo, campo o ruta lógica afectada y una descripción comprensible. No deberá exponer rutas privadas o datos sensibles innecesarios en respuestas públicas.

### 6.2 Validaciones mínimas de `agents_registry.json`

Conforme a DES-M01, se deberá verificar al menos:

- JSON sintácticamente válido.
- Estructura conforme a `agents_registry.schema.json`.
- Entidades de agente conformes a `agent.schema.json`.
- Identificadores canónicos no vacíos.
- Ausencia de identificadores duplicados.
- Tipos de datos y campos obligatorios conforme al esquema vigente.
- Coherencia de referencias internas definidas por el esquema.
- Versión de esquema admitida.

Los nombres de campos, enumeraciones y restricciones no reproducidos en las fuentes de referencia no se inventan aquí: deben obtenerse de los esquemas normativos aprobados.

### 6.3 Validaciones mínimas de `agents_display.json`

Se deberá verificar al menos:

- JSON sintácticamente válido.
- Conformidad con `agents_display.schema.json`.
- Identificadores de agente no vacíos.
- Ausencia de duplicados en la selección.
- Correspondencia de cada ID con un agente registrado.
- Cumplimiento de la selección de cinco agentes especializados y su orden, sujeto a la regla pendiente para agentes ausentes o deshabilitados.
- Exclusión de ORION de la selección administrativa de cinco agentes especializados visibles, dado que ORION es el coordinador central.

**Pendiente funcional explícito:** DES-M01 identifica que debe aclararse qué sucede si uno de los cinco agentes no está disponible, ausente o deshabilitado. Este documento no impone una política nueva ni altera silenciosamente el conjunto de cinco.

### 6.4 Configuración individual de avatar y voz

Cuando el Backend necesite leer `avatar_config.json` o `voice_config.json`, deberá:

- Resolverlos dentro de `Interfaces/Avatars/<AGENT_ID>/`.
- Validar que el ID corresponde a un agente conocido.
- Respetar los esquemas y contratos propios de esos archivos cuando estén definidos.
- Informar ausencia o error como incidencia de recurso individual, sin convertir automáticamente esa condición en corrupción del registro global.
- No trasladar los archivos a `Interfaces/Configuration/` ni duplicarlos en Backend.

Los esquemas y las reglas completas de estos archivos individuales no quedan definidos por DT-BE-04 v0.1.

## 7. Carga inicial y construcción del estado efectivo

### 7.1 Secuencia propuesta

```text
Inicio del Backend
       │
       ▼
Resolver raíz del proyecto
       │
       ▼
Localizar Configuration/
       │
       ▼
Leer archivos globales y esquemas
       │
       ▼
Validar sintaxis y esquemas
       │
       ▼
Validar coherencia semántica
       │
       ├── Válido ──► Construir estado efectivo
       │                    │
       │                    ▼
       │              Servicio disponible
       │
       └── Inválido ─► Aplicar política de arranque/recuperación
                        (pendiente DT-BE-06)
```

### 7.2 Política ante errores de arranque

El Backend no debe tratar una configuración inválida como válida ni reemplazarla por valores inventados.

La decisión de si el Backend:
- detiene el arranque,
- inicia en modo restringido,
- recupera una última versión válida persistida,
- o permite únicamente consultas de diagnóstico,

debe formalizarse en DT-BE-06. Hasta entonces, esta política queda **PENDIENTE**.

## 8. Flujo de modificación desde el Frontend

### 8.1 Secuencia funcional

1. El usuario autorizado modifica una propiedad en la interfaz administrativa.
2. El Frontend envía una solicitud al Backend por la API definida.
3. Backend autentica/autoriza la operación según DT-BE-06.
4. El servicio obtiene la versión efectiva actual.
5. Construye una configuración candidata.
6. Valida sintaxis, esquema, semántica e integridad referencial.
7. Si falla, rechaza el cambio y conserva la versión válida actual.
8. Si pasa, verifica que la versión base no haya cambiado desde que se inició la modificación.
9. Persiste la candidata mediante el mecanismo controlado.
10. Actualiza la configuración efectiva en memoria.
11. Registra la operación y su resultado.
12. Devuelve el resultado al Frontend, que actualiza la vista.

### 8.2 Regla de no aplicación parcial

Una modificación que afecte a un conjunto lógico de datos deberá validarse como unidad. El Backend no deberá dejar una combinación parcialmente actualizada de archivos globales.

La estrategia concreta para cambios que afecten simultáneamente `agents_registry.json` y `agents_display.json` queda propuesta para revisión: validar ambos documentos como una unidad lógica antes de confirmar la actualización.

### 8.3 Rechazo de cambios

Ante cualquier error de validación o persistencia:

- No se publica la configuración candidata como efectiva.
- Se conserva la última configuración efectiva válida.
- Se informa el motivo de rechazo.
- Se registra la incidencia.
- Se permite corregir y volver a enviar una nueva versión.

## 9. Detección de cambios externos

M01-DEC-002 requiere detección automática y validación de cambios en archivos. La tecnología concreta de observación todavía no está aprobada.

### 9.1 Ciclo propuesto

```text
Cambio externo detectado
          │
          ▼
Esperar estabilidad de escritura
          │
          ▼
Leer archivo completo
          │
          ▼
Crear configuración candidata
          │
          ▼
Validar esquema y coherencia
          │
       ┌──┴──┐
       │     │
     Válido Inválido
       │     │
       ▼     ▼
Aplicar   Rechazar
sin       y conservar
reinicio  última válida
       │     │
       └──┬──┘
          ▼
Registrar y comunicar resultado
```

### 9.2 Mecanismo de observación

Se consideran alternativas técnicas, sin selección definitiva:

- Observador de eventos del sistema de archivos.
- Sondeo periódico controlado.
- Mecanismo híbrido: observador más verificación periódica.

La selección deberá considerar Windows 11 y Ubuntu, consumo de recursos, eventos duplicados, escrituras temporales y robustez ante reemplazos atómicos.

### 9.3 Escrituras incompletas y eventos duplicados

El servicio no debe leer ni aplicar un archivo mientras está siendo escrito. Se propone:

- agrupar eventos repetidos durante una ventana de estabilización (debounce);
- comprobar que el archivo permanece estable antes de leerlo;
- leer una versión completa;
- validar el conjunto;
- ignorar eventos que no impliquen un cambio efectivo.

El intervalo de estabilización y la estrategia de observación quedan **PENDIENTES** de medición y aprobación.

### 9.4 Cambio externo inválido

Si un archivo modificado externamente no supera las validaciones:

- se rechaza la nueva versión;
- la configuración efectiva en memoria no cambia;
- se conserva la última versión válida recuperable;
- se registra archivo, instante, error y resultado;
- se comunica la incidencia al Frontend o al canal de administración.

La política de restaurar automáticamente el archivo físico anterior o dejar el archivo inválido para corrección manual debe decidirse en DT-BE-06. No se asume una restauración automática en esta versión.

## 10. Persistencia, atomicidad y recuperación

### 10.1 Objetivo

Evitar que una interrupción durante la escritura deje un archivo global truncado o una combinación incoherente de configuraciones.

### 10.2 Estrategia propuesta de escritura controlada

Para un archivo individual, se propone:

1. Generar la representación JSON candidata.
2. Escribirla en un archivo temporal en el mismo directorio y volumen.
3. Vaciar buffers y cerrar el archivo correctamente.
4. Volver a leer el temporal y validarlo.
5. Sustituir el archivo de destino mediante una operación de reemplazo atómico soportada por el sistema operativo.
6. Actualizar el estado efectivo sólo después de confirmar la persistencia.
7. Registrar el resultado.

La implementación deberá verificar las garantías reales de reemplazo en Windows 11 y Ubuntu. Esta secuencia es una propuesta técnica, no una garantía ya probada.

### 10.3 Cambios de varios archivos

El reemplazo atómico de un único archivo no garantiza por sí solo una transacción atómica entre varios archivos.

Si una operación afecta más de un archivo global, deberá definirse un mecanismo de transacción lógica, por ejemplo:
- preparar y validar todos los temporales;
- conservar referencias recuperables a la versión anterior;
- aplicar el conjunto en una secuencia controlada;
- verificar el resultado;
- completar o revertir el conjunto ante fallo.

La estrategia concreta de transacción multiarchivo queda **PENDIENTE** de decisión y prueba. No se afirma que el sistema de archivos proporcione atomicidad multiarchivo.

### 10.4 Copias de recuperación y rollback

Se propone mantener una copia recuperable de la última configuración válida antes de una modificación administrativa. Deben definirse:
- ubicación;
- cantidad de versiones;
- nomenclatura;
- integridad/hash;
- política de retención;
- permisos;
- restauración manual o automática;
- tratamiento de copias incompatibles con una versión posterior del esquema.

Estos parámetros no quedan fijados en DT-BE-04 v0.1 y se asignan a DT-BE-06.

## 11. Concurrencia y control de versiones

### 11.1 Riesgo

Pueden coincidir:
- dos solicitudes administrativas del Frontend;
- una solicitud del Frontend y una edición externa;
- eventos repetidos del observador;
- lectura mientras otro proceso reemplaza el archivo.

### 11.2 Control propuesto

Se propone que cada configuración efectiva tenga una versión lógica o huella de contenido. Una solicitud administrativa indicará la versión sobre la que se basó. Antes de persistir, Backend comprobará que la versión vigente no haya cambiado.

Si cambió, se rechazará la operación con conflicto y se solicitará al cliente recargar la configuración antes de volver a aplicar su modificación.

No se define todavía el algoritmo final de versionado, el uso de hash, ETag o `If-Match`; son opciones pendientes de concretar junto con DT-BE-03 y DT-BE-06.

### 11.3 Exclusión de escrituras simultáneas

Se propone serializar las escrituras de configuración global dentro del Backend. El mecanismo puede ser un bloqueo de aplicación o una cola interna de operaciones, sujeto a la arquitectura final. No se requiere introducir una base de datos o un servicio externo sin necesidad demostrable.

## 12. Aplicación dinámica sin reinicio

La aplicación dinámica es una decisión funcional aprobada (M01-DEC-002). El servicio deberá:

1. Validar la configuración candidata completa.
2. Preparar las estructuras internas derivadas.
3. Sustituir el estado efectivo de forma controlada.
4. Notificar el nuevo estado/configuración.
5. Mantener el Backend y el Frontend en ejecución.

El cambio de configuración de visualización no debe reiniciar agentes ni alterar su estado operativo. Una modificación del registro tampoco implica iniciar o detener procesos, salvo que una regla de ciclo de vida separada y aprobada lo determine.

## 13. Contratos de aplicación y API

### 13.1 Operaciones conceptuales

| Operación | Finalidad | Estado |
|---|---|---|
| Consultar configuración global | Obtener versión efectiva del registro y visualización. | REQUERIDA funcionalmente; contrato REST pendiente de aprobación |
| Consultar registro de agentes | Obtener datos del registro según permisos. | REQUERIDA; contrato REST pendiente |
| Consultar selección visible | Obtener IDs y orden de agentes visibles. | REQUERIDA; contrato REST pendiente |
| Validar candidata | Comprobar una modificación sin aplicarla. | PROPUESTA |
| Aplicar modificación | Persistir y activar una modificación válida. | REQUERIDA funcionalmente; contrato REST pendiente |
| Consultar resultado | Obtener resultado de validación/aplicación. | REQUERIDA funcionalmente |
| Consultar versión efectiva | Conocer versión o huella de configuración. | PROPUESTA |
| Informar cambio externo | Comunicar detección, aplicación o rechazo de archivo modificado. | REQUERIDA funcionalmente; mecanismo pendiente |

### 13.2 Endpoints REST

DT-BE-03 v0.1 no cerró los endpoints administrativos. Para mantener la trazabilidad, se registran rutas candidatas, sin declararlas aprobadas:

| ID | Método | Ruta candidata | Finalidad | Estado |
|---|---|---|---|---|
| CFG-API-001 | `GET` | `/api/v1/configuration` | Consultar vista consolidada de configuración global. | PROPUESTA |
| CFG-API-002 | `GET` | `/api/v1/configuration/registry` | Consultar `agents_registry`. | PROPUESTA |
| CFG-API-003 | `GET` | `/api/v1/configuration/display` | Consultar `agents_display`. | PROPUESTA |
| CFG-API-004 | `POST` | `/api/v1/configuration/validate` | Validar una candidata sin aplicarla. | PROPUESTA |
| CFG-API-005 | `PUT` | `/api/v1/configuration/registry` | Solicitar modificación controlada del registro. | PROPUESTA |
| CFG-API-006 | `PUT` | `/api/v1/configuration/display` | Solicitar modificación de selección visible. | PROPUESTA |
| CFG-API-007 | `GET` | `/api/v1/configuration/status` | Consultar versión efectiva y estado de validación. | PROPUESTA |

Los payloads, respuestas, códigos HTTP, autorización y control de concurrencia deberán consolidarse en DT-BE-03/DT-BE-06. Las rutas anteriores no deben implementarse como contrato definitivo sin aprobación.

### 13.3 Relación con la interfaz del Frontend

El Frontend:
- solicita lectura y modificación al Backend;
- presenta resultados de validación;
- informa al usuario de cambios rechazados;
- actualiza la visualización cuando recibe confirmación de aplicación;
- no escribe archivos ni mantiene una copia editable autoritativa.

## 14. Auditoría y trazabilidad

Cada operación de configuración deberá registrar, cuando corresponda:

| Dato | Finalidad |
|---|---|
| `operation_id` | Identificar la operación de configuración. |
| `timestamp` | Fecha y hora de recepción, validación y aplicación. |
| `source` | Origen: Frontend, cambio externo o mecanismo interno autorizado. |
| `actor_id` | Usuario/proceso responsable cuando esté disponible. |
| `config_files` | Archivos afectados. |
| `base_version` | Versión sobre la que se preparó el cambio. |
| `candidate_version` | Versión candidata. |
| `validation_result` | Resultado y errores de validación. |
| `apply_result` | Aplicado, rechazado, fallido o en recuperación. |
| `reason` | Motivo resumido del cambio o rechazo. |

No se define aquí el destino físico, rotación ni retención de logs. Se resolverá en DT-BE-06. Los registros no deberán incluir secretos ni copiar innecesariamente el contenido íntegro de configuraciones sensibles.

## 15. Errores y respuestas

El servicio deberá distinguir al menos:

| Código conceptual | Situación |
|---|---|
| `CONFIG_FILE_NOT_FOUND` | Falta un archivo requerido. |
| `CONFIG_FILE_UNREADABLE` | No se puede leer el archivo. |
| `CONFIG_JSON_INVALID` | JSON mal formado. |
| `CONFIG_SCHEMA_INVALID` | No cumple el esquema. |
| `CONFIG_SEMANTIC_INVALID` | Incumple reglas semánticas. |
| `CONFIG_REFERENCE_INVALID` | Referencia a agente o recurso no válido. |
| `CONFIG_VERSION_UNSUPPORTED` | Versión de esquema no admitida. |
| `CONFIG_CONFLICT` | La configuración cambió desde la lectura base. |
| `CONFIG_PERSISTENCE_FAILED` | Falló la persistencia. |
| `CONFIG_APPLY_FAILED` | Falló la aplicación de la candidata. |
| `CONFIG_RECOVERY_REQUIRED` | Se requiere una acción de recuperación. |

Son códigos conceptuales; su codificación REST definitiva y correspondencia HTTP se coordinarán con DT-BE-03 y DT-BE-06.

## 16. Organización del código Backend

Conforme a DT-BE-02 v0.1 aprobado, la implementación se ubicará dentro de `Interfaces/Backend/`. La siguiente distribución es orientativa y no crea directorios adicionales fuera de esa estructura:

```text
Interfaces/
└── Backend/
    ├── api/
    │   ├── routes/
    │   └── schemas/
    ├── application/
    │   ├── services/
    │   └── use_cases/
    ├── domain/
    │   ├── entities/
    │   ├── value_objects/
    │   ├── ports/
    │   └── exceptions/
    ├── infrastructure/
    │   ├── configuration/
    │   ├── filesystem/
    │   └── observability/
    └── core/
        ├── paths.py
        └── dependencies.py
```

Responsabilidades propuestas:
- `application/services/`: casos de servicio de configuración y coordinación del flujo.
- `application/use_cases/`: consultar, validar y aplicar cambios.
- `domain/`: entidades y reglas invariantes independientes del sistema de archivos.
- `domain/ports/`: contratos requeridos para lectura/escritura y validación.
- `infrastructure/configuration/`: carga y acceso a archivos globales.
- `infrastructure/filesystem/`: operaciones de lectura, reemplazo y observación del sistema de archivos.
- `api/routes/`: endpoints de configuración.
- `api/schemas/`: modelos de transporte REST, no sustituyen los esquemas globales.
- `core/`: rutas base y ensamblado de dependencias.

Los archivos globales permanecen en `Interfaces/Configuration/`; no se duplican en esta estructura.

## 17. Decisiones propuestas para revisión

| ID propuesto | Decisión | Estado |
|---|---|---|
| DTBE04-PROP-001 | Mantener una representación diferenciada de configuración persistida, candidata, efectiva y última válida recuperable. | PROPUESTA |
| DTBE04-PROP-002 | Aplicar validación por niveles: lectura, sintaxis, esquema, semántica, integridad referencial y compatibilidad. | PROPUESTA |
| DTBE04-PROP-003 | Validar el conjunto lógico de archivos relacionados antes de aplicar cambios que afecten más de uno. | PROPUESTA |
| DTBE04-PROP-004 | Serializar escrituras globales dentro del Backend y detectar conflictos mediante versión/huella. | PROPUESTA |
| DTBE04-PROP-005 | Utilizar escritura temporal, validación y reemplazo controlado para archivos individuales. | PROPUESTA |
| DTBE04-PROP-006 | Detectar cambios externos mediante un mecanismo multiplataforma todavía por seleccionar. | PROPUESTA |
| DTBE04-PROP-007 | Conservar la última configuración efectiva válida ante una candidata inválida. | DERIVADA de M01-DEC-002; mecanismo técnico propuesto |
| DTBE04-PROP-008 | Mantener copias recuperables/versiones anteriores antes de cambios administrativos. | PROPUESTA |

## 18. Pendientes técnicos

| ID | Pendiente | Asignación prevista |
|---|---|---|
| BE04-PEND-001 | Confirmar campos y reglas definitivas de `agent.schema.json`. | DES-M01 / DES-M16 |
| BE04-PEND-002 | Confirmar campos y reglas definitivas de `agents_registry.schema.json`. | DES-M01 / DES-M16 |
| BE04-PEND-003 | Confirmar campos y reglas definitivas de `agents_display.schema.json`. | DES-M01 / DES-M16 |
| BE04-PEND-004 | Resolver política cuando falte o esté deshabilitado uno de los cinco agentes visibles. | DES-M01 / DES-M16 |
| BE04-PEND-005 | Definir la estrategia de observación de archivos y debounce en Windows 11/Ubuntu. | DT-BE-04 |
| BE04-PEND-006 | Definir atomicidad y transacción lógica multiarchivo. | DT-BE-04 / DT-BE-06 |
| BE04-PEND-007 | Definir versionado, huellas, ETag/If-Match o mecanismo equivalente. | DT-BE-03 / DT-BE-04 |
| BE04-PEND-008 | Definir backups, retención, restauración y rollback. | DT-BE-06 |
| BE04-PEND-009 | Definir comportamiento de arranque ante configuración ausente o inválida. | DT-BE-06 |
| BE04-PEND-010 | Definir permisos y autoridad de escritura de configuraciones individuales de avatar/voz. | DES-M01 / DT-BE-06 |
| BE04-PEND-011 | Cerrar endpoints y payloads administrativos en la API. | DT-BE-03 |
| BE04-PEND-012 | Definir catálogo final de errores y respuestas HTTP. | DT-BE-03 / DT-BE-06 |
| BE04-PEND-013 | Definir formato, destino y retención de auditoría. | DT-BE-06 |
| BE04-PEND-014 | Definir política ante cambios externos inválidos: restauración automática o corrección manual. | DT-BE-06 |
| BE04-PEND-015 | Definir comportamiento ante fallo durante la aplicación dinámica. | DT-BE-06 |

## 19. Criterios de aceptación

DT-BE-04 podrá considerarse aprobado cuando:

1. Se respete la ubicación aprobada de `Interfaces/Configuration/`.
2. Se mantenga Backend como único escritor autorizado del registro general.
3. Se diferencien configuración global, configuración individual de avatar/voz y configuración propia del proceso Backend.
4. Se definan los contratos de los tres archivos globales y sus esquemas, o se referencien inequívocamente sus versiones normativas.
5. Se formalice la validación sintáctica, estructural y semántica.
6. Se defina la regla de los cinco agentes visibles ante ausencia o deshabilitación.
7. Se garantice que una candidata inválida no sustituya la última configuración válida.
8. Se defina cómo se aplican cambios sin reiniciar la plataforma.
9. Se establezca una estrategia verificada de detección de cambios externos en Windows 11 y Ubuntu.
10. Se resuelvan atomicidad, concurrencia y recuperación, incluidos cambios de varios archivos.
11. Se definan endpoints y payloads administrativos compatibles con DT-BE-03.
12. Se establezca trazabilidad de validación, aplicación y rechazo.
13. Se mantengan separadas la configuración administrativa y la disponibilidad/estado operativo de los agentes.
14. Se disponga de pruebas de conformidad y recuperación en DT-BE-07.

## 20. Control de versiones

| Versión | Fecha | Cambios | Estado |
|---|---|---|---|
| 0.1 | 14/11/2026 | Primera especificación técnica del servicio de gestión y validación de configuración. Consolida las decisiones M01-DEC-001 a M01-DEC-005, define fuentes, autoridad, validación, aplicación dinámica, detección externa, persistencia, concurrencia, auditoría, contratos conceptuales y pendientes. | Borrador para revisión |

## 21. Relación con los siguientes documentos

- **DT-BE-05:** Gestión de estados, disponibilidad y ciclo de vida de agentes.
- **DT-BE-06:** Seguridad, errores, recuperación y operación.
- **DT-BE-07:** Pruebas y validación multiplataforma.

DT-BE-04 desarrolla la gestión de configuración del Backend sin sustituir las especificaciones funcionales de M01/M16 ni definir el runtime de agentes. Las decisiones técnicas propuestas deberán revisarse y aprobarse antes de implementación.

---

**Fin del documento — DT-BE-04 v0.1**
