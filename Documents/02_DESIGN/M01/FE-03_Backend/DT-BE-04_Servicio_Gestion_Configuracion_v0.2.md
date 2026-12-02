# DT-BE-04 — Servicio de gestión y validación de configuración

| Campo | Valor |
|---|---|
| **Código** | DT-BE-04 |
| **Título** | Servicio de gestión y validación de configuración |
| **Iniciativa** | FE-03.1 — Backend |
| **Versión** | 0.2 |
| **Fecha** | 29/11/2026 |
| **Estado** | **APROBADO DOCUMENTALMENTE** |
| **Documento arquitectónico de referencia** | DT-BE-01 — Arquitectura general del Backend, v0.3 |
| **Organización de código** | DT-BE-02 — Organización de directorios y componentes del Backend, v0.1 (APROBADO) |
| **Contratos de comunicación** | DT-BE-03 — Contratos REST y modelos JSON, v0.1 (borrador para revisión) |
| **Referencias funcionales/técnicas** | DES-M01 v0.3; DES-M16 v0.4; M01-DEC-001 a M01-DEC-005; FE03-DEC-001 |
| **Ubicación documental** | `GIAR-ORION/Documents/02_DESIGN/M01/FE-03_Backend/` |
| **Artefacto fuente** | Este archivo Markdown (`.md`) |

> **Nota de estado:** DT-BE-04 v0.2 fue aprobado integralmente en el plano documental el 29/11/2026. Las decisiones M01-DEC-001 a M01-DEC-005 están aprobadas funcionalmente. La revisión v0.2 incorpora como decisiones de diseño documental aprobadas los bloques P1-A (modelo de estados), P1-B (matriz y reglas de recuperación) y P2-A (protocolo de exclusión interproceso), aprobados conjuntamente el 29/11/2026. Los detalles expresamente excluidos de esas aprobaciones continúan pendientes. La aprobación integral no acredita implementación, integración ejecutable, despliegue, validación técnica ni ejecución satisfactoria de pruebas.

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

El principio de validación y tratamiento como unidad lógica de los cambios multiarchivo queda formalizado mediante P1-A y P1-B en §10.5–§10.8. Esto no determina por sí solo qué operaciones funcionales concretas afectan simultáneamente a `agents_registry.json` y `agents_display.json`. La identificación de esos conjuntos y sus reglas de negocio deberá precisarse al formalizar cada operación, sin reabrir el principio transaccional aprobado.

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

Conforme a BE-PEND-008 T-09, el archivo físico modificado se conserva; el contenido se rechaza como configuración candidata y la configuración efectiva anterior se mantiene. No se restaura automáticamente el archivo físico anterior. El diagnóstico y el procedimiento de corrección manual del archivo inválido, junto con su comunicación y trazabilidad operativa, deberán formalizarse en DT-BE-06. Esta formalización no podrá introducir una restauración física automática contraria a T-09.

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
7. Actualizar el estado efectivo sólo después de confirmar la persistencia.
8. Registrar el resultado.

La secuencia de escritura individual deberá ejecutarse mediante un adaptador de plataforma, responsable de encapsular las operaciones específicas del sistema operativo. El adaptador deberá contemplar la escritura temporal, la sincronización de los datos y metadatos que corresponda, la validación del temporal y el reemplazo controlado del destino. Esta definición no selecciona una biblioteca, API ni primitiva concreta.

La implementación deberá verificar las garantías reales de escritura, sincronización y reemplazo en Windows 11 y Ubuntu conforme a T-13. Esta secuencia es una especificación de comportamiento, no una garantía técnica ya probada; los resultados deberán acreditarse mediante las pruebas correspondientes de DT-BE-07.

### 10.3 Cambios de varios archivos

El reemplazo atómico de un único archivo no garantiza por sí solo una transacción atómica entre varios archivos.

Si una operación afecta más de un archivo global, deberá definirse un mecanismo de transacción lógica, por ejemplo:
- preparar y validar todos los temporales;
- conservar referencias recuperables a la versión anterior;
- aplicar el conjunto en una secuencia controlada;
- verificar el resultado;
- completar o revertir el conjunto ante fallo.

La estrategia transaccional lógica se formaliza en §10.5–§10.8 conforme a las decisiones P1 aprobadas. La implementación, las garantías por plataforma y las pruebas permanecen pendientes. No se afirma que el sistema de archivos proporcione atomicidad multiarchivo.

### 10.4 Copias de recuperación, restauración histórica y rollback

Se propone mantener referencias a versiones anteriores recuperables para la reconstrucción de operaciones, conforme a T-08 y a las reglas P1-B. La conservación de esas versiones durante la recuperación transaccional no define por sí misma una política de backups ni autoriza una restauración histórica.

La recuperación transaccional de una operación interrumpida no equivale a:

- **Restauración histórica:** recuperar deliberadamente una versión anterior de la configuración.
- **Rollback administrativo:** solicitar como operación nueva y controlada que la configuración vuelva a un estado anterior.
- **Backup y retención:** conservar copias conforme a una política temporal y de protección.

La restauración histórica, el rollback administrativo y la política de backups/retención son operaciones y políticas diferenciadas, que deberán formalizarse en DT-BE-06. Deben definirse, entre otros aspectos:

- ubicación y protección de copias;
- cantidad y retención de versiones;
- nomenclatura e integridad/hash;
- permisos y autorizaciones;
- procedimiento de restauración y rollback;
- tratamiento de versiones incompatibles con una versión posterior del esquema.

Ninguno de estos parámetros queda fijado por P1-A/P1-B. Toda operación futura deberá preservar la inmutabilidad y recuperabilidad histórica exigidas por T-08 y respetar el modelo transaccional aprobado.

### 10.5 Unidad lógica de transacción y registro de operación

