# DT-BE-04 — Servicio de gestión y validación de configuración

| Campo | Valor |
|---|---|
| **Código** | DT-BE-04 |
| **Título** | Servicio de gestión y validación de configuración |
| **Iniciativa** | FE-03.1 — Backend |
| **Versión** | 0.5 |
| **Fecha** | 30/11/2026 |
| **Estado** | **APROBADO INTEGRALMENTE EN EL PLANO DOCUMENTAL — 30/11/2026** |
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

### 10.2 Preparación y persistencia física de una generación candidata

Toda modificación de configuración se preparará como una generación candidata en una ubicación que no sea la generación vigente. La escritura de un componente individual forma parte de la preparación de esa generación y no autoriza reemplazar directamente el archivo perteneciente a la generación vigente.

La secuencia obligatoria es:

1. Crear la generación candidata en una ubicación no vigente.
2. Escribir en ella todos los artefactos correspondientes, utilizando archivos temporales cuando resulte necesario.
3. Sincronizar los datos y metadatos mediante el adaptador específico de la plataforma.
4. Verificar el tamaño y la huella de cada artefacto.
5. Generar y validar el manifiesto determinista de la generación.
6. Sincronizar y verificar el manifiesto.
7. Completar la promoción física de los artefactos dentro del espacio de la generación candidata, sin alterar la generación vigente.
8. Verificar nuevamente la disponibilidad e integridad de los artefactos y del manifiesto.
9. Iniciar la transacción SQLite correspondiente y actualizar, en una misma transacción, el registro de la generación, la identidad global vigente y el estado terminal de la operación.
10. Confirmar la transacción SQLite.

La generación solamente será vigente después de la confirmación lógica persistente. La existencia física de una generación, incluso si sus artefactos están completos y verificados, no implica que esté confirmada ni que sea vigente.

El adaptador de plataforma deberá encapsular las operaciones específicas de escritura y sincronización para Windows 11 y Ubuntu. Esta definición no selecciona una biblioteca, API ni primitiva concreta. La secuencia constituye una especificación de comportamiento; no acredita garantías técnicas ya probadas. La durabilidad física y su comportamiento ante interrupciones deberán validarse mediante las pruebas correspondientes de DT-BE-07.

Si el resultado del `COMMIT` es indeterminado, se aplicará PA01-DEC-006: se consultarán el diario transaccional y la identidad global antes de continuar. No se inferirá el resultado a partir de la existencia física de la generación.

### 10.3 Cambios de uno o varios archivos

El reemplazo atómico de un archivo individual no proporciona atomicidad entre varios archivos ni entre el filesystem y SQLite. Por ello, incluso cuando una operación modifique un solo componente, su escritura se realizará dentro de una generación candidata no vigente y quedará sujeta al ciclo completo de preparación, persistencia, verificación y confirmación descrito en §10.2.

Cuando una operación afecte varios componentes, todos deberán integrar una misma generación candidata y un único manifiesto de composición. La promoción física y las verificaciones abarcarán el conjunto completo antes de iniciar la transacción SQLite que confirma la identidad global. No se publicará una combinación parcial ni se considerará vigente una generación incompleta.

La persistencia física de los artefactos y la confirmación lógica en SQLite son etapas diferenciadas. SQLite no hace atómicas las escrituras externas: la consistencia se obtiene mediante la preparación y verificación previa de la generación, su inmutabilidad una vez confirmada y la actualización transaccional de la autoridad lógica. La implementación, las garantías por plataforma y las pruebas permanecen pendientes. No se afirma que el sistema de archivos proporcione atomicidad multiarchivo ni atomicidad conjunta con SQLite.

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
| 0.3 | 30/11/2026 | Incorpora los Bloques A y B derivados de AUD-008-004/AUD-008-005; integra FT-03 v1.0 aprobado integralmente como Anexo A, con reproducción íntegra, SHA-256 y trazabilidad de origen; amplía el tratamiento de identidad/versionado/huellas e instantáneas inmutables sin inventar contratos HTTP, algoritmos de recuperación ni técnicas de gestión de lectores. Conserva íntegro el contenido y aprobación histórica de v0.2. | DOCUMENTO ACTUALIZADO — PENDIENTE DE APROBACIÓN INTEGRAL |
| 0.4 | 30/11/2026 | Registra las decisiones aprobadas por el usuario para el tratamiento conjunto de los Bloques A y B: revisiones individuales y globales; identidad de configuración y manifiesto JSON determinista; huellas SHA-256; instantáneas locales por proceso Backend; verificación de vigencia entre procesos; referencias de lectura, publicación concurrente y liberación segura; y tratamiento de fallos de construcción/publicación. Mantiene pendientes los mecanismos físicos y detalles técnicos expresamente no seleccionados. Conserva v0.3 como antecedente. | ACTUALIZADO CON DECISIONES APROBADAS — PENDIENTE DE APROBACIÓN INTEGRAL |
| 0.5 | 30/11/2026 | Incorpora la aprobación conjunta de PA-01..PA-04 y las 16 decisiones AUD-RES-A..D; formaliza persistencia/promoción de generaciones, serialización canónica, propiedad de exclusión, ámbito SQLite, referencias síncronas/asíncronas, sincronización entre procesos, separación de registros y limpieza segura. Registra AUD-AB-001..012 y su tratamiento, preservando las reservas PA-RES-001/002 y los estados de implementación, validación y pruebas. Conserva v0.4 como antecedente y FT-03 v1.0 íntegro como Anexo A. Aprobado integralmente en el plano documental el 30/11/2026, tras incorporar las correcciones AUD-FINAL-001..003. | APROBADO INTEGRALMENTE EN EL PLANO DOCUMENTAL |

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

**Comprobación histórica de §10.2:** en v0.2/v0.4 se había registrado una secuencia de escritura individual mediante temporal y reemplazo controlado. En v0.5 esa secuencia queda desarrollada y superada, para la arquitectura aprobada, por el ciclo de diez pasos de generación candidata de §10.2 y AUD-RES-A-DEC-001/002. La formalización no convierte la propuesta en garantía técnica probada; las garantías por plataforma y la recuperación ante interrupciones requieren validación y pruebas de DT-BE-07.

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

- **DT-BE-03:** contratos API, revisiones y condiciones de actualización.
- **DT-BE-05:** Gestión de estados, disponibilidad y ciclo de vida de agentes.
- **DT-BE-06:** Seguridad, errores, recuperación, retención histórica y operación.
- **DT-BE-07:** Pruebas, validación multiplataforma y evidencias.

DT-BE-04 desarrolla la gestión de configuración del Backend sin sustituir las especificaciones funcionales de M01/M16 ni definir el runtime de agentes. Las decisiones técnicas propuestas deberán revisarse y aprobarse antes de implementación.


## 23. Identidad, revisión y huellas de la configuración — Bloque A

### 23.1 Objeto y estado de formalización

Esta sección formaliza el Bloque A conforme a PA-03 y a las decisiones AUD-RES-A-DEC-003/004. Las decisiones PA03-DEC-001..009 fueron aprobadas documentalmente por el usuario. Las precisiones de persistencia, generación y manifiesto de §28 complementan esta sección y prevalecen ante cualquier formulación histórica incompatible. El cierre es documental y no acredita implementación ni validación técnica.

### 23.2 Identificador estable de componente y revisión individual

Cada componente tendrá un identificador lógico textual estable, independiente del nombre físico, la ubicación, la ruta absoluta o el nombre del archivo utilizado para almacenarlo. El identificador no podrá reutilizarse para representar un componente lógico diferente.

Cada componente tendrá una revisión individual creciente. La primera versión confirmada comenzará en revisión `1`. Una modificación efectiva de sus bytes incrementará la revisión; una modificación que no altere los bytes conservará la revisión. La baja se registrará como cambio de estado sin eliminar el historial. Una restauración histórica generará una nueva revisión individual y nunca hará retroceder la secuencia.

### 23.3 Revisión global y generación

Cada generación confirmada tendrá un identificador único e inmutable y una revisión global creciente. La primera generación confirmada comenzará en revisión `1`. Toda modificación efectiva de la composición generará una nueva revisión global; la modificación de uno o más componentes producirá una única revisión global para la generación resultante. Una restauración histórica también generará una nueva revisión global. Una operación sin cambio efectivo no generará una revisión global nueva. La revisión global nunca retrocederá ni se reutilizará.

La revisión global identifica una generación completa y no equivale a la suma de las revisiones individuales. La identidad de generación relacionará el identificador de configuración, la revisión global y la huella SHA-256 del manifiesto, sin incorporar esa huella dentro de los bytes sobre los que se calcula.

### 23.4 Composición del manifiesto

El manifiesto representará la composición completa de una generación e incluirá, como mínimo:

- `configuration_id`;
- `global_revision`;
- `components`, con el conjunto completo de componentes;
- `component_id`;
- `component_revision`;
- `status`;
- `size_bytes`;
- `hash_algorithm`;
- `content_hash`.

El manifiesto deberá representar las bajas de componentes; la ausencia de un componente no podrá confundirse con una omisión accidental. El registro persistente conservará la relación de la generación con su antecedente y con la operación que produjo el cambio.

### 23.5 Huellas individuales y global

La huella individual se calculará mediante SHA-256 sobre los bytes exactos del artefacto identificado, sin canonicalización implícita ni normalización no aprobada. Tamaño y huella deberán coincidir con los valores registrados.

La huella global será SHA-256 de los bytes exactos del manifiesto serializado. Se almacenará fuera del contenido sometido al cálculo, evitando circularidad. La huella no sustituye a la revisión lógica.

### 23.6 Serialización determinista

El manifiesto utilizará JSON UTF-8 con serialización determinista. Se establecen como requisitos: codificación UTF-8 válida; ausencia de claves duplicadas; orden determinista de claves; orden de componentes por `component_id`; escapado uniforme de cadenas; representación uniforme de números; rechazo de valores no finitos y secuencias Unicode inválidas; uso de enteros para revisiones y tamaños; y ausencia de espacios o saltos de línea innecesarios.

Una misma estructura lógica deberá producir exactamente los mismos bytes en implementaciones conformes. No se adopta por esta decisión JSON Schema Draft 2020-12 ni una biblioteca concreta. Los vectores de prueba byte a byte permanecen pendientes conforme a PA-RES-002.

### 23.7 Altas, modificaciones, bajas y restauraciones

| Operación | Revisión individual | Revisión global |
|---|---|---|
| Alta de componente | Inicializa en `1` | Incrementa |
| Modificación efectiva | Incrementa | Incrementa |
| Modificación sin cambio de bytes | Se conserva | Se conserva |
| Baja lógica | Se conserva como antecedente; cambia el estado | Incrementa |
| Restauración histórica | Nueva revisión | Incrementa |
| Cambio de composición | Según componentes afectados | Incrementa |

La baja lógica no elimina el historial ni los artefactos necesarios para reconstrucción o recuperación.

### 23.8 Integridad de la generación y registro histórico

Una generación solo será válida cuando todos los componentes declarados estén disponibles, tamaños y huellas coincidan, el manifiesto sea válido, su huella global coincida y la generación corresponda a una identidad confirmada en el registro persistente. La existencia física de un manifiesto o de sus archivos no demuestra confirmación ni vigencia.

SQLite conservará el historial de generaciones y componentes, incluyendo revisión global, composición exacta, revisiones individuales, huellas individuales, huella del manifiesto, relación con la generación anterior y operación productora. El registro histórico será inmutable; la identidad vigente se actualizará mediante el mecanismo transaccional aprobado en PA-01.

### 23.9 Exposición contractual y relación con DT-BE-03

El contrato de API deberá determinar qué revisiones y huellas recibe y devuelve el Backend y cómo expresa conflictos por versión base obsoleta. Esta sección no aprueba rutas, métodos, payloads, códigos HTTP, ETag, If-Match ni otro mecanismo HTTP concreto. Esos contratos corresponden a DT-BE-03.

### 23.10 Trazabilidad y estado de PA-03

| Elemento | Decisión aplicable | Estado documental |
|---|---|---|
| Identificador estable de componente | PA03-DEC-001 | APROBADO |
| Identidad de generación | PA03-DEC-002 | APROBADO |
| Revisión individual | PA03-DEC-003 | APROBADO |
| Revisión global | PA03-DEC-004 | APROBADO |
| Composición del manifiesto | PA03-DEC-005 | APROBADO |
| Serialización determinista | PA03-DEC-006 | APROBADO; vectores pendientes por PA-RES-002 |
| Altas, modificaciones, bajas y restauraciones | PA03-DEC-007 | APROBADO |
| Integridad de generación | PA03-DEC-008 | APROBADO |
| Registro histórico | PA03-DEC-009 | APROBADO |

## 24. Ciclo de vida de instantáneas inmutables — Bloque B

### 24.1 Objeto y principios aprobados

Esta sección formaliza el Bloque B conforme a PA-04 y a las decisiones AB-TEC-001..026. Cada proceso Backend mantiene su propia instantánea inmutable; no se presupone memoria compartida entre procesos. La identidad de la instantánea se determina mediante la revisión global y la huella del manifiesto. La identidad global persistida en SQLite es la autoridad para determinar la generación vigente.

### 24.2 Detección de cambios y notificaciones

Cada proceso consultará periódicamente la identidad global persistida. La comparación utilizará conjuntamente revisión global y huella del manifiesto; una revisión coincidente con huella diferente constituye inconsistencia, no coincidencia. El intervalo inicial será `poll_interval_ms = 1000`, configurable. Los límites mínimo y máximo, reintentos, espera progresiva, variación aleatoria y política ante indisponibilidad prolongada quedan pendientes de especificación detallada conforme a PA-RES-001.

Las notificaciones serán complementarias: podrán anticipar una posible generación nueva o despertar la consulta, pero no establecerán la identidad vigente ni sustituirán la consulta a SQLite. Podrán perderse, duplicarse o llegar fuera de orden.

### 24.3 Verificación obligatoria antes de operar

Toda operación que requiera configuración global vigente deberá verificar la identidad antes de comenzar. Si la instantánea local coincide en revisión y huella con la identidad persistida, podrá continuar. Si existe una generación posterior, el proceso deberá actualizarse o rechazar temporalmente la operación. Si no puede consultar SQLite, detecta una discrepancia, encuentra un registro incompleto/indeterminado o no puede completar la actualización, deberá rechazar la operación dependiente de vigencia.

La consulta periódica no sustituye esta verificación obligatoria previa a operar.

### 24.4 Construcción y publicación local

Al detectar una generación posterior, el proceso deberá identificar la generación confirmada, obtener y validar el manifiesto, verificar los componentes, construir una nueva instantánea local, comprobar su consistencia y publicarla mediante una sustitución controlada de la referencia activa.

La adquisición de referencias de lectores y la publicación deberán estar protegidas frente a concurrencia. Si cualquier paso falla, la instantánea efectiva anterior permanecerá intacta. La publicación de una instantánea nueva no modificará ni invalidará las referencias existentes.

`COMMITTED` significa persistencia confirmada; no significa que la nueva instantánea ya haya sido publicada o aplicada efectivamente. La construcción/publicación local es una etapa diferenciada posterior a la confirmación persistente.

### 24.5 Lecturas, referencias y concurrencia

Cada lectura adquirirá una referencia a una única instantánea antes de acceder a sus componentes y conservará esa misma identidad hasta finalizar el consumo real. Una publicación posterior no cambiará retroactivamente la instantánea observada por una lectura en curso. Los lectores nuevos podrán obtener la nueva instantánea una vez publicada.

Toda unidad de ejecución que utilice una instantánea deberá adquirir una referencia explícita. Esto incluye lecturas síncronas, corutinas, tareas asíncronas, procesamiento en segundo plano, streaming y tareas derivadas. Cada consumidor conservará su referencia durante todo el período de utilización efectiva.

La adquisición de referencias, el cambio de instantánea activa y la decisión de liberación se coordinarán localmente mediante el mecanismo protegido por `threading.Lock` aprobado en AB-TEC-022. La coordinación deberá impedir que una instantánea sea liberada mientras un lector todavía está adquiriendo su referencia.

### 24.6 Liberación de instantáneas anteriores

Una referencia solo podrá liberarse cuando el consumidor haya dejado efectivamente de utilizar la instantánea. La cancelación de una tarea no demuestra por sí misma que el procesamiento haya finalizado. Las tareas derivadas que continúen utilizando la instantánea deberán conservar sus propias referencias. Las excepciones deberán activar liberación controlada sin perder trazabilidad.

Una instantánea anterior solo podrá liberarse cuando se verifique que no es la activa, no tiene referencias de lectores, no tiene tareas derivadas activas, no tiene dependencias operativas y no tiene dependencias de recuperación que exijan conservarla. Si alguna condición no puede verificarse, se conservará. No se utilizará TTL como sustituto de estas verificaciones.

### 24.7 Estados de sincronización y recuperación

Los estados de sincronización serán `CURRENT`, `UPDATE_PENDING`, `UPDATING`, `UPDATE_FAILED`, `UNKNOWN` e `INCONSISTENT`. Los estados `UPDATE_FAILED`, `UNKNOWN` e `INCONSISTENT` no habilitan operaciones que requieren configuración vigente.

Al reiniciar, un proceso no considerará vigente una instantánea anterior por su sola existencia física. Consultará la identidad global persistida, verificará la generación correspondiente y construirá o recuperará una instantánea válida antes de declararse `CURRENT`.

### 24.8 Conservación histórica y coordinación con DT-BE-06

La vida útil de una instantánea en memoria no determina la retención de versiones históricas persistidas. La liberación de una instantánea en memoria no autoriza eliminar una versión persistida recuperable. La restauración histórica, retención, backup, protección, permisos y recuperación histórica se coordinan con DT-BE-06 conforme a T-08.

### 24.9 Trazabilidad y estado de PA-04

| Elemento | Decisión aplicable | Estado documental |
|---|---|---|
| Instantánea local por proceso | B-02-R01; AB-TEC-001..014 | APROBADO |
| Identidad y comparación global | B-02-R02; PA04-DEC-001 | APROBADO |
| Verificación previa a operar | B-02-R03; PA04-DEC-004 | APROBADO |
| Referencias de lectores | B-02-R04..R06; AUD-RES-C | APROBADO |
| Consulta periódica | PA04-DEC-001/002; AUD-RES-D-DEC-001 | APROBADO CON RESERVA PA-RES-001 |
| Notificaciones complementarias | PA04-DEC-003; AUD-RES-D-DEC-002 | APROBADO |
| Construcción/publicación local | PA04-DEC-005/006 | APROBADO |
| Fallos y recuperación de sincronización | PA04-DEC-008..010 | APROBADO |

## 25. Integración de FT-03 v1.0 — Exclusión interproceso

### 25.1 Fuente, autoridad y preservación

Se incorpora FT-03 v1.0 como Anexo A de este documento, mediante reproducción íntegra de su fuente Markdown. FT-03 v1.0 fue aprobado integralmente por el usuario el 30/11/2026. La incorporación receptora no altera FT-03 v1.0, no modifica retrospectivamente su línea base declarada DT-BE-04 v0.2 y no implica que FT-03 haya sido validado técnicamente.

**Fuente:** `FT-03_Formalizacion_Exclusion_Interproceso_v1.0(2).md`  
**SHA-256 de la fuente Markdown:** `28da61497607d0f92fd4da83795c8c6d98e7aeb1d5177d7bfad3692b7d9ad7a4`  
**Tamaño de la fuente:** 159,684 bytes; 2,049 líneas físicas.

### 25.2 Selección de mecanismo aprobada en FT-01

FT-03 conserva la selección documental de primitivas nativas con adaptadores por plataforma: Mutex nombrado en Windows 11 y `flock()` exclusivo en Ubuntu. Se exige contrato funcional común, timeout controlado, tratamiento diferenciado de terminación inesperada e inspección del diario cuando corresponda. La compatibilidad efectiva debe verificarse mediante pruebas específicas en ambas plataformas.

La liberación del mecanismo físico no equivale a recuperación de la transacción ni demuestra que la operación haya concluido correctamente. La señal `WAIT_ABANDONED` es específica de Windows; `flock()` libera al cerrarse los descriptores y no proporciona una señal equivalente.

### 25.3 Contrato funcional común aprobado en FT-02

Las cinco operaciones obligatorias son `acquire(timeout)`, `release()`, `get_acquisition_status()`, `get_owner_context()` e `is_held()`. Sus resultados, estados, campos y restricciones se reproducen íntegramente en el Anexo A, §4.2. Esta incorporación no inventa firmas exactas, tipos, excepciones ni códigos de error no aprobados.

`acquire(timeout)` conserva los resultados `ACQUIRED`, `ACQUIRED_AFTER_ABANDONMENT`, `TIMEOUT` y `ERROR`. `ACQUIRED_AFTER_ABANDONMENT` obliga a inspeccionar el diario antes de una nueva publicación. `release()` conserva `RELEASED`, `NOT_HELD` y `ERROR`; ante `ERROR`, el estado de la exclusión es indeterminado. `get_acquisition_status()` conserva `NORMAL`, `ABANDONED`, `UNKNOWN` y `NOT_ACQUIRED`. `get_owner_context()` conserva los campos `process_id`, `process_start_time`, `operation_id`, `agent_id` y `hostname`, con las nulabilidades aprobadas. `is_held()` informa exclusivamente si el contexto actual mantiene una exclusión adquirida por él; no adquiere, renueva, libera ni determina recuperación.

### 25.4 Reglas y formalizaciones aprobadas

Se incorporan, sin reescritura ni alteración, las 40 reglas FT03-R01..FT03-R40, los 40 criterios ACC-01..ACC-40, las 20 familias FAL-01..FAL-20, los 14 criterios CMP-01..CMP-14 y los 28 escenarios TEST-01..TEST-28, según su formalización íntegra en el Anexo A.

Las reglas FT03-R01..R40 y las matrices ACC/FAL/CMP/TEST están aprobadas documentalmente. Los escenarios TEST-01..TEST-28 permanecen NO EJECUTADOS. CMP-01..CMP-14 permanecen NO VALIDADOS TÉCNICAMENTE en Windows 11 y Ubuntu. FAL es una matriz de familias de fallos y no una suite de pruebas; no se clasifica como no ejecutada.

### 25.5 Límites técnicos que permanecen abiertos

La aprobación de FT-03 no completa las firmas y tipos de FT-02, la identidad estable y el aislamiento de ámbitos, las colisiones, la seguridad del namespace y permisos, los detalles de contexto propietario, timeout/reintentos/cancelación, registros y retención, consistencia temporal, inventario concreto de capacidades, evidencias ni validación multiplataforma. Tampoco selecciona algoritmo de recuperación transaccional, formato del diario, retención general, contratos HTTP o mecanismos de autenticación/autorización.

Los resultados indeterminados bloquean la continuación de operaciones que dependan de una exclusión confirmada. La ausencia de señal de abandono no prueba finalización correcta. La liberación física de la exclusión no recupera por sí misma una operación interrumpida.

### 25.6 Relación con pendientes y documentos receptores

DT-BE-04 conserva la responsabilidad sobre la integración del mecanismo de exclusión en el servicio de configuración. DT-BE-03 mantiene los contratos API y la exposición de revisiones/condiciones de actualización; DT-BE-06 mantiene seguridad operativa, permisos, registros, retención, backup y recuperación histórica; DT-BE-07 mantiene la formalización de pruebas, ejecución y evidencias. La incorporación de FT-03 no cierra automáticamente los pendientes asignados a esos documentos.

### 25.7 Estado resultante de la integración

**FT-03 v1.0: APROBADO INTEGRALMENTE EN DISEÑO DOCUMENTAL E INCORPORADO COMO ANEXO A.** El contenido receptor de esta versión de DT-BE-04 queda **ACTUALIZADO — PENDIENTE DE APROBACIÓN INTEGRAL**. La integración no acredita implementación, integración ejecutable, despliegue, validación técnica ni ejecución satisfactoria de pruebas.

## 26. Control de cambios y límites de esta actualización

DT-BE-04 v0.5 es una revisión acumulativa de v0.4. Incorpora las aprobaciones de PA-01..PA-04 y las 16 decisiones AUD-RES-A-DEC-001..AUD-RES-D-DEC-004, junto con el tratamiento de los hallazgos AUD-AB-001..AUD-AB-012. Las formalizaciones de §28 complementan y precisan las secciones 9, 10, 11, 23, 24 y 27.5; ante una diferencia de interpretación sobre los asuntos específicamente tratados en §28, prevalece la decisión aprobada más reciente de §28, sin alterar los antecedentes ni el contenido histórico de v0.2, v0.3 y v0.4.

Se conservan íntegros el Anexo A — FT-03 v1.0 y su contenido fuente, así como las decisiones y aprobaciones históricas. La aprobación documental de esta revisión no acredita implementación, integración ejecutable, despliegue, validación técnica ni ejecución satisfactoria de pruebas. Las reservas PA-RES-001 y PA-RES-002 permanecen abiertas en los términos de §28.5.

## 27. Registro de decisiones aprobadas — Tratamiento conjunto de los Bloques A y B

**Fecha de aprobación de las decisiones registradas:** 30/11/2026.  
**Estado:** DECISIONES APROBADAS POR EL USUARIO EN DISEÑO DOCUMENTAL.  
**Alcance:** formalización conjunta de AUD-008-004 (identidad, revisiones y huellas) y AUD-008-005 (ciclo de vida de instantáneas inmutables), en continuidad con DT-BE-04 v0.2, BE-PEND-008 y FT-03 v1.0.

Esta sección registra las decisiones aprobadas durante la revisión conjunta. Complementa y precisa las secciones §23 y §24. Cuando una regla de esta sección establece un comportamiento funcional aprobado, prevalece sobre una formulación preliminar menos precisa de §23/§24. La aprobación no selecciona mecanismos físicos que se identifican expresamente como pendientes ni acredita implementación, integración ejecutable, despliegue, validación técnica o ejecución de pruebas.

### 27.1 Principio arquitectónico común

**AB-DEC-001 — Instantáneas locales a cada proceso Backend. APROBADA.**

Cada proceso Backend mantiene su propia instantánea inmutable en memoria. Las instantáneas de procesos diferentes no se consideran memoria compartida ni se presume que cambien simultáneamente. La identidad comparable entre procesos se establece mediante la revisión global y la huella del manifiesto de la configuración correspondiente.

La exclusión interproceso protege las operaciones críticas de persistencia/publicación conforme a FT-03; no convierte las instantáneas locales en un único objeto de memoria compartido ni garantiza por sí sola que todos los procesos hayan actualizado su estado efectivo.

### 27.2 Bloque A — Revisiones e identidad de configuración

#### 27.2.1 Revisiones individuales — A-01

**AB-DEC-002 — Evolución de la revisión individual. APROBADA.**

Cada componente/archivo administrado mantiene una revisión individual propia. Se aplican las siguientes reglas:

