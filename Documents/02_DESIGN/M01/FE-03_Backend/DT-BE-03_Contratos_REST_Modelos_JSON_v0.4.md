---
lang: es
title: DT-BE-03 --- Contratos REST y modelos JSON v0.4
viewport: width=device-width, initial-scale=1
---

::: page
# DT-BE-03 --- Contratos REST y modelos JSON

  Campo                                         Valor
  --------------------------------------------- -----------------------------------------------------------------------------------------------------------------
  **Código**                                    DT-BE-03
  **Título**                                    Contratos REST y modelos JSON
  **Iniciativa**                                FE-03.1 --- Backend
  **Versión**                                   0.4
  **Fecha**                                     01/12/2026
  **Estado**                                    **APROBADO CON PENDIENTES**
  **Documento arquitectónico de referencia**    DT-BE-01 --- Arquitectura general del Backend, v0.3
  **Documento de organización de referencia**   DT-BE-02 --- Organización de directorios y componentes del Backend, v0.1 (aprobado por el usuario)
  **Referencias funcionales y técnicas**        DES-M01 v0.3; DES-M20 v0.8; FE03-DEC-001, FE03-DEC-006, FE03-DEC-007 y FE03-DEC-008; ARC-003, ARC-005 y ARC-006
  **Ubicación documental**                      `GIAR-ORION/Documents/02_DESIGN/M01/FE-03_Backend/`
  **Artefacto fuente**                          Este archivo Markdown (`.md`)

> **Nota de estado:** DT-BE-03 v0.1 y DTBE03-PROP-001 a DTBE03-PROP-009
> cuentan con aprobación expresa registrada en DT-BE v3.6. La v0.2
> incorporó la formalización contractual de identidad de configuración y
> control optimista. La v0.3 fue aprobada expresamente el 01/12/2026,
> incluida la representación de las huellas SHA-256 mediante exactamente
> 64 caracteres hexadecimales en minúscula. Esta v0.4 registra dicha
> aprobación y mantiene el estado global APROBADO CON PENDIENTES, sin
> ampliar el alcance contractual aprobado. Ninguna aprobación acredita
> implementación, integración ejecutable, despliegue, validación técnica
> ni ejecución de pruebas.

**Índice**