Cada operación multiarchivo deberá quedar identificada mediante `operation_id` y conservar, como mínimo, la información necesaria para reconstruir:

- archivos incluidos en la unidad lógica;
- revisión lógica y huella de la configuración base;
- contenidos candidatos preparados;
- referencias a versiones anteriores recuperables;
- resultados de validación;
- etapas completadas y etapa en curso;
- resultados de persistencia y, separadamente, de publicación de configuración efectiva.

El diario constituye la fuente de reconstrucción de la operación. La ausencia de una confirmación final no autoriza a inferir que la operación no produjo cambios físicos.

### 10.6 Modelo de estados del diario — aprobado P1-A

Los siete estados siguientes quedan aprobados como modelo documental inicial:

| Estado | Significado | Condición de entrada |
|---|---|---|
| `PREPARING` | Operación identificada; preparación de archivos candidatos en curso. | Registro inicial de la operación. |
| `PREPARED` | Todos los archivos candidatos fueron preparados y validados. | Preparación completa y satisfactoria. |
| `COMMITTING` | Comenzó la publicación controlada del conjunto persistido. | Autorización de publicación tras verificar la versión base. |
| `COMMITTED` | Persistencia del conjunto verificada y transacción confirmada. | Verificación satisfactoria de todos los archivos de la unidad lógica. |
| `RECOVERY_REQUIRED` | Interrupción o inconsistencia que requiere reconstrucción. | No puede determinarse con seguridad el resultado. |
| `RECOVERED` | Recuperación concluida y coherencia verificada. | Resultado de recuperación documentado y comprobado. |
| `ABORTED` | Operación terminada sin publicar la candidata. | Se verificó que no quedó una combinación parcial y que la candidata no fue confirmada. |

#### 10.6.1 Transiciones permitidas

| Origen | Destino | Condición |
|---|---|---|
| — | `PREPARING` | Se registra una nueva operación. |
| `PREPARING` | `PREPARED` | Todos los candidatos están preparados y validados. |
| `PREPARING` | `ABORTED` | La preparación falla o se cancela antes de iniciar publicación y no existen cambios parciales. |
| `PREPARING` | `RECOVERY_REQUIRED` | Una interrupción impide determinar con seguridad el resultado. |
| `PREPARED` | `COMMITTING` | Se verificó inmediatamente la vigencia de la versión base y se autoriza publicar. |
| `PREPARED` | `ABORTED` | La operación se cancela antes de publicar. |
| `PREPARED` | `RECOVERY_REQUIRED` | Se detecta una inconsistencia que exige reconstrucción. |
| `COMMITTING` | `COMMITTED` | La persistencia del conjunto completo fue verificada. |
| `COMMITTING` | `RECOVERY_REQUIRED` | Interrupción o fallo durante la publicación o incertidumbre sobre su resultado. |
| `COMMITTING` | `ABORTED` | Solamente después de verificar que no quedó persistencia parcial o que la recuperación dejó el conjunto consistente sin publicar la candidata. |
| `RECOVERY_REQUIRED` | `RECOVERED` | Se reconstruyó y verificó la coherencia del conjunto. |
| `RECOVERY_REQUIRED` | `RECOVERY_REQUIRED` | La recuperación no pudo concluir; permanece pendiente. |

No se permiten transiciones arbitrarias ni modificaciones retrospectivas silenciosas. `RECOVERED` no significa necesariamente que la candidata se haya completado: indica que el procedimiento de recuperación concluyó y que el resultado final quedó identificado y verificado. El resultado concreto (candidata persistida o versión anterior conservada) debe constar en el registro de recuperación.

`RECOVERY_REQUIRED` es un estado persistido del diario, no una mera clasificación volátil de inspección. La detección de una operación incompleta debe producir un registro trazable de esa condición antes de permitir una nueva publicación incompatible.

Los estados `COMMITTED`, `RECOVERED` y `ABORTED` son terminales para la operación registrada. Una recuperación posterior se representa mediante una nueva operación correlacionada, sin reescribir el historial de la anterior.

### 10.7 Separación entre persistencia y publicación efectiva

El estado transaccional del diario describe la persistencia del conjunto de archivos. La aplicación en memoria es un resultado independiente:

- `COMMITTED` confirma persistencia, no aplicación efectiva.
- La publicación efectiva solo puede intentarse después de verificar la persistencia.
- El resultado de aplicación se registra separadamente, con identificación y correlación con `operation_id`.
- Si falla la aplicación, se conserva la última configuración efectiva válida; no se modifica retroactivamente el estado `COMMITTED`.
- La recuperación de persistencia y la recuperación de la configuración efectiva deben verificarse como dimensiones relacionadas, pero distintas.

Esta separación desarrolla P1-DEC-05 y T-10; no agrega estados de aplicación al modelo del diario.

### 10.8 Matriz de recuperación — aprobada P1-B

| ID | Punto de interrupción | Situación a reconstruir | Acción requerida | Resultado/condición de salida |
|---|---|---|---|---|
| REC-01 | Durante `PREPARING`. | Preparación incompleta y temporales/artefactos existentes. | Inspeccionar diario, archivos preparados y etapa alcanzada. | No publicar candidata; abortar solo si se verifica ausencia de cambios parciales; de lo contrario, recuperación. |
| REC-02 | Después de `PREPARED`, antes de publicar. | Candidata preparada y versión base registrada. | Verificar vigencia de la operación y versión base. | Continuar solo si sigue vigente; si es obsoleta, no publicar y registrar conflicto/aborto seguro. |
| REC-03 | Durante `COMMITTING`. | Puede existir reemplazo parcial de archivos. | Reconstruir estado real desde diario, archivos y referencias recuperables. | No aceptar combinación parcial; mantener `RECOVERY_REQUIRED` hasta obtener conjunto coherente. |
| REC-04 | Después de los reemplazos, antes de confirmar. | Archivos posiblemente persistidos, confirmación ausente. | Verificar cada archivo y la huella/conjunto esperado. | Confirmar únicamente si el conjunto completo coincide y está verificado; en otro caso, recuperar. |
| REC-05 | Después de `COMMITTED`, antes de publicar en memoria. | Persistencia confirmada; aplicación no confirmada. | Reconstruir configuración persistida y evaluar publicación efectiva. | Mantener separadas persistencia y aplicación. |
| REC-06 | Durante publicación efectiva. | Estado en memoria posiblemente incierto. | Verificar la instantánea efectiva realmente publicada. | Conservar última efectiva válida si la nueva no puede confirmarse; registrar resultado. |
| REC-07 | Después de publicar efectivamente. | Operación aparentemente concluida. | Verificar diario, archivos persistidos y configuración efectiva. | Confirmar coherencia final y trazabilidad completa. |