| Situación | Regla aprobada |
|---|---|
| Alta de un archivo | Se asigna una revisión inicial. El valor inicial concreto no queda fijado en esta decisión. |
| Modificación efectiva del contenido | Se incrementa la revisión individual. |
| Modificación sin cambios en los bytes del contenido | Se conserva la revisión individual. |
| Eliminación | Se registra como cambio de composición del conjunto global. |
| Restauración histórica | Se genera una nueva revisión individual; no se retrocede ni reutiliza una revisión anterior. |
| Candidata no confirmada | No modifica las revisiones persistidas. |
| Publicación rechazada | No modifica las revisiones confirmadas. |

La revisión individual representa la evolución lógica confirmada del componente en el sistema, no la cantidad de intentos de modificación.

#### 27.2.2 Revisión global — A-02

**AB-DEC-003 — Evolución de la revisión global. APROBADA.**

La configuración global mantiene una revisión creciente que identifica cada nueva composición global confirmada. Se aplican las siguientes reglas:

1. La primera configuración persistida recibe una revisión inicial; el valor numérico inicial concreto queda pendiente.
2. Cada nueva configuración global confirmada incrementa la revisión global en una unidad.
3. Una operación que no produce cambios efectivos no incrementa la revisión global.
4. La restauración de una configuración histórica genera una nueva revisión global; nunca se retrocede ni reutiliza un número anterior.
5. La revisión global no retrocede ni se reutiliza.
6. La nueva revisión global se confirma junto con la persistencia de la nueva composición.

La revisión global identifica el orden lógico de las configuraciones confirmadas. No sustituye a la huella de integridad del manifiesto.

#### 27.2.3 Relación entre revisiones individuales y globales — A-03

**AB-DEC-004 — Manifiesto obligatorio de composición. APROBADA.**

Cada configuración global confirmada se identifica mediante un manifiesto que registra su composición exacta. El manifiesto incluye, como mínimo:

- `schema_version`: versión del esquema del manifiesto.
- `configuration_id`: identificador estable de la configuración.
- `global_revision`: revisión global.
- `components`: colección de componentes que integran esa configuración.
- `component_id`: identificador estable de cada componente.
- `component_revision`: revisión individual del componente.
- `size_bytes`: tamaño exacto del contenido en bytes.
- `hash_algorithm`: algoritmo de huella, SHA-256.
- `content_hash`: huella SHA-256 individual del contenido.
- `component_status`: estado del componente dentro del conjunto, según el esquema que se formalice.

El manifiesto relaciona la revisión global con las revisiones individuales que componen esa versión. Una configuración global se considera una unidad lógica identificable; no se reconstruye mezclando componentes de revisiones globales diferentes.

**AB-DEC-005 — Identificador estable de componente. APROBADA.**

Cada archivo administrado tiene un `component_id` estable, independiente de su nombre y de su ubicación física. El nombre y la ubicación podrán registrarse como atributos, pero no constituyen por sí solos la identidad primaria del componente. Un cambio de ubicación física no equivale automáticamente a un alta de componente nuevo.

#### 27.2.4 Manifiesto, serialización y huellas — A-04

**AB-DEC-006 — Formato y serialización determinista del manifiesto. APROBADA.**

El manifiesto utiliza JSON codificado en UTF-8 y un esquema versionado. Su serialización debe ser determinista, con estas reglas aprobadas:

- orden estable de componentes por `component_id`;
- orden de propiedades definido por el esquema;
- ausencia de espacios de formato innecesarios;
- representación explícita y definida de valores nulos, booleanos y numéricos;
- ausencia de normalizaciones implícitas que alteren los bytes;
- versión del esquema obligatoria.

La serialización exacta deberá formalizar las reglas de escape, representación numérica, nombres de propiedades y demás detalles necesarios para que dos procesos produzcan los mismos bytes ante la misma composición. No se presume una canonicalización externa ni una biblioteca concreta.

**AB-DEC-007 — Huellas SHA-256 y no circularidad. APROBADA.**

Se calcula una huella SHA-256 individual sobre los bytes exactos del contenido de cada componente. La huella global se calcula mediante SHA-256 sobre los bytes exactos del manifiesto serializado. La huella global se almacena asociada a la identidad/revisión global, fuera de los bytes del manifiesto sometidos al cálculo; no se incluye dentro de sí misma.

La revisión global representa orden lógico; las huellas representan identidad e integridad de contenido. Una no sustituye a las otras.

### 27.3 Bloque B — Construcción, publicación y ciclo de vida de instantáneas

#### 27.3.1 Identidad y vigencia entre procesos

**AB-DEC-008 — Identificación comparable de instantáneas. APROBADA.**

Cada instantánea local queda identificada, como mínimo, por la revisión global y la huella del manifiesto de la configuración de la que deriva. Esos datos permiten a procesos Backend independientes comparar la identidad de sus instantáneas con la versión global vigente.

**AB-DEC-009 — Verificación obligatoria de vigencia. APROBADA.**

Un proceso no puede iniciar una operación que requiera la configuración global vigente si no pudo verificar que su instantánea corresponde a la versión vigente. Ante una versión distinta debe actualizar su instantánea; si no puede verificar o completar esa actualización, debe rechazar temporalmente la operación dependiente. No se permite continuar silenciosamente con una instantánea cuya vigencia no está verificada.

La detección física de cambios (por ejemplo, consulta periódica, notificación, evento u otro mecanismo) no queda seleccionada por esta decisión.

#### 27.3.2 Construcción y publicación local

**AB-DEC-010 — Construcción de instantánea local desde persistencia confirmada. APROBADA.**

Cada proceso Backend construye su propia instantánea a partir de una configuración persistida y confirmada. Antes de publicarla debe comprobar que los componentes corresponden a una misma revisión global y que la identidad/huella del conjunto coincide con el manifiesto registrado. Una construcción incompleta o inconsistente no puede publicarse como instantánea válida.

**AB-DEC-011 — Cambio local de referencia efectiva. APROBADA.**

La publicación dentro de cada proceso se realiza mediante un cambio controlado y atómico de la referencia a la instantánea vigente, después de confirmar persistencia y validar la nueva instantánea. La atomicidad es local al proceso; no implica publicación simultánea entre procesos Backend.

Las lecturas nuevas podrán obtener la nueva instantánea una vez publicada. Las lecturas ya asociadas a una instantánea anterior conservan esa identidad hasta finalizar.

**AB-DEC-012 — Fallo de construcción o publicación. APROBADA.**

Una candidata fallida nunca reemplaza la instantánea efectiva válida. Se aplican estas reglas:

| Situación | Comportamiento aprobado |
|---|---|
| Falla la construcción de la nueva instantánea | No se publica; se conserva la instantánea efectiva válida anterior. |
| Falla la verificación de integridad o coherencia | No se publica. |
| Cambia la revisión global durante la construcción | La candidata no se publica; debe descartarse o reevaluarse frente a la nueva base. |
| Falla el cambio de referencia/publicación local | Se conserva la última instantánea efectiva válida. |
| No puede verificarse la versión global vigente | Se rechazan temporalmente las operaciones que requieren vigencia global. |
| El proceso Backend se reinicia | Debe reconstruir y verificar su instantánea antes de habilitar operaciones que requieren configuración vigente. |

#### 27.3.3 Lecturas y conservación de instantáneas anteriores

**AB-DEC-013 — Referencia de lectura durante toda la operación. APROBADA.**

Toda lectura debe asociarse a una única instantánea inmutable antes de acceder a sus componentes y conservar esa misma identidad durante toda la operación. No puede combinar archivos de revisiones globales distintas.

**AB-DEC-014 — Publicación nueva sin invalidación retroactiva. APROBADA.**

La publicación de una instantánea nueva no invalida ni modifica las referencias existentes a instantáneas anteriores. Los lectores que comenzaron con una versión anterior continúan utilizándola; las lecturas nuevas utilizan la nueva versión publicada.

**AB-DEC-015 — Condiciones de liberación segura. APROBADA.**

Una instantánea anterior solo puede liberarse cuando pueda verificarse que:

1. no existen lectores activos que dependan de ella;
2. no existen otras dependencias operativas que requieran conservarla;
3. no está comprometida en una operación de recuperación que exija mantenerla;
4. su liberación no afecta la configuración persistida ni el historial.

Si cualquiera de estas condiciones no puede verificarse, la instantánea no se libera. La liberación de memoria no autoriza eliminar la versión histórica persistida.

#### 27.3.4 Conservación histórica y límites de responsabilidad

La vida útil de una instantánea local en memoria es independiente de la retención histórica de configuraciones persistidas. DT-BE-04 define identidad, coherencia, publicación y ciclo de vida lógico de las instantáneas. DT-BE-06 conserva la responsabilidad receptora sobre backup, retención, protección, permisos, restauración y recuperación histórica. La liberación de una instantánea local no constituye eliminación de una versión histórica.

### 27.4 Matriz consolidada de decisiones aprobadas

| ID | Decisión | Bloque | Estado |
|---|---|---|---|
| AB-DEC-001 | Instantáneas locales a cada proceso Backend | A/B | APROBADA |
| AB-DEC-002 | Evolución de revisiones individuales | A | APROBADA |
| AB-DEC-003 | Evolución de revisión global | A | APROBADA |
| AB-DEC-004 | Manifiesto obligatorio y relación global/individual | A | APROBADA |
| AB-DEC-005 | Identificador estable de componente independiente de ubicación | A | APROBADA |
| AB-DEC-006 | Manifiesto JSON UTF-8 y serialización determinista | A | APROBADA |
| AB-DEC-007 | SHA-256 individual/global y regla de no circularidad | A | APROBADA |
| AB-DEC-008 | Identificación comparable por revisión global y huella | B | APROBADA |
| AB-DEC-009 | Verificación obligatoria de vigencia antes de operaciones dependientes | B | APROBADA |
| AB-DEC-010 | Construcción desde persistencia confirmada y verificación de conjunto | B | APROBADA |
| AB-DEC-011 | Publicación mediante cambio atómico de referencia local | B | APROBADA |
| AB-DEC-012 | Fallos no reemplazan instantánea efectiva válida | B | APROBADA |
| AB-DEC-013 | Referencia a una única instantánea durante toda lectura | B | APROBADA |
| AB-DEC-014 | Publicación nueva no invalida lectores anteriores | B | APROBADA |
| AB-DEC-015 | Liberación solo ante ausencia verificable de dependencias | B | APROBADA |

### 27.5 Detalles formalizados y reservas vigentes

Las decisiones aprobadas en PA-01..PA-04 y las precisiones AUD-RES-A..D se formalizan en §28 y se desarrollan en §§23–24. Las menciones a cuestiones pendientes que sobrevivan en antecedentes o matrices previas se interpretan como referencias históricas y no como pendientes de aprobación arquitectónica cuando exista una decisión posterior aprobada. Los estados vigentes de los Bloques A y B son los consignados en §27.6 y en las matrices de trazabilidad de §§23.10 y 24.9.

Permanecen expresamente reservados:

- **PA-RES-001:** `poll_interval_ms = 1000` es un valor inicial configurable, no un requisito definitivo sobre límites, reintentos o comportamiento ante fallos.
- **PA-RES-002:** los vectores de prueba byte a byte del manifiesto y los límites de consulta periódica requieren especificación detallada. Su definición y ejecución no se consideran completadas por la aprobación de §28.

También permanecen pendientes las especificaciones receptoras que no pertenecen al alcance de DT-BE-04, incluidos contratos HTTP/API de DT-BE-03, retención/backup/permisos y recuperación histórica de DT-BE-06, y planificación/ejecución de pruebas y evidencias de DT-BE-07. No se seleccionan bibliotecas concretas cuando §28 no las identifica.

### 27.6 Estado de los Bloques A y B

| Bloque | Estado documental | Aspectos abiertos |
|---|---|---|
| A — Identidad, revisiones y huellas | **DISEÑO DOCUMENTAL CERRADO EN EL ALCANCE PA-01..PA-04 Y AUD-RES-A..D** | Reservas PA-RES-002; especificaciones receptoras y validación técnica. |
| B — Instantáneas inmutables y sincronización | **DISEÑO DOCUMENTAL CERRADO EN EL ALCANCE PA-01..PA-04 Y AUD-RES-A..D** | Reservas PA-RES-001/002; especificaciones receptoras y validación técnica. |

El cierre se limita al diseño documental de los Bloques A y B en el alcance aprobado. DT-BE-04 v0.5 queda **APROBADO INTEGRALMENTE EN EL PLANO DOCUMENTAL** el 30/11/2026. La aprobación no acredita implementación, integración ejecutable, despliegue, validación técnica ni ejecución de pruebas.


## 28. Cierre de auditoría integral y formalización de AUD-RES-A..D

**Fecha de aprobación:** 30/11/2026.  
**Estado:** 16 DECISIONES APROBADAS POR EL USUARIO — CIERRE DEL DISEÑO DOCUMENTAL DE LOS BLOQUES A Y B.  
**Base:** auditoría integral AUD-AB-001..AUD-AB-012; decisiones PA-01..PA-04; FT-03 v1.0; BE-PEND-008 v0.2.

### 28.1 Alcance y regla de interpretación

El usuario aprobó conjuntamente las 16 decisiones AUD-RES-A-DEC-001..AUD-RES-D-DEC-004 para cerrar el diseño documental de los Bloques A y B. Estas decisiones formalizan precisiones técnicas y no reabren ni sustituyen las decisiones aprobadas en PA-01, PA-02, PA-03 y PA-04. Se mantienen las responsabilidades de DT-BE-03, DT-BE-06 y DT-BE-07 y las restricciones de FT-03 v1.0 y BE-PEND-008 v0.2.

Cuando una formalización de esta sección precise un asunto tratado previamente en §§9–11, 23, 24 o 27, se aplica la regla aprobada más reciente de esta sección para ese asunto específico. Los antecedentes históricos se conservan y no se reescriben.

### 28.2 AUD-RES-A — Persistencia, generaciones y manifiesto

Resuelve AUD-AB-001, AUD-AB-003 y AUD-AB-012.

#### 28.2.1 AUD-RES-A-DEC-001 — Preparación y promoción de generaciones

Se establece el siguiente ciclo obligatorio:

1. Crear una generación candidata en una ubicación no vigente.
2. Escribir todos sus artefactos.
3. Sincronizar datos y metadatos mediante el adaptador de plataforma.
4. Verificar tamaño y huella de cada artefacto.
5. Generar y validar el manifiesto.
6. Sincronizar y verificar el manifiesto.
7. Completar la promoción física de los artefactos.
8. Verificar nuevamente su disponibilidad e integridad.
9. Confirmar la generación mediante una transacción SQLite.
10. Actualizar la identidad global y el estado terminal de la operación en esa misma transacción.

La generación solamente será vigente después de la confirmación persistente. La existencia física de una generación no implica que esté confirmada. La secuencia desarrolla PA01-DEC-001..007 y no convierte las operaciones del filesystem en parte de una transacción SQLite.

#### 28.2.2 AUD-RES-A-DEC-002 — Separación entre persistencia física y confirmación lógica

Se establecen dos estados diferenciados:

- **Persistencia física:** los artefactos están escritos, sincronizados y verificados.
- **Confirmación lógica:** SQLite registra la generación como confirmada y actualiza la identidad global.

No se considerará confirmada una generación si falta cualquiera de los dos estados. Si el resultado del `COMMIT` es indeterminado, se aplicará PA01-DEC-006: consultar diario e identidad global antes de continuar. La confirmación lógica se efectúa junto con el estado terminal de la operación, conforme a PA01-DEC-004.

#### 28.2.3 AUD-RES-A-DEC-003 — Serialización canónica

Se formaliza que la serialización del manifiesto deberá producir una única representación de bytes para una misma estructura lógica. Se establecen como requisitos:

- UTF-8 válido.
- Ausencia de claves duplicadas.
- Orden determinista de claves.
- Orden de componentes por `component_id`.
- Escapado uniforme de cadenas.
- Representación uniforme de números.
- Rechazo de valores no finitos.
- Rechazo de secuencias Unicode inválidas.
- Ausencia de espacios y saltos de línea innecesarios.
- Validación de campos y estados admitidos.

La huella global será SHA-256 de los bytes exactos del manifiesto. No se incorpora una dependencia obligatoria de JSON Schema Draft 2020-12. Los vectores de prueba se documentarán como requisitos de validación pendientes de especificación detallada y ejecución, conforme a PA-RES-002.

#### 28.2.4 AUD-RES-A-DEC-004 — Identidad de la primera generación

La primera generación confirmada deberá registrar coherentemente:

- Revisión global `1`.
- Revisiones individuales iniciales `1`.
- Manifiesto correspondiente.
- Huellas individuales.
- Huella global.
- Registro histórico.
- Identidad global vigente.

No podrá existir una identidad global inicial sin su correspondiente generación histórica confirmada. Una restauración siempre generará una revisión nueva; nunca hará retroceder ni reutilizar una revisión anterior.

### 28.3 AUD-RES-B — Exclusión, SQLite y adaptadores

Resuelve AUD-AB-002, AUD-AB-004 y AUD-AB-010.

#### 28.3.1 AUD-RES-B-DEC-001 — Propiedad del Mutex en Windows

El adaptador Windows deberá conservar el mismo hilo propietario durante todo el ciclo de exclusión, incluyendo adquisición, inspección del diario, operaciones protegidas, publicación y liberación. Las tareas asíncronas no podrán transferir la propiedad del Mutex. Las solicitudes de liberación deberán ejecutarse en el hilo propietario. Si no puede garantizarse la propiedad, la operación deberá detenerse y quedar en estado indeterminado.

No se modifican las cinco operaciones públicas de FT-02 ni los resultados aprobados de `acquire(timeout)` y `release()`.

#### 28.3.2 AUD-RES-B-DEC-002 — Exclusión en Ubuntu

El adaptador Ubuntu conservará el descriptor asociado a `flock()` durante todo el período de exclusión. La liberación deberá realizarse mediante el contexto que administra ese descriptor. Se mantiene la diferencia de implementación entre plataformas y el contrato funcional común aprobado en FT-03.

#### 28.3.3 AUD-RES-B-DEC-003 — Ámbito de SQLite

La base SQLite que contiene diario, generaciones e identidad global será local al equipo. Los procesos Backend que compartan esa autoridad deberán ejecutarse en el mismo host. No se utilizará SQLite WAL sobre un filesystem de red para compartir esta autoridad entre equipos.

Se mantienen diferenciadas las responsabilidades lógicas del diario transaccional, registro de generaciones, identidad global e historial. La configuración concreta de conexiones y sus parámetros de durabilidad deberá respetar los requisitos de las operaciones de publicación y la validación por plataforma; no se presume que todas las conexiones del Backend compartan idénticos parámetros.

#### 28.3.4 AUD-RES-B-DEC-004 — Identidad del recurso de exclusión

El identificador del recurso de exclusión deberá derivarse de un ámbito lógico estable. Deberá garantizarse que la misma configuración produzca la misma identidad de exclusión; que configuraciones independientes no colisionen accidentalmente; que la identidad utilizada para adquirir sea la misma que se utiliza para inspeccionar y publicar; y que el nombre físico del recurso sea determinista.

La selección de una biblioteca concreta o de un algoritmo criptográfico adicional no queda aprobada por esta decisión.

### 28.4 AUD-RES-C — Lectores, referencias y concurrencia local

Resuelve AUD-AB-005 y AUD-AB-009.

#### 28.4.1 AUD-RES-C-DEC-001 — Referencia explícita por consumidor

Toda unidad de ejecución que utilice una instantánea deberá adquirir una referencia explícita. Se incluyen lecturas síncronas, corutinas, tareas asíncronas, procesamientos en segundo plano, streaming y tareas derivadas. Cada consumidor deberá mantener su referencia durante todo el período de utilización efectiva.

#### 28.4.2 AUD-RES-C-DEC-002 — Liberación de referencias

Una referencia solo podrá liberarse cuando el consumidor haya dejado efectivamente de utilizar la instantánea. La cancelación de una tarea no demuestra por sí misma que el procesamiento haya finalizado. Si existen tareas derivadas que continúan utilizando la instantánea, deberán conservar sus propias referencias. Las excepciones deberán activar el mecanismo de liberación controlada sin perder la trazabilidad del resultado.

#### 28.4.3 AUD-RES-C-DEC-003 — Coordinación de adquisición y publicación

La adquisición de referencias, el cambio de instantánea activa y la decisión de liberación deberán utilizar un mecanismo de coordinación local. Se deberá impedir que un lector obtenga una referencia mientras otra operación considera que la instantánea ya no tiene consumidores y la libera antes de que termine la adquisición.

Se mantiene `threading.Lock` como protección local aprobada por AB-TEC-022. La coordinación deberá cubrir el contador de referencias y la identidad de la instantánea a la que corresponde.

#### 28.4.4 AUD-RES-C-DEC-004 — Condición de liberación

Una instantánea anterior solo podrá liberarse cuando se verifique que:

1. No es la instantánea activa.
2. No tiene referencias de lectores.
3. No tiene tareas derivadas activas.
4. No tiene dependencias operativas.
5. No tiene dependencias de recuperación que exijan conservarla.

Si alguna condición no puede verificarse, se conservará. No se utilizará TTL como sustituto de estas verificaciones. La liberación de una instantánea en memoria no autoriza eliminar una versión histórica persistida.

### 28.5 AUD-RES-D — Sincronización, registros y limpieza

Resuelve AUD-AB-006, AUD-AB-007, AUD-AB-008 y AUD-AB-011.

#### 28.5.1 AUD-RES-D-DEC-001 — Consulta periódica

Se confirma `poll_interval_ms = 1000` como valor inicial configurable. Los límites mínimo y máximo, los reintentos, la espera progresiva, la variación aleatoria y la política ante indisponibilidad prolongada quedan pendientes de especificación detallada. La verificación obligatoria previa a operar permanece vigente, independientemente del intervalo de consulta.

#### 28.5.2 AUD-RES-D-DEC-002 — Notificaciones

Las notificaciones son exclusivamente complementarias. Podrán anticipar una posible nueva generación, despertar el mecanismo de consulta y reducir el tiempo de detección. No podrán establecer la identidad vigente, reemplazar la consulta a SQLite, habilitar operaciones por sí solas ni garantizar que no se hayan perdido notificaciones. La autoridad continúa siendo la identidad global persistida.

#### 28.5.3 AUD-RES-D-DEC-003 — Separación de registros

Se establecen las siguientes responsabilidades:

| Registro | Responsabilidad |
|---|---|
| Diario transaccional | Estado y recuperación de operaciones. |
| Registro de generaciones | Identidad y composición de generaciones confirmadas. |
| Identidad global | Generación vigente. |
| Auditoría operativa | Acciones, actores y resultados. |

No se incorporará una tabla `configuration_events` sin una necesidad funcional diferenciada y justificada. Ningún evento informativo podrá sustituir el diario ni la identidad global como autoridad de recuperación.

#### 28.5.4 AUD-RES-D-DEC-004 — Limpieza de artefactos

La limpieza de generaciones y artefactos deberá verificar previamente que no existan operaciones activas asociadas, operaciones recuperables, generaciones históricas que requieran conservación, dependencias de recuperación ni estados indeterminados. Los artefactos de estado desconocido se conservarán. No se realizará eliminación automática cuando no pueda acreditarse la seguridad de la operación.

### 28.6 Matriz de aprobación de las 16 decisiones

| ID | Decisión | Hallazgos resueltos | Estado documental |
|---|---|---|---|
| AUD-RES-A-DEC-001 | Preparación y promoción de generaciones | AUD-AB-001 | APROBADA |
| AUD-RES-A-DEC-002 | Separación entre persistencia física y confirmación lógica | AUD-AB-001 | APROBADA |
| AUD-RES-A-DEC-003 | Serialización canónica | AUD-AB-003 | APROBADA |
| AUD-RES-A-DEC-004 | Identidad de la primera generación | AUD-AB-012 | APROBADA |
| AUD-RES-B-DEC-001 | Propiedad del Mutex en Windows | AUD-AB-002 | APROBADA |
| AUD-RES-B-DEC-002 | Exclusión en Ubuntu | AUD-AB-002 | APROBADA |
| AUD-RES-B-DEC-003 | Ámbito de SQLite | AUD-AB-004 | APROBADA |
| AUD-RES-B-DEC-004 | Identidad del recurso de exclusión | AUD-AB-010 | APROBADA |
| AUD-RES-C-DEC-001 | Referencia explícita por consumidor | AUD-AB-005 | APROBADA |
| AUD-RES-C-DEC-002 | Liberación de referencias | AUD-AB-005 | APROBADA |
| AUD-RES-C-DEC-003 | Coordinación de adquisición y publicación | AUD-AB-009 | APROBADA |
| AUD-RES-C-DEC-004 | Condición de liberación | AUD-AB-005, AUD-AB-009 | APROBADA |
| AUD-RES-D-DEC-001 | Consulta periódica | AUD-AB-006 | APROBADA CON RESERVA PA-RES-001 |
| AUD-RES-D-DEC-002 | Notificaciones | AUD-AB-007 | APROBADA |
| AUD-RES-D-DEC-003 | Separación de registros | AUD-AB-008 | APROBADA |
| AUD-RES-D-DEC-004 | Limpieza de artefactos | AUD-AB-011 | APROBADA |

### 28.7 Reservas aprobadas y límites pendientes

Se conservan expresamente las dos reservas aceptadas por el usuario:

- **PA-RES-001:** el intervalo inicial de `1000 ms` es configurable y no fija límites ni política definitiva de reintentos/fallos.
- **PA-RES-002:** los vectores de prueba byte a byte del manifiesto y los límites de consulta periódica requieren especificación detallada.

Estas reservas no reabren las decisiones arquitectónicas aprobadas. Su especificación detallada y la ejecución de pruebas correspondientes permanecen pendientes. Tampoco se consideran ejecutadas las pruebas TEST-01..TEST-28 de FT-03 ni validados técnicamente CMP-01..CMP-14.

### 28.8 Matriz de tratamiento de la auditoría integral

| Hallazgo | Severidad | Tratamiento | Estado documental |
|---|---|---|---|
| AUD-AB-001 | CRÍTICA | AUD-RES-A-DEC-001/002 | RESUELTO EN DISEÑO DOCUMENTAL |
| AUD-AB-002 | CRÍTICA | AUD-RES-B-DEC-001/002 | RESUELTO EN DISEÑO DOCUMENTAL |
| AUD-AB-003 | ALTA | AUD-RES-A-DEC-003 | RESUELTO EN DISEÑO DOCUMENTAL; vectores pendientes |
| AUD-AB-004 | ALTA | AUD-RES-B-DEC-003 | RESUELTO EN DISEÑO DOCUMENTAL |
| AUD-AB-005 | ALTA | AUD-RES-C-DEC-001/002/004 | RESUELTO EN DISEÑO DOCUMENTAL |
| AUD-AB-006 | MEDIA | AUD-RES-D-DEC-001 | RESUELTO CON RESERVA PA-RES-001 |
| AUD-AB-007 | MEDIA | AUD-RES-D-DEC-002 | RESUELTO EN DISEÑO DOCUMENTAL |
| AUD-AB-008 | MEDIA | AUD-RES-D-DEC-003 | RESUELTO EN DISEÑO DOCUMENTAL |
| AUD-AB-009 | ALTA | AUD-RES-C-DEC-003/004 | RESUELTO EN DISEÑO DOCUMENTAL |
| AUD-AB-010 | ALTA | AUD-RES-B-DEC-004 | RESUELTO EN DISEÑO DOCUMENTAL |
| AUD-AB-011 | ALTA | AUD-RES-D-DEC-004 | RESUELTO EN DISEÑO DOCUMENTAL |
| AUD-AB-012 | MEDIA | AUD-RES-A-DEC-004 | RESUELTO EN DISEÑO DOCUMENTAL |

