# DT-BE-05 — Gestión de estados, disponibilidad y ciclo de vida de agentes

| Campo | Valor |
|---|---|
| **Código** | DT-BE-05 |
| **Título** | Gestión de estados, disponibilidad y ciclo de vida de agentes |
| **Iniciativa** | FE-03.1 — Backend |
| **Versión** | 0.1 |
| **Fecha** | 14/11/2026 |
| **Estado** | **BORRADOR PARA REVISIÓN** |
| **Arquitectura de referencia** | DT-BE-01 v0.3 — APROBADO |
| **Organización del Backend** | DT-BE-02 v0.1 — APROBADO |
| **Contratos REST** | DT-BE-03 v0.1 — APROBADO |
| **Gestión de configuración** | DT-BE-04 v0.1 — APROBADO |
| **Referencias funcionales/técnicas** | DES-M16 v0.4; DES-M20 v0.8; FE03-DEC-006, FE03-DEC-007 y FE03-DEC-008; ARC-002, ARC-003, ARC-005 y ARC-006 |
| **Ubicación documental** | `GIAR-ORION/Documents/02_DESIGN/M01/FE-03_Backend/` |
| **Artefacto fuente** | Este archivo Markdown (`.md`) |

> **Nota de estado:** este documento formaliza una propuesta técnica a partir de los modelos funcionales y arquitectónicos de referencia. Los estados administrativos y operativos enumerados en DES-M16 v0.4 se preservan con sus nombres y significados. Los mecanismos de supervisión, detección, transición, arranque, parada, recuperación y publicación que no estén definidos expresamente en las referencias se identifican como propuestas. La aprobación de este documento no implicará implementación ni pruebas superadas.

## 1. Propósito

Definir cómo el Backend representa, consulta, supervisa y comunica el estado de los agentes de GIAR-ORION, manteniendo separadas las dimensiones siguientes:

1. Registro administrativo.
2. Visibilidad en la interfaz.
3. Habilitación administrativa y ciclo de vida.
4. Disponibilidad operativa.
5. Estado de ejecución y actividad.
6. Estado del proceso o mecanismo runtime, cuando corresponda.

El documento establece responsabilidades, modelo de estados, reglas de elegibilidad para recibir solicitudes, detección de indisponibilidad, ciclo de vida observable, integración con los procesos externos y límites de autoridad del Backend.

## 2. Alcance y exclusiones

### 2.1 Incluido

- Modelo de estado administrativo definido por DES-M16.
- Modelo de estado operativo definido por DES-M16.
- Separación entre visibilidad, habilitación, disponibilidad y actividad.
- Representación de procesos y modalidades runtime.
- Supervisión y comprobación de disponibilidad.
- Detección de cambios de estado.
- Reglas de admisión y enrutamiento de solicitudes.
- Ciclo de vida operativo observado por Backend.
- Integración con ORION y agentes especializados.
- Gestión de fallos, recuperación y trazabilidad.
- Contratos conceptuales y relación con DT-BE-03.

### 2.2 Fuera del alcance

- Modificar el registro general o la configuración de visualización: DT-BE-04 y DES-M16.
- Redefinir las transiciones de tareas e inferencias de Model Manager: DES-M20, DT-05.
- Implementar la coordinación multiagente: responsabilidad de ORION CORE.
- Definir el gestor externo de arranque: sólo se especifica su interacción con Backend.
- Establecer permisos completos, autenticación, secretos y políticas de seguridad: DT-BE-06.
- Definir persistencia, retención y auditoría integral: DT-BE-06.
- Implementar mecanismos concretos de supervisión o recuperación.
- Afirmar que todos los agentes ya están implementados o ejecutables.

## 3. Referencias y decisiones aplicables

### 3.1 Decisiones de FE-03

| Referencia | Disposición aplicable | Estado |
|---|---|---|
| FE03-DEC-006 | El Backend debe admitir agentes ejecutados como procesos independientes mediante adaptadores; no se exige esa modalidad para todos desde el inicio. | APROBADA |
| FE03-DEC-007 | Un gestor de arranque independiente inicia Backend y ORION como procesos separados. Backend supervisa la disponibilidad de ORION y se comunica mediante adaptador; no inicia ORION. | APROBADA |
| FE03-DEC-008 | La conversación individual directa con un agente y la coordinación multiagente son flujos distintos. | APROBADA |

### 3.2 Decisiones de DES-M20

| Referencia | Disposición aplicable | Estado |
|---|---|---|
| ARC-002 | ORION CORE se implementa inicialmente como aplicación modular. Los agentes pueden ejecutarse como procesos independientes cuando se justifique; la arquitectura permite distribución progresiva. | APROBADA |
| ARC-003 | La comunicación entre agentes especializados pasa inicialmente por el Message Broker de ORION CORE. | APROBADA |
| ARC-005 | JSON es el formato común de intercambio de mensajes; no determina transporte ni topología. | APROBADA |
| ARC-006 | Los agentes especializados implementan un contrato común mínimo de identidad, registro, capacidades, comunicación, estados y permisos, conservando libertad sobre su arquitectura interna. | APROBADA |