#### 10.8.1 Reglas obligatorias

1. Ninguna combinación parcial de archivos se acepta como configuración persistida válida.
2. No se publica una configuración efectiva cuya persistencia no haya sido verificada.
3. Las versiones anteriores recuperables no se descartan durante la recuperación.
4. El historial de una operación no se modifica silenciosamente.
5. Cada recuperación es identificable y trazable; si constituye una nueva operación, debe tener su propio identificador y correlación con la operación afectada.
6. El resultado final verifica coherencia entre diario, archivos persistidos y configuración efectiva.
7. Si el resultado no puede determinarse, la operación permanece identificada como pendiente de recuperación.
8. La ausencia de un proceso no demuestra por sí sola que una operación haya sido abandonada.

La aprobación no selecciona un algoritmo específico de completar o revertir, ni define formato, ubicación o retención física del diario o de las copias recuperables. Esos aspectos siguen sujetos a DT-BE-06 y a las formalizaciones técnicas correspondientes. Tampoco se presume atomicidad multiarchivo provista por el sistema de archivos.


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

La revisión lógica creciente y SHA-256 se rigen por BE-PEND-008 T-03. La revisión lógica y la huella deberán identificar inequívocamente la unidad de configuración sometida a control de concurrencia. La formalización receptora deberá determinar si la revisión se asigna por archivo, por conjunto lógico o mediante una combinación de ambos niveles, y establecer la relación entre las revisiones individuales y la identidad del conjunto. Esta precisión no adopta una representación canónica ni un algoritmo de composición de huellas no aprobado. La selección de ETag/If-Match y su semántica HTTP continúan pendientes de DT-BE-03; no se aprueba aquí un contrato HTTP.

### 11.3 Exclusión de escrituras simultáneas

La exclusión interproceso y la serialización de la fase crítica de publicación quedan formalizadas en §11.4 conforme a P2-A. La preparación concurrente se permite. La biblioteca, primitiva y mecanismo físico de bloqueo no quedan seleccionados.

### 11.4 Protocolo de exclusión interproceso — aprobado P2-A

El protocolo protege la fase crítica de publicación, sin bloquear indiscriminadamente todas las lecturas ni la preparación de candidatas.

| ID | Regla | Requisito |
|---|---|---|
| EXC-01 | Preparación concurrente | Varios procesos pueden preparar y validar candidatas simultáneamente. |
| EXC-02 | Exclusión de publicación | La publicación de configuraciones globales se serializa entre procesos. |
| EXC-03 | Verificación inmediatamente anterior | Antes de publicar, cada operación vuelve a verificar que la versión base continúa vigente. |
| EXC-04 | Conflicto por versión obsoleta | Si la versión cambió, no se publica; se registra el conflicto, se preserva candidata/evidencia y se informa que requiere nueva evaluación. |
| EXC-05 | Terminación inesperada | No se presume abandono; se inspecciona diario y archivos, se reconstruye la operación y se impide publicación incompatible hasta verificar coherencia. |
| EXC-06 | Protección de lectores | Las lecturas no se bloquean durante toda la preparación/publicación; utilizan instantáneas inmutables conforme a T-05. |
| EXC-07 | Liberación de exclusión | La exclusión se mantiene hasta un resultado identificable y seguro o hasta que la necesidad de recuperación quede registrada y protegida frente a publicación incompatible. |

#### 11.4.1 Secuencia lógica

1. Cada proceso prepara y valida su candidata sobre una versión base identificada.
2. Al solicitar publicación, obtiene la exclusión interproceso de la fase crítica.
3. Inmediatamente antes de publicar, verifica la versión base contra la versión vigente.
4. Si la versión cambió, registra conflicto y no publica.

Cada lectura deberá operar sobre una instantánea inmutable correspondiente a una única revisión lógica del conjunto de configuración. Una lectura iniciada durante una publicación no podrá combinar archivos pertenecientes a revisiones diferentes. La implementación deberá garantizar esta propiedad sin exigir el bloqueo indiscriminado de los lectores durante toda la operación. La estrategia concreta de construcción y entrega de instantáneas queda sujeta a diseño e implementación técnica; esta regla no selecciona una primitiva específica.
5. Si la versión continúa vigente, ejecuta la publicación controlada y actualiza el diario según las transiciones permitidas.
6. Ante terminación inesperada, el siguiente proceso debe reconstruir el estado del diario y los archivos; no puede asumir que el bloqueo quedó disponible implica operación segura.
7. La exclusión se libera cuando el resultado queda seguro e identificable o la recuperación queda registrada y se impide una publicación incompatible.

La aprobación no selecciona biblioteca, primitiva del sistema operativo, algoritmo de identificación del propietario, expiración, ubicación o formato del bloqueo. Tampoco define el mecanismo físico de recuperación de exclusión tras terminación inesperada. Esos detalles requieren diseño técnico y verificación específica para Windows 11 y Ubuntu conforme a T-13.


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