### 28.9 Dictamen y cierre de los Bloques A y B

**DICTAMEN: AUDITORÍA DOCUMENTAL CERRADA EN EL ALCANCE PA-01..PA-04 Y AUD-RES-A..D.** Los doce hallazgos AUD-AB-001..AUD-AB-012 cuentan con tratamiento documental aprobado. No se identificó necesidad de reabrir decisiones aprobadas. Las dos reservas PA-RES-001/002 se conservan como pendientes acotados de especificación detallada.

**BLOQUE A — DISEÑO DOCUMENTAL CERRADO.** Identidad, revisiones, manifiesto, serialización, huellas, persistencia y registro histórico formalizados dentro del alcance aprobado.

**BLOQUE B — DISEÑO DOCUMENTAL CERRADO.** Instantáneas locales, sincronización, detección de vigencia, notificaciones, lectores concurrentes/asíncronos, liberación y limpieza segura formalizados dentro del alcance aprobado.

El cierre es exclusivamente documental. Permanecen pendientes implementación, integración ejecutable, despliegue, validación técnica en Windows 11 y Ubuntu, ejecución de pruebas y evidencias. DT-BE-04 v0.5 queda **APROBADO INTEGRALMENTE EN EL PLANO DOCUMENTAL** el 30/11/2026.
---

---

**Fin del documento — DT-BE-04 v0.5 — APROBADO INTEGRALMENTE EN EL PLANO DOCUMENTAL EL 30/11/2026**

## 29. Auditoría final de DT-BE-04 v0.5 — correcciones documentales

**Fecha:** 30/11/2026.  
**Estado al cierre de la revisión:** CORRECCIONES DOCUMENTALES INCORPORADAS — PENDIENTE DE APROBACIÓN INTEGRAL. Estado posteriormente actualizado mediante aprobación integral registrada en §30.

### 29.1 AUD-FINAL-001 — Persistencia física y confirmación lógica

Se actualizan §§10.2 y 10.3 para establecer que toda escritura, individual o multiarchivo, se realiza dentro de una generación candidata no vigente. Se formaliza la secuencia de preparación, sincronización, verificación, promoción física, verificación final y confirmación lógica mediante SQLite. Se elimina la interpretación de reemplazo directo del archivo vigente. La generación solo adquiere vigencia después de la confirmación persistente de SQLite. Se conserva la distinción entre persistencia física y confirmación lógica, así como el tratamiento de COMMIT indeterminado de PA01-DEC-006.

**Resultado:** CORREGIDO DOCUMENTALMENTE.

### 29.2 AUD-FINAL-002 — Estados vigentes de los Bloques A y B

Se actualizan §§23 y 24 para incorporar el contenido aprobado de PA-03 y PA-04, sus reglas operativas y matrices de trazabilidad. Se aclara en §27.5 que los estados pendientes presentes en antecedentes anteriores son históricos cuando exista una formalización posterior aprobada. Se mantienen expresamente PA-RES-001 y PA-RES-002 y las responsabilidades receptoras de DT-BE-03, DT-BE-06 y DT-BE-07.

**Resultado:** CORREGIDO DOCUMENTALMENTE.

### 29.3 AUD-FINAL-003 — Numeración de la secuencia

Se reemplaza la numeración discontinua heredada de §10.2 por una secuencia continua de diez pasos, correspondiente al procedimiento aprobado en AUD-RES-A-DEC-001/002.

**Resultado:** CORREGIDO DOCUMENTALMENTE.

### 29.4 Verificación posterior a las correcciones

La revisión posterior deberá comprobar la coherencia entre §§10, 21, 23, 24, 27, 28 y 29; la correspondencia Markdown/HTML; la preservación íntegra del Anexo A FT-03 v1.0; la conservación del CSS y la validez estructural del HTML. La incorporación de estas correcciones no constituye aprobación integral de DT-BE-04 v0.5 ni acredita implementación, integración ejecutable, despliegue, validación técnica o ejecución de pruebas.

**Dictamen de correcciones:** AUD-FINAL-001, AUD-FINAL-002 y AUD-FINAL-003 CORREGIDOS DOCUMENTALMENTE. DT-BE-04 v0.5 quedó preparado para la segunda auditoría de cierre. Ese estado pendiente fue posteriormente sustituido por la aprobación integral expresa registrada en §30.

## 30. Registro de aprobación integral de DT-BE-04 v0.5

| Campo | Registro |
|---|---|
| Documento aprobado | DT-BE-04 — Servicio de gestión y validación de configuración |
| Versión | 0.5 |
| Fecha de aprobación | 30/11/2026 |
| Alcance | Aprobación integral del contenido documental en sus versiones Markdown y HTML |
| Autoridad de aprobación | Usuario / responsable del proyecto GIAR-ORION |
| Estado | **APROBADO INTEGRALMENTE EN EL PLANO DOCUMENTAL** |

El usuario aprobó integralmente DT-BE-04 v0.5, en sus versiones Markdown y HTML, el 30/11/2026. Esta aprobación comprende el documento y sus decisiones formalizadas, incluidas las correcciones documentales AUD-FINAL-001, AUD-FINAL-002 y AUD-FINAL-003, así como el Anexo A — FT-03 v1.0 reproducido como antecedente aprobado.

La aprobación integral es exclusivamente documental. No acredita implementación, integración ejecutable, despliegue, validación técnica en Windows 11 o Ubuntu, ejecución satisfactoria de pruebas ni obtención de evidencias técnicas. Se mantienen las reservas PA-RES-001 y PA-RES-002 y las responsabilidades asignadas a DT-BE-03, DT-BE-06 y DT-BE-07.

**Estado final de DT-BE-04 v0.5: APROBADO INTEGRALMENTE EN EL PLANO DOCUMENTAL — 30/11/2026.**

---

**Fin del documento — DT-BE-04 v0.5 — APROBADO INTEGRALMENTE EN EL PLANO DOCUMENTAL EL 30/11/2026**

# Anexo A — FT-03 v1.0 — Reproducción íntegra de la fuente aprobada

**Procedencia:** `FT-03_Formalizacion_Exclusion_Interproceso_v1.0(2).md`  
**SHA-256:** `28da61497607d0f92fd4da83795c8c6d98e7aeb1d5177d7bfad3692b7d9ad7a4`  
**Tratamiento:** reproducción íntegra; el documento fuente se conserva sin modificaciones. Sus metadatos históricos y su referencia a DT-BE-04 v0.2 se mantienen como parte de la trazabilidad de origen.

---

# FT-03 — Formalización del mecanismo de exclusión interproceso

| Campo | Valor |
|---|---|
| **Código** | FT-03 |
| **Título** | Formalización del mecanismo de exclusión interproceso |
| **Iniciativa** | GIAR-ORION — Backend / FE-03.1 |
| **Versión** | 1.0 |
| **Fecha** | 30/11/2026 |
| **Estado** | **APROBADO INTEGRALMENTE POR EL USUARIO — 30/11/2026; IMPLEMENTACIÓN Y VALIDACIÓN TÉCNICA PENDIENTES** |
| **Documento receptor principal** | DT-BE-04 — Servicio de gestión y validación de configuración |
| **Línea base documental** | DT-BE-04 v0.2 — APROBADO DOCUMENTALMENTE |
| **Referencias** | FT-01; FT-02; FT03-R01 a FT03-R40; DT-BE-04 v0.2, §11.4 y §18 |
| **Ubicación documental prevista** | `GIAR-ORION/Documents/02_DESIGN/M01/FE-03_Backend/` |
| **Artefacto fuente** | Este archivo Markdown (`.md`) |

> **Nota de estado y alcance:** FT-03 v1.0 conserva las aprobaciones documentales de FT03-ACC (ACC-01..ACC-40), FT03-FAL (FAL-01..FAL-20), FT03-CMP (CMP-01..CMP-14) y FT03-TEST (TEST-01..TEST-28). Los 28 escenarios están aprobados documentalmente y permanecen NO EJECUTADOS. Todas estas aprobaciones son exclusivamente documentales: no acreditan ejecución ni validación técnica. DT-BE-04 v0.2 permanece como línea base aprobada e inalterada. La aprobación documental no acredita implementación, integración ejecutable, despliegue, validación técnica ni ejecución satisfactoria de pruebas en Windows 11 o Ubuntu.

## 1. Propósito

Consolidar la formalización documental del mecanismo de exclusión interproceso requerido por DT-BE-04, preservando las decisiones aprobadas, su trazabilidad, las cuestiones técnicas que todavía requieren tratamiento y el estado diferenciado de las cuatro líneas de trabajo: FT03-ACC, FT03-FAL, FT03-CMP y FT03-TEST aprobadas documentalmente; FT03-TEST permanece NO EJECUTADA.

Este documento funciona como artefacto de trabajo controlado. No constituye por sí mismo una especificación de implementación terminada ni una evidencia de funcionamiento.

## 2. Alcance y límites

### 2.1 Incluido

- Registro de las decisiones aprobadas FT-01 y FT-02.
- Consolidación de las reglas FT03-R01 a FT03-R40.
- Matriz de formalización y trazabilidad.
- Identificación de decisiones técnicas que todavía requieren tratamiento.
- Formalización documental completa de las cuatro líneas: FT03-ACC, FT03-FAL, FT03-CMP y FT03-TEST.
- Resultado de auditoría integral de FT-03 v0.8 y registro de correcciones editoriales y de trazabilidad incorporadas en v1.0.
- Criterios de control documental y de estado.

### 2.2 Fuera del alcance

- Implementación de adaptadores o primitivas de bloqueo.
- Selección de bibliotecas adicionales o APIs no aprobadas.
- Declaración de compatibilidad técnica efectiva con Windows 11 o Ubuntu.
- Ejecución de pruebas, mediciones o validaciones no realizadas.
- Modificación de contratos, estados del diario o reglas ya aprobadas en DT-BE-04 v0.2.
- Cierre automático de pendientes asignados a DT-BE-03, DT-BE-06 o DT-BE-07.

## 3. Referencias y línea base

| Referencia | Contenido aplicable | Estado considerado |
|---|---|---|
| DT-BE-04 v0.2 | Servicio de gestión y validación de configuración; §11.4 formaliza el protocolo lógico EXC-01..EXC-07 | APROBADO DOCUMENTALMENTE |
| FT-01-DEC-001 | Criterios para seleccionar el mecanismo de exclusión | APROBADO EN DISEÑO DOCUMENTAL |
| FT-01-DEC-002 | Primitivas nativas con adaptadores por plataforma | APROBADO EN DISEÑO DOCUMENTAL |
| FT-02 | Contrato funcional común del adaptador | Base funcional aprobada; detalles de firma y tipos pendientes |
| FT03-R01..R40 | Reglas de consistencia, ciclo de vida, fallos, trazabilidad y compatibilidad | APROBADAS DOCUMENTALMENTE |
| DT-BE-06 | Formalizaciones receptoras de recuperación general y aspectos de trazabilidad que le correspondan | Pendiente según asignación aplicable |
| DT-BE-07 | Formalización y ejecución de pruebas técnicas | Pendiente |

## 4. Decisiones técnicas aprobadas

### 4.1 FT-01 — Selección del mecanismo de exclusión

#### 4.1.1 Criterio de selección aprobado — FT-01-DEC-001

La selección debe considerar, como mínimo:

- Exclusión efectiva entre procesos independientes.
- Liberación segura ante terminación inesperada.
- Posibilidad de detectar e investigar operaciones abandonadas.
- Timeout controlado.
- Comportamiento verificable en Windows 11 y Ubuntu.

La compatibilidad de API por sí sola no es suficiente. El criterio no prioriza rendimiento o velocidad de adquisición por encima de la capacidad de controlar y verificar el comportamiento ante terminación inesperada.

#### 4.1.2 Comparación técnica de alternativas

La evaluación original comparó Portalocker y primitivas nativas con foco en procesos independientes que pueden terminar inesperadamente durante una operación de configuración. Se basó en documentación técnica consultada; no constituye una prueba sobre Windows 11 ni Ubuntu.

| Criterio | A. Portalocker | B. Primitivas nativas |
|---|---|---|
| Procesos independientes | Sí, mediante un archivo común | Sí, mediante un objeto del sistema o un archivo bloqueado |
| Windows 11 | `msvcrt` o `LockFileEx` con `pywin32` | Mutex nombrado del sistema operativo |
| Ubuntu | `fcntl.flock` | `flock()` |
| Exclusión mutua | Sí, con diferencias entre plataformas | Sí, con diferencias entre plataformas |
| Timeout controlado | Sí, mediante la API de Portalocker | Debe implementarse en cada adaptador |
| Terminación inesperada | El sistema libera el bloqueo al cerrarse el recurso, pero no proporciona una señal uniforme de abandono | Windows permite detectar un mutex abandonado; Linux libera el bloqueo, pero no ofrece una señal equivalente |
| Identificación del proceso propietario | Posible mediante mecanismos auxiliares, como `PidFileLock` | Requiere instrumentación adicional |
| Homogeneidad multiplataforma | API común, semántica interna diferente | Implementaciones específicas por plataforma |
| Complejidad de mantenimiento | Menor inicialmente | Mayor: dos adaptadores y pruebas específicas |

Fuentes técnicas consignadas en la evaluación: documentación de Portalocker (comportamiento por plataforma y API), Microsoft — Mutex Objects y Linux — `flock(2)`. La mención de estas fuentes registra la base de la evaluación; no equivale a validación experimental del proyecto.

#### 4.1.3 Alternativa A — Portalocker

Portalocker presenta como ventaja una interfaz Python común para bloquear archivos en Windows y POSIX. La evaluación original identificó tres cuestiones relevantes:

**A. Diferencias de comportamiento.** En Ubuntu utiliza bloqueos *advisory*: los procesos participantes deben respetarlos; un proceso que no solicite el bloqueo puede escribir igualmente en el archivo. En Windows utiliza mecanismos diferentes. Las operaciones de bloqueo no tienen exactamente las mismas características en ambas plataformas.

**B. Terminación inesperada.** Si un proceso termina, el sistema operativo libera el bloqueo asociado al recurso abierto. Sin embargo, Portalocker no proporciona una señal multiplataforma equivalente a `WAIT_ABANDONED` de Windows. Por lo tanto, el proceso que adquiere el bloqueo después de una terminación inesperada debe inspeccionar el diario transaccional antes de continuar.

**C. Riesgo de considerar suficiente la abstracción.** La interfaz común simplifica el desarrollo, pero no elimina las diferencias de comportamiento entre Windows y Ubuntu. GIAR-ORION necesita un comportamiento verificable, no solamente una API compatible.

#### 4.1.4 Alternativa B — Primitivas nativas

La alternativa utiliza un adaptador específico para cada plataforma.

**Windows 11 — Mutex nombrado.** Windows permite crear un mutex con nombre compartido entre procesos. En el escenario evaluado, un proceso adquiere el mutex y termina sin liberarlo; otro proceso solicita el mutex y Windows puede devolver `WAIT_ABANDONED`. El nuevo proceso adquiere el mutex, pero recibe una señal de que el recurso protegido podría haber quedado inconsistente. Esta señal permite distinguir una adquisición normal de una adquisición posterior a una terminación inesperada.

La detección del abandono no recupera la transacción. Solamente reconoce una situación que exige inspeccionar el diario.

**Ubuntu — `flock()`.** Permite bloqueos exclusivos y compartidos. Puede utilizarse con espera limitada mediante operaciones no bloqueantes y reintentos. El bloqueo se libera cuando se cierran todos los descriptores asociados a la descripción de archivo abierta. Es *advisory*: los procesos participantes deben respetar el mecanismo. A diferencia del mutex de Windows, `flock()` no proporciona una señal equivalente a `WAIT_ABANDONED`. La detección de una operación interrumpida debe realizarse mediante el diario y los registros de la aplicación.

**Consecuencia arquitectónica.** La alternativa requiere dos implementaciones: `WindowsMutexAdapter` y `LinuxFlockAdapter`. Ambas deben cumplir el mismo contrato funcional definido por GIAR-ORION, aunque utilicen mecanismos diferentes.

#### 4.1.5 Alternativa C — `multiprocessing`

La biblioteca `multiprocessing` de Python proporciona mecanismos de sincronización entre procesos. La evaluación identificó una limitación para este escenario: los objetos de sincronización deben compartirse o transmitirse entre procesos compatibles con el contexto de creación. Esto resulta menos conveniente cuando los procesos de GIAR-ORION se ejecutan independientemente y necesitan coordinarse a través de un recurso persistente.

**Dictamen registrado:** `multiprocessing` no se considera una alternativa principal para FT-01.

#### 4.1.6 Evaluación específica para GIAR-ORION y recomendación

| Aspecto | Portalocker | Primitivas nativas |
|---|---|---|
| Simplicidad inicial | Favorable | Menos favorable |
| Control del comportamiento por plataforma | Parcial | Alto |
| Detección explícita de abandono en Windows | No uniforme | Sí |
| Simetría de comportamiento entre plataformas | Parcial | Requiere contrato común |
| Adecuación al esquema de recuperación del diario | Adecuada con controles adicionales | Muy adecuada |
| Complejidad de pruebas | Media | Alta |

**Recomendación técnica original: alternativa B.** Se recomendó utilizar primitivas nativas con adaptadores por plataforma. El motivo principal no es el rendimiento ni la velocidad de adquisición del bloqueo, sino la posibilidad de controlar explícitamente el comportamiento ante una terminación inesperada. Windows proporciona una señal de abandono integrable con el circuito de recuperación; Ubuntu requiere una estrategia diferente, basada en la inspección del diario. Esa diferencia puede encapsularse en los adaptadores sin alterar el contrato funcional del Backend. La contrapartida es una mayor complejidad de desarrollo y mantenimiento.

#### 4.1.7 Condiciones propuestas para adoptar la alternativa B

Las nueve condiciones propuestas y luego comprendidas en el alcance aprobado son:

1. La exclusión debe funcionar entre procesos independientes.
2. Cada adaptador debe implementar adquisición, liberación y timeout.
3. Ningún proceso puede interpretar la adquisición del bloqueo como prueba de que la operación anterior terminó correctamente.
4. Ante `WAIT_ABANDONED` en Windows, se debe activar la inspección del diario.
5. En Ubuntu, la disponibilidad del bloqueo debe complementarse con la inspección del diario cuando existan indicios de una operación interrumpida.
6. No se permite publicar una configuración nueva mientras el resultado de una operación anterior permanezca indeterminado.
7. La exclusión debe mantenerse durante las fases críticas de publicación y recuperación.
8. Se deben realizar pruebas de concurrencia y terminación forzada en Windows 11 y Ubuntu.
9. Los resultados de las pruebas deben conservarse como evidencia verificable.

#### 4.1.8 Decisiones aprobadas

| ID | Elemento | Decisión aprobada | Estado |
|---|---|---|---|
| FT-01-DEC-001 | Criterio de selección | Exclusión entre procesos independientes, liberación segura ante terminación inesperada, detección/investigación de operaciones abandonadas, timeout controlado y comportamiento verificable en Windows 11 y Ubuntu. La compatibilidad de API por sí sola no alcanza. | APROBADA EN DISEÑO DOCUMENTAL |
| FT-01-DEC-002 | Estrategia | Primitivas nativas con adaptadores por plataforma. | APROBADA EN DISEÑO DOCUMENTAL |
| FT-01-DEC-002 | Windows 11 | Mutex nombrado del sistema operativo. | APROBADA EN DISEÑO DOCUMENTAL |
| FT-01-DEC-002 | Ubuntu | Bloqueo exclusivo mediante `flock()`. | APROBADA EN DISEÑO DOCUMENTAL |
| FT-01-DEC-002 | Interfaz | Contrato funcional común. | APROBADA EN DISEÑO DOCUMENTAL |
| FT-01-DEC-002 | Espera | Timeout controlado. | APROBADA EN DISEÑO DOCUMENTAL |
| FT-01-DEC-002 | Terminación inesperada | Tratamiento específico por plataforma. | APROBADA EN DISEÑO DOCUMENTAL |
| FT-01-DEC-002 | Recuperación | Inspección obligatoria del diario cuando corresponda. | APROBADA EN DISEÑO DOCUMENTAL |
| FT-01-DEC-002 | Validación | Pruebas específicas en Windows 11 y Ubuntu antes de considerar validada la solución. | PENDIENTE DE EJECUCIÓN |

**Estado de FT-01:** APROBADO EN DISEÑO DOCUMENTAL. Implementación y validación técnica pendientes. La decisión no declara compatibilidad efectiva ni resultados de pruebas.

### 4.2 FT-02 — Contrato funcional común

#### 4.2.1 Base de cinco operaciones aprobada

El Backend utiliza un contrato funcional común sin conocer las diferencias internas de las primitivas por plataforma. Las cinco operaciones aprobadas son:

| ID | Operación | Finalidad aprobada |
|---|---|---|
| FT02-OP-01 | `acquire(timeout)` | Solicitar y adquirir la exclusión interproceso dentro del tiempo establecido. |
| FT02-OP-02 | `release()` | Liberar una exclusión previamente adquirida. |
| FT02-OP-03 | `get_acquisition_status()` | Informar si la adquisición fue normal o posterior a un abandono detectado. |
| FT02-OP-04 | `get_owner_context()` | Proporcionar información de identificación y trazabilidad del proceso solicitante. |
| FT02-OP-05 | `is_held()` | Informar si el adaptador mantiene la exclusión en el contexto actual. |

La aprobación corresponde a la base funcional. No implica que estén definidas las firmas técnicas, los tipos de retorno, las excepciones ni todos los comportamientos ante errores.

#### 4.2.2 `acquire(timeout)` — resultados aprobados

| Resultado | Significado aprobado |
|---|---|
| `ACQUIRED` | Exclusión adquirida normalmente. |
| `ACQUIRED_AFTER_ABANDONMENT` | Exclusión adquirida después de detectar abandono en la plataforma. |
| `TIMEOUT` | No se pudo adquirir dentro del tiempo establecido. |
| `ERROR` | Error técnico que impidió completar la adquisición. |

**Regla obligatoria:** `ACQUIRED_AFTER_ABANDONMENT` no autoriza a continuar con una publicación. Obliga a inspeccionar el diario y determinar el estado de la operación anterior. La adquisición de la exclusión no demuestra que la operación anterior haya terminado correctamente.

#### 4.2.3 `release()` — resultados aprobados

| ID | Resultado | Significado aprobado |
|---|---|---|
| FT02-REL-01 | `RELEASED` | Liberación confirmada de la exclusión. |
| FT02-REL-02 | `NOT_HELD` | El adaptador no mantenía una exclusión adquirida. |
| FT02-REL-03 | `ERROR` | No se pudo confirmar la liberación. |

**Regla de seguridad:** si `release()` devuelve `ERROR`, el Backend no debe asumir que la exclusión fue liberada. Debe conservar el estado como indeterminado y evitar continuar como si la operación hubiera finalizado correctamente. Esta condición no implica que el proceso deba intentar liberar repetidamente sin control ni que pueda eliminar el mecanismo físico de exclusión.

#### 4.2.4 `get_acquisition_status()` — estados aprobados

| Estado | Significado aprobado |
|---|---|
| `NORMAL` | Adquisición normal. |
| `ABANDONED` | Se detectó abandono del propietario anterior. |
| `UNKNOWN` | No se puede determinar la condición de adquisición. |
| `NOT_ACQUIRED` | No existe una adquisición vigente en el contexto del adaptador. |

Estos estados informan la condición de adquisición conocida por el adaptador. No representan estados de transacción, no prueban que una transacción esté recuperada y no sustituyen la inspección del diario.

#### 4.2.5 `get_owner_context()` — campos aprobados

| ID | Campo | Significado aprobado |
|---|---|---|
| FT02-OWN-01 | `process_id` | Identificador del proceso solicitante. |
| FT02-OWN-02 | `process_start_time` | Fecha y hora de inicio del proceso. |
| FT02-OWN-03 | `operation_id` | Identificador de la operación de configuración asociada. |
| FT02-OWN-04 | `agent_id` | Identificador del agente solicitante, cuando corresponda. |
| FT02-OWN-05 | `hostname` | Identificación del equipo donde se ejecuta el proceso. |

Reglas aprobadas:

- `operation_id` admite valor nulo cuando todavía no existe una operación asociada.
- `agent_id` admite valor nulo cuando no corresponde identificar un agente.
- El contexto tiene finalidad de identificación y trazabilidad.
- El contexto no constituye por sí mismo prueba de que el proceso siga activo ni de que una operación esté vigente.

#### 4.2.6 `is_held()` — semántica y restricciones aprobadas

| Resultado | Significado aprobado |
|---|---|
| `true` | El adaptador mantiene una exclusión adquirida en el contexto actual. |
| `false` | El adaptador no mantiene una exclusión adquirida en el contexto actual. |

Restricciones aprobadas para la consulta:

1. No adquiere el mecanismo.
2. No renueva el bloqueo.
3. No libera el bloqueo.
4. No determina si la transacción está recuperada.
5. No garantiza que otros procesos hayan dejado de modificar recursos externos.

#### 4.2.7 Estado consolidado de FT-02

| Componente | Alcance aprobado | Estado |
|---|---|---|
| Cinco operaciones FT02-OP-01..OP-05 | Operaciones y finalidades funcionales | APROBADO COMO BASE DEL CONTRATO |
| Resultados de `acquire(timeout)` | `ACQUIRED`, `ACQUIRED_AFTER_ABANDONMENT`, `TIMEOUT`, `ERROR` | APROBADOS |
| Resultados de `release()` | FT02-REL-01..REL-03 | APROBADOS |
| Estados de `get_acquisition_status()` | `NORMAL`, `ABANDONED`, `UNKNOWN`, `NOT_ACQUIRED` | APROBADOS |
| Campos de `get_owner_context()` | FT02-OWN-01..OWN-05 | APROBADOS |
| Semántica de `is_held()` | `true` / `false` y cinco restricciones | APROBADA |
| Firmas y tipos de retorno | Definición técnica exacta | PENDIENTES |
| Excepciones y errores detallados | Taxonomía y tratamiento técnico | PENDIENTES |
| Reglas de consistencia entre operaciones | Contrato completo de interacción | PENDIENTES |