-   [1. Propósito](#1-propósito)
-   [2. Alcance y exclusiones](#2-alcance-y-exclusiones)
    -   [2.1 Incluido](#21-incluido)
    -   [2.2 Fuera del alcance](#22-fuera-del-alcance)
-   [3. Referencias y restricciones
    aplicables](#3-referencias-y-restricciones-aplicables)
    -   [3.1 Decisiones de Backend](#31-decisiones-de-backend)
    -   [3.2 Restricciones de ORION
        CORE](#32-restricciones-de-orion-core)
-   [4. Principios de diseño de
    contratos](#4-principios-de-diseño-de-contratos)
-   [5. Convenciones generales de API
    REST](#5-convenciones-generales-de-api-rest)
    -   [5.1 Base y transporte](#51-base-y-transporte)
    -   [5.2 Convenciones HTTP](#52-convenciones-http)
    -   [5.3 Convenciones de nombres](#53-convenciones-de-nombres)
    -   [5.4 Identificadores propuestos](#54-identificadores-propuestos)
-   [6. Modelo común de respuesta
    REST](#6-modelo-común-de-respuesta-rest)
-   [7. Modelo común de error](#7-modelo-común-de-error)
    -   [7.1 Catálogo inicial propuesto](#71-catálogo-inicial-propuesto)
-   [8. Contrato de conversación](#8-contrato-de-conversación)
    -   [8.1 Destinos](#81-destinos)
    -   [8.2 Crear una conversación](#82-crear-una-conversación)
    -   [8.3 Enviar un mensaje](#83-enviar-un-mensaje)
    -   [8.4 Respuesta síncrona](#84-respuesta-síncrona)
    -   [8.5 Respuesta asíncrona](#85-respuesta-asíncrona)
    -   [8.6 Consultar una operación](#86-consultar-una-operación)
    -   [8.7 Consultar mensajes de una
        conversación](#87-consultar-mensajes-de-una-conversación)
    -   [8.8 Cancelar una operación](#88-cancelar-una-operación)
-   [9. Contrato interno
    Backend--agente](#9-contrato-interno-backendagente)
    -   [9.1 Objetivo](#91-objetivo)
    -   [9.2 Operaciones conceptuales del
        adaptador](#92-operaciones-conceptuales-del-adaptador)
    -   [9.3 Resultado normalizado del
        adaptador](#93-resultado-normalizado-del-adaptador)
    -   [9.4 Independencia de modalidad de
        ejecución](#94-independencia-de-modalidad-de-ejecución)
    -   [9.5 Integración específica de
        ORION-ROBOTICS](#95-integración-específica-de-orion-robotics)
-   [10. Integración Backend--ORION y coordinación
    multiagente](#10-integración-backendorion-y-coordinación-multiagente)
    -   [10.1 Conversación directa](#101-conversación-directa)
    -   [10.2 Conversación con ORION](#102-conversación-con-orion)
    -   [10.3 Comunicación entre
        agentes](#103-comunicación-entre-agentes)
    -   [10.4 Traducción de contratos](#104-traducción-de-contratos)
-   [11. Streaming y entrega
    incremental](#11-streaming-y-entrega-incremental)
-   [12. Correlación, idempotencia y
    duplicados](#12-correlación-idempotencia-y-duplicados)
-   [13. Validación y autorización de
    solicitudes](#13-validación-y-autorización-de-solicitudes)
-   [14. Compatibilidad y versionado](#14-compatibilidad-y-versionado)
-   [15. Matriz de endpoints
    propuestos](#15-matriz-de-endpoints-propuestos)
    -   [15.1 Alcance de la formalización contractual de
        configuración](#151-alcance-formalizacion-configuracion)
    -   [15.2 Identidad de configuración
        expuesta](#152-identidad-configuracion-expuesta)
    -   [15.3 Control optimista de versión base en solicitudes de
        modificación](#153-control-optimista-version-base)
    -   [15.4 Respuesta de conflicto por versión base
        obsoleta](#154-respuesta-conflicto-version-base)
    -   [15.5 Exclusiones y límites de la
        formalización](#155-exclusiones-limites-formalizacion)
-   [16. Decisiones propuestas para
    revisión](#16-decisiones-propuestas-para-revisión)
-   [17. Pendientes técnicos](#17-pendientes-técnicos)
-   [18. Criterios de aceptación](#18-criterios-de-aceptación)
-   [19. Control de versiones](#19-control-de-versiones)
-   [20. Relación con los siguientes
    documentos](#20-relación-con-los-siguientes-documentos)

## 1. Propósito {#1-propósito}

Definir los contratos de comunicación que necesita FE-03.1 para
intercambiar solicitudes, respuestas, estados y errores entre:

1.  **Frontend y Backend**, mediante una API REST local.
2.  **Backend y agentes especializados**, mediante adaptadores
    desacoplados.
3.  **Backend y ORION**, mediante el adaptador correspondiente.
4.  **Backend y ORION CORE**, cuando el flujo requiera integración con
    servicios de ORION CORE.

Se establecen modelos JSON comunes y reglas de identificación,
correlación, validación y evolución de contratos. Se mantiene la
separación entre la interfaz REST externa y los protocolos internos de
integración.

## 2. Alcance y exclusiones {#2-alcance-y-exclusiones}

### 2.1 Incluido {#21-incluido}

-   Convenciones generales de API REST.
-   Propuesta de versionado de API.
-   Contrato común de solicitud y respuesta.
-   Contratos de conversación individual con ORION o con un agente
    especializado.
-   Contratos conceptuales para operaciones síncronas y asíncronas.
-   Consulta de solicitudes y resultados.
-   Cancelación, cuando sea admitida por la operación destino.
-   Streaming como modalidad de entrega que requiere contrato
    complementario.
-   Contratos internos abstractos de adaptadores.
-   Modelo de error y correlación.
-   Reglas de compatibilidad y trazabilidad.

### 2.2 Fuera del alcance {#22-fuera-del-alcance}

-   Implementación de endpoints o adaptadores.
-   Contratos definitivos de configuración global
    (`agents_registry.json`, `agents_display.json` y sus esquemas):
    DT-BE-04 y especificaciones de M01.
-   Catálogo definitivo de estados de agentes y transiciones: DT-BE-05.
-   Política detallada de autenticación, autorización, secretos y
    seguridad: DT-BE-06.
-   Política completa de reintentos, recuperación y operación: DT-BE-06.
-   Estrategia de pruebas y matriz de compatibilidad: DT-BE-07.
-   Contrato técnico completo del Message Broker de ORION CORE, que
    pertenece a DES-M20.
-   Contratos específicos de inferencia del Model Manager, que
    pertenecen a su propio diseño técnico.
-   Modificación de la arquitectura interna de ORION-ROBOTICS o de
    cualquier otro agente.

## 3. Referencias y restricciones aplicables {#3-referencias-y-restricciones-aplicables}

### 3.1 Decisiones de Backend {#31-decisiones-de-backend}

  Referencia     Disposición aplicable                                                                                                                                            Estado
  -------------- ---------------------------------------------------------------------------------------------------------------------------------------------------------------- ----------
  FE03-DEC-001   Backend en Python + FastAPI + Uvicorn; API REST local; JSON; Windows 11 y Ubuntu; escucha inicial en `127.0.0.1`.                                                APROBADA
  FE03-DEC-006   El Backend debe admitir agentes ejecutados como procesos independientes mediante adaptadores; no se exige esa modalidad para todos desde el inicio.              APROBADA
  FE03-DEC-007   Un gestor externo inicia Backend y ORION como procesos separados. Backend supervisa disponibilidad de ORION y se comunica mediante adaptador; no inicia ORION.   APROBADA
  FE03-DEC-008   Conversación individual directa con agente y coordinación multiagente son flujos distintos.                                                                      APROBADA

### 3.2 Restricciones de ORION CORE {#32-restricciones-de-orion-core}

  Referencia   Restricción                                                                                                            Estado
  ------------ ---------------------------------------------------------------------------------------------------------------------- ----------
  ARC-003      La comunicación entre agentes especializados pasa inicialmente por el Message Broker de ORION CORE.                    APROBADA
  ARC-005      JSON es el formato común de intercambio de mensajes de ORION CORE.                                                     APROBADA
  ARC-006      Los agentes especializados implementan un contrato común mínimo, conservando libertad sobre su arquitectura interna.   APROBADA

**Límite:** los contratos REST definidos en DT-BE-03 no reemplazan ni
redefinen los contratos del Message Broker ni el contrato común de
agentes de DES-M20. La traducción entre contratos es responsabilidad de
los adaptadores correspondientes.

## 4. Principios de diseño de contratos {#4-principios-de-diseño-de-contratos}

1.  **Separación de interfaces:** REST Frontend--Backend no es el mismo
    contrato que Backend--agente.
2.  **Independencia del agente:** el Frontend no conoce protocolos
    internos, bibliotecas, rutas ni detalles de ejecución de los
    agentes.
3.  **Identidad estable:** las solicitudes identifican al agente
    mediante un ID canónico, no mediante su nombre visible.
4.  **Correlación:** cada operación debe poder relacionarse con una
    conversación, solicitud y, cuando corresponda, tarea.
5.  **JSON:** los cuerpos REST se intercambian en JSON UTF-8.
6.  **Validación:** el Backend valida estructura, destino, habilitación,
    autorización y disponibilidad antes de despachar.
7.  **No asumir disponibilidad:** estar registrado o habilitado no
    significa que un agente esté operativo.
8.  **No duplicar coordinación:** el Backend enruta conversaciones
    individuales; ORION conserva la coordinación multiagente.
9.  **Evolución compatible:** cambios de contrato deben versionarse y
    documentarse.
10. **Seguridad por defecto:** la API escucha inicialmente en
    `127.0.0.1`; no acepta comandos de sistema ni rutas arbitrarias
    enviados por el Frontend.

## 5. Convenciones generales de API REST {#5-convenciones-generales-de-api-rest}

### 5.1 Base y transporte {#51-base-y-transporte}

Se propone la siguiente base:

``` text
http://127.0.0.1:<BACKEND_PORT>/api/v1
```

-   Esquema inicial: HTTP local.
-   Host de escucha aprobado: `127.0.0.1`.
-   Puerto: **PENDIENTE** de definición operativa.
-   Prefijo de versión propuesto: `/api/v1`.
-   Codificación: UTF-8.
-   Formato de cuerpos: `application/json`.
-   El uso de WebSocket o Server-Sent Events no queda aprobado por este
    documento.

El uso de HTTPS local, certificados, tokens y controles de origen se
definirá en DT-BE-06. No se interpreta la escucha loopback como
sustituto de la seguridad de aplicación.

### 5.2 Convenciones HTTP {#52-convenciones-http}

  Método     Uso previsto
  ---------- ------------------------------------------------------------------------------------------------
  `GET`      Consultar recursos o estados sin modificarlos.
  `POST`     Crear una solicitud, iniciar una operación o ejecutar una acción explícita.
  `DELETE`   Solicitar cancelación o eliminación lógica cuando el contrato lo permita.
  `PATCH`    Modificar parcialmente un recurso administrativo, si se define en el contrato correspondiente.

No se propone utilizar `PUT` en esta primera definición, salvo necesidad
identificada posteriormente.

### 5.3 Convenciones de nombres {#53-convenciones-de-nombres}

-   Rutas REST: minúsculas, sustantivos en plural cuando representen
    colecciones.
-   Campos JSON: `snake_case`.
-   Identificadores: cadenas opacas, estables y no interpretables por el
    cliente.
-   Fechas: ISO 8601 / RFC 3339 con zona horaria explícita.
-   Duraciones: unidad explícita en el nombre (`timeout_ms`, por
    ejemplo).
-   Enumeraciones: valores canónicos en mayúsculas con guion bajo.
-   Los nombres visibles de agentes no sustituyen sus IDs.

### 5.4 Identificadores propuestos {#54-identificadores-propuestos}

  Identificador       Significado
  ------------------- -----------------------------------------------------------------------
  `conversation_id`   Identifica una conversación.
  `request_id`        Identifica una solicitud concreta enviada al Backend.
  `operation_id`      Identifica una operación asíncrona administrada por Backend.
  `task_id`           Identifica una tarea cuando el flujo de ORION o del agente la genere.
  `correlation_id`    Relaciona operaciones y mensajes pertenecientes a un mismo flujo.
  `agent_id`          ID canónico del agente destino.
  `message_id`        Identifica un mensaje conversacional individual.

Los formatos concretos (UUID u otro identificador) quedan como propuesta
y deberán fijarse en la revisión de contratos.

## 6. Modelo común de respuesta REST {#6-modelo-común-de-respuesta-rest}

Se propone que las respuestas JSON exitosas utilicen una envoltura
común:

``` json
{
  "success": true,
  "request_id": "req-example",
  "correlation_id": "corr-example",
  "timestamp": "2026-11-14T12:00:00Z",
  "data": {}
}
```

  Campo              Tipo                      Obligatorio Descripción
  ------------------ ----------------------- ------------- ----------------------------------------------------------------------------
  `success`          boolean                            Sí Indica si la operación HTTP fue aceptada y procesada conforme al contrato.
  `request_id`       string                             Sí Identificador de la solicitud HTTP lógica.
  `correlation_id`   string                             Sí Identificador de correlación del flujo.
  `timestamp`        string, date-time                  Sí Instante de generación de la respuesta.
  `data`             object / array / null              Sí Resultado específico de la operación.

La envoltura es una propuesta para respuestas de la API Backend. No debe
confundirse con el envelope de eventos de Model Manager ni con el
formato de mensajes de ORION CORE.

## 7. Modelo común de error {#7-modelo-común-de-error}

Se propone el siguiente formato:

``` json
{
  "success": false,
  "request_id": "req-example",
  "correlation_id": "corr-example",
  "timestamp": "2026-11-14T12:00:00Z",
  "error": {
    "code": "AGENT_UNAVAILABLE",
    "message": "El agente solicitado no está disponible.",
    "details": {},
    "retryable": false
  }
}
```

  Campo               Tipo                  Obligatorio Descripción
  ------------------- ------------------- ------------- ---------------------------------------------------------------------------------
  `success`           boolean                        Sí Siempre `false` en una respuesta de error.
  `request_id`        string                         Sí Solicitud que produjo el error.
  `correlation_id`    string                         Sí Correlación del flujo.
  `timestamp`         string, date-time              Sí Instante de emisión.
  `error.code`        string                         Sí Código estable y legible por máquina.
  `error.message`     string                         Sí Descripción breve para diagnóstico o presentación controlada.
  `error.details`     object                         Sí Detalle estructurado; no debe incluir secretos ni información interna sensible.
  `error.retryable`   boolean                        Sí Indica si una repetición podría ser válida; no garantiza éxito.

### 7.1 Catálogo inicial propuesto {#71-catálogo-inicial-propuesto}

  Código                     Significado                                       HTTP sugerido
  -------------------------- ----------------------------------------------- ---------------
  `INVALID_REQUEST`          Cuerpo o parámetros inválidos.                              400
  `UNAUTHENTICATED`          Falta autenticación válida.                                 401
  `FORBIDDEN`                Operación no autorizada.                                    403
  `RESOURCE_NOT_FOUND`       Recurso inexistente.                                        404
  `AGENT_NOT_REGISTERED`     El ID de agente no está registrado.                         404
  `AGENT_DISABLED`           El agente está registrado pero deshabilitado.               409
  `AGENT_UNAVAILABLE`        El agente no está operativo o no responde.                  503
  `REQUEST_CONFLICT`         Conflicto con el estado actual del recurso.                 409
  `REQUEST_TIMEOUT`          Se agotó el tiempo de espera.                               504
  `OPERATION_CANCELLED`      La operación fue cancelada.                                 409
  `DEPENDENCY_UNAVAILABLE`   Un servicio requerido no está disponible.                   503
  `INTERNAL_ERROR`           Error interno no clasificado.                               500

Los códigos y su correspondencia HTTP son **PROPUESTAS**. El catálogo
definitivo, la exposición de detalles y las reglas de recuperación se
resolverán en DT-BE-06.

## 8. Contrato de conversación {#8-contrato-de-conversación}

### 8.1 Destinos {#81-destinos}

Se propone representar el destino mediante `target`:

``` json
{
  "target": {
    "type": "AGENT",
    "agent_id": "ORION-ROBOTICS"
  }
}
```

Valores iniciales propuestos de `target.type`:

  Valor     Significado
  --------- ------------------------------------------------------------
  `ORION`   La solicitud se dirige al coordinador central ORION.
  `AGENT`   La solicitud se dirige a un agente especializado concreto.

Para `type = ORION`, no se requiere `agent_id`. Para `type = AGENT`,
`agent_id` es obligatorio y debe ser un identificador canónico
registrado.

La selección de destino no concede permisos ni implica disponibilidad.

### 8.2 Crear una conversación {#82-crear-una-conversación}

**Endpoint propuesto**

``` http
POST /api/v1/conversations
Content-Type: application/json
```

**Solicitud propuesta**

``` json
{
  "target": {
    "type": "AGENT",
    "agent_id": "ORION-ROBOTICS"
  },
  "title": "Análisis del modelo robótico",
  "metadata": {}
}
```

  Campo               Tipo       Obligatorio Regla
  ------------------- -------- ------------- -------------------------------------------------
  `target.type`       string              Sí `ORION` o `AGENT`.
  `target.agent_id`   string     Condicional Obligatorio cuando `target.type` es `AGENT`.
  `title`             string              No Título visible de la conversación.
  `metadata`          object              No Metadatos no críticos definidos por el cliente.

**Respuesta propuesta --- HTTP 201**

``` json
{
  "success": true,
  "request_id": "req-example",
  "correlation_id": "corr-example",
  "timestamp": "2026-11-14T12:00:00Z",
  "data": {
    "conversation_id": "conv-example",
    "target": {
      "type": "AGENT",
      "agent_id": "ORION-ROBOTICS"
    },
    "created_at": "2026-11-14T12:00:00Z"
  }
}
```

### 8.3 Enviar un mensaje {#83-enviar-un-mensaje}

**Endpoint propuesto**

``` http
POST /api/v1/conversations/{conversation_id}/messages
Content-Type: application/json
```

**Solicitud propuesta**

``` json
{
  "message_id": "msg-example",
  "content": {
    "type": "TEXT",
    "text": "Analizá este resultado y explicá las causas."
  },
  "execution": {
    "mode": "SYNC",
    "timeout_ms": 60000
  },
  "attachments": [],
  "metadata": {}
}
```

  Campo                    Tipo        Obligatorio Regla
  ------------------------ --------- ------------- -----------------------------------------------------------------
  `message_id`             string               No Si no se envía, Backend genera uno.
  `content.type`           string               Sí Modalidad del contenido.
  `content.text`           string      Condicional Obligatorio para `TEXT`; no se exige para otros tipos.
  `execution.mode`         string               Sí `SYNC` o `ASYNC`, según capacidades del destino.
  `execution.timeout_ms`   integer              No Límite solicitado por el cliente, sujeto a límites del Backend.
  `attachments`            array                No Referencias a archivos o recursos autorizados.
  `metadata`               object               No Metadatos complementarios.

Tipos iniciales de contenido propuestos: `TEXT`, `MULTIMODAL` y
`STRUCTURED`. La definición detallada de adjuntos, imágenes, audio,
vídeo y datos estructurados queda pendiente de un contrato multimodal
específico; no se deben transportar rutas locales arbitrarias.

### 8.4 Respuesta síncrona {#84-respuesta-síncrona}

Cuando `execution.mode = SYNC`, el Backend espera el resultado hasta el
límite efectivo de tiempo establecido.

**Respuesta propuesta --- HTTP 200**

``` json
{
  "success": true,
  "request_id": "req-example",
  "correlation_id": "corr-example",
  "timestamp": "2026-11-14T12:00:20Z",
  "data": {
    "conversation_id": "conv-example",
    "message_id": "msg-example",
    "operation_id": "op-example",
    "status": "COMPLETED",
    "response": {
      "content": {
        "type": "TEXT",
        "text": "Resultado del análisis..."
      }
    }
  }
}
```

Si el resultado no está disponible dentro del tiempo permitido, el
Backend devolverá el resultado de timeout definido en DT-BE-06. El
timeout de espera no debe interpretarse automáticamente como cancelación
de la operación remota.

### 8.5 Respuesta asíncrona {#85-respuesta-asíncrona}

Cuando `execution.mode = ASYNC`, el Backend acepta la solicitud y
devuelve un identificador de operación.

**Respuesta propuesta --- HTTP 202**

``` json
{
  "success": true,
  "request_id": "req-example",
  "correlation_id": "corr-example",
  "timestamp": "2026-11-14T12:00:00Z",
  "data": {
    "conversation_id": "conv-example",
    "message_id": "msg-example",
    "operation_id": "op-example",
    "status": "ACCEPTED",
    "status_url": "/api/v1/operations/op-example"
  }
}
```

El HTTP 202 indica aceptación para procesamiento, no finalización ni
éxito de la inferencia.

### 8.6 Consultar una operación {#86-consultar-una-operación}

**Endpoint propuesto**

``` http
GET /api/v1/operations/{operation_id}
```

**Respuesta propuesta**

``` json
{
  "success": true,
  "request_id": "req-status-example",
  "correlation_id": "corr-example",
  "timestamp": "2026-11-14T12:00:10Z",
  "data": {
    "operation_id": "op-example",
    "status": "RUNNING",
    "progress": null,
    "result": null,
    "error": null,
    "created_at": "2026-11-14T12:00:00Z",
    "updated_at": "2026-11-14T12:00:10Z"
  }
}
```

Estados ilustrativos para la operación: `ACCEPTED`, `QUEUED`, `RUNNING`,
`COMPLETED`, `FAILED`, `CANCEL_REQUESTED`, `CANCELLED`, `TIMED_OUT`. Son
estados propuestos para operaciones Backend y no sustituyen el catálogo
de estados de agentes de DT-BE-05 ni los estados internos de Model
Manager.

### 8.7 Consultar mensajes de una conversación {#87-consultar-mensajes-de-una-conversación}

**Endpoint propuesto**

``` http
GET /api/v1/conversations/{conversation_id}/messages
```

Parámetros de paginación propuestos: `limit` y `cursor`. La ordenación
predeterminada será cronológica ascendente en el resultado lógico, con
paginación estable. Los límites máximos y la política de retención
quedan pendientes.

### 8.8 Cancelar una operación {#88-cancelar-una-operación}

**Endpoint propuesto**

``` http
POST /api/v1/operations/{operation_id}/cancel
```

**Solicitud propuesta**

``` json
{
  "reason": "El usuario solicitó detener la operación."
}
```

**Respuesta propuesta --- HTTP 202**

``` json
{
  "success": true,
  "request_id": "req-cancel-example",
  "correlation_id": "corr-example",
  "timestamp": "2026-11-14T12:00:15Z",
  "data": {
    "operation_id": "op-example",
    "status": "CANCEL_REQUESTED"
  }
}
```

La aceptación de la solicitud de cancelación no equivale a cancelación
confirmada. El resultado definitivo se consulta mediante el endpoint de
operación. La cancelación dependerá de que el destino y el protocolo
interno la soporten.

## 9. Contrato interno Backend--agente {#9-contrato-interno-backendagente}

### 9.1 Objetivo {#91-objetivo}

El Backend utilizará una interfaz abstracta común para desacoplar los
casos de uso de los protocolos y modalidades concretas de cada agente.
La interfaz concreta y sus métodos definitivos son una propuesta de este
documento.

### 9.2 Operaciones conceptuales del adaptador {#92-operaciones-conceptuales-del-adaptador}

  Operación conceptual   Finalidad
  ---------------------- -------------------------------------------------------------
  `get_capabilities`     Consultar capacidades declaradas y admitidas por el agente.
  `get_status`           Consultar disponibilidad operativa del agente.
  `submit_message`       Entregar un mensaje al agente.
  `get_operation`        Consultar el resultado o estado de una operación.
  `cancel_operation`     Solicitar cancelación cuando esté soportada.
  `health_check`         Verificar la conectividad básica del adaptador/destino.

Los nombres anteriores describen operaciones conceptuales. No se
establece todavía que deban ser métodos Python con esos nombres.

### 9.3 Resultado normalizado del adaptador {#93-resultado-normalizado-del-adaptador}

Se propone que el adaptador traduzca las respuestas específicas del
agente a un modelo interno común:

``` json
{
  "agent_id": "ORION-ROBOTICS",
  "operation_id": "op-example",
  "status": "COMPLETED",
  "output": {
    "type": "TEXT",
    "content": "Resultado..."
  },
  "error": null,
  "metadata": {}
}
```

El adaptador debe preservar identificadores y metadatos de correlación.
No debe reinterpretar el contenido semántico ni alterar la respuesta del
agente, salvo normalización estructural explícita.

### 9.4 Independencia de modalidad de ejecución {#94-independencia-de-modalidad-de-ejecución}

El contrato no debe exigir que todos los agentes se ejecuten en procesos
separados desde la primera implementación. Debe permitir que un
adaptador conecte con un agente integrado en el proceso o con uno
externo, siempre que respete la interfaz y las restricciones de
FE03-DEC-006.

### 9.5 Integración específica de ORION-ROBOTICS {#95-integración-específica-de-orion-robotics}

El adaptador de ORION-ROBOTICS deberá preservar su implementación
vigente y su punto de entrada oficial `main_multilinea.py`. DT-BE-03 no
define todavía si la integración inicial será por importación
controlada, proceso separado, HTTP local, IPC u otro mecanismo. Esa
decisión permanece **PENDIENTE** y no autoriza modificar el agente.

## 10. Integración Backend--ORION y coordinación multiagente {#10-integración-backendorion-y-coordinación-multiagente}

### 10.1 Conversación directa {#101-conversación-directa}

Cuando el destino es un agente especializado, el Backend puede enrutar
el mensaje mediante el adaptador de ese agente sin utilizar a ORION como
interlocutor obligatorio. Este flujo corresponde a una conversación
individual.

### 10.2 Conversación con ORION {#102-conversación-con-orion}

Cuando el destino es ORION, el Backend utiliza el adaptador de ORION.
ORION decide si resuelve la solicitud o coordina la intervención de
agentes especializados.

### 10.3 Comunicación entre agentes {#103-comunicación-entre-agentes}

La comunicación entre agentes especializados pasa inicialmente por el
Message Broker de ORION CORE conforme a ARC-003. El Backend no
implementará un canal punto a punto alternativo ni un segundo Message
Broker.

### 10.4 Traducción de contratos {#104-traducción-de-contratos}

Cuando Backend deba interactuar con ORION CORE, el adaptador
correspondiente traducirá los modelos de aplicación al contrato que
ORION CORE exponga. DT-BE-03 no redefine el envelope, los tipos de
mensaje ni el esquema del Broker.

## 11. Streaming y entrega incremental {#11-streaming-y-entrega-incremental}

El streaming se considera una capacidad deseable, pero **no queda
especificado ni aprobado como transporte en esta versión**.

Se identifican dos alternativas para revisión:

-   **SSE (Server-Sent Events):** entrega incremental unidireccional
    desde Backend al Frontend, manteniendo REST para iniciar y controlar
    operaciones.
-   **WebSocket:** canal bidireccional persistente, con mayor
    complejidad de ciclo de vida y seguridad.

No se selecciona ninguna alternativa en DT-BE-03 v0.1. Antes de decidir
se deberán evaluar necesidad real, compatibilidad con FastAPI/Uvicorn,
reconexión, autenticación, cancelación, orden de fragmentos y
comportamiento cuando el agente no ofrezca streaming.

## 12. Correlación, idempotencia y duplicados {#12-correlación-idempotencia-y-duplicados}

1.  Cada solicitud HTTP lógica tendrá `request_id`.
2.  Las operaciones derivadas conservarán `correlation_id`.
3.  Los mensajes de conversación tendrán `message_id`.
4.  Las operaciones asíncronas tendrán `operation_id`.
5.  El Backend deberá evitar que un reintento HTTP cree accidentalmente
    dos ejecuciones cuando la operación requiera idempotencia.
6.  Se propone admitir `Idempotency-Key` para solicitudes de
    creación/ejecución; alcance, caducidad y almacenamiento quedan
    pendientes.
7.  Los identificadores externos del agente o de ORION CORE podrán
    conservarse en metadatos internos sin exponer detalles innecesarios
    al Frontend.
8.  Los mecanismos de deduplicación y recuperación se especificarán en
    DT-BE-06 y en los contratos de los componentes correspondientes.

## 13. Validación y autorización de solicitudes {#13-validación-y-autorización-de-solicitudes}

Antes de despachar una solicitud, el Backend deberá aplicar las
comprobaciones correspondientes:

1.  Validar método, ruta, tipo de contenido y estructura JSON.
2.  Validar que la conversación exista y que el destino corresponda a
    ella.
3.  Validar que `agent_id` sea canónico y esté registrado.
4.  Verificar habilitación administrativa y disponibilidad operativa,
    que son conceptos diferentes.
5.  Verificar autorización del usuario/proceso para la operación.
6.  Validar tamaño y referencias de adjuntos.
7.  Aplicar límites de tiempo y recursos.
8.  Rechazar rutas de archivos arbitrarias, comandos de sistema y
    parámetros no permitidos.
9.  Registrar la operación sin almacenar secretos ni contenido sensible
    innecesario.

Las reglas completas de identidad, permisos, límites y seguridad
pertenecen a DT-BE-06 y a las especificaciones de M01/M16.

## 14. Compatibilidad y versionado {#14-compatibilidad-y-versionado}

Se propone versionado explícito en la ruta (`/api/v1`). Las reglas de
evolución serán:

-   Cambios aditivos compatibles podrán incorporarse dentro de la misma
    versión si no alteran el significado de campos existentes.
-   No se cambiará el tipo ni el significado de un campo ya publicado
    sin nueva versión o mecanismo de migración.
-   Los campos desconocidos deberán tratarse según una política uniforme
    que se definirá antes de implementación.
-   Los clientes no deben depender del orden de las propiedades JSON.
-   Los valores de enumeraciones se consideran parte del contrato.
-   Las incompatibilidades deberán documentarse y acompañarse de una
    estrategia de transición.
-   El contrato de adaptadores deberá poder evolucionar sin obligar a
    modificar la API externa cuando la semántica funcional no cambie.

## 15. Matriz de endpoints propuestos {#15-matriz-de-endpoints-propuestos}

  ID        Método   Ruta                                                 Propósito                                                Estado
  --------- -------- ---------------------------------------------------- -------------------------------------------------------- ---------------------------------------
  API-001   `POST`   `/api/v1/conversations`                              Crear conversación dirigida a ORION o a un agente.       PROPUESTA
  API-002   `GET`    `/api/v1/conversations`                              Listar conversaciones accesibles.                        PENDIENTE de contrato
  API-003   `GET`    `/api/v1/conversations/{conversation_id}`            Consultar conversación.                                  PENDIENTE de contrato
  API-004   `POST`   `/api/v1/conversations/{conversation_id}/messages`   Enviar mensaje.                                          PROPUESTA
  API-005   `GET`    `/api/v1/conversations/{conversation_id}/messages`   Consultar mensajes.                                      PROPUESTA
  API-006   `GET`    `/api/v1/operations/{operation_id}`                  Consultar estado/resultado de operación.                 PROPUESTA
  API-007   `POST`   `/api/v1/operations/{operation_id}/cancel`           Solicitar cancelación.                                   PROPUESTA
  API-008   `GET`    `/api/v1/agents`                                     Consultar agentes visibles/registrados según permisos.   PENDIENTE de coordinación con M01/M16
  API-009   `GET`    `/api/v1/agents/{agent_id}`                          Consultar información de agente.                         PENDIENTE de coordinación con M01/M16
  API-010   `GET`    `/api/v1/health`                                     Comprobar disponibilidad básica del Backend.             PROPUESTA

### 15.1 Alcance de la formalización contractual de configuración {#151-alcance-formalizacion-configuracion}

Esta sección formaliza la exposición contractual de la identidad de
configuración y el control optimista de versión base conforme a DT-BE-04
v0.5, §23, y a la decisión aprobada de adoptar la Alternativa A: los
valores de control se transportan en el cuerpo JSON. Se aplica a las
operaciones administrativas de configuración que admitan modificaciones
controladas.

La formalización no crea ni aprueba endpoints, métodos HTTP, rutas,
parámetros de ruta, permisos u operaciones administrativas nuevas. La
asignación concreta de rutas y métodos continúa coordinada con DES-M01 y
DT-BE-04. Tampoco sustituye los contratos funcionales de configuración.

### 15.2 Identidad de configuración expuesta {#152-identidad-configuracion-expuesta}

La representación de identidad global expondrá configuration_id,
global_revision y manifest_hash. configuration_id identifica la
configuración; global_revision identifica la generación lógica completa;
manifest_hash permite verificar la identidad e integridad del manifiesto
serializado. manifest_hash es metadato de la representación de API y se
mantiene fuera de los bytes del manifiesto sometidos al cálculo,
evitando circularidad conforme a DT-BE-04 §23.3 y §23.5.

Para resolver la representación textual que T-03 deja a formalización,
esta revisión propone representar las huellas SHA-256 como cadenas de
exactamente 64 caracteres hexadecimales en minúscula. Esta regla se
aplica a manifest_hash y content_hash. El algoritmo de la huella global
es SHA-256 conforme a DT-BE-04 §23.5; el campo hash_algorithm de cada
componente utilizará el valor literal SHA-256.

Cuando se expongan componentes, cada elemento incluirá component_id
(string), component_revision (integer positivo), status (string),
size_bytes (integer no negativo), hash_algorithm (string con valor
SHA-256) y content_hash (string con 64 caracteres hexadecimales en
minúscula). Los valores admitidos de status no se enumeran aquí: deberán
corresponder al catálogo funcional aplicable, sin crear una enumeración
nueva en DT-BE-03.

``` json
{
  "success": true,
  "request_id": "req-example",
  "correlation_id": "corr-example",
  "timestamp": "2026-12-01T12:00:00Z",
  "data": {
    "configuration_id": "configuration-example",
    "global_revision": 12,
    "manifest_hash": "<64-caracteres-hexadecimales-en-minuscula>",
    "components": [
      {
        "component_id": "component-example",
        "component_revision": 4,
        "status": "<estado-del-catalogo-funcional>",
        "size_bytes": 2048,
        "hash_algorithm": "SHA-256",
        "content_hash": "<64-caracteres-hexadecimales-en-minuscula>"
      }
    ]
  }
}
```

La respuesta se presenta dentro de la envoltura común exitosa de §6; la
identidad específica queda dentro de data. Los valores entre signos
angulares son marcadores explicativos y no valores literales del
contrato. El ejemplo no fija rutas, métodos ni catálogo de estados.

### 15.3 Control optimista de versión base en solicitudes de modificación {#153-control-optimista-version-base}

Toda solicitud JSON que pretenda modificar de manera controlada la
configuración global deberá incluir, como campos de nivel superior y de
forma conjunta, expected_global_revision y expected_manifest_hash. Ambos
identifican la generación exacta sobre la que se preparó la
modificación; ninguno sustituye al otro.

  Campo                      Tipo JSON   Obligatorio   Restricción contractual
  -------------------------- ----------- ------------- --------------------------------------------------------------------------------
  expected_global_revision   integer     Sí            Valor entero positivo; corresponde a la revisión global de la generación base.
  expected_manifest_hash     string      Sí            64 caracteres hexadecimales en minúscula; SHA-256 del manifiesto base.

``` json
{
  "expected_global_revision": 12,
  "expected_manifest_hash": "<64-caracteres-hexadecimales-en-minuscula>"
}
```

El fragmento muestra los dos campos obligatorios de control. La
solicitud completa podrá contener los demás campos propios de la
operación administrativa correspondiente; su estructura no se define
aquí y no se introduce un objeto candidate genérico.

El Backend comparará ambos valores con la identidad global vigente
dentro de la secuencia de publicación serializada y antes de confirmar
la modificación. La comprobación deberá quedar protegida frente a una
modificación concurrente posterior a la comparación y anterior a la
confirmación. Esta regla formaliza el control optimista aprobado en T-04
sin seleccionar ni prescribir una primitiva concreta de exclusión.

Si falta cualquiera de los campos, si alguno es null, tiene un tipo JSON
incorrecto, expected_global_revision no es un entero positivo o
expected_manifest_hash no cumple el formato hexadecimal definido, la
solicitud incumple el contrato y se rechazará con INVALID_REQUEST ---
HTTP 400, conforme al catálogo común de §7.1. Si ambos valores tienen
formato válido pero cualquiera no coincide con la identidad vigente, la
operación se rechazará como conflicto de versión base obsoleta mediante
REQUEST_CONFLICT --- HTTP 409. En ninguno de los dos casos se confirmará
la modificación ni se publicará la candidata.

### 15.4 Respuesta de conflicto por versión base obsoleta {#154-respuesta-conflicto-version-base}

El conflicto reutiliza REQUEST_CONFLICT y HTTP 409, ya presentes en el
catálogo común de §7.1. No se incorpora un código HTTP ni un código de
error nuevo. El objeto error.details identifica la identidad esperada y
la identidad vigente mediante revisión global y huella del manifiesto.

``` json
{
  "success": false,
  "request_id": "req-example",
  "correlation_id": "corr-example",
  "timestamp": "2026-12-01T12:00:00Z",
  "error": {
    "code": "REQUEST_CONFLICT",
    "message": "La configuración cambió desde que se obtuvo la versión base.",
    "details": {
      "conflict_type": "CONFIGURATION_VERSION",
      "expected": {
        "global_revision": 12,
        "manifest_hash": "<64-caracteres-hexadecimales-en-minuscula>"
      },
      "current": {
        "global_revision": 13,
        "manifest_hash": "<64-caracteres-hexadecimales-en-minuscula>"
      }
    },
    "retryable": false
  }
}
```

La envoltura respeta §7: success=false, request_id, correlation_id,
timestamp y error con code, message, details y retryable. details es un
objeto estructurado y no contiene secretos ni información interna
sensible. retryable=false indica que no corresponde repetir literalmente
la misma solicitud sobre la misma base obsoleta. El cliente deberá
obtener la identidad vigente, reevaluar la modificación y emitir una
nueva solicitud sobre la nueva base; no se autoriza reintento
automático.

### 15.5 Exclusiones y límites de la formalización {#155-exclusiones-limites-formalizacion}

  Elemento                      Tratamiento
  ----------------------------- --------------------------------------------------------------------------------------------------------------------------------------------------
  ETag / If-Match               No se utilizan para este mecanismo de control optimista.
  Cuerpo JSON                   Es el medio contractual para expected_global_revision y expected_manifest_hash.
  Representación SHA-256        Cadena hexadecimal en minúscula de exactamente 64 caracteres; convención aprobada expresamente el 01/12/2026.
  Rutas y métodos               No se crean ni aprueban aquí; permanecen sujetos a la definición coordinada de API de configuración.
  HTTP 409 / REQUEST_CONFLICT   Se reutiliza el código y estado ya presentes en el catálogo común de §7.1.
  Estado de componentes         Se conserva como string; los valores se rigen por el catálogo funcional correspondiente y no se inventa una enumeración.
  Canonicalización              No se agrega un algoritmo distinto del perfil determinista definido en DT-BE-04 §23.6; vectores byte a byte continúan pendientes por PA-RES-002.
  Implementación y pruebas      No quedan acreditadas por esta formalización documental.

## 16. Decisiones propuestas para revisión {#16-decisiones-propuestas-para-revisión}

  ID propuesto      Decisión                                                                                                     Estado
  ----------------- ------------------------------------------------------------------------------------------------------------ -----------
  DTBE03-PROP-001   Utilizar `/api/v1` como prefijo inicial de versión de la API REST.                                           PROPUESTA
  DTBE03-PROP-002   Adoptar una envoltura común de respuesta exitosa y otra de error.                                            PROPUESTA
  DTBE03-PROP-003   Representar el destino conversacional mediante `target.type` (`ORION` o `AGENT`) y `agent_id` condicional.   PROPUESTA
  DTBE03-PROP-004   Admitir solicitudes síncronas y asíncronas en el contrato conversacional, cuando el destino lo soporte.      PROPUESTA
  DTBE03-PROP-005   Devolver `operation_id` y HTTP 202 para solicitudes asíncronas aceptadas.                                    PROPUESTA
  DTBE03-PROP-006   Definir una interfaz abstracta común de adaptadores y normalizar resultados.                                 PROPUESTA
  DTBE03-PROP-007   Mantener streaming como decisión pendiente, sin seleccionar SSE o WebSocket en esta versión.                 PROPUESTA
  DTBE03-PROP-008   Incorporar identificadores de solicitud, correlación, mensaje y operación.                                   PROPUESTA
  DTBE03-PROP-009   Evaluar `Idempotency-Key` para prevenir ejecuciones duplicadas por reintentos.                               PROPUESTA

## 17. Pendientes técnicos {#17-pendientes-técnicos}

  ID              Pendiente                                                                                                                                                                                                      Responsable documental previsto
  --------------- -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- ----------------------------------------------------
  BE03-PEND-001   Confirmar puerto del Backend y configuración operativa.                                                                                                                                                        DT-BE-06 / configuración de despliegue
  BE03-PEND-002   Completar y aprobar los endpoints, métodos y modelos JSON que permanecen pendientes. La exposición de identidad de configuración y el control optimista de versión base quedan formalizados en §15.1--§15.5.   Revisión DT-BE-03; coordinación DES-M01 / DT-BE-04
  BE03-PEND-003   Definir formato final de IDs y política de generación.                                                                                                                                                         DT-BE-03
  BE03-PEND-004   Definir contrato multimodal detallado para texto, imágenes, audio, vídeo y adjuntos.                                                                                                                           Especificación multimodal / contratos de agentes
  BE03-PEND-005   Seleccionar transporte interno Backend--agentes (IPC, HTTP local u otro).                                                                                                                                      DT-BE-03 / integración de agentes
  BE03-PEND-006   Definir el modo inicial de integración de ORION-ROBOTICS preservando `main_multilinea.py`.                                                                                                                     DT-BE-03 y revisión de integración
  BE03-PEND-007   Definir el contrato de integración Backend--ORION CORE sin duplicar el Broker.                                                                                                                                 Contrato de integración con DES-M20
  BE03-PEND-008   Decidir si se implementa streaming y seleccionar SSE, WebSocket u otra alternativa.                                                                                                                            Revisión técnica
  BE03-PEND-009   Definir límites de tamaño, paginación, timeouts y cuotas.                                                                                                                                                      DT-BE-06
  BE03-PEND-010   Definir catálogo definitivo de errores y su traducción HTTP.                                                                                                                                                   DT-BE-06
  BE03-PEND-011   Definir autenticación, autorización, CORS/CSRF cuando corresponda y protección de API local.                                                                                                                   DT-BE-06
  BE03-PEND-012   Definir idempotencia, deduplicación, reintentos y recuperación.                                                                                                                                                DT-BE-06
  BE03-PEND-013   Definir eventos/notificaciones de cambios de estado y entrega incremental.                                                                                                                                     DT-BE-05/DT-BE-06
  BE03-PEND-014   Definir consulta y persistencia de historial de conversaciones.                                                                                                                                                Especificación de conversaciones/persistencia
  BE03-PEND-015   Coordinar los endpoints de consulta de agentes con los contratos de M01 y M16.                                                                                                                                 DES-M01 / DES-M16

## 18. Criterios de aceptación {#18-criterios-de-aceptación}

DT-BE-03 podrá considerarse aprobado cuando:

1.  Se distingan claramente los contratos REST Frontend--Backend y los
    contratos internos Backend--agente.
2.  Los endpoints aprobados tengan método, ruta, parámetros, payloads,
    respuestas y errores definidos.
3.  Los modelos JSON sean coherentes y estén versionados.
4.  La conversación individual directa con un agente no requiera a ORION
    como interlocutor.
5.  La coordinación multiagente permanezca bajo responsabilidad de
    ORION.
6.  La comunicación entre agentes respete el Message Broker de ORION
    CORE conforme a ARC-003.
7.  La interfaz de adaptadores no dependa de la arquitectura interna de
    un agente particular.
8.  Se contemplen operaciones síncronas y asíncronas sin afirmar que
    todos los agentes soportan ambas.
9.  Se distingan aceptación de una operación, ejecución, finalización,
    fallo y cancelación confirmada.
10. Se definan correlación e identificación suficientes para
    trazabilidad.
11. No se dupliquen los contratos de configuración de M01 ni los
    contratos internos de ORION CORE/Model Manager.
12. Los mecanismos de seguridad y recuperación queden asignados a los
    documentos correspondientes.
13. Ninguna propuesta se presente como decisión aprobada o funcionalidad
    implementada sin evidencia.
14. La exposición contractual distingue revisión global, huella del
    manifiesto y revisiones/huellas individuales; las modificaciones
    controladas incluyen expected_global_revision y
    expected_manifest_hash; los conflictos identifican la base esperada
    y la identidad vigente; las huellas se representan mediante 64
    caracteres hexadecimales en minúscula conforme a la convención aprobada de 64 caracteres
    hexadecimales en minúscula. No se utilizan ETag ni If-Match.

## 19. Control de versiones {#19-control-de-versiones}

  Versión   0.3          Cambios                                                                                                                                                                                                                                                                                                                                                                                     Estado
  --------- ------------ ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- ---------------------------------------------------------------
  0.1       14/11/2026   Primera especificación propuesta de contratos REST, modelos JSON, conversación, operaciones síncronas/asíncronas, adaptadores, correlación, errores e integración con ORION CORE. Se identifican decisiones propuestas y pendientes.                                                                                                                                                        Borrador para revisión
  0.2       01/12/2026   Incorpora la formalización contractual de identidad de configuración y control optimista de versión base (§15.1--§15.5), conforme a DT-BE-04 v0.5 §23 y a la Alternativa A aprobada. Primera incorporación documental, posteriormente sometida a cotejo de consistencia.                                                                                                                    Formalización incorporada; revisión de consistencia posterior
  0.3       01/12/2026   Revisión de consistencia de la formalización de configuración. Alinea la respuesta exitosa con §6, el conflicto con §7 y REQUEST_CONFLICT/409; normaliza los campos de hash y sus tipos JSON; elimina el payload candidate genérico; precisa que status no crea una enumeración; y registra la convención aprobada de 64 caracteres hexadecimales en minúscula.   APROBADO CON PENDIENTES

  0.4       01/12/2026   Registra la aprobación expresa de DT-BE-03 v0.3, incluida la convención de representación de huellas SHA-256 mediante exactamente 64 caracteres hexadecimales en minúscula. No modifica el alcance contractual aprobado ni acredita implementación o pruebas.   APROBADO CON PENDIENTES

## 20. Relación con los siguientes documentos {#20-relación-con-los-siguientes-documentos}

-   **DT-BE-04:** Servicio de configuración y validación.
-   **DT-BE-05:** Gestión de estados y ciclo de vida.
-   **DT-BE-06:** Seguridad, errores, recuperación y operación.
-   **DT-BE-07:** Pruebas multiplataforma y validación de contratos.

DT-BE-03 define la propuesta de contratos de comunicación. Los detalles
que correspondan a configuración, ciclo de vida, seguridad, recuperación
y pruebas se desarrollarán en sus documentos específicos, evitando
duplicar responsabilidades o redefinir contratos de otros módulos.

------------------------------------------------------------------------

**Fin del documento --- DT-BE-03 v0.4**
:::