A efectos funcionales se distinguen dos elementos, aunque su eventual soporte físico no queda decidido en este documento:

- **Diario transaccional:** conserva el estado y la información reconstructiva necesaria para identificar y recuperar una operación interrumpida, conforme a §10.5–§10.8.
- **Registro de auditoría:** conserva la trazabilidad histórica de las operaciones, decisiones, actores disponibles y resultados, conforme a esta sección.

No se presume que ambos elementos compartan archivo, formato, ubicación, ciclo de vida o política de retención. Su diseño físico, protección, permisos, rotación y retención deberán formalizarse en DT-BE-06, coordinando BE04-PEND-013 y los pendientes receptores aplicables. Los registros no deberán incluir secretos ni copiar innecesariamente el contenido íntegro de configuraciones sensibles.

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
| DTBE04-PROP-003 | Validar el conjunto lógico de archivos relacionados antes de aplicar cambios que afecten más de uno. | FORMALIZADA EN DISEÑO DOCUMENTAL — P1-A/P1-B; identificación de conjuntos funcionales concretos pendiente |
| DTBE04-PROP-004 | Serializar publicación global y detectar conflictos mediante versión base. | FORMALIZADA EN DISEÑO DOCUMENTAL — P2; mecanismo físico pendiente |
| DTBE04-PROP-005 | Utilizar escritura temporal, validación y reemplazo controlado para archivos individuales. | PROPUESTA |
| DTBE04-PROP-006 | Detectar cambios externos mediante un mecanismo multiplataforma todavía por seleccionar. | PROPUESTA |
| DTBE04-PROP-007 | Conservar la última configuración efectiva válida ante una candidata inválida. | DERIVADA de M01-DEC-002; mecanismo técnico propuesto |
| DTBE04-PROP-008 | Mantener referencias a versiones anteriores recuperables para reconstrucción. | REGLA DOCUMENTAL P1; política física/retención pendiente DT-BE-06 |

## 18. Pendientes técnicos

| ID | Pendiente | Asignación prevista |
|---|---|---|
| BE04-PEND-001 | Confirmar campos y reglas definitivas de `agent.schema.json`. | DES-M01 / DES-M16 |
| BE04-PEND-002 | Confirmar campos y reglas definitivas de `agents_registry.schema.json`. | DES-M01 / DES-M16 |
| BE04-PEND-003 | Confirmar campos y reglas definitivas de `agents_display.schema.json`. | DES-M01 / DES-M16 |
| BE04-PEND-004 | Resolver política cuando falte o esté deshabilitado uno de los cinco agentes visibles. | DES-M01 / DES-M16 |
| BE04-PEND-005 | Definir la estrategia de observación de archivos y debounce en Windows 11/Ubuntu. | DT-BE-04 |
| BE04-PEND-006 | Completar garantías de atomicidad individual, implementación de transacción lógica multiarchivo y recuperación entre escrituras. | DT-BE-04 / DT-BE-06 |
| BE04-PEND-007 | Completar la asignación de revisión por archivo, conjunto lógico o ambos; definir la relación entre revisiones individuales e identidad del conjunto y, si corresponde, la composición de la huella global; formalizar la representación contractual del control optimista (ETag/If-Match o equivalente) y ejecutar pruebas de concurrencia. | DT-BE-03 / DT-BE-04 |
| BE04-PEND-008 | Definir backups, retención, restauración y rollback. | DT-BE-06 |
| BE04-PEND-009 | Definir comportamiento de arranque ante configuración ausente o inválida. | DT-BE-06 |
| BE04-PEND-010 | Definir permisos y autoridad de escritura de configuraciones individuales de avatar/voz. | DES-M01 / DT-BE-06 |
| BE04-PEND-011 | Cerrar endpoints y payloads administrativos en la API. | DT-BE-03 |
| BE04-PEND-012 | Definir catálogo final de errores y respuestas HTTP. | DT-BE-03 / DT-BE-06 |
| BE04-PEND-013 | Definir formato, destino y retención de auditoría. | DT-BE-06 |
| BE04-PEND-014 | Formalizar diagnóstico, comunicación, trazabilidad y procedimiento de corrección manual de cambios externos inválidos, respetando T-09: conservar el archivo físico modificado, rechazarlo como candidata y no restaurar automáticamente el archivo físico anterior. | DT-BE-06 |
| BE04-PEND-015 | Definir comportamiento ante fallo durante la aplicación dinámica. | DT-BE-06 |

## 19. Criterios de aprobación documental y aceptación técnica

La aprobación documental de DT-BE-04 y la aceptación técnica de su implementación son instancias distintas. La primera evalúa la suficiencia, coherencia y trazabilidad del diseño; la segunda requiere implementación y evidencia verificable.

### 19.1 Criterios de aprobación documental

DT-BE-04 podrá someterse a aprobación integral como documento cuando:

1. Respete la ubicación aprobada de `Interfaces/Configuration/`.
2. Mantenga Backend como único escritor autorizado del registro general.
3. Diferencie configuración global, configuración individual de avatar/voz y configuración propia del proceso Backend.
4. Identifique los contratos y esquemas normativos disponibles, y registre como pendientes explícitos los campos o reglas aún no definidos.
5. Formalice la validación sintáctica, estructural y semántica dentro del alcance documentado.
6. Identifique como pendiente la regla de los cinco agentes visibles ante ausencia o deshabilitación, si aún no existe decisión funcional aprobada.
7. Mantenga la regla de que una candidata inválida no sustituye la última configuración efectiva válida.
8. Describa la aplicación dinámica sin reinicio sin atribuir capacidades técnicas no verificadas.
9. Formalice documentalmente la transacción lógica multiarchivo, los estados, la recuperación y la exclusión interproceso dentro del alcance P1-A, P1-B y P2-A.
10. Identifique los contratos HTTP pendientes bajo DT-BE-03 sin presentarlos como aprobados.
11. Establezca trazabilidad de validación, aplicación, rechazo y recuperación.
12. Mantenga separadas la configuración administrativa y la disponibilidad/estado operativo de los agentes.
13. Refleje correctamente las decisiones aprobadas, las limitaciones y los pendientes receptores, sin contradicciones internas.