**Estado de FT-02:** base funcional aprobada. La aprobación no completa las firmas, tipos de datos, excepciones, errores detallados ni reglas de consistencia entre operaciones.

### 4.3 Relación entre FT-01, FT-02 y FT-03

| Nivel | Artefacto | Responsabilidad | No debe confundirse con |
|---|---|---|---|
| Selección | FT-01 | Define criterios y primitivas elegidas por plataforma | Validación real de las primitivas |
| Contrato | FT-02 | Define operaciones y semántica funcional común | Firma técnica definitiva o implementación |
| Consistencia | FT-03 | Define reglas de ciclo de vida, fallos, identificación, trazabilidad y compatibilidad | Evidencia de ejecución satisfactoria |

## 5. Matriz de formalización y trazabilidad

La matriz identifica qué se ha aprobado, qué línea desarrolla cada dimensión y qué documento receptor puede requerir formalización posterior. La asignación no implica que el contenido receptor ya esté incorporado.

| Dominio | Referencia | Formalización registrada | Línea de trabajo | Receptor / dependencia | Estado |
|---|---|---|---|---|---|
| Selección de primitivas | FT-01-DEC-001/002 | Criterio y elección de Mutex nombrado / `flock()` | FT03-CMP | DT-BE-04 | APROBADO DOCUMENTALMENTE; validación pendiente |
| Contrato funcional | FT-02 | Cinco operaciones base, resultados y contexto de propietario | FT03-ACC / FT03-CMP | DT-BE-04 | BASE FUNCIONAL APROBADA DOCUMENTALMENTE; detalles técnicos pendientes |
| Propiedad y liberación | FT03-R01..R03, R19 | Propiedad exclusiva, resultado y liberación idempotente | FT03-ACC / FT03-FAL / FT03-TEST | DT-BE-04 | REGLAS APROBADAS DOCUMENTALMENTE; implementación y verificación técnica pendientes |
| Indeterminación y ámbito | FT03-R04..R12 | Aislamiento, identidad estable, colisiones, persistencia y protección del espacio de nombres | FT03-ACC / FT03-FAL / FT03-CMP | DT-BE-04 | REGLAS Y CRITERIOS APROBADOS DOCUMENTALMENTE; implementación y verificación pendientes |
| Inicialización y adquisición | FT03-R13..R18 | Fallos, timeout, reintentos y cancelación | FT03-ACC / FT03-FAL / FT03-TEST | DT-BE-04 | REGLAS Y CRITERIOS APROBADOS DOCUMENTALMENTE; cualquier ampliación contractual sigue pendiente de decisión |
| Terminación y recuperación | FT03-R20..R26 | Reinicios, recuperación sucesiva, evidencias y correlación | FT03-FAL / FT03-TEST | DT-BE-04 / DT-BE-06 | REGLAS Y MATRICES APROBADAS DOCUMENTALMENTE; transferencia receptora pendiente de análisis |
| Registro y observabilidad | FT03-R27..R32 | Eventos, conservación, fallos, tiempo, duplicados y correlación | FT03-FAL / FT03-ACC / FT03-TEST | DT-BE-06 / DT-BE-07 | REGLAS Y CRITERIOS APROBADOS DOCUMENTALMENTE; políticas receptoras y pruebas pendientes |
| Comunicación y reinicialización | FT03-R33..R34 | Resultado indeterminado y reinicialización segura | FT03-FAL / FT03-TEST | DT-BE-04 / DT-BE-07 | REGLAS Y ESCENARIOS APROBADOS DOCUMENTALMENTE; ejecución pendiente |
| Equivalencia de adaptadores | FT03-R35..R40 | Contrato común, capacidades, rechazo seguro y evidencia | FT03-CMP / FT03-ACC / FT03-TEST | DT-BE-04 / DT-BE-07 | REGLAS Y CRITERIOS APROBADOS DOCUMENTALMENTE; validación multiplataforma pendiente |

## 6. Reglas FT-03 aprobadas documentalmente

Las reglas siguientes están aprobadas exclusivamente en el plano documental. Las formalizaciones asociadas se encuentran desarrolladas y aprobadas documentalmente en FT03-ACC, FT03-FAL, FT03-CMP y FT03-TEST, según las trazabilidades indicadas. Este estado no acredita implementación, integración ejecutable ni verificación técnica.

| ID | Regla | Formalización aprobada documentalmente | Líneas relacionadas |
|---|---|---|---|
| FT03-R01 | Liberación exclusiva por el proceso propietario | Solo el proceso/contexto propietario puede liberar la exclusión que adquirió; otro proceso no puede liberarla en su nombre. | ACC, FAL, TEST |
| FT03-R02 | Liberación y resultado de la operación | La liberación debe ser coherente con el resultado identificable de la operación protegida; no se libera de forma que habilite una publicación incompatible o no resuelta. | ACC, FAL, TEST |
| FT03-R03 | Fallo durante la liberación | Si la liberación informa error, el estado de la exclusión se considera indeterminado; no se presume liberación ni permanencia. | ACC, FAL, TEST |
| FT03-R04 | Exclusión ante estado indeterminado | Ante incertidumbre sobre adquisición, propiedad o liberación, no se permite continuar una publicación como si la exclusión estuviera garantizada. | ACC, FAL, TEST |
| FT03-R05 | Aislamiento por ámbito protegido | La exclusión se aplica al ámbito de recurso que debe serializarse, evitando interferencias entre ámbitos independientes. | ACC, CMP, TEST |
| FT03-R06 | Identificación estable del ámbito | Cada ámbito protegido debe contar con una identidad estable para que procesos independientes soliciten la misma exclusión. | ACC, CMP, TEST |
| FT03-R07 | Independencia respecto del identificador de operación | La identidad del ámbito no depende de `operation_id`; distintas operaciones sobre el mismo ámbito comparten la exclusión correspondiente. | ACC, CMP, TEST |
| FT03-R08 | Consistencia de identificación entre plataformas | Un mismo ámbito lógico debe resolverse a una identidad funcionalmente equivalente en Windows 11 y Ubuntu. | ACC, CMP, TEST |
| FT03-R09 | Colisiones de identificación | Las colisiones de identidad deben detectarse o prevenirse; no pueden provocar que ámbitos distintos compartan exclusión inadvertidamente. | ACC, CMP, TEST |
| FT03-R10 | Persistencia de la identidad del ámbito | La identidad debe mantenerse estable a través de reinicios y nuevas instancias, conforme a la definición del ámbito. | ACC, FAL, CMP, TEST |
| FT03-R11 | Protección del espacio de nombres | El espacio de nombres usado para identificar recursos de exclusión debe estar protegido frente a interferencias o suplantaciones no autorizadas. | FAL, CMP, TEST |
| FT03-R12 | Validación del recurso de exclusión | Antes de operar, debe verificarse que el recurso de exclusión corresponde al ámbito esperado y satisface las condiciones requeridas. | ACC, FAL, CMP, TEST |
| FT03-R13 | Fallo durante la inicialización | Un fallo de inicialización debe impedir que el adaptador se considere operativo o que se inicie una operación protegida sin garantías. | ACC, FAL, CMP, TEST |
| FT03-R14 | Fallo durante la adquisición | Un error de adquisición no puede interpretarse como adquisición exitosa; el resultado debe comunicarse y tratarse de forma segura. | ACC, FAL, TEST |
| FT03-R15 | Tratamiento del timeout | El vencimiento del tiempo de espera produce un resultado identificable de timeout y no habilita la sección crítica. | ACC, FAL, TEST |
| FT03-R16 | Política de reintentos | Los reintentos deben responder a una política explícita, limitada y trazable; no se permiten bucles indefinidos ni reintentos que oculten errores. | ACC, FAL, TEST |
| FT03-R17 | Cancelación durante la espera | La cancelación mientras se espera adquisición debe detener la espera de forma controlada y dejar un resultado distinguible. La incorporación de un resultado específico de cancelación a `acquire(timeout)` requiere formalización y aprobación posterior; no altera los cuatro resultados ya aprobados. | ACC, FAL, TEST |
| FT03-R18 | Cancelación después de adquirir | Una cancelación posterior a la adquisición no puede provocar pérdida inadvertida de propiedad ni liberar recursos ajenos; debe completar el tratamiento seguro de la operación y la exclusión. | ACC, FAL, TEST |
| FT03-R19 | Idempotencia de la liberación | La repetición de una solicitud de liberación debe tratarse de forma segura, distinguiendo liberación ya efectuada de ausencia de adquisición; nunca puede liberar el bloqueo de otro proceso. | ACC, FAL, TEST |
| FT03-R20 | Terminación inesperada del proceso propietario | Un proceso posterior puede solicitar la exclusión; si la plataforma informa abandono, debe inspeccionarse el diario antes de nueva publicación. La ausencia de señal de abandono no prueba finalización correcta. | FAL, CMP, TEST |
| FT03-R21 | Reinicio del Backend durante una operación | Tras reinicio, Backend debe adquirir la exclusión antes de inspeccionar o intervenir, consultar el diario y no presumir que la operación anterior finalizó. | FAL, TEST |
| FT03-R22 | Reinicio del equipo | Tras reinicio del equipo, debe reconstruirse la identidad, inicializarse el adaptador, adquirirse la exclusión e inspeccionarse el diario antes de continuar. | FAL, CMP, TEST |
| FT03-R23 | Reinicio mientras existe una recuperación pendiente | Debe adquirirse la exclusión e inspeccionarse el diario para determinar el estado del procedimiento interrumpido; no se reinicia la recuperación a ciegas. | FAL, TEST |
| FT03-R24 | Recuperaciones sucesivas | Cada intento conserva trazabilidad, verifica el estado persistido y respeta una política explícita de reiteración. | FAL, ACC, TEST |
| FT03-R25 | Integridad de las evidencias de recuperación | Las evidencias deben conservar integridad, origen, temporalidad y vinculación; no se reemplazan ni modifican silenciosamente. | ACC, FAL, TEST |
| FT03-R26 | Correlación entre exclusión y recuperación | Deben correlacionarse adquisición, ámbito, operación, intento de recuperación, proceso y liberación, sin confundir sus identidades. | ACC, FAL, TEST |
| FT03-R27 | Registro de eventos del mecanismo de exclusión | Deben registrarse solicitudes, adquisiciones, abandono, timeout, errores, cancelaciones, liberaciones y fallos de liberación. El registro no sustituye al diario transaccional. | ACC, FAL, TEST |
| FT03-R28 | Protección y conservación de los registros | Los registros deben protegerse contra modificación o eliminación no autorizada. Retención y rotación requieren definición explícita. | FAL, ACC, TEST |
| FT03-R29 | Fallos del sistema de registro | Si falla un registro obligatorio, no se declara trazabilidad completa ni se publica ignorando los controles requeridos. | ACC, FAL, TEST |
| FT03-R30 | Consistencia temporal de los eventos | La secuencia temporal debe ser interpretable; no debe depender exclusivamente de relojes locales cuando no sean confiables. | ACC, CMP, TEST |
| FT03-R31 | Identificación de eventos duplicados | Deben identificarse duplicados sin eliminar eventos legítimos ni alterar el historial. | ACC, FAL, TEST |
| FT03-R32 | Correlación de eventos entre procesos | Los eventos de distintos procesos deben correlacionarse sin confundir identidades ni transferir propiedad de la exclusión. | ACC, FAL, TEST |
| FT03-R33 | Fallo de comunicación entre componentes | Si falla la comunicación Backend-adaptador, el resultado es indeterminado; el envío de una solicitud no prueba adquisición ni liberación. | FAL, TEST |
| FT03-R34 | Reinicialización del adaptador | La reinicialización no debe liberar inadvertidamente la exclusión ni perder estado; si no puede determinarse, se aplica tratamiento indeterminado. | FAL, CMP, TEST |
| FT03-R35 | Compatibilidad funcional entre adaptadores | Los adaptadores deben cumplir el mismo contrato funcional; las diferencias de plataforma quedan encapsuladas. | CMP, ACC, TEST |
| FT03-R36 | Fallo de compatibilidad funcional | Si un adaptador no cumple el contrato en una plataforma, debe informar incompatibilidad; no puede simular cumplimiento ni degradar silenciosamente. | CMP, FAL, TEST |
| FT03-R37 | Validación de capacidades al inicializar | Las capacidades obligatorias deben verificarse durante la inicialización; si no están disponibles o no son verificables, el adaptador no queda operativo. | CMP, ACC, TEST |
| FT03-R38 | Evidencia de validación de capacidades | Debe producirse evidencia reproducible de las capacidades verificadas, plataforma, versión del adaptador y contexto de inicialización. | CMP, ACC, TEST |
| FT03-R39 | Rechazo seguro ante condiciones no verificadas | Si no puede verificarse una condición necesaria, se rechaza la operación y se comunica el motivo; la ausencia de errores no demuestra funcionamiento. | ACC, FAL, CMP, TEST |
| FT03-R40 | Evidencia de rechazo seguro | El rechazo seguro debe registrarse con ámbito, operación, condición y evidencia disponible, diferenciándolo de timeout, error y cancelación. | ACC, FAL, TEST |

## 7. Decisiones técnicas que todavía requieren tratamiento

Esta sección reúne cuestiones abiertas o que requieren una formalización más precisa. No revoca las decisiones aprobadas ni autoriza a resolverlas por inferencia.

| ID | Tema | Situación conocida | Tratamiento requerido | Línea / receptor | Estado |
|---|---|---|---|---|---|
| PEND-FT03-01 | Firmas y tipos de FT-02 | Las cinco operaciones y su semántica base están aprobadas; las firmas exactas, tipos, excepciones y errores detallados no. | Definir contrato técnico completo sin alterar la semántica aprobada. | FT03-ACC / FT03-CMP; DT-BE-04 | PENDIENTE |
| PEND-FT03-02 | Resultado de cancelación de `acquire(timeout)` | FT03-R17 requiere distinguir cancelación durante la espera; los cuatro resultados de `acquire` aprobados se conservan. | Proponer resultado/representación y someter cualquier ampliación a aprobación expresa. | FT03-ACC / FT03-TEST | PENDIENTE DE DECISIÓN |
| PEND-FT03-03 | Identidad del ámbito y nombres de recurso | Se aprobaron identidad estable, independencia de `operation_id`, consistencia entre plataformas y tratamiento de colisiones; falta formalizar el esquema concreto. | Definir derivación, normalización, namespace y persistencia, preservando separación de ámbitos. | FT03-CMP / FT03-ACC | PENDIENTE |
| PEND-FT03-04 | Seguridad del espacio de nombres | La protección del espacio de nombres está aprobada como requisito, no como mecanismo implementado. | Precisar permisos, creación, validación y protección por plataforma. | FT03-CMP / FT03-FAL | PENDIENTE |
| PEND-FT03-05 | Contexto del propietario | Los campos de identificación están aprobados; no se ha definido el contrato técnico completo ni se debe inferir actividad del proceso a partir de esos datos. | Formalizar tipos, obtención, consistencia y tratamiento de datos no disponibles. | FT03-ACC / FT03-CMP | PENDIENTE |
| PEND-FT03-06 | Timeout, reintentos y cancelación | Las reglas están aprobadas, pero faltan parámetros, unidades, límites y política concreta. | Definir política explícita, resultados y evidencia verificable. | FT03-ACC / FT03-FAL / FT03-TEST | PENDIENTE |
| PEND-FT03-07 | Abandono y recuperación | Windows puede informar `WAIT_ABANDONED`; `flock()` no ofrece señal equivalente. La liberación no recupera la transacción. | Formalizar tratamiento común sin fingir equivalencia de señales; integrar inspección del diario y recuperación. | FT03-FAL / FT03-CMP / DT-BE-06 | PENDIENTE |
| PEND-FT03-08 | Fallos durante adquisición/liberación y resultado indeterminado | Las 20 familias FAL-01..FAL-20 y sus respuestas seguras fueron formalizadas y aprobadas documentalmente en FT-03 v0.4. | Mantener trazabilidad; completar la formalización receptora que corresponda y diseñar/ejecutar verificaciones con evidencia. | FT03-FAL; DT-BE-04 / DT-BE-06 / DT-BE-07 según responsabilidad | RESUELTO EN DISEÑO DOCUMENTAL — VALIDACIÓN Y EJECUCIÓN PENDIENTES |
| PEND-FT03-09 | Registro, retención y rotación | Se aprobaron eventos y protección; retención y rotación se dejaron expresamente para definición. | Determinar política y responsabilidades receptoras sin confundir registro con diario. | FT03-FAL / DT-BE-06 | PENDIENTE |
| PEND-FT03-10 | Consistencia temporal y duplicados | Se aprobaron los requisitos; faltan mecanismos concretos y criterios verificables. | Definir estrategia de secuencia temporal, correlación e idempotencia de eventos. | FT03-ACC / FT03-TEST | PENDIENTE |
| PEND-FT03-11 | Capacidades y evidencia por plataforma | Se aprobó verificar capacidades al inicializar y rechazar condiciones no verificadas. | Determinar capacidades obligatorias y formato de evidencia por adaptador. | FT03-CMP / FT03-ACC / FT03-TEST | PENDIENTE |
| PEND-FT03-12 | Validación Windows 11 / Ubuntu | La selección de primitivas está aprobada documentalmente; no se han acreditado pruebas en ambas plataformas. | Diseñar y ejecutar pruebas separadas, conservar evidencias y registrar limitaciones. | FT03-CMP / FT03-TEST | NO EJECUTADO |
| PEND-FT03-13 | Criterios de aceptación | Los 40 criterios ACC-01..ACC-40 fueron formalizados y aprobados documentalmente en FT-03 v0.4. | Mantener trazabilidad y ejecutar verificaciones con evidencia cuando corresponda. | FT03-ACC | RESUELTO EN DISEÑO DOCUMENTAL — EJECUCIÓN PENDIENTE |
| PEND-FT03-14 | Escenarios y evidencias | No se ha completado el catálogo de pruebas FT-03. | Definir escenarios, precondiciones, pasos, resultados esperados y evidencias, sin declarar ejecución. | FT03-TEST / DT-BE-07 | PENDIENTE |

## 8. Formalizaciones completadas

Las cuatro líneas de trabajo aprobadas en modalidad paralela se encuentran formalizadas documentalmente en esta versión. La numeración A–D identifica frentes de trabajo y no representa precedencia secuencial.

| Línea | Identificador | Alcance formalizado | Cobertura | Estado documental | Estado técnico |
|---|---|---|---:|---|---|
| A | **FT03-ACC** | Criterios de aceptación funcional trazados a FT03-R01..R40 y FT-02 | 40 criterios | APROBADA DOCUMENTALMENTE | NO EJECUTADOS / SIN VALIDACIÓN TÉCNICA ACREDITADA |
| B | **FT03-FAL** | Familias de fallos, consecuencias, respuestas seguras y límites de recuperación | 20 familias | APROBADA DOCUMENTALMENTE | SIN VALIDACIÓN TÉCNICA ACREDITADA |
| C | **FT03-CMP** | Comparación de adaptadores Windows 11 / Ubuntu, diferencias semánticas y evidencias requeridas | 14 criterios | APROBADA DOCUMENTALMENTE | NO VALIDADA TÉCNICAMENTE |
| D | **FT03-TEST** | Escenarios, precondiciones, procedimientos, resultados y evidencias | 28 escenarios | APROBADA DOCUMENTALMENTE | TEST-01..TEST-28 NO EJECUTADOS |

### 8.1 FT03-ACC — Criterios de aceptación funcional

La matriz contiene 40 criterios aprobados documentalmente. Sus evidencias son requisitos para futuras verificaciones y no evidencias ya obtenidas.

### 8.2 FT03-FAL — Matriz de fallos, consecuencias y recuperación

La matriz contiene 20 familias aprobadas documentalmente. No selecciona un algoritmo de recuperación ni reemplaza las formalizaciones receptoras que correspondan.

### 8.3 FT03-CMP — Compatibilidad Windows 11 / Ubuntu

La matriz contiene 14 criterios aprobados documentalmente. Describe el diseño adoptado y las diferencias semánticas; no acredita compatibilidad efectiva.

### 8.4 FT03-TEST — Escenarios de prueba y evidencias

El catálogo contiene 28 escenarios aprobados documentalmente. Todos permanecen NO EJECUTADOS. Definir y aprobar un escenario no equivale a ejecutarlo.

## 9. Modalidad de ejecución paralela

Las cuatro líneas se desarrollan en paralelo. La numeración A–D identifica cada frente y no representa un orden secuencial.

| Línea | Identificador | Modalidad | Puede avanzar con | Coordinación requerida |
|---|---|---|---|---|
| A | FT03-ACC | Paralela | FT03-R01..R40 y contrato FT-02 | Comunicar criterios que requieran precisión adicional o ampliación de contrato |
| B | FT03-FAL | Paralela | FT03-R01..R40, DT-BE-04 v0.2 y límites de recuperación conocidos | No inventar algoritmo de recuperación; elevar dependencias a DT-BE-06 |
| C | FT03-CMP | Paralela | FT-01-DEC-002, FT-02 y reglas aplicables | Separar decisión de diseño, semántica documentada de plataforma y evidencia empírica |
| D | FT03-TEST | Paralela | Reglas aprobadas y matrices en desarrollo como referencias coordinadas | Puede definir escenarios preliminares; marcar dependencias aún no resueltas sin bloquear su elaboración |

### 9.1 Reglas de coordinación

1. Ninguna línea modifica FT03-R01..R40 ni las decisiones FT-01/FT-02 aprobadas.
2. Cada línea conserva identificadores propios, trazabilidad, estado y evidencia esperada.
3. Si se detecta una contradicción, insuficiencia o dependencia, se registra como hallazgo; no se corrige unilateralmente.
4. Las decisiones que afecten a más de una línea se revisan conjuntamente y requieren aprobación expresa.
5. FT03-TEST puede preparar escenarios usando resultados esperados provisionales claramente identificados, sin esperar el cierre total de ACC, FAL o CMP.
6. La auditoría cruzada y la consolidación son posteriores al desarrollo paralelo; no son requisitos para iniciar cada línea.

## 10. Reglas de control y estados

### 10.1 Estados documentales

| Estado | Significado | Uso permitido |
|---|---|---|
| APROBADO DOCUMENTALMENTE | Contenido revisado y aprobado en el plano documental | Puede utilizarse como línea base dentro de su alcance |
| PROPUESTO PARA REVISIÓN | Contenido elaborado pero aún no aprobado | No tratar como decisión vigente |
| PENDIENTE DE DECISIÓN | Requiere una elección o aprobación expresa | No completar por inferencia |
| PENDIENTE DE FORMALIZACIÓN | Existe una regla o decisión general, pero falta especificación receptora | Mantener la limitación explícita |
| PENDIENTE DE IMPLEMENTACIÓN | Diseño aprobado sin implementación acreditada | No afirmar disponibilidad funcional |
| PENDIENTE DE VALIDACIÓN TÉCNICA | Implementación o diseño aún no verificado en el entorno objetivo | No declarar compatibilidad validada |
| NO EJECUTADO | No existe evidencia de ejecución de la prueba | No inferir resultado |
| BLOQUEADO | No puede avanzarse por dependencia o condición faltante | Registrar causa y dependencia |

### 10.2 Reglas de preservación

1. FT03-R01..R40 no se modifican ni reinterpretan al desarrollar las cuatro líneas.
2. Toda propuesta que amplíe o altere FT-02 o FT-03 requiere identificación propia y aprobación expresa.
3. Los resultados de cada línea deben conservar trazabilidad hacia las reglas fuente.
4. Las diferencias entre Windows 11 y Ubuntu se documentan; no se ocultan bajo una equivalencia nominal.
5. La liberación de la exclusión no se confunde con recuperación transaccional.
6. La ausencia de señal de abandono no prueba que una operación haya finalizado correctamente.
7. Ningún criterio o escenario se marca como ejecutado sin evidencia verificable.
8. Los documentos aprobados DT-BE-04 v0.2 y DT-BE v3.4 permanecen inalterados durante este trabajo.

## 11. Control de versiones

| Versión | Fecha | Descripción | Estado |
|---|---|---|---|
| 0.1 | 29/11/2026 | Primera consolidación documental de FT-01, FT-02, FT03-R01..R40, matriz de trazabilidad, decisiones por tratar y organización FT03-ACC/FAL/CMP/TEST. | DOCUMENTO DE TRABAJO — ANTECEDENTE |
| 0.2 | 29/11/2026 | Corrección de la modalidad de trabajo a ejecución paralela e incorporación de matrices iniciales coordinadas FT03-ACC, FT03-FAL, FT03-CMP y FT03-TEST. | DOCUMENTO DE TRABAJO — PROPUESTAS PARA REVISIÓN |
| 0.3 | 29/11/2026 | Registro de aprobación documental expresa de ACC-01 a ACC-40; actualización del estado de FT03-ACC. | FT03-ACC APROBADA DOCUMENTALMENTE |
| 0.4 | 29/11/2026 | Registro de aprobación documental expresa de FAL-01 a FAL-20; incorporación de las formalizaciones aprobadas, actualización de PEND-FT03-08 y sincronización de estados. FT03-CMP y FT03-TEST continúan en desarrollo. | FT03-ACC Y FT03-FAL APROBADAS DOCUMENTALMENTE |
| 0.5 | 29/11/2026 | Registro de aprobación documental de CMP-01..CMP-14 y TEST-01; actualización de estados, incorporación de la formalización detallada de TEST-01 y conservación de TEST-02..TEST-28 como pendientes de revisión. | FT03-ACC, FT03-FAL Y FT03-CMP APROBADAS; TEST-01 APROBADO DOCUMENTALMENTE |
| 0.6 | 29/11/2026 | Recuperación e incorporación detallada de la evaluación completa de FT-01 (alternativas A/B/C, comparación, recomendación, condiciones y registro de decisión) y de la base aprobada de FT-02 (IDs de operaciones, resultados, estados, campos, restricciones y estado consolidado), a partir del historial fuente. Sin modificar las decisiones aprobadas ni las matrices FT03-ACC/FAL/CMP/TEST. | ACTUALIZACIÓN DOCUMENTAL — ANTECEDENTE |
| 0.7 | 29/11/2026 | Incorporación de las formalizaciones detalladas y registro de aprobación documental de FT03-TEST-02..TEST-25. TEST-01..TEST-25 permanecen NO EJECUTADOS; TEST-26..TEST-28 continúan pendientes de revisión. | ACTUALIZACIÓN DOCUMENTAL — TEST-01..TEST-25 APROBADOS DOCUMENTALMENTE |
| 0.8 | 29/11/2026 | Incorporación de las formalizaciones detalladas y registro de aprobación documental de TEST-26, TEST-27 y TEST-28; cierre de la revisión documental de los 28 escenarios FT03-TEST. Todos permanecen NO EJECUTADOS. | FT03-ACC, FT03-FAL, FT03-CMP Y FT03-TEST APROBADAS DOCUMENTALMENTE — NO EJECUTADAS |
| 0.9 | 30/11/2026 | Corrección editorial y de trazabilidad posterior a auditoría integral de v0.8: actualización de estados y descripciones desactualizadas, corrección de numeración, separación entre aprobación documental y ejecución/validación, normalización de registros y explicitación de límites y receptores. Sin alterar decisiones, reglas ni aprobaciones. | ACTUALIZACIÓN DOCUMENTAL — AUDITORÍA EDITORIAL Y DE TRAZABILIDAD INCORPORADA |
| 1.0 | 30/11/2026 | Incorporación de segunda revisión de consistencia y correcciones AUD-FT03-010..016. Aprobación integral expresa del documento otorgada por el usuario el 30/11/2026; no modifica los estados técnicos de implementación, validación ni ejecución. | APROBADO INTEGRALMENTE POR EL USUARIO — 30/11/2026 |