### 3.3 Modelo de DES-M16

DES-M16 v0.4 distingue expresamente:
- ciclo de vida administrativo: `REGISTERED`, `ACTIVE`, `DISABLED`, `DEPRECATED`, `RETIRED`;
- estado operativo dinámico determinado por Backend: `INITIALIZING`, `READY`, `BUSY`, `DEGRADED`, `UNAVAILABLE`, `ERROR`;
- configuración de visualización separada del registro y de la habilitación.

DT-BE-05 conserva esos catálogos. No incorpora en ellos estados procedentes de propuestas anteriores si no forman parte del catálogo funcional vigente.

## 4. Modelo conceptual de estados

### 4.1 Dimensiones independientes

| Dimensión | Fuente o responsable | Naturaleza | Ejemplos |
|---|---|---|---|
| Registro | `agents_registry.json` | Administrativa | Agente reconocido por la plataforma. |
| Visibilidad | `agents_display.json` | Presentación | Incluido o no en la selección de agentes visibles. |
| Ciclo de vida administrativo | Registro validado | Administrativa | `REGISTERED`, `ACTIVE`, `DISABLED`, `DEPRECATED`, `RETIRED`. |
| Estado operativo | Backend a partir de evidencias runtime | Dinámica | `INITIALIZING`, `READY`, `BUSY`, `DEGRADED`, `UNAVAILABLE`, `ERROR`. |
| Ejecución/runtime | Mecanismo de ejecución y adaptador | Técnica | Proceso no observado, iniciado, activo, finalizando o finalizado. |
| Actividad de tarea | Agente / ORION CORE / Model Manager según el flujo | Funcional | Tarea aceptada o en ejecución; no equivale por sí sola al estado operativo del agente. |

La interfaz no debe inferir una dimensión a partir de otra. Por ejemplo:
- estar visible no significa estar habilitado;
- estar habilitado no significa estar disponible;
- estar disponible no significa estar libre de tareas;
- estar registrado no significa que exista una implementación ejecutable;
- un proceso activo no demuestra por sí solo que el agente esté listo para recibir solicitudes.

### 4.2 Modelo lógico

```text
REGISTRO ADMINISTRATIVO
        │
        ├── IDENTIDAD / TIPO / RUNTIME DECLARADO
        │
        ▼
CICLO DE VIDA ADMINISTRATIVO
        │
        ├── REGISTERED
        ├── ACTIVE
        ├── DISABLED
        ├── DEPRECATED
        └── RETIRED
        │
        ▼
ELEGIBILIDAD PARA OPERAR
        │
        ├── Verificación de configuración
        ├── Verificación de runtime
        ├── Comprobación de disponibilidad
        └── Comprobación de permisos/capacidades
        │
        ▼
ESTADO OPERATIVO DINÁMICO
        ├── INITIALIZING
        ├── READY
        ├── BUSY
        ├── DEGRADED
        ├── UNAVAILABLE
        └── ERROR

VISIBILIDAD EN UI: dimensión paralela determinada por agents_display.json.
```

## 5. Ciclo de vida administrativo

### 5.1 Catálogo normativo

| Estado | Significado | `enabled` |
|---|---|---:|
| `REGISTERED` | Agente registrado, aún no habilitado para operar. | `false` |
| `ACTIVE` | Agente habilitado administrativamente. | `true` |
| `DISABLED` | Agente deshabilitado. | `false` |
| `DEPRECATED` | Agente obsoleto, en proceso de retirada. | `false` |
| `RETIRED` | Agente retirado. | `false` |

La relación entre `lifecycle_state` y `enabled` es la establecida por DES-M16 v0.4. Backend debe validar su coherencia al cargar o actualizar el registro.

### 5.2 Efectos administrativos

- `REGISTERED`: el agente forma parte del registro, pero no está habilitado para operar.
- `ACTIVE`: está habilitado administrativamente. Esto no prueba disponibilidad operativa.
- `DISABLED`: no debe recibir nuevas solicitudes de ejecución.
- `DEPRECATED`: está en proceso de retirada y no debe tratarse como un agente normalmente elegible para nuevas asignaciones.
- `RETIRED`: está retirado; no debe recibir nuevas solicitudes.

Las restricciones de administración, aprobación y reversión de estos estados corresponden a M16 y a DT-BE-06. DT-BE-05 no habilita al Backend a modificar por sí mismo el estado administrativo.

### 5.3 Transiciones administrativas