La aprobación documental no exige declarar resueltos los pendientes técnicos o funcionales que se encuentren identificados, asignados y correctamente delimitados. Tampoco acredita implementación, integración, despliegue o pruebas.

### 19.2 Criterios de aceptación técnica

La aceptación técnica de la implementación requerirá, según corresponda y una vez formalizados los diseños receptores:

1. Verificar las garantías de escritura, reemplazo, sincronización, bloqueo y recuperación en Windows 11 y Ubuntu.
2. Implementar persistencia individual y transacción lógica multiarchivo conforme al diseño aprobado.
3. Implementar recuperación y exclusión interproceso, incluyendo terminaciones inesperadas y conflictos de versión.
4. Implementar los contratos API aprobados en DT-BE-03 y el catálogo de errores correspondiente.
5. Ejecutar satisfactoriamente las pruebas formalizadas en DT-BE-07, con evidencias por plataforma.
6. Verificar coherencia entre diario transaccional, archivos persistidos y configuración efectiva.
7. Acreditar integración y funcionamiento en el entorno de despliegue previsto.

Ninguno de estos criterios técnicos se considera cumplido por la sola aprobación documental de DT-BE-04.
## 20. Control de versiones

| Versión | Fecha | Cambios | Estado |
|---|---|---|---|
| 0.1 | 14/11/2026 | Primera especificación técnica del servicio de gestión y validación de configuración. Consolida las decisiones M01-DEC-001 a M01-DEC-005, define fuentes, autoridad, validación, aplicación dinámica, detección externa, persistencia, concurrencia, auditoría, contratos conceptuales y pendientes. | Borrador para revisión |
| 0.2 | 29/11/2026 | Incorpora P1-A, P1-B y P2-A aprobados en diseño documental; distingue persistencia y publicación efectiva; incorpora precisiones aprobadas sobre versionado, diario/auditoría, instantáneas y trazabilidad de pruebas. En la revisión de consistencia se corrigen HALL-04-001..007, incluidos T-09/cambios externos inválidos, el alcance multiarchivo, la separación entre aprobación documental y aceptación técnica, recuperación/restauración/rollback, cobertura de pendientes y adaptador de plataforma. Aprobado documentalmente en forma integral el 29/11/2026. No acredita implementación, integración ejecutable, despliegue, validación técnica ni pruebas. | APROBADO DOCUMENTALMENTE |

## 21. Auditoría de consistencia contra DT-BE integral v3.3

**Identificador de revisión:** AUD-DT-BE-04-v0.2-2026-11-29  
**Base auditada:** DT-BE integral v3.3 (29/11/2026), Anexo D / DT-BE-04 v0.1 y registros vigentes de §11.39 y §12.  
**Resultado:** CONSISTENCIA DOCUMENTAL SUFICIENTE PARA REVISIÓN; OBSERVACIONES TÉCNICAS Y EVIDENCIA DE IMPLEMENTACIÓN/PRUEBAS PENDIENTES.

### 21.1 Alcance de la auditoría

Se cotejaron la línea base v0.1, las decisiones P1/P2 aprobadas, las restricciones de BE-PEND-008 (A-01..E-05 y T-01..T-14) y las asignaciones de pendientes consignadas en DT-BE v3.3. La auditoría evalúa consistencia documental; no sustituye revisión de código, ejecución de pruebas ni validación de garantías de sistema operativo.

### 21.2 Matriz de hallazgos

| ID | Área auditada | Resultado en v0.2 | Estado / observación |
|---|---|---|---|
| AUD-04-001 | Estados del diario | Se formalizan siete estados, transiciones permitidas, estados terminales y significado de `RECOVERED`/`RECOVERY_REQUIRED`. | RESUELTO EN DISEÑO DOCUMENTAL en el alcance P1-A. |
| AUD-04-002 | Recuperación multiarchivo | Se incorpora unidad lógica, información reconstructiva, REC-01..REC-07 y reglas obligatorias. | RESUELTO EN DISEÑO DOCUMENTAL en el alcance P1-B; algoritmo concreto de completar/revertir y verificación técnica pendientes. |
| AUD-04-003 | Exclusión interproceso | Se formalizan EXC-01..EXC-07, preparación concurrente, publicación serializada y revalidación de versión base. | RESUELTO EN DISEÑO DOCUMENTAL en el alcance P2-A; primitiva/biblioteca y recuperación física del bloqueo pendientes. |
| AUD-04-004 | Persistencia vs. aplicación efectiva | `COMMITTED` no equivale a configuración efectiva; resultado de aplicación independiente. | RESUELTO EN DISEÑO DOCUMENTAL; implementación y pruebas pendientes. |
| AUD-04-005 | Versionado y huellas | Se precisa que revisión y huella identifican la unidad sometida a control de concurrencia; queda por definir la asignación por archivo/conjunto y su relación. | PARCIALMENTE RESUELTO; BE04-PEND-007 continúa parcialmente resuelto. No se adopta canonicalización ni algoritmo de composición. |
| AUD-04-006 | Garantías Windows 11 / Ubuntu | Se conserva la exigencia de verificación por plataforma. | PENDIENTE T-13 y pruebas reales; no se declaran garantías verificadas. |
| AUD-04-007 | Diario, logs y retención | Se distinguen funcionalmente diario transaccional y registro de auditoría; no se presume soporte físico común ni se fijan formato, ubicación, permisos o retención. | PARCIALMENTE RESUELTO; diseño físico y coordinación con DT-BE-06 continúan pendientes. |
| AUD-04-008 | Backups, restauración y rollback | Se preservan referencias recuperables y la regla de no descartar versiones durante recuperación. No se define política física ni algoritmo de rollback. | ABIERTO en BE04-PEND-008 / DT-BE-06. |
| AUD-04-009 | Contratos HTTP y errores | No se selecciona ETag/If-Match, rutas, payloads ni respuestas HTTP. | PENDIENTE DT-BE-03; BE04-PEND-011/012 no se cierran. |
| AUD-04-010 | Cambios externos inválidos | Se mantiene T-09: conservar archivo físico modificado, rechazarlo como candidata y mantener configuración efectiva previa; no se introduce restauración física automática. | CONSISTENTE con BE-PEND-008; formalización receptora complementaria pendiente. |
| AUD-04-011 | Instantáneas y lectores | Se exige que cada lectura use una instantánea inmutable de una única revisión lógica y no combine archivos de revisiones distintas durante una publicación. | REGLA DOCUMENTAL PRECISADA; estrategia de construcción, implementación y pruebas pendientes. |
| AUD-04-012 | Pruebas | Se incorpora trazabilidad de escenarios REC/EXC hacia familias de pruebas que deberá formalizar DT-BE-07; no se reportan ejecuciones. | PLANIFICADAS / NO EJECUTADAS; DT-BE-07 deberá asignar identificadores y evidenciar resultados. |