### 11.7 Versión 0.7 — 29/11/2026

- Se incorporan las formalizaciones detalladas y las aprobaciones documentales de FT03-TEST-02..TEST-25.
- TEST-01..TEST-25 permanecen NO EJECUTADOS. TEST-26..TEST-28 continúan pendientes de revisión y aprobación.
- Se preservan sin modificación las decisiones FT-01/FT-02, matrices FT03-ACC, FT03-FAL y FT03-CMP, y la línea base DT-BE-04 v0.2.
- No se acredita implementación, integración ejecutable, despliegue, validación técnica ni ejecución de pruebas.

### 11.8 Versión 0.8 — 29/11/2026

- Se incorporan las formalizaciones detalladas de FT03-TEST-26 — Capacidad obligatoria no disponible; TEST-27 — Evidencia reproducible de capacidades; y TEST-28 — Rechazo seguro por condición no verificable.
- Se registra la aprobación documental expresa de TEST-26, TEST-27 y TEST-28. Con ello, TEST-01..TEST-28 quedan aprobados documentalmente.
- Los 28 escenarios permanecen NO EJECUTADOS. La aprobación del catálogo no acredita ejecución, conformidad funcional ni validación técnica en Windows 11 o Ubuntu.
- Se preservan sin modificación FT-01, FT-02, FT03-R01..R40, FT03-ACC, FT03-FAL, FT03-CMP y la línea base DT-BE-04 v0.2.
- No se acredita implementación, integración ejecutable, despliegue ni compatibilidad técnica efectiva.

### 11.9 Versión 0.9 — 30/11/2026

- Corrige descripciones desactualizadas en alcance, trazabilidad y organización de las líneas de trabajo.
- Corrige numeración jerárquica en las secciones FT03-ACC y FT03-FAL.
- Actualiza el registro de aprobación de FT03-ACC para reflejar que las cuatro matrices están aprobadas documentalmente.
- Distingue aprobación documental, ejecución de escenarios, implementación y validación técnica.
- Normaliza la matriz de escenarios para mostrar por separado aprobación documental y estado de ejecución.
- Incorpora el resultado de auditoría integral de v0.8 y explicita los límites de la revisión.
- Actualiza la relación con documentos receptores como asignación para análisis y transferencia controlada, sin modificar esos documentos.
- No altera FT-01, FT-02, FT03-R01..R40, el contenido sustantivo de ACC-01..40, FAL-01..20, CMP-01..14 ni las formalizaciones aprobadas TEST-01..28.
- No acredita implementación, integración ejecutable, despliegue, validación técnica ni ejecución de pruebas.


### 11.10 Versión 1.0 — 30/11/2026

- Incorpora la segunda revisión de consistencia de FT-03 v0.9 y registra AUD-FT03-010..016.
- Normaliza la terminología de aprobación documental en §5, §6, §13 y §17.
- Aclara que las formalizaciones de FT03-R01..R40 y las matrices ACC/FAL/CMP/TEST se encuentran aprobadas documentalmente, sin que ello acredite implementación o validación técnica.
- Corrige el encabezado de la columna de criterios ACC para reflejar su aprobación documental.
- Explicita la limitación de trazabilidad individual ACC: no se reconstruyen relaciones no acreditadas por la documentación fuente.
- Mantiene sin cambios FT-01, FT-02, FT03-R01..R40, ACC-01..ACC-40, FAL-01..FAL-20, CMP-01..CMP-14 y TEST-01..TEST-28.
- Mantiene TEST-01..TEST-28 como NO EJECUTADOS y CMP-01..CMP-14 como NO VALIDADOS TÉCNICAMENTE.
- No acredita implementación, integración ejecutable, despliegue ni validación técnica.
- Estado de esta versión al cierre de v1.0: DOCUMENTO ACTUALIZADO — PENDIENTE DE APROBACIÓN INTEGRAL EXPRESA. Posteriormente, el usuario otorgó aprobación integral expresa el 30/11/2026.

## 12. Resultado de auditoría integral de FT-03 v0.8

### 12.1 Alcance de la auditoría

La auditoría revisó la consistencia editorial, los estados documentales, la trazabilidad visible entre reglas y matrices, la organización de las secciones y la relación declarada con los documentos receptores. La revisión no constituye auditoría de implementación, inspección de código, ejecución de pruebas ni validación técnica de Windows 11 o Ubuntu.

### 12.2 Hallazgos y tratamiento en v0.9

| ID | Hallazgo identificado en v0.8 | Tratamiento incorporado en v0.9 | Estado |
|---|---|---|---|
| AUD-FT03-001 | Numeración jerárquica inconsistente en subsecciones de FT03-ACC y FT03-FAL. | Normalización de numeración: §13.1..13.3 para ACC; §14.1..14.3 para FAL; §15.1..15.2 para CMP. | CORREGIDO |
| AUD-FT03-002 | §8 describía las cuatro líneas como trabajo futuro. | Reemplazado por §8 «Formalizaciones completadas», con cobertura y estados diferenciados. | CORREGIDO |
| AUD-FT03-003 | §6 describía criterios, fallos, comparativa y pruebas como desarrollos futuros. | Actualizado para referir a las cuatro matrices ya aprobadas documentalmente. | CORREGIDO |
| AUD-FT03-004 | §5 contenía estados como «criterios detallados pendientes» o «escenarios pendientes» pese a existir formalizaciones aprobadas. | Diferenciados estado de formalización, transferencia receptora y validación técnica. | CORREGIDO |
| AUD-FT03-005 | §12 contenía una lista de revisión futura, no un resultado de auditoría. | Sustituido por este registro de alcance, hallazgos, tratamiento y limitaciones. | CORREGIDO |
| AUD-FT03-006 | §17 mezclaba cierre documental con implementación, ejecución y validación. | Reorganizado en dimensiones independientes de aprobación, ejecución e implementación/validación. | CORREGIDO |
| AUD-FT03-007 | Registro de aprobación de ACC contenía estados antiguos de CMP y TEST. | Actualizado para reflejar aprobación de las cuatro matrices. | CORREGIDO |
| AUD-FT03-008 | Algunas formalizaciones individuales de ACC no están reproducidas íntegramente con todos los campos en el documento. | Se preserva la limitación; no se reconstruye contenido ausente ni se atribuye aprobación a texto no reproducido. | LIMITACIÓN CONSERVADA |
| AUD-FT03-009 | Matriz TEST no separaba homogéneamente aprobación y ejecución. | La tabla de escenarios presenta columnas separadas para aprobación documental y estado de ejecución. | CORREGIDO |
| AUD-FT03-010 | En §13, la columna «Criterio de aceptación propuesto» no reflejaba que ACC-01..ACC-40 ya estaban aprobados documentalmente. | Se reemplaza por «Criterio de aceptación aprobado documentalmente». | CORREGIDO EN v1.0 |
| AUD-FT03-011 | En §5 coexistían expresiones abreviadas («REGLAS APROBADAS») con estados documentales explícitos. | Se normaliza la terminología para distinguir aprobación documental de implementación y verificación técnica. | CORREGIDO EN v1.0 |
| AUD-FT03-012 | La fila de propiedad y liberación de §5 no explicitaba el carácter documental de la aprobación ni el estado técnico pendiente. | Se consigna «REGLAS APROBADAS DOCUMENTALMENTE; implementación y verificación técnica pendientes». | CORREGIDO EN v1.0 |
| AUD-FT03-013 | El encabezado «Formalización aprobada» de §6 podía interpretarse como aprobación técnica o implementación. | Se aclara que la aprobación de la formalización es exclusivamente documental, tanto en el texto introductorio como en el encabezado de columna. | CORREGIDO EN v1.0 |
| AUD-FT03-014 | La matriz de §5 presentaba trazabilidad resumida y no explicitaba en cada fila todos los IDs ACC individuales. | Se mantiene la trazabilidad por rangos de reglas y líneas relacionadas; no se agregan asociaciones individuales que no estén respaldadas por el contenido aprobado. La limitación queda explicitada. | LIMITACIÓN DOCUMENTAL EXPLICITADA EN v1.0 |
| AUD-FT03-015 | En §17, el valor «APROBADA» podía confundirse con aprobación integral del documento FT-03 v0.9. | Se sustituye por «APROBADA DOCUMENTALMENTE» para cada matriz. | CORREGIDO EN v1.0 |
| AUD-FT03-016 | El control de versiones no registraba la segunda revisión de consistencia. | Se incorpora la versión 1.0 con el detalle de las correcciones y el resultado de la segunda revisión. | CORREGIDO EN v1.0 |

### 12.3 Dictamen

FT-03 v0.8 fue objeto de una primera auditoría cuyos hallazgos se incorporaron en v0.9. La segunda revisión de consistencia de v0.9 identificó observaciones editoriales y de trazabilidad/representación de estados, sin hallar contradicciones sustantivas que invaliden las aprobaciones existentes. Los tratamientos AUD-FT03-010..016 se incorporan en v1.0. En AUD-FT03-014 se explicita una limitación: la matriz mantiene trazabilidad por rangos de reglas y líneas relacionadas; no se inventan asociaciones individuales ACC que no estén documentadas.

**Dictamen de la segunda revisión (30/11/2026):** CORRECCIONES EDITORIALES Y DE ESTADOS INCORPORADAS EN FT-03 v1.0. En el momento de cerrar esa revisión, la aprobación integral del documento estaba pendiente. Posteriormente, el usuario aprobó integralmente FT-03 v1.0 el 30/11/2026. La validación técnica permanece pendiente.

### 12.4 Segunda revisión de consistencia — 30/11/2026

La segunda revisión verificó la coherencia de los estados en §5, §6, §13 y §17, la correspondencia entre los rótulos de las matrices y las aprobaciones documentales registradas, y la actualización del control de versiones. Se incorporaron las correcciones AUD-FT03-010..016 sin modificar decisiones, reglas ni contenidos sustantivos previamente aprobados.

La trazabilidad de §5 continúa siendo una matriz de síntesis por rangos de reglas y líneas relacionadas. No se reconstruyen relaciones individuales ACC no reproducidas o no acreditadas en la fuente. Esta limitación se conserva expresamente.

**Resultado de la revisión:** SEGUNDA REVISIÓN DOCUMENTAL INCORPORADA. Sin cambios sustantivos en FT-01, FT-02, FT03-R01..R40 ni en las cuatro matrices aprobadas. El estado pendiente consignado al cierre de la revisión fue posteriormente sustituido por la aprobación integral expresa del usuario, registrada el 30/11/2026.

### 12.5 Limitaciones de auditoría

1. La auditoría no reconstruye formalizaciones individuales que no estén reproducidas íntegramente en el artefacto disponible.
2. La auditoría no verifica código, binarios, configuración ejecutable ni comportamiento real de los adaptadores.
3. La auditoría no ejecuta TEST-01..TEST-28.
4. La auditoría no certifica compatibilidad con Windows 11 o Ubuntu.
5. La auditoría no resuelve parámetros técnicos pendientes ni asignaciones receptoras por inferencia.

## 13. FT03-ACC — Matriz de criterios de aceptación funcional

**Estado:** APROBADA DOCUMENTALMENTE. Los 40 criterios ACC-01 a ACC-40 fueron aprobados expresamente por el usuario el 29/11/2026. La aprobación corresponde al contenido funcional en el plano documental. No significa que los criterios hayan sido ejecutados ni que exista evidencia técnica de conformidad. Las evidencias indicadas son evidencias requeridas para futuras verificaciones, no evidencias ya obtenidas. El estado de aprobación documental no es un estado de ejecución.

| ID | Regla fuente | Criterio de aceptación aprobado documentalmente | Evidencia esperada | Estado documental |
|---|---|---|---|---|
| ACC-01 | FT03-R01 | La liberación solicitada por un contexto no propietario es rechazada y no altera la exclusión mantenida por el propietario. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-02 | FT03-R02 | La exclusión no se libera para habilitar una publicación incompatible o cuyo resultado permanezca sin resolver. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-03 | FT03-R03 | Ante error de liberación, el adaptador informa ERROR/indeterminado y no afirma liberación ni permanencia. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-04 | FT03-R04 | Si adquisición, propiedad o liberación no pueden determinarse, la operación protegida no entra ni continúa en publicación. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-05 | FT03-R05 | Dos ámbitos independientes no se bloquean entre sí; operaciones del mismo ámbito compiten por la misma exclusión. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-06 | FT03-R06 | Procesos independientes que representan el mismo ámbito obtienen la misma identidad funcional de exclusión. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-07 | FT03-R07 | Cambiar operation_id no crea una exclusión distinta para el mismo ámbito protegido. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-08 | FT03-R08 | La misma definición de ámbito produce identidad funcional equivalente en Windows 11 y Ubuntu. | Resultado por plataforma, versión/configuración del adaptador, registro y artefactos reproducibles. | APROBADO DOCUMENTALMENTE |
| ACC-09 | FT03-R09 | Dos ámbitos distintos no comparten exclusión por colisión no detectada; colisión detectada produce rechazo/diagnóstico. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-10 | FT03-R10 | Tras reinicio o nueva instancia, el ámbito se resuelve con la misma identidad estable definida. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-11 | FT03-R11 | Un actor no autorizado no puede alterar/suplantar el recurso de identificación sin que la validación lo detecte o rechace. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-12 | FT03-R12 | Antes de adquirir/usar, se verifica que el recurso corresponde al ámbito y satisface condiciones obligatorias. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-13 | FT03-R13 | Si falla inicialización, adaptador queda no operativo y no acepta operaciones protegidas. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-14 | FT03-R14 | ERROR de adquisición nunca se interpreta como ACQUIRED ni habilita sección crítica. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-15 | FT03-R15 | Al vencer timeout se devuelve TIMEOUT y no se habilita sección crítica. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-16 | FT03-R16 | Los reintentos respetan política explícita, límite y trazabilidad; no hay bucle indefinido ni ocultamiento del error. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-17 | FT03-R17 | La cancelación detiene espera de forma controlada y se distingue de TIMEOUT/ERROR; ampliación de resultado queda pendiente de aprobación. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-18 | FT03-R18 | La cancelación no transfiere ni pierde inadvertidamente propiedad y ejecuta tratamiento seguro antes de liberar. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-19 | FT03-R19 | Repetir liberación distingue ya liberado de nunca adquirido y nunca libera recurso ajeno. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-20 | FT03-R20 | Tras terminación, siguiente adquisición respeta señal disponible; si hay abandono informado inspecciona diario antes de publicar. | Resultado por plataforma, versión/configuración del adaptador, registro y artefactos reproducibles. | APROBADO DOCUMENTALMENTE |
| ACC-21 | FT03-R21 | Backend reiniciado adquiere exclusión antes de inspeccionar/intervenir y consulta diario sin presumir finalización. | Diario/estado antes y después, IDs correlacionados y evidencias preservadas. | APROBADO DOCUMENTALMENTE |
| ACC-22 | FT03-R22 | Tras reinicio se reconstruye identidad, inicializa adaptador, adquiere exclusión e inspecciona diario antes de continuar. | Resultado por plataforma, versión/configuración del adaptador, registro y artefactos reproducibles. | APROBADO DOCUMENTALMENTE |
| ACC-23 | FT03-R23 | La recuperación interrumpida se inspecciona y determina antes de reanudar; no se reinicia a ciegas. | Diario/estado antes y después, IDs correlacionados y evidencias preservadas. | APROBADO DOCUMENTALMENTE |
| ACC-24 | FT03-R24 | Cada intento queda correlacionado y verifica estado persistido conforme a política explícita. | Diario/estado antes y después, IDs correlacionados y evidencias preservadas. | APROBADO DOCUMENTALMENTE |
| ACC-25 | FT03-R25 | Evidencias conservan origen, integridad, temporalidad y vínculo; no se reemplazan silenciosamente. | Diario/estado antes y después, IDs correlacionados y evidencias preservadas. | APROBADO DOCUMENTALMENTE |
| ACC-26 | FT03-R26 | Se puede relacionar ámbito, adquisición, operación, proceso, intento de recuperación y liberación sin confundir IDs. | Diario/estado antes y después, IDs correlacionados y evidencias preservadas. | APROBADO DOCUMENTALMENTE |
| ACC-27 | FT03-R27 | Se registran los eventos obligatorios definidos y se distingue registro operativo del diario transaccional. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-28 | FT03-R28 | Los registros están protegidos frente a modificación/eliminación no autorizada; retención/rotación se rigen por política explícita pendiente. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-29 | FT03-R29 | Si falla registro obligatorio, no se declara trazabilidad completa ni se publica ignorando controles requeridos. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-30 | FT03-R30 | La secuencia de eventos puede reconstruirse sin depender exclusivamente de reloj local no confiable. | Resultado por plataforma, versión/configuración del adaptador, registro y artefactos reproducibles. | APROBADO DOCUMENTALMENTE |
| ACC-31 | FT03-R31 | Duplicados se identifican sin borrar eventos legítimos ni alterar historia. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-32 | FT03-R32 | Eventos de procesos distintos se correlacionan sin confundir identidades ni transferir propiedad. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-33 | FT03-R33 | Fallo Backend-adaptador deja resultado indeterminado; solicitud enviada no se toma como adquisición/liberación confirmada. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-34 | FT03-R34 | Reinicializar no libera inadvertidamente ni pierde estado; si estado no determinable, se aplica indeterminación. | Resultado por plataforma, versión/configuración del adaptador, registro y artefactos reproducibles. | APROBADO DOCUMENTALMENTE |
| ACC-35 | FT03-R35 | Cada adaptador satisface el mismo contrato funcional aprobado; diferencias quedan encapsuladas. | Resultado por plataforma, versión/configuración del adaptador, registro y artefactos reproducibles. | APROBADO DOCUMENTALMENTE |
| ACC-36 | FT03-R36 | Si adaptador no cumple contrato en plataforma, informa incompatibilidad y no simula ni degrada cumplimiento. | Resultado por plataforma, versión/configuración del adaptador, registro y artefactos reproducibles. | APROBADO DOCUMENTALMENTE |
| ACC-37 | FT03-R37 | Capacidades obligatorias se verifican en inicialización; ausencia/no verificabilidad deja adaptador no operativo. | Resultado por plataforma, versión/configuración del adaptador, registro y artefactos reproducibles. | APROBADO DOCUMENTALMENTE |
| ACC-38 | FT03-R38 | Se conserva evidencia reproducible con plataforma, versión de adaptador y contexto de inicialización. | Resultado por plataforma, versión/configuración del adaptador, registro y artefactos reproducibles. | APROBADO DOCUMENTALMENTE |
| ACC-39 | FT03-R39 | Condición necesaria no verificable produce rechazo comunicado, no continuidad por ausencia de error. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |
| ACC-40 | FT03-R40 | Rechazo registra ámbito, operación, condición y evidencia disponible, diferenciado de timeout/error/cancelación. | Resultado estructurado, registro correlacionado y estado del adaptador; prueba negativa/positiva según corresponda. | APROBADO DOCUMENTALMENTE |

### 13.1 Cobertura y límites de FT03-ACC

- La matriz cubre individualmente FT03-R01..R40; no introduce reglas nuevas.
- Los parámetros concretos de timeout, reintentos, retención, rotación y formatos de evidencia permanecen pendientes donde corresponda.
- FT03-R17 no autoriza agregar por inferencia un quinto resultado a `acquire(timeout)`; cualquier ampliación requiere decisión identificada y aprobación.
- Un criterio puede estar documentalmente aprobado y continuar NO EJECUTADO; ambos estados deben mantenerse separados.

### 13.2 Registro de aprobación documental

| Elemento | Registro |
|---|---|
| Alcance aprobado | ACC-01 a ACC-40, íntegramente como línea FT03-ACC |
| Fecha | 29/11/2026 |
| Autoridad de aprobación | Usuario / responsable del proyecto |
| Estado | APROBADO DOCUMENTALMENTE |
| Ejecución técnica | NO EJECUTADA / NO ACREDITADA |
| Evidencias de prueba | Pendientes de obtención |
| Efecto sobre otras líneas | Se conserva la aprobación documental de FT03-FAL, FT03-CMP y FT03-TEST; no se modifica su contenido ni sus estados técnicos |

La aprobación comprende los cuarenta criterios de aceptación funcional y sus formulaciones revisadas durante el intercambio de trabajo. No amplía ni modifica FT-02, FT03-R01..R40, ni las decisiones pendientes identificadas en este documento. En particular, la aprobación de ACC-17 no aprueba la incorporación de un resultado `CANCELLED` a `acquire(timeout)`; esa cuestión contractual permanece pendiente de decisión expresa.

### 13.3 Trazabilidad de las formalizaciones individuales recuperadas

El registro conversacional incorporado como antecedente contiene el desarrollo completo de los criterios ACC-03, ACC-04, ACC-07, ACC-08, ACC-17, ACC-28, ACC-29, ACC-35, ACC-36 y ACC-40, además de las confirmaciones de aprobación de otros criterios. La matriz principal conserva los cuarenta criterios y su trazabilidad. Cuando el detalle individual de nueve campos no está reproducido en el archivo fuente v0.2 ni en el extracto conversacional recuperado, no se reconstruye como cita literal ni se presenta como una nueva decisión: prevalece la aprobación registrada del criterio, y la formalización detallada debe consultarse en el historial de trabajo correspondiente.

## 14. FT03-FAL — Matriz de fallos, consecuencias y recuperación

**Estado:** APROBADA DOCUMENTALMENTE — NO EJECUTADA. Las 20 familias FAL-01..FAL-20 y sus formalizaciones fueron aprobadas expresamente el 29/11/2026. La matriz describe condiciones, indicios, riesgos y respuestas seguras derivadas de reglas aprobadas. No selecciona algoritmo de recuperación ni reemplaza las formalizaciones receptoras de DT-BE-06.

| ID | Condición / fallo | Reglas | Detección o indicio | Consecuencia / riesgo | Respuesta segura requerida | Relación con recuperación | Estado documental |
|---|---|---|---|---|---|---|---|
| FAL-01 | Inicialización del adaptador falla | R13, R37, R38 | Error de inicialización o capacidad no verificable | Adaptador aparenta estar disponible sin garantías | Marcar no operativo; rechazar operación y registrar motivo | No iniciar recuperación/publicación sin adaptador operativo  | APROBADO DOCUMENTALMENTE |
| FAL-02 | Recurso de exclusión inválido o de ámbito incorrecto | R06, R09, R11, R12 | Validación de identidad, namespace o recurso falla | Bloqueo cruzado, suplantación o ausencia de exclusión | Rechazar adquisición/operación; conservar diagnóstico | Inspección posterior antes de reintentar  | APROBADO DOCUMENTALMENTE |
| FAL-03 | Adquisición devuelve ERROR | R04, R14 | Resultado `ERROR` | Sección crítica ejecutada sin exclusión | No entrar en sección crítica; tratar estado según resultado disponible | Determinar estado antes de nueva operación  | APROBADO DOCUMENTALMENTE |
| FAL-04 | Adquisición vence timeout | R15, R16 | Resultado `TIMEOUT` | Espera indefinida o entrada sin bloqueo | Informar timeout; no entrar; aplicar política acotada de reintentos | No constituye por sí mismo recuperación  | APROBADO DOCUMENTALMENTE |
| FAL-05 | Cancelación durante espera | R17 | Señal de cancelación durante acquire | Confusión con timeout o adquisición completada | Detener espera controladamente; resultado diferenciado pendiente de formalización | Verificar si la adquisición llegó a producirse antes de continuar  | APROBADO DOCUMENTALMENTE |
| FAL-06 | Cancelación después de adquirir | R18 | Cancelación con exclusión mantenida | Pérdida de propiedad o liberación prematura | Completar tratamiento seguro bajo propiedad; liberar solo según resultado protegido | No abandonar estado transaccional pendiente  | APROBADO DOCUMENTALMENTE |
| FAL-07 | Liberación devuelve ERROR | R03, R04 | Resultado `ERROR` | Suposición falsa de liberación o permanencia | Marcar indeterminado; impedir publicación incompatible y acciones que presuman estado | Inspeccionar diario/estado antes de continuar  | APROBADO DOCUMENTALMENTE |
| FAL-08 | Liberación solicitada por no propietario | R01, R19 | Contexto no coincide con propietario | Liberación de bloqueo ajeno | Rechazar; no modificar exclusión del propietario | No corresponde recuperar propiedad por transferencia  | APROBADO DOCUMENTALMENTE |
| FAL-09 | Terminación inesperada del propietario | R20 | Señal de abandono si plataforma la ofrece; cierre inesperado | Operación interrumpida y estado persistido incierto | Nuevo proceso adquiere según semántica y examina diario antes de publicar | Aplicar matriz de recuperación receptora; no equiparar desbloqueo con recuperación  | APROBADO DOCUMENTALMENTE |
| FAL-10 | Reinicio de Backend durante operación | R21 | Arranque con operación/diario previo | Reanudación sobre estado parcial | Adquirir exclusión antes de inspeccionar o intervenir | Consultar diario y determinar resultado  | APROBADO DOCUMENTALMENTE |
| FAL-11 | Reinicio del equipo | R10, R22 | Inicio posterior al reinicio | Identidad perdida o transacción inconclusa | Reconstruir identidad, inicializar, adquirir y revisar diario | No continuar antes de determinar coherencia  | APROBADO DOCUMENTALMENTE |
| FAL-12 | Reinicio durante recuperación | R23 | Diario indica recuperación previa no concluida | Repetición ciega o corrupción adicional | Adquirir exclusión e inspeccionar procedimiento interrumpido | Determinar punto alcanzado antes de reanudar  | APROBADO DOCUMENTALMENTE |
| FAL-13 | Intentos sucesivos de recuperación | R24, R25, R26 | Más de un intento sobre misma operación afectada | Pérdida de historia o repetición no controlada | Identificar cada intento, preservar evidencia y verificar estado persistido | Aplicar política explícita; algoritmo permanece fuera de esta matriz  | APROBADO DOCUMENTALMENTE |
| FAL-14 | Falla el registro obligatorio | R27, R28, R29 | Error de escritura/confirmación del registro | Trazabilidad incompleta | No declarar trazabilidad completa ni publicar ignorando controles requeridos | Preservar información disponible y registrar incidente por mecanismo definido  | APROBADO DOCUMENTALMENTE |
| FAL-15 | Eventos con orden temporal incierto | R30 | Relojes divergentes o marcas temporales no confiables | Reconstrucción errónea de secuencia | No ordenar exclusivamente por reloj local; conservar datos temporales disponibles | Correlacionar con secuencias/IDs si se formalizan  | APROBADO DOCUMENTALMENTE |
| FAL-16 | Eventos duplicados o concurrentes | R31, R32 | Mismo evento aparente o eventos de varios procesos | Borrado de eventos legítimos o asociación incorrecta | Identificar duplicidad sin alterar historia; preservar identidad del proceso | No transferir propiedad por correlación  | APROBADO DOCUMENTALMENTE |
| FAL-17 | Comunicación Backend-adaptador se interrumpe | R33 | Timeout/error de canal o respuesta ausente | Solicitud enviada confundida con resultado ejecutado | Declarar indeterminado; no asumir adquisición ni liberación | Reconciliar estado con adaptador/recurso y diario antes de seguir  | APROBADO DOCUMENTALMENTE |
| FAL-18 | Reinicialización del adaptador | R34 | Reinicio de componente con operación en curso | Liberación accidental o pérdida de estado local | No reinicializar de modo que pierda propiedad; estado incierto se trata como indeterminado | Inspección protegida antes de continuar  | APROBADO DOCUMENTALMENTE |
| FAL-19 | Adaptador incompatible con contrato | R35, R36 | Criterio de contrato no satisfecho | Comportamiento divergente entre plataformas | Informar incompatibilidad; dejar adaptador no operativo | No hay recuperación que convierta incompatibilidad en conformidad  | APROBADO DOCUMENTALMENTE |
| FAL-20 | Capacidad obligatoria no verificable | R37, R38, R39, R40 | Prueba de capacidad ausente/falla/no reproducible | Falsa declaración de disponibilidad | Rechazar operación, registrar condición, plataforma y evidencia disponible | Corregir causa y repetir validación; no asumir éxito por ausencia de error  | APROBADO DOCUMENTALMENTE |