DES-M16 v0.4 define los estados y su coherencia con `enabled`, pero no establece en el contenido revisado una matriz completa de transiciones permitidas. Por tanto:

- no se declara aquí una matriz de transiciones administrativas aprobada;
- las operaciones administrativas deberán validarse contra las reglas de M16;
- la autorización para cambiar el ciclo de vida no se deriva de la capacidad técnica del Backend;
- ORION está protegido frente a deshabilitación mediante administración ordinaria, conforme a DES-M16.

La matriz detallada de transiciones administrativas permanece pendiente de especificación funcional de M16 si no existe una decisión posterior que la formalice.

## 6. Estado operativo

### 6.1 Catálogo de DES-M16

El estado operativo es dinámico y lo determina el Backend. No debe confundirse con `lifecycle_state`.

| Estado | Interpretación operativa propuesta para el Backend |
|---|---|
| `INITIALIZING` | Se están preparando o verificando los componentes necesarios para que el agente opere. |
| `READY` | Hay evidencia suficiente de que el agente puede recibir una nueva solicitud compatible. |
| `BUSY` | El agente está ejecutando una o más operaciones y su capacidad disponible depende de sus límites declarados. |
| `DEGRADED` | El agente puede responder parcialmente, pero existe una condición que reduce sus capacidades o confiabilidad. |
| `UNAVAILABLE` | No existe evidencia suficiente de que pueda aceptar solicitudes en ese momento. |
| `ERROR` | Se detectó una condición de error operativo que requiere tratamiento o diagnóstico. |

Los nombres del catálogo provienen de DES-M16 v0.4. Las interpretaciones operativas de la tabla desarrollan el significado técnico para Backend y deberán contrastarse con el contrato común de agentes.

### 6.2 Estado inicial desconocido

Se propone que el Backend mantenga internamente un valor de observación `UNKNOWN` antes de obtener evidencia suficiente, sin incorporarlo al catálogo operativo publicado de DES-M16. Este valor no debe confundirse con `UNAVAILABLE`:
- `UNKNOWN`: todavía no se ha determinado el estado.
- `UNAVAILABLE`: la comprobación ha concluido que el agente no está disponible.

La publicación de `UNKNOWN` hacia el Frontend y su inclusión en el esquema de estado requieren aprobación específica. Hasta entonces es un estado interno propuesto.

### 6.3 Evidencia para determinar estado

El Backend no debe declarar `READY` sólo porque:
- el agente figure como `ACTIVE`;
- el punto de entrada exista;
- el proceso esté creado;
- el puerto esté abierto;
- haya respondido una comprobación superficial de proceso.

La determinación debe basarse en una señal de salud o respuesta funcional del adaptador, con identidad del agente y evidencia temporal. El mecanismo exacto depende del contrato común de agentes y del transporte seleccionado.

## 7. Visibilidad, habilitación y elegibilidad

### 7.1 Visibilidad

`agents_display.json` determina la selección y orden de los cinco agentes especializados visibles. No controla la habilitación ni sustituye al registro.

El Backend debe proporcionar al Frontend por separado:
- pertenencia a la lista visible;
- posición de visualización;
- ciclo de vida administrativo;
- estado operativo;
- capacidades declaradas pertinentes.

ORION es el coordinador central y no forma parte de la selección administrativa de cinco agentes especializados visibles.

### 7.2 Regla de elegibilidad

Se propone considerar elegible para recibir una nueva solicitud directa a un agente cuando se cumplan todas las condiciones aplicables:

1. Está registrado y su configuración es válida.
2. Su `lifecycle_state` es `ACTIVE` y `enabled` es `true`.
3. El runtime declarado es coherente y sus rutas requeridas han superado las validaciones físicas de M16.
4. El adaptador identifica inequívocamente al agente.
5. El estado operativo es `READY`, o `BUSY` cuando el contrato del agente admita concurrencia y exista capacidad.
6. La solicitud corresponde a una capacidad declarada.
7. La operación está autorizada.
8. No existe una condición de seguridad o integridad que impida el despacho.

La visibilidad en la interfaz no es requisito técnico de elegibilidad. Un agente puede no estar visible y, aun así, existir en el registro; el acceso a él seguirá sujeto a permisos y reglas de producto.

### 7.3 Casos no elegibles

| Condición | Resultado propuesto |
|---|---|
| `REGISTERED` | No admitir ejecución; requiere habilitación administrativa. |
| `DISABLED` | Rechazar nuevas solicitudes. |
| `DEPRECATED` | No admitir nuevas asignaciones ordinarias; permitir sólo acciones de retirada autorizadas. |
| `RETIRED` | Rechazar solicitudes. |
| `INITIALIZING` | No admitir nuevas solicitudes hasta disponer de estado operativo válido. |
| `UNAVAILABLE` | No despachar; informar indisponibilidad. |
| `ERROR` | No despachar salvo operación de diagnóstico autorizada. |
| `DEGRADED` | Admitir sólo si la capacidad requerida sigue disponible y la política lo permite. |
| `BUSY` | Depende de límites de concurrencia/capacidad del agente. |