### 21.3 Trazabilidad de escenarios REC/EXC hacia DT-BE-07

La siguiente matriz identifica la cobertura mínima que deberá formalizar DT-BE-07. Es una asignación por escenario y familia de prueba, no un catálogo de casos ejecutables: no crea identificadores de prueba, no define procedimientos completos y no acredita ejecución. DT-BE-07 deberá establecer los identificadores definitivos, precondiciones, pasos, resultados esperados, evidencias y plataformas de ejecución.

| Escenario de origen | Cobertura mínima que deberá formalizar DT-BE-07 |
|---|---|
| REC-01 — interrupción durante `PREPARING` | Reinicio/interrupción durante preparación; inspección de temporales y verificación de que no se publica una candidata incompleta. |
| REC-02 — después de `PREPARED`, antes de publicar | Recuperación de candidata preparada; versión base vigente y obsoleta; aborto/conflicto seguro. |
| REC-03 — durante `COMMITTING` | Interrupción en distintos puntos de reemplazo; detección de publicación parcial y recuperación a un conjunto coherente. |
| REC-04 — después de reemplazos, antes de confirmar | Verificación de conjunto completo, confirmación solo con persistencia íntegra y recuperación ante discrepancias. |
| REC-05 — después de `COMMITTED`, antes de publicar en memoria | Reconstrucción desde persistencia confirmada y separación entre estado persistido y aplicación efectiva. |
| REC-06 — durante publicación efectiva | Fallo/interrupción de aplicación; conservación de la última configuración efectiva válida y registro del resultado. |
| REC-07 — después de publicar efectivamente | Verificación de coherencia entre diario, archivos persistidos e instantánea efectiva. |
| EXC-01 / EXC-02 — preparación concurrente y publicación serializada | Dos o más procesos preparando candidatas y compitiendo por la fase crítica; ausencia de publicaciones simultáneas incompatibles. |
| EXC-03 / EXC-04 — revalidación y conflicto | Cambio de versión base antes de publicar; rechazo de candidata obsoleta, preservación de evidencia y necesidad de reevaluación. |
| EXC-05 / EXC-07 — terminación inesperada y protección de publicación | Terminación del proceso titular en distintas fases; reconstrucción del estado y bloqueo de publicaciones incompatibles hasta resultado seguro. |
| EXC-06 — protección de lectores | Lecturas concurrentes durante preparación/publicación; instantánea de una sola revisión lógica, sin mezcla de archivos de revisiones distintas ni bloqueo indiscriminado. |
| T-13 — garantías por plataforma | Repetición de los escenarios aplicables en Windows 11 y Ubuntu, con registro separado de resultados por plataforma. |

La suite deberá incluir además concurrencia, fallos parciales, consistencia, cambios externos, reconstrucción y recuperación. Los escenarios de T-14 deberán relacionarse con esta matriz sin reducir su alcance. No se asignan identificadores porque deben respetarse la estructura y numeración vigentes de DT-BE-07.

### 21.4 Cotejo con pendientes vigentes de DT-BE-04