### 14.1 Registro de aprobación documental de FT03-FAL

| Elemento | Registro |
|---|---|
| Alcance aprobado | FAL-01 a FAL-20, con sus condiciones, detecciones, consecuencias, respuestas seguras y relaciones con recuperación |
| Fecha | 29/11/2026 |
| Autoridad de aprobación | Usuario / responsable del proyecto |
| Estado documental | APROBADO DOCUMENTALMENTE |
| Ejecución técnica | NO EJECUTADA / NO ACREDITADA |
| Evidencias de prueba | Pendientes de obtención |
| Efecto sobre otras líneas | No modifica FT03-ACC, FT03-CMP ni FT03-TEST; no altera FT-01, FT-02 ni FT03-R01..R40 |

La aprobación comprende las veinte familias y las formalizaciones tratadas individualmente durante el intercambio de trabajo. No incorpora nuevos resultados al contrato FT-02, no modifica las reglas FT03-R01..R40 y no selecciona un algoritmo de recuperación. En particular, FAL-05 no agrega `CANCELLED` a `acquire(timeout)`; FAL-09 conserva la diferencia entre `WAIT_ABANDONED` en Windows y la ausencia de señal equivalente en `flock()`; FAL-14 no presume persistencia de un mecanismo alternativo de registro; y FAL-19 no convierte incompatibilidad en conformidad.

### 14.2 Síntesis de las formalizaciones aprobadas

| ID | Formalización aprobada | Límite conservado |
|---|---|---|
| FAL-01 | Si falla la inicialización, el adaptador queda no operativo; se rechaza la operación y se conserva el motivo. | No se define política automática de reintentos ni procedimiento de reinicialización. |
| FAL-02 | Si no puede validarse identidad, namespace o correspondencia del recurso con el ámbito, se rechaza adquisición/operación y se conserva diagnóstico. | No se corrige silenciosamente la identidad ni se sustituye el recurso por uno supuesto equivalente. |
| FAL-03 | Ante `ERROR` de adquisición, no se ingresa en sección crítica; se conserva diagnóstico y se determina el estado antes de un nuevo intento. | `ERROR` no se interpreta como adquisición ni como prueba de que el recurso esté libre. |
| FAL-04 | Ante `TIMEOUT`, se termina la espera sin ingresar en sección crítica y solo se reintenta conforme a política explícita y acotada. | No se fijan valores, cantidad de reintentos ni intervalos; timeout no es recuperación. |
| FAL-05 | La cancelación durante espera se trata controladamente; antes de continuar se determina si la adquisición llegó a concretarse. | No se incorpora `CANCELLED` a los resultados de `acquire(timeout)`. |
| FAL-06 | Tras cancelar luego de adquirir, se conserva la propiedad mientras se completa el tratamiento seguro; se libera solo al alcanzar condición segura y determinable. | No se define procedimiento general de cancelación ni nuevos estados del diario. |
| FAL-07 | Si `release()` devuelve `ERROR`, el estado de exclusión queda indeterminado y se bloquean acciones que presupongan adquisición o liberación confirmada. | No se presume liberación ni permanencia; no se establece segunda liberación automática. |
| FAL-08 | Una solicitud de liberación de un no propietario se rechaza sin modificar el recurso ni el estado del propietario legítimo. | No se transfiere propiedad ni se amplía el contrato de `release()`. |
| FAL-09 | El nuevo proceso adquiere según la semántica de plataforma e inspecciona el diario antes de publicar; la ausencia de señal de abandono no demuestra finalización correcta. | `WAIT_ABANDONED` es específico de Windows; `flock()` no ofrece señal equivalente. |
| FAL-10 | Tras reinicio del Backend, se adquiere exclusión antes de inspeccionar/intervenir; se consulta el diario y se determina el resultado de la operación interrumpida. | No se define el procedimiento completo de arranque ni el algoritmo de recuperación. |
| FAL-11 | Tras reinicio del equipo, se reconstruye identidad, se inicializa el adaptador, se adquiere exclusión y se revisa el diario antes de continuar. | La ausencia de propietario activo no prueba que la transacción concluyera correctamente. |
| FAL-12 | Ante recuperación interrumpida, se adquiere exclusión y se determina el punto alcanzado antes de reanudar. | No se repiten acciones a ciegas ni se define algoritmo de completar/revertir. |
| FAL-13 | Cada intento sucesivo se identifica y vincula con la operación original; antes de otro intento se verifica estado persistido y se preservan evidencias. | No se fijan cantidad máxima, intervalos ni algoritmo. |
| FAL-14 | Si falla un registro obligatorio, no se declara trazabilidad completa ni se publica ignorando controles; se conserva información disponible. | Un mecanismo alternativo tampoco se considera persistido sin confirmación; no se define logging/retención. |
| FAL-15 | Se conservan marcas temporales y procedencia; no se impone orden exclusivamente por relojes locales no confiables. | Se distinguen órdenes confirmados e indeterminados; no se selecciona sincronización de relojes. |
| FAL-16 | Eventos aparentemente duplicados/concurrentes se conservan con identidad de proceso y procedencia; deduplicación requiere criterios verificables. | No se eliminan/fusionan registros ambiguos ni se transfiere propiedad por correlación. |
| FAL-17 | Si se pierde respuesta Backend-adaptador, el resultado queda indeterminado; se reconcilian adaptador, recurso y diario antes de continuar. | La ausencia de respuesta no demuestra que la solicitud no se ejecutó; no se define protocolo/reintento. |
| FAL-18 | La reinicialización no puede provocar pérdida inadvertida de propiedad; si el estado no puede determinarse, se trata como indeterminado y se inspecciona bajo protección confirmada. | No se define reinicialización en caliente ni transferencia automática de propiedad. |
| FAL-19 | Si el adaptador incumple criterios obligatorios FT-02, se registra incompatibilidad y permanece no operativo para operaciones dependientes. | No se simulan resultados ni se declara conformidad parcial como integral. |
| FAL-20 | Si una capacidad obligatoria está ausente, falla o no es reproducible, se rechaza operación y se registra capacidad, plataforma, condición y evidencia. | La ausencia de error no sustituye prueba satisfactoria; debe repetirse validación tras corregir causa. |

### 14.3 Reglas de interpretación de la matriz FT03-FAL

1. La liberación física del mecanismo no implica que la transacción esté recuperada.
2. `WAIT_ABANDONED` es una señal específica de Windows; no se atribuye una señal equivalente a `flock()`.
3. La falta de señal de abandono no prueba finalización correcta.
4. Los resultados indeterminados bloquean la continuación que dependa de exclusión confirmada.
5. La matriz no define completar/revertir, formato del diario, retención general ni algoritmo de recuperación; esas materias conservan sus asignaciones receptoras.

## 15. FT03-CMP — Matriz de compatibilidad Windows 11 / Ubuntu

**Estado:** APROBADA DOCUMENTALMENTE — NO VALIDADA TÉCNICAMENTE. Los 14 criterios CMP-01..CMP-14 fueron aprobados expresamente por el usuario. La aprobación confirma el contenido de diseño y los criterios de equivalencia funcional; no acredita pruebas ni compatibilidad efectiva.

| ID | Capacidad / aspecto | Windows 11 — diseño adoptado | Ubuntu — diseño adoptado | Criterio de equivalencia funcional | Evidencia requerida | Estado documental / técnico |
|---|---|---|---|---|---|---|
| CMP-01 | Primitiva base | Mutex nombrado | `flock()` exclusivo | Ambos deben serializar procesos independientes para el mismo ámbito lógico | Prueba multi-proceso concurrente y registro de adquisición | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-02 | Contrato funcional | Adaptador Windows expone FT-02 | Adaptador Ubuntu expone FT-02 | Mismas operaciones y semántica observable aprobada | Suite contractual común por plataforma | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-03 | Timeout | Espera acotada sobre mutex | Espera acotada implementada sobre mecanismo compatible con flock | Resultado común `TIMEOUT`; detalles API específicos encapsulados | Medición, tolerancia y evidencia de timeout | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-04 | Terminación inesperada | Puede informarse `WAIT_ABANDONED` | Cierre de descriptores libera flock; sin señal equivalente de abandono | No exigir igualdad de señal; ambos deben forzar inspección segura según contexto | Terminación forzada y revisión de diario en ambas plataformas | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-05 | Liberación | Liberación conforme a propiedad del mutex | Liberación conforme al descriptor/lock propietario | No liberar desde contexto ajeno; resultado indeterminado ante error | Pruebas de propietario/no propietario y error de liberación | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-06 | Identidad del ámbito | Nombre estable del mutex, estrategia exacta pendiente | Identidad estable del recurso/archivo de bloqueo, estrategia exacta pendiente | Mismo ámbito lógico converge; ámbitos distintos permanecen aislados | Pruebas de igualdad, separación y reinicio | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-07 | Namespace y permisos | Nombre/namespace y ACL/permisos por precisar | Ruta/archivo y permisos del sistema por precisar | Protección contra interferencia/suplantación equivalente en objetivo | Pruebas de acceso autorizado/no autorizado | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-08 | Reinicio del proceso | Recurso puede señalar abandono al adquirir | Lock se libera al cerrarse descriptor; no indica por sí solo causa | Inspección del diario en ambos; no inferir recuperación desde liberación | Reinicio/terminación con diario en estados relevantes | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-09 | Reinicio del equipo | Reconstrucción del nombre y recurso | Reconstrucción de identidad y recurso | Identidad funcional persistente y recuperación protegida | Prueba de reinicio de equipo o entorno controlado equivalente | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-10 | Reinicialización adaptador | Conservar/consultar propiedad y estado de mutex | Conservar/consultar descriptor y estado de flock | No liberar inadvertidamente ni perder estado; indeterminado si no verificable | Pruebas de reinicialización en ciclo de vida | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-11 | Capacidades al iniciar | Verificar disponibilidad de primitivas y permisos necesarios | Verificar disponibilidad de flock y permisos necesarios | No operativo si capacidad obligatoria no disponible/no verificable | Informe de capacidades por plataforma y versión | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-12 | Tiempo y registros | Fuente temporal y secuenciación por formalizar | Fuente temporal y secuenciación por formalizar | No depender exclusivamente de reloj local no confiable | Pruebas de secuencia, correlación y cambios de reloj | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-13 | Comunicación con Backend | Canal local y errores por formalizar | Canal local y errores por formalizar | Solicitud enviada no prueba resultado; error produce indeterminado | Inyección de fallos de comunicación | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |
| CMP-14 | Rechazo seguro | Mismo contrato de rechazo | Mismo contrato de rechazo | Condición no verificable no habilita operación en ninguna plataforma | Evidencia estructurada de rechazo en ambas | APROBADO DOCUMENTALMENTE — NO VALIDADO TÉCNICAMENTE |

### 15.1 Registro de aprobación documental de FT03-CMP

CMP-01..CMP-14 fueron aprobados documentalmente en su totalidad. La aprobación no modifica FT-01 ni FT-02, no selecciona parámetros técnicos pendientes, no acredita implementación y no constituye evidencia de compatibilidad real. Cada criterio conserva su plataforma, condición y evidencia requerida para una futura validación.

### 15.2 Diferencias que no deben ocultarse

- `WAIT_ABANDONED` no debe convertirse en requisito literal para Ubuntu.
- La liberación automática de `flock()` al cerrarse descriptores no demuestra que la operación protegida haya terminado correctamente.
- Las primitivas son diferentes; la equivalencia se evalúa por contrato funcional y resultados seguros, no por identidad de API.
- La estrategia exacta de identidad del recurso, permisos, namespace, timeout y adaptación de errores continúa pendiente de formalización.

## 16. FT03-TEST — Catálogo de escenarios y evidencias

**Estado documental:** TEST-01..TEST-28 APROBADOS DOCUMENTALMENTE. **Estado de ejecución:** los 28 escenarios permanecen NO EJECUTADOS. Las aprobaciones validan únicamente la formalización documental de cada plan, no su ejecución ni conformidad técnica.

| ID | Objetivo | Plataforma | Reglas / criterio | Precondiciones y estímulo | Resultado esperado | Evidencia a conservar | Aprobación documental | Estado de ejecución |
|---|---|---|---|---|---|---|---|---|
| TEST-01 | Exclusión entre dos procesos sobre mismo ámbito | Ambas | R05-R08 / ACC-05..08 / CMP-01..CMP-03 | Dos procesos independientes solicitan simultáneamente mismo ámbito | Solo uno mantiene exclusión a la vez; el segundo espera o vence timeout | IDs de proceso, ámbito, tiempos y resultados | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-02 | Independencia de operation_id | Ambas | R07 / ACC-07 | Dos operaciones distintas sobre mismo ámbito | Compiten por la misma exclusión | operation_id, identidad de ámbito y resultados | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-03 | Aislamiento de ámbitos distintos | Ambas | R05, R09 / ACC-05,09 | Dos procesos solicitan ámbitos independientes | No se bloquean entre sí por colisión accidental | Identidades y cronología de adquisición | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-04 | Liberación por propietario | Ambas | R01, R19 / ACC-01,19 | Proceso A adquiere; proceso B intenta liberar | B no libera recurso de A | Contextos propietarios y resultados de release | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-05 | Liberación repetida | Ambas | R19 / ACC-19 | Adquirir y solicitar release repetidamente | Se distingue liberado previamente de nunca adquirido; no afecta a otro propietario | Resultados de cada llamada y estado | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-06 | Error de liberación | Ambas | R03-R04 / ACC-03,04 | Provocar condición controlada de error de liberación | Estado indeterminado; no se presume liberación ni permanencia | Error, contexto, estado posterior y diario | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-07 | Timeout de adquisición | Ambas | R15-R16 / ACC-15,16 | A mantiene lock; B adquiere con timeout finito | B devuelve TIMEOUT y no entra en sección crítica | Duración, timeout configurado y resultado | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-08 | Cancelación durante espera | Ambas | R17 / ACC-17 | B espera lock retenido por A y recibe cancelación | Espera termina controladamente; resultado distinguible; ampliación API pendiente | Señal, tiempos y resultado observado | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-09 | Cancelación después de adquirir | Ambas | R18 / ACC-18 | Proceso adquiere y luego recibe cancelación | No pierde propiedad inadvertidamente; operación sigue tratamiento seguro | Secuencia de cancelación y liberación | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-10 | Fallo de inicialización | Ambas | R13, R37 / ACC-13,37 | Retirar permiso/capacidad requerida o inducir fallo controlado | Adaptador no operativo; operación rechazada | Diagnóstico de inicialización y capacidades | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-11 | Recurso de ámbito inválido | Ambas | R11-R12 / ACC-11,12 | Presentar recurso que no corresponda al ámbito esperado | Validación rechaza operación | Identidad esperada/observada y motivo | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-12 | Colisión de identidad | Ambas | R09 / ACC-09 | Simular dos ámbitos con identificador candidato colisionante | Colisión detectada/prevenida; no comparten lock inadvertidamente | Entradas, identidad resultante y rechazo | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-13 | Terminación inesperada con mutex abandonado | Windows 11 | R20 / ACC-20 | Proceso propietario termina abruptamente manteniendo mutex; segundo proceso adquiere | Se reconoce resultado de abandono según API y se inspecciona diario antes de publicar | Código/resultado WAIT_ABANDONED, diario y trazas | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-14 | Terminación inesperada con flock | Ubuntu | R20 / ACC-20 | Proceso propietario termina abruptamente con descriptor abierto; segundo proceso solicita lock | Lock puede liberarse al cerrar descriptor; no se infiere causa/recuperación; se inspecciona diario | PID, descriptor, resultado adquisición y diario | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-15 | Reinicio de Backend con operación pendiente | Ambas | R21 / ACC-21 | Dejar estado transaccional no terminal y reiniciar Backend | Adquiere exclusión antes de inspección; no presume finalización | Estado diario antes/después y secuencia de arranque | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-16 | Reinicio de equipo | Ambas | R10, R22 / ACC-10,22 | Preparar estado previo y reiniciar entorno | Reconstruye identidad, inicializa, adquiere e inspecciona diario | Identidad pre/post, diario y registros | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-17 | Reinicio durante recuperación | Ambas | R23 / ACC-23 | Interrumpir procedimiento de recuperación en punto controlado y reiniciar | Determina estado alcanzado antes de reanudar; no reinicia a ciegas | Diario, checkpoint y trazas de reanudación | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-18 | Recuperaciones sucesivas | Ambas | R24-R26 / ACC-24..26 | Ejecutar más de un intento autorizado sobre misma operación afectada | Cada intento se identifica, correlaciona y verifica estado persistido | IDs de intentos, diario y evidencias preservadas | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-19 | Fallo de registro obligatorio | Ambas | R27-R29 / ACC-27..29 | Inducir fallo controlado del sistema de registro | No se declara trazabilidad completa ni se publica ignorando control requerido | Error de registro y decisión operativa | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-20 | Orden temporal con relojes divergentes | Ambas | R30 / ACC-30 | Simular desfase/cambio de reloj entre procesos | Secuencia reconstruible sin depender exclusivamente de reloj local | Marcas temporales, secuencias y correlación | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-21 | Eventos duplicados | Ambas | R31 / ACC-31 | Reproducir mismo evento aparente y eventos legítimos repetidos | Duplicados identificables sin borrar historia legítima | IDs/eventos originales y clasificación | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-22 | Correlación entre procesos | Ambas | R26, R32 / ACC-26,32 | Ejecutar adquisición/recuperación/liberación con varios procesos | Eventos correlacionados sin transferencia de propiedad | IDs de proceso, operación, ámbito y recuperación | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-23 | Fallo de comunicación Backend-adaptador | Ambas | R33 / ACC-33 | Interrumpir comunicación en solicitud de acquire/release | Resultado indeterminado; solicitud enviada no se toma como éxito | Logs de ambos extremos y estado reconciliado | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-24 | Reinicialización del adaptador | Ambas | R34 / ACC-34 | Solicitar reinicialización con y sin exclusión mantenida | No libera inadvertidamente; si no determina estado, rechaza continuación | Estado antes/después y registros | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-25 | Contrato común en ambas plataformas | Ambas | R35-R36 / ACC-35,36 | Ejecutar suite contractual equivalente en Windows y Ubuntu | Resultados funcionales compatibles; incompatibilidad explícita si falla | Resultados completos por plataforma y versión | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-26 | Capacidad obligatoria no disponible | Ambas | R37-R40 / ACC-37..40 | Deshabilitar o impedir verificar capacidad necesaria | Adaptador no operativo; rechazo documentado | Informe de capacidades y evento de rechazo | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-27 | Evidencia reproducible de capacidades | Ambas | R38 / ACC-38 | Inicializar adaptador en entorno identificado | Evidencia identifica plataforma, versión y contexto | Informe íntegro, hash/identificador y configuración | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
| TEST-28 | Rechazo seguro por condición no verificable | Ambas | R39-R40 / ACC-39,40 | Introducir condición necesaria desconocida/no verificable | Operación rechazada y diferenciada de timeout/error/cancelación | Ámbito, operación, condición y motivo | APROBADO DOCUMENTALMENTE | NO EJECUTADO |
### 16.1 FT03-TEST-01 — Exclusión entre dos procesos sobre un mismo ámbito

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar, en cada plataforma por separado, que dos procesos independientes que solicitan la exclusión sobre el mismo ámbito lógico no puedan mantenerla simultáneamente.

**Plataformas y mecanismos**

- Windows 11: adaptador basado en Mutex nombrado.
- Ubuntu: adaptador basado en `flock()` exclusivo.
- La prueba debe ejecutarse de forma independiente en cada plataforma; no se presume equivalencia técnica por compartir el mismo objetivo funcional.

**Reglas y criterios relacionados**

- FT03-R05..R08.
- ACC-05..ACC-08.
- CMP-01..CMP-03.

**Precondiciones**

1. Existen dos procesos independientes, identificados como A y B, con contextos de proceso diferenciables.
2. Ambos utilizan exactamente el mismo ámbito lógico y la misma configuración del adaptador correspondiente.
3. El mecanismo de exclusión está inicializado y sus capacidades requeridas han sido verificadas para el entorno de prueba.
4. Se dispone de registro temporal y de resultados de adquisición/liberación de ambos procesos.
5. Existe un mecanismo de coordinación del estímulo que permita solicitar la adquisición de ambos procesos de forma concurrente o prácticamente simultánea, sin introducir una transferencia de propiedad.

**Procedimiento**

1. Iniciar los procesos A y B y registrar sus identificadores y el ámbito lógico solicitado.
2. Coordinar ambos procesos para que soliciten `acquire(timeout)` sobre el mismo ámbito con una ventana temporal concurrente.
3. Registrar cuál de los procesos obtiene la exclusión y el resultado devuelto por `acquire(timeout)`.
4. Mantener la exclusión en el proceso propietario durante un intervalo controlado, mientras el otro proceso permanece esperando o concluye por timeout.
5. Verificar que el proceso no propietario no ingresa en la sección crítica ni registra una adquisición exitosa mientras el primero mantiene la exclusión.
6. Solicitar `release()` desde el contexto propietario y registrar el resultado.
7. Si la solicitud del segundo proceso continúa vigente y su timeout no venció, verificar que puede adquirir la exclusión después de la liberación; si el timeout venció, verificar el resultado `TIMEOUT` y no exigir una adquisición posterior.
8. Repetir la prueba variando el orden de inicio y el proceso que obtiene inicialmente la exclusión.
9. Repetir el procedimiento completo de forma independiente en Windows 11 y Ubuntu.

**Resultado esperado**

- En ningún momento ambos procesos mantienen simultáneamente la exclusión del mismo ámbito.
- El segundo proceso no ingresa en la sección crítica mientras el primero conserva la exclusión.
- Tras una liberación confirmada, el segundo proceso puede adquirirla únicamente si su espera continúa vigente y no venció su timeout.
- Si vence el timeout, `acquire(timeout)` devuelve `TIMEOUT` y el proceso no ingresa en la sección crítica.
- Los resultados observados son compatibles con el contrato FT-02 y no requieren introducir resultados nuevos.
- La secuencia registrada permite reconstruir el orden de solicitud, adquisición, espera, liberación y eventual adquisición posterior.

**Evidencia requerida**

- Plataforma, versión del sistema operativo y versión/identificación del adaptador probado.
- Identificadores de proceso A y B y sus contextos de propietario disponibles.
- Identidad del ámbito lógico utilizado.
- Marcas temporales y secuencia de eventos de solicitud, adquisición, espera, liberación y resultado final.
- Valores de timeout configurados y resultados exactos de `acquire(timeout)` y `release()`.
- Evidencia que permita verificar la ausencia de solapamiento de períodos de propiedad.
- Registros originales y configuración necesaria para reproducir el escenario.

**Límites de cobertura**

Este escenario no acredita equidad, prioridad ni orden de atención entre procesos; tampoco sustituye TEST-03 (aislamiento de ámbitos distintos), TEST-07 (timeout), TEST-13/14 (terminación inesperada), ni las pruebas de error de liberación. No valida por sí solo la estrategia concreta de identidad del recurso, permisos o namespace.

La ejecución de TEST-01 debe registrarse posteriormente con uno de los estados definidos en §16.30 y con evidencia revisable. La aprobación documental aquí registrada no cambia su estado de ejecución: permanece NO EJECUTADO.

### 16.2 FT03-TEST-02 — Independencia de `operation_id`

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar que dos operaciones con distintos `operation_id`, pero pertenecientes al mismo ámbito lógico, compiten por la misma exclusión.

**Plataformas y mecanismos**

- Ambas.
- Windows 11: Mutex nombrado; Ubuntu: `flock()` exclusivo, salvo que el alcance del escenario indique una sola plataforma.
- La equivalencia exigida es funcional; no se presume identidad de mecanismos internos.

**Reglas y criterios relacionados**

R07 / ACC-07; FT-01-DEC-002; FT-02; CMP-01, CMP-02.

**Precondiciones**

Dos procesos independientes A y B; mismo ámbito lógico; `OP-A` y `OP-B`; adaptador inicializado; recurso disponible; registros habilitados; sin recuperación pendiente.

**Procedimiento**

A adquiere la exclusión; mientras la mantiene B solicita el mismo ámbito; A libera; B adquiere solo si su solicitud sigue vigente y el timeout no venció; repetir invirtiendo el orden.

**Resultados esperados**

Un `operation_id` diferente no genera un recurso de exclusión independiente. Nunca hay dos propietarios simultáneos del mismo ámbito. El contexto de propietario conserva el `operation_id` correcto.

**Evidencia que debe conservarse**

Plataforma/versión; adaptador; ámbito y recurso; ambos `operation_id`; PID/contextos; resultados de `acquire(timeout)` y `release()`; cronología y registros.

**Límites del escenario**

No prueba aislamiento entre ámbitos (TEST-03), colisiones de identidad (TEST-12), abandono (TEST-13/14), timeout como caso principal (TEST-07), ni transferencia de propiedad.

**Criterio de aceptación**