Los resultados HTTP concretos se resolverán en DT-BE-03/DT-BE-06.

## 8. Runtime y modalidad de ejecución

### 8.1 Datos declarados en el registro

DES-M16 v0.4 define dentro de `runtime`:
- `agent_root`;
- `entry_point`;
- `working_directory`;
- `execution_mode`.

Las rutas son relativas a la raíz `GIAR-ORION` y no deben permitir escapar del directorio raíz mediante rutas absolutas no autorizadas o traversal (`..`).

`entry_point` puede ser `null` para agentes todavía no implementados. Un agente `ACTIVE` debe tener un punto de entrada de tipo string y Backend debe verificar su existencia física.

### 8.2 Modos declarados

| `execution_mode` | Significado general |
|---|---|
| `local_process` | Ejecución como proceso local independiente. |
| `local_embedded` | Ejecución integrada en el proceso anfitrión. |
| `remote` | Ejecución en un destino remoto. |
| `container` | Ejecución dentro de un contenedor. |

DES-M16 v0.4 indica que la modalidad inicial prevista para los seis agentes es `local_process`. Esto es una declaración de configuración, no evidencia de que los seis estén implementados o ejecutándose.

### 8.3 Independencia entre modalidad y estado

El Backend no debe inferir el estado operativo sólo a partir de `execution_mode`. Cada modalidad requiere un adaptador capaz de obtener evidencia apropiada.

La implementación de supervisión debe respetar ARC-002: no todos los agentes tienen que separarse en procesos independientes de forma permanente si la arquitectura justifica otra modalidad.

## 9. Responsabilidades del Backend y límites de autoridad

### 9.1 Responsabilidades

El Backend deberá:
- cargar la configuración validada desde `Interfaces/Configuration/`;
- mantener una representación en memoria de estado administrativo y operativo;
- comprobar la existencia y coherencia de runtime cuando corresponda;
- consultar los adaptadores para obtener evidencia operativa;
- normalizar la información de estado;
- decidir si una solicitud puede despacharse;
- exponer el estado al Frontend;
- registrar cambios, errores y transiciones relevantes;
- detectar pérdida de comunicación y condiciones de timeout;
- evitar declarar recuperación sin evidencia;
- preservar la separación entre el estado del agente y el estado de sus tareas.

### 9.2 Límites

El Backend:
- no reemplaza la coordinación multiagente de ORION;
- no implementa un segundo Message Broker;
- no accede a detalles privados de la arquitectura de los agentes;
- no modifica directamente el ciclo de vida administrativo salvo mediante operaciones administrativas autorizadas;
- no inicia ORION;
- no asume el control del ciclo de vida interno de agentes integrados en ORION CORE;
- no declara que una tarea se completó sólo porque el agente volvió a estar disponible.

## 10. Supervisión y comprobación de salud

### 10.1 Objetivo

Obtener evidencia actualizada para determinar el estado operativo y detectar condiciones de indisponibilidad, degradación o error.

### 10.2 Mecanismos conceptuales

Se contemplan, sin seleccionar todavía una implementación:
- consulta de salud mediante el adaptador;
- eventos de estado emitidos por el agente;
- respuesta a solicitudes de diagnóstico;
- supervisión de proceso cuando `execution_mode = local_process`;
- combinación de señales cuando una sola no sea suficiente.

Un proceso vivo no equivale necesariamente a agente saludable. La comprobación de salud debe tener en cuenta la capacidad real de responder a la interfaz común.

### 10.3 Frecuencia y timeout

El intervalo de supervisión, timeout, umbral de fallos consecutivos, ventana de recuperación y tratamiento de comprobaciones tardías quedan pendientes de medición y definición. No se fijan valores arbitrarios en esta versión.

### 10.4 Pérdida de comunicación

Ante una falta de respuesta:
1. El Backend registra el intento y el instante.
2. Aplica el timeout configurado.
3. Repite la comprobación sólo conforme a una política definida.
4. No declara `UNAVAILABLE` por un único evento aislado sin considerar la política de tolerancia.
5. Cuando se cumpla el criterio de indisponibilidad, actualiza el estado operativo y evita nuevas asignaciones.
6. Registra la evidencia que motivó la transición.

La cantidad de intentos y los umbrales concretos quedan pendientes.

## 11. Ciclo de vida operativo observado

### 11.1 Secuencia conceptual