| Pendiente vigente | Dictamen de auditoría v0.2 | Tratamiento |
|---|---|---|
| BE04-PEND-001 | PARCIALMENTE RESUELTO según DT-BE v3.3 | Campos obligatorios/opcionales, tipos, enumeraciones, restricciones, versionado y compatibilidad de `agent.schema.json` deben completarse y aprobarse en DES-M01/DES-M16. |
| BE04-PEND-002 | PARCIALMENTE RESUELTO según DT-BE v3.3 | Estructura exacta, claves, referencias, cardinalidades, unicidad, integridad referencial, migración y compatibilidad de `agents_registry.schema.json` continúan pendientes de formalización funcional. |
| BE04-PEND-003 | PARCIALMENTE RESUELTO según DT-BE v3.3 | Campos, tipos, orden, unicidad, referencias y comportamiento de validación de `agents_display.schema.json` requieren completar y aprobar su definición normativa. |
| BE04-PEND-004 | PARCIALMENTE RESUELTO según DT-BE v3.3 | Debe aprobarse la política funcional ante agentes ausentes, no registrados o deshabilitados, incluyendo su efecto en la selección visible y su representación en API/Frontend. |
| BE04-PEND-005 | ABIERTO | Observación/debounce Windows 11 y Ubuntu no se resuelve en esta revisión. |
| BE04-PEND-006 | PARCIALMENTE RESUELTO | Se formalizan estados, transacción lógica y recuperación en diseño; faltan garantías técnicas de escritura individual, algoritmo, implementación y pruebas. |
| BE04-PEND-007 | PARCIALMENTE RESUELTO | Se formalizan la revalidación de la versión base, el conflicto interproceso y el requisito de que revisión/huella identifiquen la unidad sometida a control. Faltan decidir la asignación por archivo/conjunto y su relación, la composición de huella global si corresponde, la representación contractual HTTP y las pruebas. |
| BE04-PEND-008 | ABIERTO | Backups, retención, restauración y rollback físico permanecen asignados a DT-BE-06. |
| BE04-PEND-009 | PARCIALMENTE RESUELTO según DT-BE v3.3 | No se modifica la política de arranque en esta revisión. |
| BE04-PEND-010 | PARCIALMENTE RESUELTO según DT-BE v3.3 | La autoridad de escritura, interfaz, permisos, validaciones, auditoría, persistencia y recuperación de cambios individuales de avatar/voz deben completarse en DES-M01/DT-BE-06. La presente revisión no amplía la autoridad de escritura del Backend sobre esos archivos. |
| BE04-PEND-011 | PARCIALMENTE RESUELTO según DT-BE v3.3 | Endpoints y payloads administrativos continúan bajo DT-BE-03. |
| BE04-PEND-012 | PARCIALMENTE RESUELTO según DT-BE v3.3 | Catálogo final y correspondencia HTTP continúan pendientes. |
| BE04-PEND-013 | ABIERTO | Formato, destino y retención física de auditoría continúan en DT-BE-06. |
| BE04-PEND-014 | ABIERTO / formalización receptora pendiente | Se conserva T-09; no se aprueba restauración física automática. |
| BE04-PEND-015 | PARCIALMENTE RESUELTO | Se formaliza separación persistencia/aplicación; faltan fallos y recuperación técnica de aplicación dinámica. |

Los estados citados son los que refleja DT-BE v3.3 para los pendientes relevantes, ajustados únicamente en la descripción de alcance de esta revisión. No se asignan identificadores nuevos ni se declaran cerrados pendientes cuyo alcance excede P1/P2.

### 21.5 Cotejo de restricciones BE-PEND-008

| Decisión/criterio | Verificación en v0.2 |
|---|---|
| A-01..A-07: candidata inválida no sustituye efectiva válida | Conservado; no se modifica el principio. |
| B-01..B-06: unidad lógica multiarchivo | Desarrollado mediante §10.5–§10.8; garantías técnicas pendientes. |
| C-01..C-06: concurrencia y control de versión | Desarrollado mediante §11.4; mecanismo físico pendiente. |
| D-01..D-06: aplicación y resultados diferenciados | Se mantiene separación persistencia/aplicación efectiva. |
| E-01..E-05: multiplataforma | Se conserva Windows 11/Ubuntu como plataformas objetivo; no se presumen garantías. |
| T-01/T-02 | Compatible: escritura individual por adaptador y transacción lógica multiarchivo. |
| T-03/T-04 | Compatible: revisión/huella y publicación serializada con control optimista; detalles receptores pendientes. |
| T-05 | Compatible: instantáneas inmutables para lecturas coherentes. |
| T-06/T-07 | Sin cambio: observador y reconciliación continúan pendientes. |
| T-08/T-09 | Compatible: versiones recuperables y regla de no restaurar automáticamente archivo físico inválido. |
| T-10/T-11 | Compatible: preparación/publicación controlada y candidata identificable/inmutable. |
| T-12 | Se amplía el contenido lógico de trazabilidad; destino/retención y protección física siguen pendientes. |
| T-13/T-14 | Se conservan como verificación por plataforma y suite de pruebas no ejecutada. |

### 21.6 Dictamen de la auditoría de línea base

La auditoría de línea base confirmó la incorporación de P1-A, P1-B y P2-A y la separación entre persistencia y configuración efectiva. Sus observaciones de consistencia fueron registradas como HALL-04-001 a HALL-04-005 y tratadas en la revisión posterior documentada en §21.7. Por ello, el resultado vigente para someter el documento a aprobación integral es el dictamen final de §21.7, que prevalece sobre esta conclusión inicial.

Permanecen pendientes: selección y verificación de primitivas multiplataforma; formato, ubicación y retención del diario; algoritmo de completar/revertir; backups y restauración; contratos HTTP; destino y protección de auditoría; pruebas T14 y demás pruebas asignadas a DT-BE-07. No se acredita implementación, integración ejecutable, despliegue, validación técnica ni pruebas satisfactorias.


### 21.7 Auditoría final posterior a los ajustes de consistencia

Se verificaron los cinco hallazgos HALL-04-001 a HALL-04-005 y su reflejo en las secciones receptoras:

| Hallazgo | Secciones verificadas | Resultado de la corrección |
|---|---|---|
| HALL-04-001 — T-09 y cambios externos inválidos | §§9.4, 18, 21.2 y 21.4 | Corregido: se conserva el archivo físico modificado, se rechaza como candidata y se prohíbe su restauración física automática. BE04-PEND-014 queda limitado al procedimiento de diagnóstico/corrección manual y su formalización operativa. |
| HALL-04-002 — unidad lógica multiarchivo | §§8.2, 10.3, 10.5–10.8, 17 y 21.5 | Corregido: el principio transaccional lógico queda reconocido como aprobado P1; la identificación de operaciones y conjuntos funcionales concretos permanece pendiente. |
| HALL-04-003 — aprobación documental y aceptación técnica | §19 | Corregido: se separan criterios de aprobación documental y criterios de aceptación técnica; la aprobación documental no acredita implementación ni pruebas. |
| HALL-04-004 — recuperación, restauración y rollback | §§10.4, 10.8.1, 18 y 21.2 | Corregido: se diferencian recuperación transaccional, restauración histórica, rollback administrativo y backup/retención; la política física sigue en DT-BE-06. |
| HALL-04-005 — alcance de BE04-PEND-007 | §§11.2, 18 y 21.4 | Corregido: se reconoce la formalización ya aprobada de la unidad sometida a control y se enumeran las decisiones aún pendientes sobre asignación, relación de revisiones, huella global, contrato HTTP y pruebas. |