Satisfactorio si distintos `operation_id` sobre el mismo ámbito utilizan la misma exclusión y no pueden mantenerla simultáneamente, con evidencia independiente en Windows 11 y Ubuntu.

### 16.3 FT03-TEST-03 — Aislamiento de ámbitos distintos

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar que ámbitos lógicos diferentes tienen recursos de exclusión independientes.

**Plataformas y mecanismos**

- Ambas.
- Windows 11: Mutex nombrado; Ubuntu: `flock()` exclusivo, salvo que el alcance del escenario indique una sola plataforma.
- La equivalencia exigida es funcional; no se presume identidad de mecanismos internos.

**Reglas y criterios relacionados**

R05, R09 / ACC-05, ACC-09; CMP-01, CMP-06.

**Precondiciones**

Procesos A y B; ámbitos `SCOPE-A` y `SCOPE-B`; ambos recursos disponibles; adaptadores operativos; registros habilitados.

**Procedimiento**

A adquiere `SCOPE-A`; mientras lo mantiene B adquiere `SCOPE-B`; ambos mantienen simultáneamente sus exclusiones; A libera y se comprueba que B no resulta afectado; repetir invirtiendo el orden.

**Resultados esperados**

Los ámbitos se resuelven en recursos independientes; la adquisición de uno no bloquea al otro; liberar uno no modifica el estado del otro.

**Evidencia que debe conservarse**

Identidades de ámbitos y recursos; PID/contextos; resultados de adquisición/liberación; evidencia de solapamiento de propiedad y registros.

**Límites del escenario**

No prueba mismo ámbito (TEST-01), independencia de `operation_id` (TEST-02), colisiones simuladas (TEST-12), equidad, abandono ni timeout como caso principal.

**Criterio de aceptación**

Satisfactorio si dos procesos mantienen simultáneamente exclusiones sobre ámbitos distintos y la liberación de una no afecta a la otra.

### 16.4 FT03-TEST-04 — Liberación por propietario

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar que solo el proceso propietario puede liberar la exclusión.

**Plataformas y mecanismos**

- Ambas.
- Windows 11: Mutex nombrado; Ubuntu: `flock()` exclusivo, salvo que el alcance del escenario indique una sola plataforma.
- La equivalencia exigida es funcional; no se presume identidad de mecanismos internos.

**Reglas y criterios relacionados**

R01, R19 / ACC-01, ACC-19; FT-02 `release()` y `get_owner_context()`; CMP-05.

**Precondiciones**

A y B independientes; mismo ámbito; A puede adquirir; B conoce el ámbito pero no es propietario; registros habilitados.

**Procedimiento**

A adquiere y registra contexto; B invoca `release()` desde su propio contexto; se comprueba que no altera la propiedad de A; B intenta adquirir; A libera; B solicita adquisición nuevamente.

**Resultados esperados**

B no puede liberar recurso adquirido por A; A conserva la exclusión; B no adquiere simultáneamente.

**Evidencia que debe conservarse**

PID/contextos; ámbito; resultados de adquisición/liberación; `get_owner_context()`; `is_held()` cuando corresponda; cronología.

**Límites del escenario**

No prueba liberación repetida (TEST-05), errores de liberación (TEST-06), terminación inesperada ni manipulación directa de primitivas fuera del adaptador.

**Criterio de aceptación**

Satisfactorio si el no propietario no puede liberar ni alterar la exclusión y el propietario conserva el control hasta su liberación.

### 16.5 FT03-TEST-05 — Liberación repetida

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar liberación repetida después de una adquisición válida, liberación sin adquisición y protección de otro propietario.

**Plataformas y mecanismos**

- Ambas.
- Windows 11: Mutex nombrado; Ubuntu: `flock()` exclusivo, salvo que el alcance del escenario indique una sola plataforma.
- La equivalencia exigida es funcional; no se presume identidad de mecanismos internos.

**Reglas y criterios relacionados**

R19 / ACC-19; FT-02 `release()`; CMP-05.

**Precondiciones**

Adaptador operativo; procesos A y B; ámbito definido; registros y consulta de estado disponibles.

**Procedimiento**

A adquiere y libera; A vuelve a liberar sin readquirir; se registra resultado. Probar `release()` desde contexto que nunca adquirió. Luego B adquiere y A vuelve a solicitar `release()`; finalmente B libera.

**Resultados esperados**

Primera liberación válida: `RELEASED`. Llamadas sin propiedad: `NOT_HELD`. Ambos casos no afectan al propietario B. El contrato no distingue por resultado `NOT_HELD` entre «ya liberado» y «nunca adquirido»; la distinción surge del historial.

**Evidencia que debe conservarse**

Resultados de cada llamada; PID/contextos; `get_owner_context()` e `is_held()` cuando correspondan; eventos y marcas temporales.

**Límites del escenario**

No prueba error técnico de liberación (TEST-06), terminación inesperada ni manipulación externa de primitivas.

**Criterio de aceptación**

Satisfactorio si la liberación válida devuelve `RELEASED`, las posteriores sin propiedad `NOT_HELD` y ninguna afecta a otro propietario.

### 16.6 FT03-TEST-06 — Error de liberación

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar que un error de `release()` conserva el estado como indeterminado y bloquea continuaciones dependientes de exclusión confirmada.

**Plataformas y mecanismos**

- Ambas.
- Windows 11: Mutex nombrado; Ubuntu: `flock()` exclusivo, salvo que el alcance del escenario indique una sola plataforma.
- La equivalencia exigida es funcional; no se presume identidad de mecanismos internos.

**Reglas y criterios relacionados**

R03-R04 / ACC-03, ACC-04; FT-02 `release()`; CMP-05; FAL-07.

**Precondiciones**

A adquiere el ámbito; contexto propietario registrado; mecanismo controlado para provocar error durante liberación; diario/registros disponibles.

**Procedimiento**

A adquiere; se induce error controlado en `release()`; registrar resultado; verificar `ERROR`; intentar una operación posterior dependiente de exclusión confirmada; conservar evidencia para reconciliación.

**Resultados esperados**

`ERROR` no equivale a `RELEASED` ni demuestra que el bloqueo siga adquirido. No se presume liberación ni permanencia. Se bloquean operaciones dependientes hasta resolver incertidumbre.

**Evidencia que debe conservarse**

Plataforma, adaptador, ámbito, PID/contexto, resultados, error inducido, `get_acquisition_status()`, `is_held()` si puede consultarse sin alterar estado, diario y decisión de bloqueo.

**Límites del escenario**

No prueba abandono, recuperación transaccional, reinicio, reintentos automáticos ni algoritmo completar/revertir.

**Criterio de aceptación**

Satisfactorio si el error produce `ERROR`, estado indeterminado y bloqueo de continuaciones que requieren liberación/adquisición confirmada.

### 16.7 FT03-TEST-07 — Timeout de adquisición

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar que la espera termina al vencer el timeout y que una solicitud vencida no adquiere posteriormente.

**Plataformas y mecanismos**

- Ambas.
- Windows 11: Mutex nombrado; Ubuntu: `flock()` exclusivo, salvo que el alcance del escenario indique una sola plataforma.
- La equivalencia exigida es funcional; no se presume identidad de mecanismos internos.

**Reglas y criterios relacionados**

R15-R16 / ACC-15, ACC-16; FT-02 `acquire(timeout)`; CMP-03.

**Precondiciones**

A y B; mismo ámbito; A puede mantener exclusión más allá del timeout finito de B; registros temporales.

**Procedimiento**

A adquiere y mantiene; B solicita con timeout finito; se registra inicio; A retiene más que el plazo; B termina espera; A libera; comprobar que la solicitud vencida no adquiere; nueva solicitud de B es independiente.

**Resultados esperados**

B devuelve `TIMEOUT`, no entra en sección crítica ni figura como propietario. La liberación posterior de A no convierte la solicitud vencida en adquisición. Tolerancia temporal numérica sigue pendiente de validación CMP-03.

**Evidencia que debe conservarse**

Timeout configurado; tiempos de inicio/fin; PID/contextos; resultados; evidencia de no ingreso; liberación A y ausencia de adquisición tardía.

**Límites del escenario**

No prueba cancelación (TEST-08/09), equidad, abandono ni errores técnicos de adquisición.

**Criterio de aceptación**

Satisfactorio si B devuelve `TIMEOUT`, no adquiere por la solicitud vencida y solo puede operar mediante una nueva solicitud.

### 16.8 FT03-TEST-08 — Cancelación durante la espera

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar que cancelar una espera finaliza controladamente sin adquirir inadvertidamente ni afectar al propietario.

**Plataformas y mecanismos**

- Ambas.
- Windows 11: Mutex nombrado; Ubuntu: `flock()` exclusivo, salvo que el alcance del escenario indique una sola plataforma.
- La equivalencia exigida es funcional; no se presume identidad de mecanismos internos.

**Reglas y criterios relacionados**

R17 / ACC-17; FT-02 `acquire(timeout)`; CMP-02/03; FAL-05.

**Precondiciones**

A mantiene exclusión; B espera con timeout finito; mecanismo controlado de cancelación y registros habilitados.

**Procedimiento**

B inicia espera; durante ella se solicita cancelación; registrar tiempos y resultado; comprobar que B no adquiere ni ingresa; A mantiene/libera sin alteración; comprobar que solicitud cancelada no adquiere después.

**Resultados esperados**

Cancelación termina espera y no adquiere; no altera propiedad A. FT-02 no define `CANCELLED`; no agregarlo por este escenario. Si contrato vigente no representa cancelación sin ambigüedad, registrar limitación/incompatibilidad pendiente, sin simular éxito.

**Evidencia que debe conservarse**

Señal/mecanismo de cancelación; tiempos; resultados de `acquire(timeout)`; estados/contextos; evidencia de no ingreso y propiedad de A; diagnóstico contractual.

**Límites del escenario**

No prueba cancelación posterior a adquirir (TEST-09), timeout ordinario (TEST-07), abandono ni amplía FT-02.

**Criterio de aceptación**

Satisfactorio si termina la espera sin adquisición y queda documentado si FT-02 puede representar el resultado; cualquier ampliación requiere decisión independiente.

### 16.9 FT03-TEST-09 — Cancelación después de adquirir

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar que cancelar operación protegida después de adquirir no provoca pérdida inadvertida de propiedad.

**Plataformas y mecanismos**

- Ambas.
- Windows 11: Mutex nombrado; Ubuntu: `flock()` exclusivo, salvo que el alcance del escenario indique una sola plataforma.
- La equivalencia exigida es funcional; no se presume identidad de mecanismos internos.

**Reglas y criterios relacionados**

R18 / ACC-18; FT-02 acquire/release/contexto; CMP-02/05; FAL-06.

**Precondiciones**

A adquiere ámbito; operación protegida con `operation_id`; mecanismo controlado de cancelación; registros habilitados.

**Procedimiento**

A adquiere; inicia operación; recibe cancelación; comprobar que no libera automáticamente; mantiene propiedad durante tratamiento seguro; registra resultado funcional; libera después; B solo adquiere tras liberación efectiva.

**Resultados esperados**

La cancelación no transfiere ni libera inadvertidamente la exclusión; el propietario completa tratamiento seguro antes de liberar.

**Evidencia que debe conservarse**

PID/contexto; ámbito; `operation_id`; tiempos y origen de cancelación; estado de operación; `get_owner_context()`; `release()` y cronología.

**Límites del escenario**

No prueba cancelación durante espera (TEST-08), abandono, recuperación ni algoritmo completar/revertir.

**Criterio de aceptación**

Satisfactorio si se conserva propiedad durante tratamiento seguro y solo se libera después, sin adquisición concurrente.

### 16.10 FT03-TEST-10 — Fallo de inicialización

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar que adaptador no se declara operativo cuando falla inicialización o falta capacidad/permisos obligatorios.

**Plataformas y mecanismos**

- Ambas.
- Windows 11: Mutex nombrado; Ubuntu: `flock()` exclusivo, salvo que el alcance del escenario indique una sola plataforma.
- La equivalencia exigida es funcional; no se presume identidad de mecanismos internos.

**Reglas y criterios relacionados**

R13, R37 / ACC-13, ACC-37; FT-01-DEC-002; CMP-07/11; FAL-01.

**Precondiciones**

Adaptador disponible; mecanismo controlado para impedir permiso/capacidad; registros cuando sigan disponibles.

**Procedimiento**

Primero inicializar y probar en condiciones normales. Luego inducir fallo obligatorio; intentar inicialización y operación dependiente; comprobar rechazo. Corregir causa y repetir validación antes de volver a operar.

**Resultados esperados**

Sin capacidad obligatoria el adaptador no es operativo y operaciones dependientes se rechazan; no se simula adquisición. La corrección exige nueva verificación.

**Evidencia que debe conservarse**

Plataforma/versión; adaptador/configuración; capacidades y permisos; diagnóstico; resultados rechazados; evidencia de no operativo; nueva inicialización.

**Límites del escenario**

No prueba errores durante adquisición ya inicializada, liberación, abandono ni recuperación.

**Criterio de aceptación**

Satisfactorio si fallo/capacidad ausente impide declarar operativo y tras corrección se exige nueva validación.

### 16.11 FT03-TEST-11 — Recurso de ámbito inválido

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar rechazo de recurso que no corresponde al ámbito solicitado o cuya identidad/condiciones no pueden verificarse.

**Plataformas y mecanismos**

- Ambas.
- Windows 11: Mutex nombrado; Ubuntu: `flock()` exclusivo, salvo que el alcance del escenario indique una sola plataforma.
- La equivalencia exigida es funcional; no se presume identidad de mecanismos internos.

**Reglas y criterios relacionados**

R11-R12 / ACC-11, ACC-12; FT-01-DEC-002; CMP-06/07.

**Precondiciones**

Adaptador operativo; ámbito esperado y recurso correcto registrados; capacidad de presentar recurso incorrecto o no verificable.

**Procedimiento**

Validar adquisición con recurso correcto; presentar recurso de otro ámbito como si correspondiera al original; luego recurso con identidad/condiciones no verificables; solicitar operación y registrar rechazo.

**Resultados esperados**

Recurso válido pasa; recurso de otro ámbito o no verificable se rechaza; no se sustituye silenciosamente ni se simula `ACQUIRED`/`ACQUIRED_AFTER_ABANDONMENT`.

**Evidencia que debe conservarse**

Ámbito solicitado; recurso esperado/presentado; resultado de validación/adquisición; diagnóstico; proceso/operación; registros.

**Límites del escenario**

No define ACL/rutas concretas, colisiones de identidad (TEST-12), abandono ni aislamiento normal (TEST-03).

**Criterio de aceptación**

Satisfactorio si recurso no correspondiente o no verificable es rechazado sin adquisición sobre recurso incorrecto.

### 16.12 FT03-TEST-12 — Colisión de identidad

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar que una colisión en identidad candidata de dos ámbitos distintos se detecta o previene.

**Plataformas y mecanismos**

- Ambas.
- Windows 11: Mutex nombrado; Ubuntu: `flock()` exclusivo, salvo que el alcance del escenario indique una sola plataforma.
- La equivalencia exigida es funcional; no se presume identidad de mecanismos internos.

**Reglas y criterios relacionados**

R09 / ACC-09; FT-01-DEC-002; CMP-06.

**Precondiciones**

Dos ámbitos diferentes; adaptador operativo; mecanismo controlado para simular colisión candidata; dos procesos y registros.

**Procedimiento**

Registrar identidades originales; provocar identidad candidata igual; solicitar resolución; comprobar detección/prevención; verificar que no comparten silenciosamente el recurso y que la operación afectada se rechaza con diagnóstico.

**Resultados esperados**

Ámbitos originales permanecen distintos; colisión detectada/prevenida; no se acepta equivalencia ni adquisición aparente que oculte colisión.

**Evidencia que debe conservarse**

Ámbitos y entradas originales; identidades candidatas; evidencia de colisión; diagnóstico; resultados y marcas temporales.

**Límites del escenario**

No selecciona algoritmo/hash/serialización/longitud ni estrategia de resolución; no sustituye TEST-03.

**Criterio de aceptación**

Satisfactorio si colisión se detecta o previene y no permite compartir inadvertidamente el recurso.

### 16.13 FT03-TEST-13 — Terminación inesperada con Mutex abandonado

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar detección específica de Mutex abandonado tras terminar inesperadamente el propietario.

**Plataformas y mecanismos**

- Windows 11.
- Windows 11: Mutex nombrado; Ubuntu: `flock()` exclusivo, salvo que el alcance del escenario indique una sola plataforma.
- La equivalencia exigida es funcional; no se presume identidad de mecanismos internos.

**Reglas y criterios relacionados**

R20 / ACC-20; FT-01-DEC-002; FT-02 acquire/status; CMP-04/08; FAL-09.

**Precondiciones**

Windows 11; A y B; mismo ámbito; Mutex; diario disponible; terminación abrupta controlada; operación no terminal identificada.

**Procedimiento**

A adquiere y registra contexto; deja operación en estado no terminal; termina abruptamente sin release; B solicita mismo Mutex; comprobar `WAIT_ABANDONED` y representación `ACQUIRED_AFTER_ABANDONMENT`; B inspecciona diario antes de publicar/continuar.

**Resultados esperados**

Abandono se detecta; adquisición posterior no equivale a recuperación; no se presume operación completada; inspección del diario obligatoria.

**Evidencia que debe conservarse**

Windows; Mutex/ámbito; PID A/B; `operation_id`; evidencia terminación; resultado nativo y funcional; status; diario y cronología.

**Límites del escenario**

No prueba `flock()` Ubuntu (TEST-14), reinicios (TEST-15/16) ni algoritmo recuperar.

**Criterio de aceptación**

Satisfactorio si `WAIT_ABANDONED` se representa correctamente y nuevo propietario inspecciona diario antes de continuar.

### 16.14 FT03-TEST-14 — Terminación inesperada con `flock()`

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar liberación por cierre de descriptor tras terminación y ausencia de señal nativa equivalente a `WAIT_ABANDONED`.

**Plataformas y mecanismos**

- Ubuntu.
- Windows 11: Mutex nombrado; Ubuntu: `flock()` exclusivo, salvo que el alcance del escenario indique una sola plataforma.
- La equivalencia exigida es funcional; no se presume identidad de mecanismos internos.

**Reglas y criterios relacionados**

R20 / ACC-20; FT-01-DEC-002; FT-02 acquire/status; CMP-04/08; FAL-09.

**Precondiciones**

Ubuntu; A y B; mismo ámbito; `flock()`; descriptor abierto por A; diario y terminación abrupta controlada.

**Procedimiento**

A adquiere y deja operación no terminal; termina sin `release()`; verificar cierre descriptor; B solicita bloqueo; comprobar adquisición si disponible; no atribuir señal equivalente a `WAIT_ABANDONED`; inspeccionar diario antes de continuar.

**Resultados esperados**

Cierre descriptor puede liberar bloqueo; adquisición posterior no demuestra transacción correcta; diario debe inspeccionarse; no inventar señal de abandono.

**Evidencia que debe conservarse**

Ubuntu/kernel; archivo/ámbito; PID/contextos; descriptor; terminación; resultado B/status; diario y cronología.

**Límites del escenario**

No prueba Mutex Windows (TEST-13), reinicios ni algoritmo recuperar.

**Criterio de aceptación**

Satisfactorio si se verifica cierre/liberación, ausencia de señal equivalente y revisión del diario antes de continuar.

### 16.15 FT03-TEST-15 — Reinicio de Backend con operación pendiente

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar que Backend reiniciado adquiere exclusión antes de inspeccionar operación no terminal.

**Plataformas y mecanismos**

- Ambas.
- Windows 11: Mutex nombrado; Ubuntu: `flock()` exclusivo, salvo que el alcance del escenario indique una sola plataforma.
- La equivalencia exigida es funcional; no se presume identidad de mecanismos internos.

**Reglas y criterios relacionados**

R21 / ACC-21; FT-01-DEC-002; FT-02 acquire/contexto; CMP-04/08/13; FAL-10.

**Precondiciones**

Backend/adaptador; diario persistente; operación `operation_id`; estado no terminal; interrupción/reinicio controlados; sin concurrencia interferente.

**Procedimiento**

Iniciar operación bajo exclusión y dejar estado no terminal; registrar diario; interrumpir Backend; reiniciarlo; inicializar adaptador; adquirir exclusión; solo entonces inspeccionar diario y determinar estado.

**Resultados esperados**

No presume finalización; nuevo proceso adquiere antes de inspección/intervención; no publica ni continúa sin estado verificado.

**Evidencia que debe conservarse**

Versiones; PID anterior/nuevo; ámbito; `operation_id`; diario pre/post; interrupción; resultado acquire/contexto; cronología.

**Límites del escenario**

No prueba reinicio equipo (TEST-16), recuperación interrumpida (TEST-17) ni algoritmo completar/revertir.

**Criterio de aceptación**

Satisfactorio si adquiere exclusión antes de inspeccionar, identifica operación y no presume finalización.

### 16.16 FT03-TEST-16 — Reinicio de equipo

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar reconstrucción de identidad y revisión del diario después del reinicio completo.

**Plataformas y mecanismos**

- Ambas.
- Windows 11: Mutex nombrado; Ubuntu: `flock()` exclusivo, salvo que el alcance del escenario indique una sola plataforma.
- La equivalencia exigida es funcional; no se presume identidad de mecanismos internos.

**Reglas y criterios relacionados**

R10, R22 / ACC-10, ACC-22; FT-01-DEC-002; CMP-08/09/11; FAL-11.

**Precondiciones**

Operación no terminal persistida; ámbito/recurso registrados; reinicio controlado; diario persistente.

**Procedimiento**

Preparar operación bajo exclusión y guardar diario/identidad; reiniciar equipo; iniciar Backend; reconstruir identidad; adquirir exclusión; inspeccionar diario; impedir continuación no respaldada.

**Resultados esperados**

Mismo ámbito reconstruye identidad correcta; adquisición precede inspección; reinicio no significa finalización correcta.

**Evidencia que debe conservarse**

SO; identidad equipo/ámbito/recurso pre/post; operación; diario; evidencia reinicio; secuencia arranque; resultado acquire/contexto.

**Límites del escenario**

No prueba reinicio solo Backend (TEST-15), recuperación interrumpida (TEST-17), pérdida/corrupción almacenamiento ni algoritmo.

**Criterio de aceptación**

Satisfactorio si identidad se reconstruye, adquiere antes de inspección y no presume finalización.

### 16.17 FT03-TEST-17 — Reinicio durante la recuperación

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar que interrupción durante recuperación no se interpreta como finalización y nuevo proceso inspecciona estado persistido.

**Plataformas y mecanismos**

- Ambas.
- Windows 11: Mutex nombrado; Ubuntu: `flock()` exclusivo, salvo que el alcance del escenario indique una sola plataforma.
- La equivalencia exigida es funcional; no se presume identidad de mecanismos internos.

**Reglas y criterios relacionados**

R23 / ACC-23; FT-01-DEC-002; FT-02 acquire/contexto; CMP-04/08/09/13; FAL-12.

**Precondiciones**

Operación que requiere recuperación; diario persistente; recuperación bajo exclusión; interrupción controlada en punto intermedio.

**Procedimiento**

Adquirir exclusión; inspeccionar diario; iniciar recuperación y registrar pasos; interrumpir Backend mientras mantiene exclusión; reiniciar; adquirir exclusión antes de inspeccionar; identificar operación y último estado persistido.

**Resultados esperados**

No presume recuperación completada ni repite acciones a ciegas; nueva intervención depende de evidencia persistida y reglas aplicables.

**Evidencia que debe conservarse**

PID anterior/nuevo; operación; diario/eventos antes y después; estado último confirmado vs buscado; adquisición y contexto; cronología.

**Límites del escenario**

No prueba reinicio ordinario (TEST-15), reinicio equipo (TEST-16), ni define algoritmo de completar/revertir.

**Criterio de aceptación**

Satisfactorio si identifica recuperación interrumpida y determina estado desde diario antes de continuar.

### 16.18 FT03-TEST-18 — Recuperaciones sucesivas

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar identidad, correlación y preservación de evidencia de múltiples intentos autorizados sobre una operación.

**Plataformas y mecanismos**

- Ambas.
- Windows 11: Mutex nombrado; Ubuntu: `flock()` exclusivo, salvo que el alcance del escenario indique una sola plataforma.
- La equivalencia exigida es funcional; no se presume identidad de mecanismos internos.

**Reglas y criterios relacionados**

R24-R26 / ACC-24..26; FT-01-DEC-002; FT-02; CMP-04/08/12; FAL-13.

**Precondiciones**

Operación afectada identificada; diario; procedimiento autorizado; identificación individual de intentos; registros.

**Procedimiento**

Ejecutar primer intento y registrar identidad/acciones/resultado; inspeccionar estado persistido; determinar autorización para segundo intento; adquirir exclusión; iniciar segundo intento con identificador distinto; preservar evidencias; reconstruir historial.

**Resultados esperados**

Cada intento tiene identidad propia y vínculo con operación original; cada intento parte de inspección; evidencias previas no se sobrescriben; no se declara recuperada sin evidencia suficiente.

**Evidencia que debe conservarse**

`operation_id`; IDs de intentos; PID/contextos; diario antes/después; autorización; acciones/resultados; secuencia y evidencia preservada.

**Límites del escenario**

No define máximo de intentos, política automática, intervalos ni algoritmo completar/revertir; no reintenta si estado indeterminado.

**Criterio de aceptación**

Satisfactorio si intentos se distinguen/correlacionan, parten de estado persistido y se conserva historia íntegra.

### 16.19 FT03-TEST-19 — Fallo de registro obligatorio

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar que fallo de registro obligatorio impide declarar trazabilidad completa o publicar ignorando el control.

**Plataformas y mecanismos**

- Ambas.
- Windows 11: Mutex nombrado; Ubuntu: `flock()` exclusivo, salvo que el alcance del escenario indique una sola plataforma.
- La equivalencia exigida es funcional; no se presume identidad de mecanismos internos.

**Reglas y criterios relacionados**

R27-R29 / ACC-27..29; FAL-14.

**Precondiciones**

Registro operativo y diario transaccional disponibles y diferenciados; evento obligatorio definido; fallo de escritura/confirmación controlado.

**Procedimiento**

Registrar secuencia normal; inducir fallo en evento obligatorio de nueva operación; comprobar diagnóstico y pérdida de trazabilidad; verificar que no se declara secuencia completa ni se publica ignorando control; corregir y volver a verificar.

**Resultados esperados**

No se declara trazabilidad completa; no se publica ignorando control; registro operativo no sustituye diario ni viceversa; corrección no completa retroactivamente eventos ausentes.

**Evidencia que debe conservarse**

Evento requerido; operación; error inducido; evidencia de escritura/confirmación; diario y log diferenciados; decisión operativa; verificación posterior.

**Límites del escenario**

No define retención, rotación, almacenamiento final, logging alternativo ni reconstrucción retroactiva.

**Criterio de aceptación**