```text
Configuración cargada y validada
              │
              ▼
       INITIALIZING
              │
       Comprobación de salud
          ┌───┴────┐
          │        │
       Correcta   Fallida
          │        │
          ▼        ▼
        READY    ERROR / UNAVAILABLE
          │
   Solicitud admitida
          │
          ▼
         BUSY
          │
    Operación finaliza
       ┌──┴───────┐
       │          │
    Salud OK   Degradación/error
       │          │
       ▼          ▼
     READY     DEGRADED / ERROR
```

Este diagrama describe el estado operativo observado, no una máquina de estados normativa completa. Las transiciones exactas, eventos y condiciones deben cerrarse con el contrato común de agentes.

### 11.2 Transiciones conceptuales

| Estado actual | Evento/evidencia | Estado siguiente posible | Observación |
|---|---|---|---|
| `INITIALIZING` | Comprobación funcional satisfactoria | `READY` | Requiere evidencia positiva. |
| `INITIALIZING` | Fallo de inicialización | `ERROR` | Debe registrarse la causa. |
| `INITIALIZING` | Timeout de inicialización | `UNAVAILABLE` o `ERROR` | Diferenciación pendiente según evidencia. |
| `READY` | Se admite una operación | `BUSY` | Depende del modelo de concurrencia. |
| `BUSY` | Finalizan operaciones y salud satisfactoria | `READY` | No implica que todas las tareas hayan sido exitosas. |
| `BUSY` | Capacidad parcial o dependencia degradada | `DEGRADED` | Debe identificarse la capacidad afectada. |
| `READY` / `BUSY` | Pérdida confirmada de comunicación | `UNAVAILABLE` | Aplicar umbrales definidos. |
| Cualquier estado operativo | Error recuperable/no recuperable | `DEGRADED` o `ERROR` | Clasificación pendiente del contrato de agente. |
| `UNAVAILABLE` | Recuperación confirmada | `INITIALIZING` | Revalidar antes de volver a `READY`. |
| `ERROR` | Recuperación o reinicialización autorizada | `INITIALIZING` | No borrar el registro del error. |

Esta tabla es una propuesta de transiciones operativas. No modifica el catálogo administrativo de DES-M16.

## 12. Proceso de arranque y separación de procesos

### 12.1 Gestor externo de arranque

FE03-DEC-007 establece que un gestor de arranque independiente inicia Backend y ORION como procesos separados. El Backend no inicia ORION ni incorpora su código. Esta separación tampoco modifica los puntos de entrada de los agentes: `main_multilinea.py` continúa siendo la entrada oficial vigente de ORION-ROBOTICS; el `main.py` de ese agente es una versión anterior.

```text
             GESTOR DE ARRANQUE EXTERNO
                    │          │
                    ▼          ▼
              BACKEND        ORION
                    │          │
                    │          └── ORION CORE
                    │                │
                    │                └── Message Broker
                    │
                    └── Adaptador de integración/supervisión
```

### 12.2 Arranque del Backend

El Backend deberá:
1. iniciar su aplicación;
2. cargar y validar la configuración global;
3. ensamblar adaptadores;
4. comprobar las dependencias necesarias para prestar servicio;
5. comenzar la supervisión de agentes conforme a su configuración;
6. publicar su propio estado de salud.

La secuencia exacta y el comportamiento ante fallos de configuración se rigen por DT-BE-04 y DT-BE-06.

### 12.3 Arranque de ORION

El gestor externo inicia ORION de forma independiente. Backend puede consultar su disponibilidad mediante el adaptador correspondiente.

Si ORION no está disponible, Backend no debe intentar iniciarlo automáticamente bajo el diseño aprobado. Las políticas de degradación de servicios y continuidad de conversaciones individuales se rigen por FE03-DEC-008 y DT-BE-06.

### 12.4 Apagado y reinicio

La autoridad para detener o reiniciar Backend y ORION, el orden de apagado, los tiempos de espera, el tratamiento de tareas en curso y la recuperación tras reinicio no quedan definidos por FE03-DEC-007. Deben especificarse en DT-BE-06 y en el diseño del gestor externo.

## 13. Conversación directa y coordinación multiagente

### 13.1 Conversación directa con agente especializado

El Backend puede enrutar una conversación individual al agente especializado seleccionado mediante su adaptador, sin requerir que ORION actúe como interlocutor de esa conversación.

Para ello, el agente debe ser elegible según la sección 7 y el flujo no debe depender de un servicio que esté indisponible.

### 13.2 Coordinación multiagente

Cuando el destino es ORION, éste decide si resuelve la solicitud o coordina la participación de otros agentes. La coordinación multiagente corresponde a ORION CORE.

### 13.3 Comunicación entre agentes

La comunicación entre agentes especializados pasa inicialmente por el Message Broker de ORION CORE, conforme a ARC-003. El Backend no crea un canal punto a punto alternativo ni reemplaza el Broker.

### 13.4 Estados de ORION