**Comprobaciones cruzadas adicionales:**

- P1-A, P1-B y P2-A mantienen el mismo alcance y no se alteran sus estados, transiciones, reglas ni exclusiones de aprobación.
- `COMMITTED` continúa representando persistencia verificada y no aplicación efectiva; la aplicación en memoria conserva resultado separado.
- T-05 y EXC-06 permanecen reflejados mediante instantáneas inmutables y lecturas coherentes.
- T-08/T-09 se mantienen compatibles: conservación de versiones históricas recuperables y prohibición de restauración física automática del archivo externo inválido.
- T-13/T-14 continúan pendientes de verificación multiplataforma y ejecución de pruebas; no se declaran garantías ni resultados no acreditados.
- BE04-PEND-006/007 no se cierran íntegramente; BE04-PEND-008 y BE04-PEND-013 siguen asignados a DT-BE-06; los contratos HTTP continúan asignados a DT-BE-03.
- La revisión no introduce bibliotecas, primitivas de bloqueo, algoritmos de recuperación, formatos físicos de diario, canonicalización ni contratos HTTP no aprobados.

**Resultado de auditoría:** los cinco hallazgos de consistencia quedan corregidos en el texto revisado. No se identifican contradicciones documentales remanentes entre las secciones afectadas, P1-A/P1-B/P2-A, T-08/T-09 y los pendientes vigentes reflejados en este documento. Permanecen decisiones y verificaciones pendientes, correctamente identificadas y asignadas.

**Dictamen de auditoría previo a la aprobación:** el documento resultó consistente para aprobación integral. La aprobación documental integral fue otorgada expresamente el 29/11/2026 y queda registrada en §21.9. La aprobación no equivale a aceptación técnica, implementación, integración, despliegue o pruebas satisfactorias.


### 21.8 Verificación final de HALL-04-006 y HALL-04-007

| Hallazgo | Sección receptora | Verificación | Estado |
|---|---|---|---|
| HALL-04-006 — cobertura completa de pendientes | §21.4 | Se incorporan BE04-PEND-001..004 y BE04-PEND-010, con los estados parciales reflejados en DT-BE v3.3 y una descripción de los aspectos aún pendientes. Se conserva la asignación funcional/técnica correspondiente y no se declaran cierres. | CORREGIDO |
| HALL-04-007 — adaptador de plataforma para escritura individual | §10.2 | Se explicita que la secuencia se ejecuta mediante adaptador de plataforma y contempla escritura temporal, sincronización, validación y reemplazo controlado. No se seleccionan biblioteca/API/primitiva; la verificación Windows 11/Ubuntu queda condicionada a T-13 y pruebas DT-BE-07. | CORREGIDO |

**Comprobación específica de §10.2:** la secuencia de ocho pasos permanece intacta; la aclaración se agrega después de la secuencia sin cambiar su orden ni convertir la propuesta en garantía probada. El adaptador encapsula diferencias de plataforma, pero no implica que el reemplazo individual o la transacción multiarchivo ya hayan sido verificados.

**Comprobación específica de §21.4:** la matriz incluye ahora todos los pendientes BE04-PEND-001..015. Los estados y asignaciones se mantienen alineados con DT-BE v3.3; los pendientes parcialmente resueltos conservan explícitamente sus aspectos incompletos y los pendientes abiertos no se cierran por inferencia.

**Dictamen actualizado:** HALL-04-006 y HALL-04-007 quedan corregidos documentalmente. §10.2 y §21.4 superan la comprobación final de consistencia. La aprobación documental integral fue otorgada expresamente el 29/11/2026 y se registra en §21.9. No se acredita implementación, integración ejecutable, despliegue, validación técnica ni pruebas satisfactorias.

### 21.9 Registro de aprobación documental integral

| Campo | Registro |
|---|---|
| Documento | DT-BE-04 — Servicio de gestión y validación de configuración |
| Versión | v0.2 |
| Fecha de aprobación | 29/11/2026 |
| Tipo de aprobación | APROBACIÓN DOCUMENTAL INTEGRAL |
| Alcance | Contenido funcional y técnico documentado en v0.2, incluidas las decisiones P1-A, P1-B y P2-A y las correcciones de consistencia HALL-04-001..007. |
| Estado resultante | **APROBADO DOCUMENTALMENTE** |

La aprobación integral confirma la aceptación del documento como especificación documental del Servicio de Gestión y Validación de Configuración. No amplía el alcance de las decisiones aprobadas ni cierra automáticamente BE04-PEND-001..015. Los pendientes conservan los estados, asignaciones y límites indicados en §21.4.

La aprobación documental no acredita implementación del servicio, integración ejecutable con el Backend, despliegue, validación técnica en Windows 11/Ubuntu ni ejecución satisfactoria de pruebas. La aceptación técnica permanece sujeta a los criterios de §19.2 y a las formalizaciones receptoras correspondientes.

## 22. Relación con los siguientes documentos

- **DT-BE-05:** Gestión de estados, disponibilidad y ciclo de vida de agentes.
- **DT-BE-06:** Seguridad, errores, recuperación y operación.
- **DT-BE-07:** Pruebas y validación multiplataforma.

DT-BE-04 desarrolla la gestión de configuración del Backend sin sustituir las especificaciones funcionales de M01/M16 ni definir el runtime de agentes. Las decisiones técnicas propuestas deberán revisarse y aprobarse antes de implementación.

---

**Fin del documento — DT-BE-04 v0.2**