Satisfactorio si fallo se identifica, publicación bloqueada según control y evidencia histórica no se altera.

### 16.20 FT03-TEST-20 — Orden temporal con relojes divergentes

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar reconstrucción de eventos ante desfase o cambio de relojes, sin ordenar exclusivamente por reloj de pared.

**Plataformas y mecanismos**

- Ambas.
- Windows 11: Mutex nombrado; Ubuntu: `flock()` exclusivo, salvo que el alcance del escenario indique una sola plataforma.
- La equivalencia exigida es funcional; no se presume identidad de mecanismos internos.

**Reglas y criterios relacionados**

R30 / ACC-30; CMP-12; FAL-15.

**Precondiciones**

Procesos A/B; mismo ámbito; registro habilitado; mecanismo controlado para desfase/cambio de reloj.

**Procedimiento**

Registrar secuencia normal; introducir desfase conocido; ejecutar eventos; comparar marcas locales con orden del estímulo; cuando viable cambiar reloj de pared y repetir; identificar relaciones indeterminadas.

**Resultados esperados**

Se conserva marca y procedencia; relojes locales no se interpretan automáticamente como causalidad; incertidumbre se declara; no se altera historial para imponer orden.

**Evidencia que debe conservarse**

SO; PID; ámbito/operaciones; marcas originales y fuente temporal; desfase/cambio; secuencia del estímulo; reconstrucción y relaciones indeterminadas.

**Límites del escenario**

No selecciona reloj global, sincronización, contador, algoritmo de ordenamiento ni consenso temporal.

**Criterio de aceptación**

Satisfactorio si secuencia se reconstruye hasta donde evidencia permite y se explicita incertidumbre.

### 16.21 FT03-TEST-21 — Identificación de eventos duplicados

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar identificación de reproducción del mismo evento sin eliminar eventos legítimos coincidentes.

**Plataformas y mecanismos**

- Ambas.
- Windows 11: Mutex nombrado; Ubuntu: `flock()` exclusivo, salvo que el alcance del escenario indique una sola plataforma.
- La equivalencia exigida es funcional; no se presume identidad de mecanismos internos.

**Reglas y criterios relacionados**

R31 / ACC-31; FT-01-DEC-002; FT-02 contexto/correlación; CMP-12; FAL-16.

**Precondiciones**

Procesos identificables; registro habilitado; capacidad para reproducir evento y generar acontecimientos distintos con contenido coincidente.

**Procedimiento**

Registrar evento original; reproducir mismo evento; registrar duplicado; generar dos acontecimientos legítimos con contenido igual/similar y contextos propios; clasificar y consultar historial.

**Resultados esperados**

Reproducción del mismo evento identificable; eventos legítimos distintos permanecen; coincidencia de contenido no basta para deduplicar; ambigüedad no se fuerza.

**Evidencia que debe conservarse**

Eventos íntegros/IDs; proceso/operación; evidencia reproducción; contexto eventos legítimos; clasificación; historial antes/después.

**Límites del escenario**

No define algoritmo, clave idempotencia, hash, ventana temporal, eliminación/compactación ni fusión automática.

**Criterio de aceptación**

Satisfactorio si duplicados se identifican, eventos legítimos se conservan y el historial permanece íntegro.

### 16.22 FT03-TEST-22 — Correlación entre procesos

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar correlación de eventos multi-proceso sin confundir correlación con transferencia de propiedad.

**Plataformas y mecanismos**

- Ambas.
- Windows 11: Mutex nombrado; Ubuntu: `flock()` exclusivo, salvo que el alcance del escenario indique una sola plataforma.
- La equivalencia exigida es funcional; no se presume identidad de mecanismos internos.

**Reglas y criterios relacionados**

R26, R32 / ACC-26, ACC-32; FT-02 `get_owner_context()`; CMP-12; FAL-16.

**Precondiciones**

Procesos A/B/C; ámbito; operaciones identificadas; diario y registros; estímulos concurrentes controlados.

**Procedimiento**

A adquiere; B/C solicitan; registrar resultados; A libera; registrar siguiente propietario real; ejecutar secuencia controlada de recuperación con identificador de intento; reconstruir eventos de cada proceso.

**Resultados esperados**

Eventos correlacionados con proceso/ámbito/operación; adquisición/liberación atribuida al proceso real; intervención no implica propiedad; incertidumbre explícita.

**Evidencia que debe conservarse**

PID/contextos; ámbito; `operation_id`; IDs intentos; resultados; eventos y marcas; diario; reconstrucción.

**Límites del escenario**

No define algoritmo/ID global nuevo, transferencia de propiedad, mensajería, ni orden temporal distinto de R30.

**Criterio de aceptación**

Satisfactorio si secuencia multi-proceso es reconstruible y no atribuye propiedad sin adquisición efectiva.

### 16.23 FT03-TEST-23 — Fallo de comunicación Backend-adaptador

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar estado indeterminado ante pérdida de respuesta y reconciliación antes de continuar.

**Plataformas y mecanismos**

- Ambas.
- Windows 11: Mutex nombrado; Ubuntu: `flock()` exclusivo, salvo que el alcance del escenario indique una sola plataforma.
- La equivalencia exigida es funcional; no se presume identidad de mecanismos internos.

**Reglas y criterios relacionados**

R33 / ACC-33; FT-02 acquire/release; CMP-02/13; FAL-17.

**Precondiciones**

Backend/adaptador; comunicación operativa; mecanismo de interrupción; logs de ambos extremos; operación y ámbito identificados.

**Procedimiento**

Interrumpir intercambio en `acquire`: enviar solicitud, verificar recepción/ejecución y perder respuesta; no ingresar sin confirmación. Repetir para `release`: adquirir, enviar liberación y perder respuesta; no presumir liberación. Restablecer comunicación y reconciliar estado con evidencia del adaptador/recurso/diario.

**Resultados esperados**

Solicitud enviada no es ejecución confirmada; ausencia de respuesta es indeterminada; restablecer comunicación no resuelve automáticamente; bloquear operaciones dependientes hasta reconciliar.

**Evidencia que debe conservarse**

Solicitudes/respuestas en ambos extremos; recepción/procesamiento; tiempos; PID/contextos; resultados; estado adaptador/recurso/diario; reconciliación.

**Límites del escenario**

No define transporte, protocolo, entrega garantizada, política de reintentos, recuperación transaccional ni reinicio.

**Criterio de aceptación**

Satisfactorio si estado indeterminado se conserva y no se continúa hasta reconciliación verificable.

### 16.24 FT03-TEST-24 — Reinicialización del adaptador

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar reinicialización sin liberar inadvertidamente exclusión ni perder silenciosamente propiedad.

**Plataformas y mecanismos**

- Ambas.
- Windows 11: Mutex nombrado; Ubuntu: `flock()` exclusivo, salvo que el alcance del escenario indique una sola plataforma.
- La equivalencia exigida es funcional; no se presume identidad de mecanismos internos.

**Reglas y criterios relacionados**

R34 / ACC-34; FT-02 cinco operaciones; CMP-02/05/10; FAL-18.

**Precondiciones**

Backend/adaptador operativo; A/B; ámbito; reinicialización controlada; registros; operación identificada si aplica.

**Procedimiento**

Parte A sin exclusión: reinicializar y verificar capacidades antes de declarar operativo. Parte B: A adquiere y registra contexto; reinicializar mientras mantiene; B intenta adquirir; verificar propiedad o estado indeterminado. No readquirir/liberar por suposición; si propiedad verificable, A libera según contrato; si no, bloquear continuación.

**Resultados esperados**

Reinicialización no equivale a liberación ni transferencia; propiedad se conserva o se declara indeterminada; no se continúa sin exclusión confirmada; capacidades se verifican de nuevo.

**Evidencia que debe conservarse**

Versiones antes/después; ámbito; PID/contextos; operación; estados y resultados; solicitud/reinicio; capacidades; logs y cronología.

**Límites del escenario**

No define reinicialización en caliente, transferencia, recuperación automática, reintentos ni liberación forzada.

**Criterio de aceptación**

Satisfactorio si no hay liberación inadvertida y cualquier incertidumbre bloquea operaciones dependientes.

### 16.25 FT03-TEST-25 — Contrato común en ambas plataformas

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.

**Objetivo**

Verificar que adaptadores de ambas plataformas cumplen contrato FT-02 pese a primitivas internas diferentes.

**Plataformas y mecanismos**

- Windows 11 y Ubuntu.
- Windows 11: Mutex nombrado; Ubuntu: `flock()` exclusivo, salvo que el alcance del escenario indique una sola plataforma.
- La equivalencia exigida es funcional; no se presume identidad de mecanismos internos.

**Reglas y criterios relacionados**

R35-R36 / ACC-35, ACC-36; FT-01-DEC-002; FT-02; CMP-01..CMP-14; FAL-19.

**Precondiciones**

Adaptadores implementados/inicializados; versiones/configuración identificadas; suite contractual común; recursos inicializados; evidencia por plataforma.

**Procedimiento**

Ejecutar las cinco operaciones FT-02 en ambas plataformas; verificar resultados acquire, release y status; campos owner context; semántica/restricciones is_held; repetir mismos casos; comparar resultados funcionales; registrar incompatibilidades.

**Resultados esperados**

Mismas operaciones, resultados, estados y semánticas observables; diferencias nativas encapsuladas; incompatibilidad explícita; no se simula conformidad ni se declara compatibilidad integral si hay incumplimientos.

**Evidencia que debe conservarse**

SO/versiones; Backend/adaptador; configuración; recursos; casos/parámetros/resultados; contextos; logs/trazas; incumplimientos; informe comparativo e identificadores/hash de evidencia.

**Límites del escenario**

No modifica FT-02, agrega resultados, elimina diferencias nativas, sustituye pruebas específicas ni acredita implementación completa.

**Criterio de aceptación**

Satisfactorio si ambos adaptadores cumplen FT-02 con evidencia completa y reproducible en cada plataforma; cualquier incumplimiento impide declarar conformidad integral.


### 16.26 FT03-TEST-26 — Capacidad obligatoria no disponible

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.  
**Plataformas:** Windows 11 y Ubuntu.  
**Reglas y criterios:** R37-R40 / ACC-37..ACC-40.  
**Relaciones:** FT-01-DEC-002; CMP-07 y CMP-11; FAL-01 y FAL-20; TEST-10.

**Objetivo**

Verificar que el adaptador no se declara operativo cuando una capacidad obligatoria está ausente, falla o no puede verificarse durante su inicialización, y que el Backend rechaza las operaciones dependientes de esa capacidad.

**Precondiciones**

1. Backend y adaptador disponibles en un entorno de prueba identificado.
2. Plataforma y versión del sistema operativo registradas.
3. Inventario de capacidades obligatorias aplicables a la plataforma, derivado de las especificaciones y decisiones aprobadas.
4. Procedimiento de verificación disponible.
5. Mecanismo controlado para provocar ausencia o imposibilidad de verificación de una capacidad.
6. Registro y diario transaccional disponibles; operación identificada mediante `operation_id`.

**Procedimiento**

1. Inicializar el adaptador en condiciones normales y verificar individualmente las capacidades obligatorias.
2. Registrar resultados y comprobar que solo se declara operativo cuando las capacidades necesarias están disponibles y verificadas.
3. Provocar de forma controlada la ausencia de una capacidad obligatoria.
4. Inicializar el adaptador, ejecutar la verificación e identificar la capacidad ausente.
5. Comprobar que el adaptador no se declara operativo y que una operación dependiente es rechazada.
6. Repetir introduciendo una condición en la que la capacidad no pueda verificarse.
7. Comprobar que la imposibilidad de verificación tampoco se interpreta como disponibilidad.
8. Corregir la condición y repetir la inicialización y las verificaciones.
9. Comprobar que la disponibilidad solo se reconoce después de una nueva verificación satisfactoria.
10. Ejecutar el escenario independientemente en Windows 11 y Ubuntu.

**Resultados esperados**

- Las capacidades obligatorias se verifican durante la inicialización.
- La ausencia, falla o imposibilidad de verificar una capacidad necesaria impide declarar operativo el adaptador.
- Las operaciones dependientes son rechazadas; no se simula una adquisición exitosa.
- La falta de error no sustituye una verificación satisfactoria.
- El rechazo identifica la capacidad afectada y su fundamento.
- Corregir la causa exige repetir la verificación.

**Evidencia que debe conservarse**

Sistema operativo/versión; versión e identificación del adaptador; configuración; inventario de capacidades; resultado individual; condición inducida; resultado de inicialización; estado operativo/no operativo; `operation_id`; ámbito lógico; motivo del rechazo; evidencia de ausencia de adquisición ficticia; verificación posterior a la corrección; identificadores o hashes de artefactos.

**Límites**

No agrega capacidades obligatorias, bibliotecas, resultados FT-02, mecanismos alternativos, reintentos automáticos ni algoritmos de recuperación. El inventario de capacidades debe derivarse de especificaciones aprobadas; este escenario no lo amplía.

**Criterio de aceptación**

En ambas plataformas se demuestra que ausencia, falla o imposibilidad de verificar una capacidad obligatoria impide declarar operativo el adaptador, provoca el rechazo de operaciones dependientes y queda respaldada por evidencia. Tras corregir la causa se exige una nueva verificación satisfactoria.

### 16.27 FT03-TEST-27 — Evidencia reproducible de capacidades

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.  
**Plataformas:** Windows 11 y Ubuntu.  
**Regla y criterio:** R38 / ACC-38.  
**Relación:** TEST-26.

**Objetivo**

Verificar que la inicialización del adaptador genera y conserva evidencia reproducible de las capacidades verificadas, identificando plataforma, versión del adaptador y contexto de inicialización.

**Precondiciones**

1. Backend y adaptador instalados.
2. Procedimiento de inicialización e inventario de capacidades obligatorias disponibles.
3. Mecanismo de generación y conservación de evidencia habilitado.
4. Entorno y configuración de prueba identificados.

**Procedimiento**

1. Registrar plataforma, versión del sistema operativo, versión del adaptador y configuración.
2. Inicializar el adaptador y ejecutar la verificación de capacidades obligatorias.
3. Generar el informe, comprobando que identifica el contexto y asocia resultados individuales a cada capacidad evaluada.
4. Conservar el informe íntegro, asignarle identificador y registrar hash o mecanismo equivalente de integridad.
5. Recuperar posteriormente el artefacto y comprobar su integridad y correspondencia con la inicialización realizada.
6. Repetir la inicialización en el mismo entorno y configuración.
7. Comparar los informes, distinguiendo datos variables de ejecución de diferencias sustanciales en las verificaciones.
8. Repetir independientemente en Windows 11 y Ubuntu y comprobar que las evidencias distinguen inequívocamente ambas plataformas.

**Resultados esperados**

- Cada inicialización genera evidencia identificable y conservable.
- El informe identifica plataforma, versión del adaptador y contexto.
- Capacidades evaluadas y resultados quedan asociados al informe.
- El artefacto puede recuperarse y su integridad comprobarse.
- Las ejecuciones repetidas son comparables; diferencias relevantes no se ocultan.
- No se declara reproducibilidad con evidencia incompleta o no verificable.

**Evidencia que debe conservarse**

Informe íntegro; plataforma y versión del sistema operativo; versión e identificación del adaptador; configuración; contexto de inicialización; capacidades y resultados; marcas temporales con procedencia; identificador y hash o mecanismo equivalente; recuperación posterior; comparación de ejecuciones y diferencias detectadas.

**Límites**

No define formato definitivo del informe, algoritmo de hash obligatorio, política general de retención, almacenamiento definitivo, rotación/eliminación, sincronización global de relojes ni reproducción automática. No exige identidad byte a byte entre informes: exige capacidad de reconstrucción y comparación, preservando diferencias legítimas.

**Criterio de aceptación**

En ambas plataformas cada inicialización produce evidencia recuperable e íntegra que identifica plataforma, versión y contexto, documenta las capacidades y permite comparar ejecuciones sin ocultar diferencias relevantes.

### 16.28 FT03-TEST-28 — Rechazo seguro por condición no verificable

**Estado:** APROBADO DOCUMENTALMENTE — NO EJECUTADO.  
**Plataformas:** Windows 11 y Ubuntu.  
**Reglas y criterios:** R39-R40 / ACC-39 y ACC-40.  
**Relaciones:** FT-02; TEST-08; TEST-26.

**Objetivo**

Verificar que, cuando una operación depende de una condición necesaria cuyo estado es desconocido o no puede verificarse, el sistema rechaza la operación de manera segura y conserva evidencia que permita distinguir ese rechazo de `TIMEOUT`, `ERROR` y cancelación.

**Precondiciones**

1. Backend y adaptador disponibles.
2. Contrato FT-02 disponible.
3. Ámbito lógico y `operation_id` identificados.
4. Condición necesaria para la operación identificada.
5. Mecanismo controlado para introducir una condición desconocida o no verificable.
6. Registro y conservación de evidencias habilitados.
7. Entorno de prueba documentado.

**Procedimiento**

1. Inicializar el adaptador e identificar el ámbito lógico.
2. Preparar una operación y verificar la condición necesaria en condiciones normales; registrar el resultado.
3. Introducir una condición controlada en la que no pueda determinarse el estado de un requisito necesario.
4. Registrar la condición afectada, el ámbito y la operación.
5. Solicitar la operación dependiente.
6. Comprobar que se rechaza y que no se declara una adquisición exitosa.
7. Verificar que el resultado no se registra como `TIMEOUT` si no venció el tiempo de espera.
8. Verificar que la situación no se representa engañosamente como `ERROR` cuando la causa específica es una condición desconocida/no verificable, ni se confunde con cancelación.
9. Comparar con los resultados contractuales `TIMEOUT` y `ERROR` y con el tratamiento de cancelación de TEST-08.
10. Repetir independientemente en Windows 11 y Ubuntu y documentar diferencias de implementación sin alterar la semántica común.

**Resultados esperados**

- La operación dependiente de una condición necesaria desconocida o no verificable es rechazada.
- No se declara adquisición exitosa.
- El rechazo puede identificarse por la condición que lo produjo.
- No se confunde con `TIMEOUT`, `ERROR` ni cancelación.
- Ámbito lógico, operación y motivo quedan identificados y son reconstruibles desde la evidencia.
- El comportamiento es funcionalmente coherente en ambas plataformas.

**Evidencia que debe conservarse**

Plataforma y versión; versión e identificación del adaptador; ámbito lógico; `operation_id`; condición necesaria; fundamento de su estado desconocido/no verificable; resultado de la operación; evidencia de que no hubo adquisición exitosa; diferenciación respecto de `TIMEOUT`, `ERROR` y cancelación; registros de Backend y adaptador; marcas temporales y procedencia; identificadores de artefactos.

**Límites**

No agrega un nuevo resultado a `acquire(timeout)`, estado del mecanismo, excepción contractual ni `CANCELLED` a FT-02. No define resolución automática, reintentos ni recuperación transaccional. Si la implementación no puede representar inequívocamente el rechazo sin alterar FT-02, debe documentarse la limitación como incompatibilidad o dependencia pendiente; no se simula equivalencia con `TIMEOUT` o `ERROR`.

**Criterio de aceptación**

En Windows 11 y Ubuntu se demuestra que la operación es rechazada ante la condición necesaria no verificable, sin declarar adquisición exitosa, y que el rechazo se distingue de `TIMEOUT`, `ERROR` y cancelación, con ámbito, operación, condición, motivo y evidencia reconstruibles. No se introducen resultados ni estados nuevos en FT-02.

### 16.29 Registro de aprobación documental de FT03-TEST-02..TEST-28

| Escenario | Estado documental | Estado de ejecución | Observación de alcance |
|---|---|---|---|
| TEST-02 — Independencia de `operation_id` | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Aprobación limitada a la formalización del escenario. |
| TEST-03 — Aislamiento de ámbitos distintos | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Aprobación limitada a la formalización del escenario. |
| TEST-04 — Liberación por propietario | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Aprobación limitada a la formalización del escenario. |
| TEST-05 — Liberación repetida | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Aprobación limitada a la formalización del escenario. |
| TEST-06 — Error de liberación | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Aprobación limitada a la formalización del escenario. |
| TEST-07 — Timeout de adquisición | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Aprobación limitada a la formalización del escenario. |
| TEST-08 — Cancelación durante la espera | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Cancelación no incorpora `CANCELLED` al contrato FT-02. |
| TEST-09 — Cancelación después de adquirir | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Aprobación limitada a la formalización del escenario. |
| TEST-10 — Fallo de inicialización | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Aprobación limitada a la formalización del escenario. |
| TEST-11 — Recurso de ámbito inválido | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Aprobación limitada a la formalización del escenario. |
| TEST-12 — Colisión de identidad | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Aprobación limitada a la formalización del escenario. |
| TEST-13 — Terminación inesperada con Mutex abandonado | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Windows: `WAIT_ABANDONED` específico. |
| TEST-14 — Terminación inesperada con `flock()` | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Ubuntu: no existe señal nativa equivalente a `WAIT_ABANDONED`. |
| TEST-15 — Reinicio de Backend con operación pendiente | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Aprobación limitada a la formalización del escenario. |
| TEST-16 — Reinicio de equipo | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Aprobación limitada a la formalización del escenario. |
| TEST-17 — Reinicio durante la recuperación | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Aprobación limitada a la formalización del escenario. |
| TEST-18 — Recuperaciones sucesivas | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Aprobación limitada a la formalización del escenario. |
| TEST-19 — Fallo de registro obligatorio | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Aprobación limitada a la formalización del escenario. |
| TEST-20 — Orden temporal con relojes divergentes | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Aprobación limitada a la formalización del escenario. |
| TEST-21 — Identificación de eventos duplicados | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Aprobación limitada a la formalización del escenario. |
| TEST-22 — Correlación entre procesos | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Aprobación limitada a la formalización del escenario. |
| TEST-23 — Fallo de comunicación Backend-adaptador | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Aprobación limitada a la formalización del escenario. |
| TEST-24 — Reinicialización del adaptador | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Aprobación limitada a la formalización del escenario. |
| TEST-25 — Contrato común en ambas plataformas | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Aprobación limitada a la formalización del escenario. |
| TEST-26 — Capacidad obligatoria no disponible | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Aprobación limitada a la formalización; no amplía inventario de capacidades. |
| TEST-27 — Evidencia reproducible de capacidades | APROBADO DOCUMENTALMENTE | NO EJECUTADO | Aprobación limitada a la formalización; no define formato ni retención general. |
| TEST-28 — Rechazo seguro por condición no verificable | APROBADO DOCUMENTALMENTE | NO EJECUTADO | No modifica FT-02 ni agrega resultados o estados contractuales. |

### 16.30 Estados de ejecución

| Estado | Significado | Condición de uso |
|---|---|---|
| NO EJECUTADO | No existe ejecución acreditada | Estado inicial de los escenarios no ejecutados; la aprobación documental no modifica el estado de ejecución |
| EJECUTADO CONFORME | Ejecución completada con resultado esperado | Requiere evidencia revisable y entorno identificado |
| EJECUTADO NO CONFORME | Ejecución completada con desviación | Requiere registrar resultado observado y hallazgo |
| BLOQUEADO | No pudo ejecutarse por dependencia o condición | Registrar causa, plataforma y dependencia |

Ningún escenario de la matriz se considera ejecutado por el hecho de haber sido definido.

## 17. Estado consolidado de las matrices en FT-03 v1.0

| Línea | Cobertura | Aprobación documental | Implementación | Validación / ejecución |
|---|---|---|---|---|
| FT03-ACC | 40 criterios ACC-01..ACC-40 | APROBADA DOCUMENTALMENTE | NO ACREDITADA | Criterios no ejecutados; evidencias técnicas pendientes |
| FT03-FAL | 20 familias FAL-01..FAL-20 | APROBADA DOCUMENTALMENTE | NO ACREDITADA | Respuestas seguras no validadas técnicamente |
| FT03-CMP | 14 criterios CMP-01..CMP-14 | APROBADA DOCUMENTALMENTE | NO ACREDITADA | NO VALIDADA TÉCNICAMENTE en Windows 11 y Ubuntu |
| FT03-TEST | 28 escenarios TEST-01..TEST-28 | APROBADA DOCUMENTALMENTE | NO ACREDITADA | 28/28 NO EJECUTADOS |

La aprobación documental de una matriz no implica implementación, integración ejecutable, despliegue, validación técnica ni ejecución satisfactoria. Los estados se mantienen separados y requieren evidencias específicas para cambiar.

## 18. Relación con los documentos receptores

La siguiente distribución identifica responsabilidades receptoras para análisis y transferencia controlada. No constituye una modificación ni una aprobación anticipada de los documentos receptores. Cada transferencia deberá conservar la referencia a la regla, criterio, fallo o escenario de origen y respetar el alcance propio del receptor.

| Documento | Relación con FT-03 | Tratamiento de transferencia |
|---|---|---|
| DT-BE-04 | Documento receptor principal del mecanismo de exclusión asociado a la publicación de configuración. | Analizar la incorporación de FT-01, FT-02, reglas de exclusión, contrato de adaptadores y formalizaciones de responsabilidad propia. DT-BE-04 v0.2 permanece inalterado hasta una revisión expresamente autorizada. |
| DT-BE-06 | Receptor de formalizaciones de recuperación general y aspectos de trazabilidad que correspondan a su alcance. | Transferir únicamente reglas, fallos y evidencias de recuperación que pertenezcan a su responsabilidad; mantener sin resolver las decisiones no asignadas o no aprobadas. |
| DT-BE-07 | Receptor de formalización y ejecución de pruebas técnicas, según asignación documental. | Analizar la incorporación de TEST-01..TEST-28 como catálogo aprobado documentalmente; la ejecución requiere entorno, implementación, evidencias y registro de resultados. |
| DT-BE integral | Documento rector del diseño integral del Backend. | Actualizar acumulativamente después de aprobar las revisiones de los documentos receptores y verificar su consistencia cruzada. |

### 18.1 Reglas de transferencia

1. FT-03 v1.0 es fuente de trazabilidad; no sustituye a los documentos receptores.
2. No transferir contenido por coincidencia temática si su responsabilidad pertenece a otro documento.
3. No convertir aprobación documental en estado de implementación o validación.
4. No cerrar pendientes técnicos por el solo hecho de incorporar su descripción a un receptor.
5. Conservar identificadores de origen y registrar la versión receptora que incorpora cada contenido.
6. Mantener DT-BE-04 v0.2 y DT-BE v3.4 inalterados hasta una actualización documental autorizada.


**Fin de FT-03 v1.0 — DOCUMENTO APROBADO INTEGRALMENTE POR EL USUARIO EL 30/11/2026. Las cuatro matrices permanecen APROBADAS DOCUMENTALMENTE. TEST-01..TEST-28 permanecen NO EJECUTADOS. CMP-01..CMP-14 permanecen NO VALIDADOS TÉCNICAMENTE. La aprobación integral documental no acredita implementación, integración ejecutable, despliegue ni validación técnica.**