ORION es el coordinador central y no forma parte de los cinco agentes especializados visibles. Su disponibilidad debe ser supervisada separadamente mediante el adaptador, sin confundir:
- proceso ORION iniciado;
- ORION CORE disponible;
- Message Broker operativo;
- ORION listo para aceptar solicitudes;
- capacidad de coordinación multiagente disponible.

Los indicadores exactos y las dependencias que componen la salud de ORION CORE requieren contrato específico con M20.

## 14. Adaptadores y contrato común de estado

### 14.1 Principio

El Backend utiliza adaptadores para consultar y normalizar la información de agentes. La arquitectura interna de un agente no debe ser visible para la capa de aplicación.

### 14.2 Operaciones conceptuales

| Operación | Propósito |
|---|---|
| `get_status` | Obtener el estado operativo declarado/observado por el agente. |
| `health_check` | Comprobar la capacidad de respuesta del agente. |
| `get_capabilities` | Consultar capacidades declaradas y disponibles. |
| `get_runtime_info` | Obtener información del mecanismo de ejecución cuando esté soportado. |
| `submit_message` | Entregar una solicitud conforme al contrato de DT-BE-03. |
| `get_operation` | Consultar el estado de una operación enviada. |
| `cancel_operation` | Solicitar cancelación cuando el destino la soporte. |

Los nombres son operaciones conceptuales, no una obligación de nombres de métodos Python.

### 14.3 Modelo normalizado propuesto

```json
{
  "agent_id": "ORION-ROBOTICS",
  "lifecycle_state": "ACTIVE",
  "enabled": true,
  "visible": true,
  "operational_state": "READY",
  "execution_mode": "local_process",
  "runtime_observation": {
    "process_observed": true,
    "last_health_check": "2026-11-14T12:00:00Z",
    "last_successful_response": "2026-11-14T12:00:00Z"
  },
  "capabilities": [],
  "status_reason": null
}
```

Este modelo es ilustrativo. Los campos definitivos, valores opcionales, seguridad y contrato REST se consolidarán con DT-BE-03 y DT-BE-06. `process_observed` sólo tiene sentido para modalidades que utilicen procesos supervisables.

## 15. Publicación y consulta de estados por Frontend

### 15.1 Responsabilidad

El Backend es la fuente de estado operativo para el Frontend. El Frontend consulta o recibe la información y la presenta; no calcula por su cuenta la salud del agente.

### 15.2 Mecanismo de actualización

DES-M16 contempla que el Frontend consulte y presente agentes y estados. La parte general del Administration Center de DES-M16 establece un mecanismo híbrido de eventos del sistema y consultas periódicas de respaldo, pero los contratos técnicos, frecuencia y transporte quedan pendientes.

DT-BE-05 adopta ese principio funcional sin seleccionar todavía SSE, WebSocket ni otro transporte. La consulta REST definida en DT-BE-03 puede utilizarse para obtener una instantánea; la entrega de eventos requiere contrato complementario.

### 15.3 Endpoints candidatos

| ID | Método | Ruta candidata | Finalidad | Estado |
|---|---|---|---|---|
| AG-API-001 | `GET` | `/api/v1/agents` | Consultar agentes y resumen de estados según permisos. | PROPUESTA |
| AG-API-002 | `GET` | `/api/v1/agents/{agent_id}` | Consultar detalle administrativo/operativo del agente. | PROPUESTA |
| AG-API-003 | `GET` | `/api/v1/agents/{agent_id}/status` | Consultar estado operativo actual y su evidencia temporal. | PROPUESTA |
| AG-API-004 | `GET` | `/api/v1/agents/{agent_id}/health` | Consultar el último resultado de comprobación de salud. | PROPUESTA |
| AG-API-005 | `POST` | `/api/v1/agents/{agent_id}/diagnostics` | Solicitar diagnóstico autorizado, si el contrato del agente lo soporta. | PENDIENTE |

Estos endpoints no deben considerarse definitivos hasta armonizarse con DT-BE-03, M01 y M16. No se definen aquí operaciones administrativas de habilitación/deshabilitación.

## 16. Fallos, degradación y recuperación

### 16.1 Principios

- Un fallo de un agente no debe provocar automáticamente el fallo de todos los demás.
- La indisponibilidad de un agente no modifica su registro administrativo.
- La pérdida de comunicación no equivale a retirada o deshabilitación.
- La recuperación sólo se declara después de obtener evidencia positiva.
- No se repite automáticamente una tarea sin verificar si la repetición es segura.
- La reanudación de una tarea no se deduce de que el agente vuelva a `READY`.
- Las causas y efectos de un fallo deben conservarse para diagnóstico.

### 16.2 Recuperación de un agente

Se propone la siguiente secuencia lógica, sujeta a permisos y soporte del runtime:

1. Detectar y registrar la condición de error/indisponibilidad.
2. Evitar nuevas asignaciones mientras no sea elegible.
3. Consultar el estado del runtime y del adaptador.
4. Determinar si la recuperación está permitida y qué componente tiene autoridad para ejecutarla.
5. Si se realiza una acción de recuperación autorizada, observar el resultado.
6. Revalidar la salud funcional.
7. Pasar por `INITIALIZING` antes de volver a `READY`.
8. Mantener las tareas previas en estado independiente hasta conocer su resultado.

No se establece que Backend deba reiniciar automáticamente un proceso de agente. La política, autoridad y límites de recuperación quedan pendientes de DT-BE-06 y de los contratos de runtime.

### 16.3 Aislamiento

Si un agente presenta un error, Backend deberá poder marcarlo como no elegible sin modificar `lifecycle_state` ni `enabled`. El aislamiento operativo no equivale a deshabilitación administrativa.

## 17. Concurrencia y capacidad

`BUSY` no implica necesariamente que el agente esté completamente ocupado. La admisión de solicitudes concurrentes depende de:
- capacidades declaradas;
- límites de concurrencia del agente;
- recursos disponibles;
- modalidad de ejecución;
- permisos y prioridad de la solicitud.

DES-M16 v0.4 define la declaración estructurada de capacidades, requisitos y dependencias, pero no fija en el contenido revisado límites uniformes de concurrencia. Por ello:
- no se impone un máximo global de tareas por agente;
- el Backend debe consultar o aplicar los límites definidos por el contrato específico;
- si no existe información suficiente, no debe asumir concurrencia ilimitada;
- la política de colas y backpressure se definirá en el diseño operativo correspondiente.

## 18. Registro y trazabilidad de estados

Se propone registrar cada transición relevante con:

| Campo | Finalidad |
|---|---|
| `agent_id` | Identidad canónica del agente. |
| `previous_state` | Estado operativo anterior. |
| `new_state` | Nuevo estado operativo. |
| `timestamp` | Instante de observación/transición. |
| `source` | Adaptador, evento, comprobación de salud o proceso. |
| `reason_code` | Motivo estructurado, cuando esté definido. |
| `correlation_id` | Relación con conversación, operación o tarea, si corresponde. |
| `evidence` | Referencia a la evidencia que justifica el cambio. |

El destino físico, retención, integridad, protección y consulta de estos registros se especificarán en DT-BE-06. No se deben guardar secretos ni payloads completos innecesarios.

## 19. Organización del código Backend

Conforme a DT-BE-02 v0.1 aprobado, la implementación pertenece a `Interfaces/Backend/`. La siguiente distribución es orientativa:

```text
Interfaces/
└── Backend/
    ├── application/
    │   ├── services/
    │   │   └── agent_status_service.py
    │   └── use_cases/
    │       ├── get_agent_status.py
    │       ├── evaluate_agent_eligibility.py
    │       └── process_agent_state_change.py
    ├── domain/
    │   ├── entities/
    │   │   └── agent_runtime_state.py
    │   ├── value_objects/
    │   │   └── operational_state.py
    │   └── ports/
    │       └── agent_monitoring_port.py
    ├── infrastructure/
    │   ├── adapters/
    │   │   └── agents/
    │   ├── runtime/
    │   └── observability/
    └── api/
        ├── routes/
        └── schemas/
```

Los nombres de módulos son propuestas de organización; no implican que los archivos existan. La configuración global permanece en `Interfaces/Configuration/` y el código de agentes permanece fuera del Backend.

## 20. Decisiones propuestas para revisión

| ID propuesto | Decisión | Estado |
|---|---|---|
| DTBE05-PROP-001 | Mantener dimensiones independientes para registro, visibilidad, ciclo de vida administrativo, estado operativo, runtime y actividad de tareas. | PROPUESTA |
| DTBE05-PROP-002 | Conservar exactamente el catálogo administrativo y el catálogo operativo de DES-M16 v0.4. | DERIVADA de la referencia funcional; formalización técnica |
| DTBE05-PROP-003 | Utilizar `UNKNOWN` sólo como estado interno de observación hasta contar con evidencia suficiente, sin añadirlo al catálogo publicado. | PROPUESTA |
| DTBE05-PROP-004 | Establecer reglas de elegibilidad que exijan habilitación administrativa, validación, disponibilidad, capacidad y autorización. | PROPUESTA |
| DTBE05-PROP-005 | No inferir `READY` únicamente por existencia de proceso, punto de entrada o puerto. | PROPUESTA |
| DTBE05-PROP-006 | Utilizar adaptadores para normalizar supervisión y estado de agentes. | DERIVADA de DT-BE-01/02/03 y ARC-006; formalización técnica |
| DTBE05-PROP-007 | Separar aislamiento operativo de deshabilitación administrativa. | PROPUESTA |
| DTBE05-PROP-008 | Exigir evidencia positiva y paso por `INITIALIZING` antes de declarar recuperación a `READY`. | PROPUESTA |
| DTBE05-PROP-009 | Mantener el ciclo de vida de Backend y ORION bajo el gestor externo; Backend no inicia ORION. | DERIVADA de FE03-DEC-007 |
| DTBE05-PROP-010 | No seleccionar todavía protocolo de eventos ni mecanismo de health check. | PROPUESTA |

## 21. Pendientes técnicos

| ID | Pendiente | Asignación prevista |
|---|---|---|
| BE05-PEND-001 | Confirmar si el contrato común de agentes de DES-M20 dispone de una versión posterior que formalice estados y eventos. | DES-M20 / integración |
| BE05-PEND-002 | Definir matriz completa de transiciones operativas y condiciones de cada transición. | Contrato común de agentes / DT-BE-05 |
| BE05-PEND-003 | Definir si `UNKNOWN` puede publicarse al Frontend o permanece interno. | DT-BE-03 / DT-BE-05 |
| BE05-PEND-004 | Definir protocolo y payload de health check para cada modalidad runtime. | Contrato de agentes |
| BE05-PEND-005 | Definir intervalos, timeouts, reintentos y umbrales de indisponibilidad. | DT-BE-06 |
| BE05-PEND-006 | Definir supervisión de `local_process`, `local_embedded`, `remote` y `container`. | Diseño de runtime |
| BE05-PEND-007 | Definir autoridad y mecanismo para iniciar, detener, reiniciar o recuperar agentes. | DT-BE-06 / M16 |
| BE05-PEND-008 | Definir autoridad y ciclo de apagado/reinicio de Backend y ORION con el gestor externo. | DT-BE-06 |
| BE05-PEND-009 | Definir contrato de salud de ORION CORE y Message Broker. | Integración DES-M20 |
| BE05-PEND-010 | Definir concurrencia, capacidad, backpressure y tratamiento de `BUSY`. | Contrato de agentes / DT-BE-06 |
| BE05-PEND-011 | Definir eventos de cambio de estado y transporte de publicación hacia Frontend. | DT-BE-03 / DT-BE-06 |
| BE05-PEND-012 | Definir códigos de error, reason codes y traducción a API REST. | DT-BE-03 / DT-BE-06 |
| BE05-PEND-013 | Definir persistencia y retención del historial de estados. | DT-BE-06 |
| BE05-PEND-014 | Definir transiciones administrativas permitidas y protección de ORION en coordinación con M16. | DES-M16 |
| BE05-PEND-015 | Definir política de reasignación/recuperación de tareas sin duplicar efectos. | ORION CORE / DES-M20 |

## 22. Criterios de aceptación

DT-BE-05 podrá considerarse aprobado cuando:

1. Mantenga separados registro, visibilidad, ciclo de vida administrativo, estado operativo, runtime y actividad de tareas.
2. Preserve sin alteración los estados definidos por DES-M16 v0.4.
3. Defina con claridad las condiciones para considerar un agente elegible para nuevas solicitudes.
4. No interprete `ACTIVE` como disponibilidad operativa garantizada.
5. No interprete proceso activo como prueba suficiente de `READY`.
6. Mantenga el aislamiento operativo separado de la deshabilitación administrativa.
7. Respete ARC-002 y la posibilidad de modalidades runtime diferentes.
8. Respete ARC-003 y no implemente comunicación agente–agente fuera del Message Broker como mecanismo inicial.
9. Respete FE03-DEC-007: gestor externo inicia Backend y ORION como procesos separados; Backend no inicia ORION.
10. Distinga conversación individual directa de coordinación multiagente conforme a FE03-DEC-008.
11. Defina cómo se obtiene y publica evidencia de estado sin acoplar Backend a implementaciones privadas de agentes.
12. Mantenga pendientes explícitos los mecanismos no definidos en las fuentes.
13. No afirme implementación ni pruebas inexistentes.

## 23. Control de versiones

| Versión | Fecha | Cambios | Estado |
|---|---|---|---|
| 0.1 | 14/11/2026 | Primera consolidación técnica de estados administrativos y operativos, elegibilidad, runtime, supervisión, ciclo de vida observado, integración con ORION, adaptadores, recuperación, trazabilidad y pendientes. | Borrador para revisión |

## 24. Relación con los siguientes documentos

- **DT-BE-06:** Seguridad, errores, recuperación y operación.
- **DT-BE-07:** Pruebas y validación multiplataforma.

DT-BE-05 define el modelo técnico de estado y supervisión del Backend. No reemplaza el registro administrativo de M16, la coordinación de ORION CORE ni los contratos de inferencia de Model Manager.

---

**Fin del documento — DT-BE-05 v0.1**
