# BE-PEND-004 --- Desarrollo contractual de API-001, API-002 y API-003

  ---------------------------------------------------------------------------------------------
  Campo                               Valor
  ----------------------------------- ---------------------------------------------------------
  Código                              BE-PEND-004 --- Documento de trabajo temporal

  Título                              Contratos REST de conversaciones

  Alcance                             API-001, API-002 y API-003

  Versión                             0.5

  Fecha                               18/11/2026

  Estado                              PAQUETE P1 APROBADO --- API-001, API-002 Y API-003; IMPLEMENTACIÓN Y PRUEBAS PENDIENTES

  Documento maestro relacionado       `DT-BE_Diseno_Tecnico_Integral_Backend_GIAR-ORION_v1.9`

  Fuente contractual histórica        `DT-BE-03_Contratos_REST_Modelos_JSON_v0.1`

  Referencias funcionales             `DES-M01 v0.3`; `REG-001 v1.4`; `DES-M16 v0.6`

  Dirección                           Frontend → Backend
  ---------------------------------------------------------------------------------------------

> Este artefacto permite desarrollar y revisar los contratos sin
> actualizar en cada iteración DT-BE. No reemplaza DT-BE v1.9, no
> modifica el Anexo C histórico y no constituye aprobación de los
> contratos aquí propuestos. La aprobación expresa del paquete P1 se
> registra en §15 de esta versión. La aprobación de diseño no implica
> implementación, integración ni pruebas.

------------------------------------------------------------------------

## 1. Objetivo y alcance

Desarrollar los contratos REST correspondientes a la creación, listado y
consulta individual de conversaciones:

  ---------------------------------------------------------------------------------------------------------
  ID             Método         Ruta                                        Función          Estado en
                                                                                             DT-BE v1.9
  -------------- -------------- ------------------------------------------- ---------------- --------------
  API-001        `POST`         `/api/v1/conversations`                     Crear            PROPUESTA;
                                                                            conversación     contrato
                                                                            dirigida a ORION completo
                                                                            o a un agente    pendiente
                                                                            especializado.   

  API-002        `GET`          `/api/v1/conversations`                     Listar las       PENDIENTE de
                                                                            conversaciones   contrato
                                                                            accesibles.      

  API-003        `GET`          `/api/v1/conversations/{conversation_id}`   Consultar una    PENDIENTE de
                                                                            conversación     contrato
                                                                            concreta.        
  ---------------------------------------------------------------------------------------------------------

Quedan fuera de esta entrega el envío y consulta de mensajes (API-004 y
API-005), la consulta y cancelación de operaciones (API-006 y API-007),
SSE y los contratos de agentes.

## 2. Fuentes y restricciones normativas

### 2.1 Fuentes utilizadas

1.  **DT-BE v1.9, §5.2:** catálogo REST vigente, separación de
    interfaces, estados contractuales y reglas de no regresión.
2.  **DT-BE-03 v0.1, §§4--8 y §15:** principios REST, identificadores,
    envolturas comunes, errores, destinos y propuesta inicial de
    creación de conversaciones.
3.  **DES-M01 v0.3:** Backend como único componente autorizado para
    modificar el registro general; Frontend consume interfaces y no
    accede directamente a los archivos de configuración. DT-02 mantiene
    pendiente la definición detallada de contratos.
4.  **REG-001 v1.4:** ORION es el punto de entrada permanente y
    coordinador central; el usuario también puede mantener
    conversaciones individuales directas con agentes especializados. La
    selección directa determina el interlocutor y no exige que ORION
    procese cada mensaje.
5.  **DES-M16 v0.6:** los contratos/API y modelos de solicitud/respuesta
    continúan pendientes; la especificación funcional no equivale a una
    API aprobada.

### 2.2 Restricciones obligatorias

-   La API pública es Frontend → Backend. No es el contrato interno
    Backend ↔ agente.
-   La conversación directa con un agente especializado debe poder
    existir sin que ORION procese cada mensaje.
-   ORION conserva su función de coordinador cuando se solicite
    coordinación, derivación, supervisión o consolidación multiagente.
-   La creación o selección de una conversación no concede permisos ni
    implica que el destino esté disponible.
-   El Backend conserva la autoridad sobre sus recursos y sobre el
    registro/configuración de agentes.
-   No se duplican ni reemplazan el Message Broker de ORION CORE ni las
    responsabilidades de los adaptadores.
-   No se alteran G1-EP-001, A3-SSE-001, A3-ACK-001, los contratos PAY
    ni los estados A4.
-   No se introducen estados nuevos de operación ni se redefine el ciclo
    de vida de agentes.
-   La autenticación, autorización detallada y controles de seguridad se
    rigen por BE-PEND-002 y DT-BE-06; este documento no inventa un
    mecanismo alternativo.

## 3. Convenciones comunes aplicables

Las siguientes convenciones se toman de DT-BE-03 v0.1. Su carácter
continúa siendo propuesto donde no exista aprobación posterior expresa.

  -----------------------------------------------------------------------
  Elemento                            Convención de trabajo
  ----------------------------------- -----------------------------------
  Prefijo                             `/api/v1`

  Transporte público inicial          HTTP REST local

  Host inicial                        `127.0.0.1`

  Formato de intercambio              JSON UTF-8

  Content-Type de solicitudes JSON    `application/json`

  Nombres de campos                   `snake_case`

  Identificadores                     Cadenas opacas; formato concreto
                                      pendiente de fijación

  Fechas                              ISO 8601 / RFC 3339 con zona
                                      horaria explícita

  Respuesta exitosa                   `success`, `request_id`,
                                      `correlation_id`, `timestamp`,
                                      `data`

  Respuesta de error                  `success`, `request_id`,
                                      `correlation_id`, `timestamp`,
                                      `error`
  -----------------------------------------------------------------------

### 3.1 Envoltura de respuesta exitosa propuesta

``` json
{
  "success": true,
  "request_id": "req-example",
  "correlation_id": "corr-example",
  "timestamp": "2026-11-18T12:00:00Z",
  "data": {}
}
```

### 3.2 Envoltura de error propuesta

``` json
{
  "success": false,
  "request_id": "req-example",
  "correlation_id": "corr-example",
  "timestamp": "2026-11-18T12:00:00Z",
  "error": {
    "code": "RESOURCE_NOT_FOUND",
    "message": "El recurso solicitado no existe.",
    "details": {},
    "retryable": false
  }
}
```

Los campos, obligatoriedad, semántica y catálogo definitivo de errores
deben aprobarse como contrato común. Los ejemplos no implican que la
implementación exista.

------------------------------------------------------------------------

# 4. API-001 --- Crear conversación

## 4.1 Identificación

  -----------------------------------------------------------------------
  Campo                               Definición
  ----------------------------------- -----------------------------------
  ID                                  API-001

  Método                              `POST`

  Ruta                                `/api/v1/conversations`

  Dirección                           Frontend → Backend

  Propósito                           Crear una conversación dirigida a
                                      ORION o a un agente especializado

  Estado                              DEFINICIÓN FUNCIONAL APROBADA;
                                      contrato técnico completo
                                      pendiente
  -----------------------------------------------------------------------

## 4.2 Semántica funcional

El cliente solicita la creación de un nuevo recurso de conversación y
especifica su destino.

Se admiten dos tipos de destino:

-   `ORION`: conversación dirigida al coordinador central.
-   `AGENT`: conversación individual dirigida a un agente especializado
    identificado mediante su `agent_id` canónico.

La selección de `AGENT` establece al agente como interlocutor directo de
esa conversación. No implica que ORION deba procesar cada mensaje. La
coordinación de ORION se mantiene disponible para tareas multiagente,
derivación, supervisión o consolidación cuando corresponda.

La creación de la conversación no envía un mensaje inicial. El envío de
mensajes pertenece a API-004.

La aprobación funcional de API-001 establece además que:

1. La creación del recurso y la disponibilidad operativa del destino son
   condiciones diferentes. API-001 no exige que el agente esté ejecutándose
   en ese momento.
2. Para un destino `AGENT`, el Backend debe comprobar que el identificador
   corresponda a un agente registrado y aplicar las verificaciones de
   autorización y las reglas de habilitación que correspondan. La mera
   existencia del registro no concede autorización ni implica disponibilidad.
3. La disponibilidad operativa para atender un mensaje se comprobará en el
   flujo de envío correspondiente (API-004 y la comunicación interna
   aplicable), no como requisito general para crear la conversación.
4. El destino de una conversación queda inmutable después de su creación.
   Un cambio de interlocutor requiere otro recurso de conversación; no se
   redefine el destino mediante una actualización implícita.
5. `title` es opcional. Si no se proporciona, la representación acordada
   para el recurso es `null`.
6. `metadata` es opcional y, cuando se proporciona, debe ser un objeto JSON.
   Sus límites, propiedades permitidas y reglas de validación siguen
   pendientes.
7. La creación no incorpora una clave ni una política de idempotencia nueva.
   Esa cuestión queda pendiente de decisión específica.

Esta aprobación cubre la semántica funcional enumerada, no fija todavía
todos los detalles de serialización, límites, errores, autorización técnica
ni comportamiento de idempotencia.

## 4.3 Solicitud propuesta

**Headers**

``` http
POST /api/v1/conversations
Content-Type: application/json
```

**Body**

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

### 4.3.1 Campos

  -----------------------------------------------------------------------------------
  Campo               Tipo                       Obligatorio Regla propuesta
  ------------------- ---------------- --------------------- ------------------------
  `target`            object                              Sí Define el interlocutor
                                                             de la conversación.

  `target.type`       string                              Sí Valores propuestos:
                                                             `ORION` o `AGENT`.

  `target.agent_id`   string                     Condicional Obligatorio cuando
                                                             `target.type = AGENT`;
                                                             debe ser un ID canónico
                                                             registrado. No
                                                             corresponde cuando
                                                             `target.type = ORION`.

  `title`             string                              No Título visible de la
                                                             conversación.

  `metadata`          object                              No Metadatos no críticos
                                                             definidos por el
                                                             cliente. No debe
                                                             utilizarse para eludir
                                                             campos contractuales ni
                                                             controles de
                                                             autorización.
  -----------------------------------------------------------------------------------

### 4.3.2 Validaciones propuestas

1.  El body debe ser JSON válido.
2.  `target` y `target.type` son obligatorios.
3.  `target.type` solo admite los valores definidos en el contrato.
4.  Para `AGENT`, `agent_id` es obligatorio y debe corresponder a un
    identificador canónico reconocido.
5.  Para `ORION`, no se requiere `agent_id`.
6.  Un agente registrado no se considera automáticamente habilitado,
    disponible ni autorizado para la operación.
7.  El Backend debe aplicar las verificaciones de autorización y las
    reglas de estado/operación correspondientes antes de aceptar la
    creación.
8.  Los límites de longitud de `title`, tamaño de `metadata`,
    propiedades admitidas y tratamiento de campos desconocidos quedan
    pendientes de fijación.
9.  La disponibilidad operativa del agente no es una precondición general
    para crear la conversación. La comprobación de registro y autorización
    sí corresponde al Backend; las reglas específicas para agentes
    deshabilitados deben armonizarse con DES-M16 y BE-PEND-002.

Las validaciones 1--6 desarrollan principios ya presentes en DT-BE-03 y
las fuentes funcionales. Los límites cuantitativos y las reglas de
serialización aún no están definidos.

## 4.4 Respuesta exitosa propuesta

**HTTP `201 Created`**

``` json
{
  "success": true,
  "request_id": "req-example",
  "correlation_id": "corr-example",
  "timestamp": "2026-11-18T12:00:00Z",
  "data": {
    "conversation_id": "conv-example",
    "target": {
      "type": "AGENT",
      "agent_id": "ORION-ROBOTICS"
    },
    "title": "Análisis del modelo robótico",
    "created_at": "2026-11-18T12:00:00Z"
  }
}
```

  -----------------------------------------------------------------------
  Campo de respuesta      Tipo                    Observación
  ----------------------- ----------------------- -----------------------
  `conversation_id`       string                  Identificador asignado
                                                  por Backend al recurso
                                                  creado.

  `target`                object                  Destino efectivo
                                                  registrado para la
                                                  conversación.

  `target.type`           string                  `ORION` o `AGENT`.

  `target.agent_id`       string                  Presente para destino
                                                  `AGENT`.

  `title`                 string / null           Título registrado, si
                                                  se proporcionó. La
                                                  representación de
                                                  ausencia debe fijarse.

  `created_at`            string, date-time       Fecha y hora de
                                                  creación.
  -----------------------------------------------------------------------

El ejemplo conserva los campos de respuesta ya propuestos en DT-BE-03
v0.1 y explicita `title` como dato devuelto. La definición funcional aprobada establece que `title` es opcional y que,
si no se proporciona, su valor en el recurso será `null`. La formalización
completa de esta regla en el esquema de respuesta y su consistencia con
API-002/API-003 aún debe completarse en el contrato técnico.

## 4.5 Códigos HTTP y errores

  -----------------------------------------------------------------------------
                          HTTP Código de error propuesto  Condición
  ---------------------------- -------------------------- ---------------------
                           201 ---                        Conversación creada.

                           400 `INVALID_REQUEST`          JSON, estructura o
                                                          parámetros inválidos.

                           401 `UNAUTHENTICATED`          No existe
                                                          autenticación válida,
                                                          cuando el mecanismo
                                                          aplicable lo
                                                          requiera.

                           403 `FORBIDDEN`                El solicitante no
                                                          está autorizado para
                                                          crear la conversación
                                                          o acceder al destino.

                           404 `AGENT_NOT_REGISTERED`     El `agent_id`
                                                          indicado no está
                                                          registrado.

                           409 `AGENT_DISABLED` /         El estado del destino
                               `REQUEST_CONFLICT`         impide aceptar la
                                                          creación, según la
                                                          semántica que se
                                                          cierre.

                           503 `AGENT_UNAVAILABLE` /      Dependencia requerida
                               `DEPENDENCY_UNAVAILABLE`   no disponible, si la
                                                          política determina
                                                          que impide crear la
                                                          conversación.

                           500 `INTERNAL_ERROR`           Error interno no
                                                          clasificado.
  -----------------------------------------------------------------------------

La tabla es una propuesta de asociación entre errores comunes y API-001.
Debe verificarse contra el catálogo definitivo de DT-BE-06 y R06; no
crea códigos ni `reason_code` aprobados.

## 4.6 Idempotencia y duplicados

DT-BE-03 v0.1 no define una clave de idempotencia para crear
conversaciones. No se incorpora una por inferencia.

**Pendiente de decisión:** determinar si API-001 debe aceptar una clave
de idempotencia y cuál será su alcance, persistencia y comportamiento
ante reutilización con payload diferente. Hasta resolverlo, no se afirma
que una repetición de `POST` devuelva necesariamente el mismo recurso.

------------------------------------------------------------------------


## 4.7 Propuesta de especificación técnica de API-001

**Estado de esta sección:** PARCIALMENTE APROBADA. Los criterios 1 a 6
de §4.7.9 fueron aprobados por el usuario el 18/11/2026, con los límites
expresos del registro de §14. Los puntos 7 a 11 continúan pendientes.
No modifica el alcance funcional aprobado en §13.

### 4.7.1 Método, ruta y headers

```http
POST /api/v1/conversations
Content-Type: application/json
Accept: application/json
```

- `Content-Type: application/json` es obligatorio.
- `Accept: application/json` es opcional; si se omite, Backend responde
  igualmente en JSON.
- No se define un header de autenticación en este contrato: se utilizará
  el mecanismo que corresponda al contrato de seguridad Frontend→Backend,
  sin inventar aquí tokens, certificados ni credenciales.
- No se define `Idempotency-Key` en esta revisión. Su incorporación queda
  pendiente de una decisión específica.
- No se admiten cuerpos binarios, NDJSON ni referencias a archivos locales
  arbitrarios en esta operación.

### 4.7.2 Esquema de solicitud propuesto

El cuerpo debe ser un objeto JSON UTF-8 con esta estructura:

```json
{
  "target": {
    "type": "AGENT",
    "agent_id": "ORION-ROBOTICS"
  },
  "title": "Análisis del modelo robótico",
  "metadata": {
    "origin": "frontend"
  }
}
```

Reglas propuestas:

| Campo | Tipo JSON | Obligatorio | Regla técnica propuesta |
|---|---|---:|---|
| `target` | object | Sí | Debe contener `type`; no admite propiedades distintas de las definidas para el destino. |
| `target.type` | string | Sí | Enum exacto: `ORION` o `AGENT`; sensible a mayúsculas/minúsculas. |
| `target.agent_id` | string | Condicional | Obligatorio para `AGENT`; no debe enviarse para `ORION`. Debe ser no vacío y coincidir exactamente con un ID canónico registrado. |
| `title` | string | No | Entre 1 y 200 caracteres Unicode después de quitar espacios externos. No se admite cadena vacía ni compuesta solo por espacios. Si no se envía, el recurso devuelve `null`. |
| `metadata` | object | No | Objeto JSON libre de semántica de autorización o enrutamiento. Si se omite, el recurso devuelve `{}`. |

Reglas adicionales propuestas:

1. `title: null` no se admite en la solicitud; para no establecer título,
   el cliente omite el campo.
2. Para `target.type = ORION`, la presencia de `agent_id` se considera
   solicitud semánticamente inválida. Para `AGENT`, su ausencia también.
3. Se rechazan propiedades desconocidas en el nivel superior y dentro de
   `target`, para detectar errores de escritura y evitar que el Backend
   acepte silenciosamente campos sin contrato.
4. `metadata` admite valores JSON estándar (string, number, boolean,
   null, array, object), pero no puede contener datos que pretendan
   sustituir campos contractuales, instrucciones de autorización,
   credenciales o rutas de archivos.
5. Se propone un máximo de 16 KiB para la serialización UTF-8 de
   `metadata`, con profundidad máxima de anidamiento de 8 niveles.
6. Se propone un máximo de 64 KiB para el cuerpo JSON completo.
7. Los límites anteriores son valores de diseño propuestos; deberán
   validarse contra las necesidades del Frontend y las restricciones
   operativas antes de aprobarse.

### 4.7.3 Reglas de procesamiento

Secuencia lógica propuesta:

1. Recibir la solicitud y asignar `request_id` y `correlation_id` conforme
   a la convención común que se cierre para la API pública.
2. Validar método, ruta, `Content-Type`, codificación y tamaño del cuerpo.
3. Parsear JSON y validar la estructura y los tipos.
4. Validar `target.type` y la correspondencia condicional de `agent_id`.
5. Si el destino es `AGENT`, consultar el registro canónico del Backend y
   comprobar que el agente esté registrado.
6. Aplicar autenticación y autorización según los contratos vigentes de
   seguridad. La autenticación o el registro por sí solos no conceden
   autorización.
7. No exigir que el proceso del agente esté ejecutándose ni realizar una
   invocación de salud/capacidades como condición general de creación.
8. Resolver la regla para agentes administrativamente deshabilitados
   conforme a DES-M16 y al contrato de autorización; esa condición sigue
   pendiente y no se decide por inferencia en esta propuesta.
9. Crear y persistir el recurso de conversación con destino inmutable,
   `title`, `metadata` y `created_at`.
10. Devolver `201 Created` solamente cuando el recurso haya quedado
    registrado de forma durable según el mecanismo de persistencia que se
    defina para Backend.

Esta secuencia no prescribe tablas, tecnología de almacenamiento,
transporte interno ni estructura de adaptadores. API-001 no debe iniciar
una operación del agente, enviar un mensaje ni crear un `operation_id`.

### 4.7.4 Recurso y respuesta exitosa propuestos

Se propone que el recurso canónico devuelto por API-001, API-002 y API-003
contenga los mismos campos básicos:

```json
{
  "conversation_id": "conv-example",
  "target": {
    "type": "AGENT",
    "agent_id": "ORION-ROBOTICS"
  },
  "title": "Análisis del modelo robótico",
  "metadata": {
    "origin": "frontend"
  },
  "created_at": "2026-11-18T12:00:00Z"
}
```

Respuesta:

```http
HTTP/1.1 201 Created
Content-Type: application/json
Location: /api/v1/conversations/conv-example
```

```json
{
  "success": true,
  "request_id": "req-example",
  "correlation_id": "corr-example",
  "timestamp": "2026-11-18T12:00:00Z",
  "data": {
    "conversation_id": "conv-example",
    "target": {
      "type": "AGENT",
      "agent_id": "ORION-ROBOTICS"
    },
    "title": "Análisis del modelo robótico",
    "metadata": {
      "origin": "frontend"
    },
    "created_at": "2026-11-18T12:00:00Z"
  }
}
```

| Elemento | Regla técnica propuesta |
|---|---|
| HTTP | `201 Created`. |
| `Location` | Ruta relativa del recurso recién creado: `/api/v1/conversations/{conversation_id}`. |
| `conversation_id` | Identificador opaco generado por Backend; el formato físico queda pendiente de la convención común de identificadores. |
| `target` | Se devuelve el destino efectivo persistido; no puede ser sustituido por el cliente después de la creación. |
| `title` | Siempre presente en la representación del recurso; string o `null`. |
| `metadata` | Siempre presente como objeto; `{}` cuando el cliente no lo envió. |
| `created_at` | Instante asignado por Backend, en UTC y formato RFC 3339. |
| Envelope | Mantiene la envoltura común de éxito; su aprobación como contrato público completo sigue pendiente. |

La inclusión de `metadata` en la respuesta y el header `Location` son
propuestas técnicas nuevas. No estaban incluidos expresamente en la
respuesta histórica de DT-BE-03 v0.1.

### 4.7.5 Validaciones y respuestas HTTP candidatas

La siguiente tabla propone condiciones para API-001. **No adopta
automáticamente el catálogo R06**: DT-BE v1.9 §12.8 delimita expresamente
R06 a la comunicación HTTP interna Backend↔agente bajo `/internal/v1/`.
La API pública Frontend→Backend requiere cerrar su correspondencia
contractual propia, aunque pueda mantener coherencia semántica con ese
catálogo.

| Condición | HTTP candidato | Tratamiento |
|---|---:|---|
| Solicitud creada | 201 | Devolver el recurso y `Location`. |
| JSON mal formado o estructura sintáctica inválida | 400 | Rechazar sin crear recurso. |
| `Content-Type` no admitido | 415 | Rechazar sin crear recurso. |
| JSON válido con `target` inválido o combinación incorrecta de campos | 422 | Rechazar sin crear recurso. |
| Cuerpo o `metadata` por encima del límite aprobado | 413 | Rechazar antes de persistir. |
| Identidad no autenticada | 401 | Según el mecanismo público de autenticación que se apruebe. |
| Identidad autenticada sin permiso | 403 | No crear el recurso. |
| `agent_id` inexistente/no registrado | 404 | No crear el recurso; exposición del detalle sujeta a política de seguridad. |
| Agente registrado pero deshabilitado | PENDIENTE | No se fija HTTP hasta resolver la regla funcional/administrativa. |
| Límite de solicitudes alcanzado | 429 | Solo si se define y configura el límite para este endpoint. |
| Error interno no clasificado | 500 | No crear recurso si la persistencia no se confirmó. |
| Dependencia temporalmente no disponible | 503 | Solo cuando impida verificar registro/autorización o persistir el recurso. |

No se incluye `AGENT_UNAVAILABLE` como error general de creación:
la disponibilidad operativa del proceso no es precondición para crear la
conversación, conforme a la definición funcional aprobada.

**Modelo de error:** el esquema público definitivo queda pendiente. La
envoltura histórica `error.code` de DT-BE-03 v0.1 no debe confundirse con
el modelo `error.reason_code` de R06, cuyo ámbito es interno. No se
selecciona aquí uno de ambos para la API pública ni se crean códigos
públicos nuevos.

### 4.7.6 Autenticación, autorización y exposición de errores

- API-001 debe exigir la identidad/autenticación definida para el canal
  Frontend→Backend; el loopback `127.0.0.1` no se considera autenticación.
- Backend debe autorizar la creación de conversaciones y el acceso al
  destino solicitado, aplicando las reglas de identidad, permisos y
  mínimo privilegio que correspondan.
- Para `AGENT`, estar registrado no equivale a estar habilitado ni
  autorizado. La regla exacta de agentes deshabilitados permanece
  pendiente de armonización con DES-M16.
- La política de revelar si un `agent_id` existe cuando el solicitante
  carece de permiso queda pendiente: no se decide todavía entre respuestas
  diferenciadas o respuesta que oculte la existencia del recurso.
- No se exponen secretos, configuración privada, rutas locales ni datos
  internos del adaptador en respuestas de error.

### 4.7.7 Persistencia, duplicados e idempotencia

- Backend asigna un `conversation_id` nuevo para cada creación aceptada.
- La respuesta `201` se emite después de confirmar la persistencia del
  recurso.
- No se define una clave de idempotencia ni se garantiza que repetir un
  `POST` produzca el mismo `conversation_id`.
- Hasta que se apruebe una política de idempotencia, el cliente no debe
  asumir que una repetición automática tras timeout o pérdida de respuesta
  es segura: podría crear otra conversación.
- Esta propuesta no reutiliza ni modifica las claves de idempotencia de
  A4; la política de API-001 debe definirse en su propio alcance.
- La decisión sobre idempotencia queda expresamente pendiente.

### 4.7.8 Exclusiones del contrato

API-001 no:
- envía mensajes ni crea mensajes iniciales;
- ejecuta inferencias ni inicia operaciones A4;
- comprueba la disponibilidad operativa del agente como requisito general;
- cambia el destino de una conversación existente;
- modifica el registro/configuración de agentes;
- transporta archivos o payloads multimodales;
- define streaming, SSE, ACK, G1 ni operaciones internas Backend↔agente.

### 4.7.9 Cuestiones que requieren aprobación expresa

1. Límites: `title` 200 caracteres; `metadata` 16 KiB y profundidad 8;
   cuerpo total 64 KiB.
2. Rechazo de propiedades desconocidas en el nivel superior y en `target`.
3. `title` omitido en la solicitud y representado como `null` en la
   respuesta; `title: null` explícito no admitido.
4. `metadata` omitido representado como `{}` y devuelto en el recurso.
5. Inclusión de `Location` en la respuesta `201`.
6. Uso de `400`, `415`, `422`, `413`, `401`, `403`, `404`, `429`, `500`
   y `503` como estados candidatos según condición, sujeto al cierre del
   catálogo público.
7. Regla para agentes registrados pero administrativamente deshabilitados.
8. Política de ocultamiento o exposición de la existencia de un agente
   ante falta de autorización.
9. Envelope y catálogo definitivo de errores de la API pública.
10. Convención de generación de `request_id` y `correlation_id` para la
    API pública.
11. Política de idempotencia para creación de conversaciones.

**La aprobación parcial de esta sección no debe interpretarse como aprobación de
API-002, API-003, de R06 para la API pública ni de implementación/pruebas.**


# 5. API-002 --- Listar conversaciones

## 5.1 Identificación

  Campo       Definición
  ----------- ----------------------------------------------------------
  ID          API-002
  Método      `GET`
  Ruta        `/api/v1/conversations`
  Dirección   Frontend → Backend
  Propósito   Listar las conversaciones accesibles para el solicitante
  Estado      PENDIENTE de contrato

## 5.2 Semántica funcional propuesta

Devuelve una colección de conversaciones que el solicitante está
autorizado a consultar.

El listado puede incluir conversaciones dirigidas a ORION y
conversaciones individuales dirigidas a agentes especializados. La
selección de un agente como destino debe conservarse en el recurso y no
debe transformarse automáticamente en una conversación coordinada por
ORION.

La expresión «conversaciones accesibles» requiere aplicar las reglas de
identidad y autorización correspondientes. Este endpoint no define por
sí mismo un modelo de usuarios, propietarios, roles o permisos.

## 5.3 Parámetros de consulta propuestos

Se propone inicialmente la siguiente interfaz:

``` http
GET /api/v1/conversations?limit={limit}&cursor={cursor}
```

  ------------------------------------------------------------------------
  Parámetro        Tipo                       Obligatorio Estado / regla
  ---------------- ---------------- --------------------- ----------------
  `limit`          integer                             No Cantidad máxima
                                                          de elementos
                                                          solicitados.
                                                          Valor por
                                                          defecto y máximo
                                                          pendientes.

  `cursor`         string                              No Cursor opaco
                                                          para continuar
                                                          una consulta
                                                          paginada.
                                                          Formato y
                                                          expiración
                                                          pendientes.
  ------------------------------------------------------------------------

La paginación por cursor es una **propuesta nueva para revisión**; no se
presenta como decisión aprobada por DT-BE-03 v0.1. Se elige como
alternativa de trabajo para permitir paginación estable, pero debe
confirmarse antes de cerrar el contrato.

No se incorporan filtros por `target`, `agent_id`, fechas o texto en
esta revisión. Podrán evaluarse si existe requisito funcional trazable.

## 5.4 Respuesta exitosa propuesta

**HTTP `200 OK`**

``` json
{
  "success": true,
  "request_id": "req-list-example",
  "correlation_id": "corr-list-example",
  "timestamp": "2026-11-18T12:05:00Z",
  "data": {
    "items": [
      {
        "conversation_id": "conv-001",
        "target": {
          "type": "AGENT",
          "agent_id": "ORION-ROBOTICS"
        },
        "title": "Análisis del modelo robótico",
        "created_at": "2026-11-18T10:00:00Z"
      },
      {
        "conversation_id": "conv-002",
        "target": {
          "type": "ORION"
        },
        "title": "Planificación de investigación",
        "created_at": "2026-11-18T11:00:00Z"
      }
    ],
    "page": {
      "next_cursor": null,
      "has_more": false
    }
  }
}
```

### 5.4.1 Modelo de elemento

  Campo               Tipo                Observación
  ------------------- ------------------- ----------------------------------------
  `conversation_id`   string              Identificador estable del recurso.
  `target`            object              Destino registrado de la conversación.
  `target.type`       string              `ORION` o `AGENT`.
  `target.agent_id`   string              Presente para destino `AGENT`.
  `title`             string / null       Título visible, si existe.
  `created_at`        string, date-time   Fecha de creación.

Los campos de cada elemento reutilizan el modelo propuesto para API-001.
No se incluyen último mensaje, fecha de actividad, cantidad de mensajes
ni estado operativo porque no están establecidos como parte del recurso
de conversación en las fuentes examinadas.

### 5.4.2 Modelo de paginación

  -----------------------------------------------------------------------
  Campo                   Tipo                    Observación
  ----------------------- ----------------------- -----------------------
  `items`                 array                   Colección de
                                                  conversaciones
                                                  accesibles.

  `page.next_cursor`      string / null           Cursor para la página
                                                  siguiente.

  `page.has_more`         boolean                 Indica si existen más
                                                  resultados.
  -----------------------------------------------------------------------

Este modelo de paginación es PROPUESTO y queda sujeto a aprobación.
Deben definirse el orden estable, el tratamiento de altas/bajas
concurrentes, el cursor inválido y los límites.

## 5.5 Orden de resultados

**Pendiente de definición.** No se fija todavía orden cronológico, por
fecha de actividad, ascendente o descendente. La regla deberá ser
determinista y compatible con la paginación elegida.

## 5.6 Códigos HTTP y errores propuestos

  -----------------------------------------------------------------------------
                          HTTP Código de error propuesto  Condición
  ---------------------------- -------------------------- ---------------------
                           200 ---                        Consulta completada,
                                                          incluso si no hay
                                                          elementos.

                           400 `INVALID_REQUEST`          Parámetros de
                                                          consulta inválidos o
                                                          cursor mal formado.

                           401 `UNAUTHENTICATED`          No existe
                                                          autenticación válida,
                                                          cuando corresponda.

                           403 `FORBIDDEN`                El solicitante no
                                                          puede realizar la
                                                          consulta.

                           500 `INTERNAL_ERROR`           Error interno no
                                                          clasificado.

                           503 `DEPENDENCY_UNAVAILABLE`   Dependencia necesaria
                                                          no disponible, si
                                                          impide completar la
                                                          consulta.
  -----------------------------------------------------------------------------

Una colección vacía se representa mediante `items: []`, no como `404`.
Esta regla se propone para revisión.

## 5.7 Seguridad y autorización

-   El Backend determina qué conversaciones son accesibles.
-   El cliente no puede ampliar el alcance de consulta mediante
    parámetros.
-   No se debe devolver información de conversaciones no autorizadas.
-   La semántica concreta de acceso, identidad, propiedad y permisos
    permanece subordinada a BE-PEND-002 y al diseño de seguridad
    correspondiente.

------------------------------------------------------------------------

# 6. API-003 --- Consultar una conversación

## 6.1 Identificación

  Campo       Definición
  ----------- -----------------------------------------------
  ID          API-003
  Método      `GET`
  Ruta        `/api/v1/conversations/{conversation_id}`
  Dirección   Frontend → Backend
  Propósito   Consultar un recurso de conversación concreto
  Estado      PENDIENTE de contrato

## 6.2 Parámetros

  ---------------------------------------------------------------------------------
  Parámetro           Ubicación     Tipo                Obligatorio Regla
  ------------------- ------------- ------------- ----------------- ---------------
  `conversation_id`   Path          string                       Sí Identificador
                                                                    opaco asignado
                                                                    por Backend al
                                                                    crear la
                                                                    conversación.

  ---------------------------------------------------------------------------------

No se proponen parámetros query adicionales en esta revisión.

## 6.3 Semántica funcional propuesta

Devuelve los datos del recurso identificado por `conversation_id`,
siempre que exista y el solicitante esté autorizado a consultarlo.

La consulta de la conversación no equivale a consultar sus mensajes. El
historial de mensajes pertenece a API-005.

Tampoco equivale a consultar el estado o resultado de una operación
asíncrona, que pertenece a API-006 y debe armonizarse con A3/A4.

## 6.4 Respuesta exitosa propuesta

**HTTP `200 OK`**

``` json
{
  "success": true,
  "request_id": "req-get-example",
  "correlation_id": "corr-get-example",
  "timestamp": "2026-11-18T12:10:00Z",
  "data": {
    "conversation_id": "conv-001",
    "target": {
      "type": "AGENT",
      "agent_id": "ORION-ROBOTICS"
    },
    "title": "Análisis del modelo robótico",
    "created_at": "2026-11-18T10:00:00Z"
  }
}
```

El modelo devuelve los mismos atributos básicos de conversación
propuestos para API-001 y API-002. No se agregan estados, propietario,
contadores, actividad reciente ni información operativa del agente sin
requisito y fuente normativa que lo respalden.

## 6.5 Códigos HTTP y errores propuestos

  -----------------------------------------------------------------------------
                          HTTP Código de error propuesto  Condición
  ---------------------------- -------------------------- ---------------------
                           200 ---                        Recurso consultado.

                           400 `INVALID_REQUEST`          Identificador con
                                                          formato inválido, si
                                                          se define un formato
                                                          validable.

                           401 `UNAUTHENTICATED`          No existe
                                                          autenticación válida,
                                                          cuando corresponda.

                           403 `FORBIDDEN`                El solicitante no
                                                          está autorizado para
                                                          consultar el recurso.

                           404 `RESOURCE_NOT_FOUND`       La conversación no
                                                          existe o no se
                                                          encuentra disponible
                                                          conforme a la
                                                          política de
                                                          exposición.

                           500 `INTERNAL_ERROR`           Error interno no
                                                          clasificado.

                           503 `DEPENDENCY_UNAVAILABLE`   Dependencia necesaria
                                                          no disponible, si
                                                          impide completar la
                                                          consulta.
  -----------------------------------------------------------------------------

Debe decidirse si un recurso existente pero no accesible se responde con
`403` o se oculta mediante `404`, de acuerdo con la política de
seguridad. No se fija aquí para evitar anticipar una decisión de
BE-PEND-002.

------------------------------------------------------------------------

# 7. Modelo común de recurso Conversación

A efectos de coherencia entre API-001, API-002 y API-003, se propone el
siguiente modelo mínimo:

``` json
{
  "conversation_id": "conv-example",
  "target": {
    "type": "ORION"
  },
  "title": null,
  "metadata": {},
  "created_at": "2026-11-18T12:00:00Z"
}
```

  -------------------------------------------------------------------------
  Campo               Tipo              Estado            Observación
  ------------------- ----------------- ----------------- -----------------
  `conversation_id`   string            Propuesto en      Identificador del
                                        DT-BE-03          recurso.

  `target`            object            Propuesto en      Destino de la
                                        DT-BE-03          conversación.

  `target.type`       enum string       Propuesto en      `ORION` o
                                        DT-BE-03          `AGENT`.

  `target.agent_id`   string            Condicional       Requerido para
                                                          destino `AGENT`.

  `title`             string / null     Funcionalmente    Título visible
                                        aprobado;         opcional; `null`
                                        salida técnica    cuando no se
                                        propuesta         proporciona.

  `metadata`          object            Funcionalmente    Objeto JSON
                                        aprobado;         opcional; salida
                                        salida técnica    `{}` cuando no se
                                        propuesta         proporciona.

  `created_at`        date-time         Propuesto en      Fecha de
                                        DT-BE-03          creación.
  -------------------------------------------------------------------------

**Pendiente:** aprobar la incorporación técnica de `metadata` al recurso
canónico compartido y confirmar si el modelo es suficiente para API-001,
API-002 y API-003. La semántica funcional de `title` y `metadata` para
API-001 ya fue aprobada; su representación uniforme en los tres endpoints
sigue pendiente de aprobación técnica.

# 8. Matriz de decisiones y definiciones pendientes

  -------------------------------------------------------------------------------------
  ID de seguimiento Tema              Propuesta / cuestión            Estado
  ----------------- ----------------- ------------------------------- -----------------
  BE004-CONV-001    Destino           Mantener `target.type =         APROBADA
                                      ORION / AGENT` y `agent_id`    funcionalmente
                                      condicional para AGENT.

  BE004-CONV-002    Creación          API-001 crea la conversación    APROBADA
                                      sin enviar un mensaje inicial.  funcionalmente

  BE004-CONV-003    Modelo común      Compartir el modelo mínimo de   PROPUESTA
                                      conversación en API-001, 002 y  
                                      003.                            

  BE004-CONV-013    Disponibilidad   No exigir que el agente esté    APROBADA
                    en creación       ejecutándose para crear la      funcionalmente
                                      conversación; comprobar registro
                                      y autorización. La disponibilidad
                                      operativa se verifica al enviar
                                      mensajes.

  BE004-CONV-014    Inmutabilidad     El destino de la conversación   APROBADA
                    del destino       no cambia después de creada.    funcionalmente

  BE004-CONV-015    Título ausente    `title` es opcional y se        APROBADA
                                      representa como `null` cuando    funcionalmente
                                      no se proporciona.

  BE004-CONV-016    Metadatos         `metadata` es opcional y debe   APROBADA
                                      ser un objeto JSON; sus límites  funcionalmente
                                      y propiedades siguen pendientes.

  BE004-CONV-017    Idempotencia      No introducir por ahora una     APROBADA
                                      política/clase de clave nueva;   como alcance
                                      la política de idempotencia      negativo; la
                                      permanece pendiente.            decisión de
                                                                      idempotencia
                                                                      sigue pendiente.

  BE004-CONV-004    Listado           API-002 devuelve solo           Requisito
                                      conversaciones accesibles al    semántico;
                                      solicitante.                    autorización
                                                                      técnica pendiente

  BE004-CONV-005    Paginación        Usar `limit` y `cursor` en      PROPUESTA nueva
                                      API-002.                        

  BE004-CONV-006    Orden             Definir orden estable para el   PENDIENTE
                                      listado.                        

  BE004-CONV-007    Campos del        Confirmar si `conversation_id`, PENDIENTE
                    recurso           `target`, `title`, `created_at` 
                                      constituyen el modelo           
                                      suficiente.                     

  BE004-CONV-008    Idempotencia      Definir si se admite clave de   PENDIENTE
                    API-001           idempotencia al crear           
                                      conversaciones.                 

  BE004-CONV-009    Ausencia de       `title` es opcional y se        RESUELTO
                    título            representa como `null` si no
                                      se proporciona.             

  BE004-CONV-010    Autorización      Resolver el tratamiento de      PENDIENTE de
                                      recursos existentes no          seguridad
                                      accesibles (`403` frente a      
                                      `404`).                         

  BE004-CONV-011    Límites           Fijar límites de `title`,       PENDIENTE
                                      `metadata`, `limit` y cursor.   

  BE004-CONV-012    Errores           Confirmar códigos HTTP y        PENDIENTE
                                      `error.code` contra             
                                      DT-BE-06/R06.                   
  BE004-CONV-029    Límites técnicos  Title 200 caracteres; metadata 16 KiB, APROBADA
                                      profundidad 8; body 64 KiB.       técnicamente

  BE004-CONV-030    Propiedades        Rechazo de propiedades           APROBADA
                    desconocidas       desconocidas en root y target.   técnicamente

  BE004-CONV-031    Título en API      Omitido en request; `null` en   APROBADA
                    request/response   response; `null` explícito       técnicamente
                                      rechazado en request.

  BE004-CONV-032    Metadata ausente   Omitida en request; `{}` en     APROBADA
                                      recurso/response.                 técnicamente

  BE004-CONV-033    Location           Incluir header `Location` en   APROBADA
                                      respuesta `201 Created`.          técnicamente

  BE004-CONV-034    HTTP candidatos    Aceptar los estados candidatos  APROBADA
                                      por condición, sujetos al        como mapa
                                      catálogo público definitivo.     provisional;
                                                                       catálogo final
                                                                       pendiente

  BE004-CONV-018    Límite title       Máximo de 200 caracteres;     APROBADA
                                      vacío no admitido.              técnicamente

  BE004-CONV-019    Límite metadata    Máximo 16 KiB y profundidad   APROBADA
                                      8 niveles.                      técnicamente

  BE004-CONV-020    Límite body        Máximo 64 KiB.                 APROBADA
                                                                      técnicamente

  BE004-CONV-021    Propiedades        Rechazar propiedades            APROBADA
                    desconocidas       desconocidas en root y target.  técnicamente

  BE004-CONV-022    Respuesta          Incluir metadata en el recurso; APROBADA
                    metadata           `{}` si se omite en solicitud.  técnicamente

  BE004-CONV-023    Header Location    Devolver ruta del recurso       APROBADA
                                      creado en respuesta 201.         técnicamente

  BE004-CONV-024    Errores públicos   Estados HTTP candidatos         PARCIALMENTE
                                      aceptados como mapa provisional; APROBADO;
                                      catálogo público y códigos       catálogo final
                                      definitivos pendientes.          pendiente

  BE004-CONV-025    Agente deshabil.   Resolver regla de creación      PENDIENTE
                                      cuando el agente está registrado
                                      pero deshabilitado.

  BE004-CONV-026    Ocultamiento       Definir si se revela existencia PENDIENTE
                    agente             del agente ante falta de permiso.

  BE004-CONV-027    Envelope público   Definir modelo público de error PENDIENTE
                                      sin confundirlo con R06 interno.

  BE004-CONV-028    IDs request/       Fijar generación y propagación  PENDIENTE
                    correlation        en API pública.

  -------------------------------------------------------------------------------------

Los identificadores `BE004-CONV-xxx` son identificadores editoriales
internos de este documento temporal. No son decisiones BP3-DEC,
FE03-DEC, M16-DEC ni nuevos IDs normativos del documento maestro.

# 9. Matriz de trazabilidad

  ------------------------------------------------------------------------------
  Elemento contractual           Fuente / fundamento     Alcance
  ------------------------------ ----------------------- -----------------------
  Conversación dirigida a ORION  DT-BE-03 v0.1, §8.1     API-001
  o agente                                               

  `target.type` = `ORION` /      DT-BE-03 v0.1, §8.1     API-001
  `AGENT`                                                

  `agent_id` obligatorio para    DT-BE-03 v0.1, §8.1     API-001
  `AGENT`                                                

  Creación mediante              DT-BE-03 v0.1, §8.2;    API-001
  `POST /api/v1/conversations`   DT-BE v1.9 §5.2.2       

  `conversation_id`, `target`,   DT-BE-03 v0.1, §8.2     API-001 y modelo común
  `created_at` en respuesta de                           
  creación                                               

  Conversaciones accesibles      DT-BE v1.9 §5.2.2;      API-002
                                 catálogo API-002        

  Consulta individual            DT-BE v1.9 §5.2.2;      API-003
                                 catálogo API-003        

  Conversación directa con       REG-001 v1.4,           API-001 y semántica del
  agente sin procesamiento       aclaración de           recurso
  obligatorio de cada mensaje    interacción             
  por ORION                      ORION/agentes           

  Backend como autoridad de      DES-M01 v0.3            Restricción de
  escritura del                                          arquitectura
  registro/configuración                                 

  Contratos M16.1 pendientes     DES-M16 v0.6, §§16 y 32 Límite; no presumir API
                                                         administrativa aprobada

  No regresión de interfaces y   DT-BE v1.9 §5.2.5       Los tres endpoints
  protocolos                                             
  ------------------------------------------------------------------------------

# 10. Revisión de no regresión

Antes de proponer aprobación, se debe verificar expresamente:

1.  **BE-PEND-001:** estos endpoints no sustituyen ni amplían la
    interfaz abstracta común de adaptadores.
2.  **BE-PEND-002:** no modifican transporte interno, separación de
    procesos, autenticación mutua, autorización por
    identidad/capacidades/recursos ni políticas de recuperación.
3.  **BE-PEND-003:** no alteran A3, A4, G1, SSE, ACK, PAY, persistencia
    ni estados aprobados.
4.  **ORION CORE / M20:** la API de conversaciones no reemplaza el
    Message Broker ni define contratos internos del Core.
5.  **M01/M16:** la API no permite al Frontend escribir directamente en
    `Configuration/` ni asumir responsabilidades administrativas aún no
    contratadas.

**Resultado:** no se identifica en esta propuesta una modificación
deliberada de esos contratos. La compatibilidad deberá volver a
verificarse cuando se cierren autorización, errores y los modelos
definitivos.

# 11. Criterios para considerar cerrados API-001, API-002 y API-003

Cada endpoint podrá pasar a estado **CONTRATO DEFINIDO --- PENDIENTE DE
APROBACIÓN** cuando se hayan resuelto y revisado:

-   método, ruta y dirección;
-   parámetros y headers;
-   request y response;
-   obligatoriedad, tipos y restricciones de campos;
-   códigos HTTP y errores;
-   autenticación y autorización conforme a BE-PEND-002;
-   paginación y orden, cuando corresponda;
-   idempotencia, cuando corresponda;
-   límites y comportamiento ante conflictos;
-   trazabilidad con requisitos y decisiones;
-   compatibilidad con los contratos aprobados.

El estado **APROBADO** requiere aprobación expresa. El estado
**IMPLEMENTADO** requiere evidencia de código. El estado
**PROBADO/VALIDADO** requiere resultados reproducibles. Ninguno de esos
estados se deriva de este documento por sí solo.

## 12. Estado de esta entrega

  -----------------------------------------------------------------------
  Elemento                            Estado
  ----------------------------------- -----------------------------------
  API-001                             CONTRATO DEFINIDO Y APROBADO
                                      dentro del paquete P1 (§15).

  API-002                             CONTRATO DEFINIDO Y APROBADO
                                      dentro del paquete P1 (§15).

  API-003                             CONTRATO DEFINIDO Y APROBADO
                                      dentro del paquete P1 (§15).

  No regresión BE-PEND-001/002/003    Restricciones incorporadas;
                                      validación final pendiente.

  Implementación                      NO EVALUADA en este documento.

  Pruebas                             NO EJECUTADAS / NO ACREDITADAS por
                                      este documento.

  BE-PEND-004.c                       El paquete P1 queda aprobado.
                                      BE-PEND-004.c global permanece
                                      PARCIAL hasta resolver los demás
                                      paquetes y sus contratos.

  DT-BE maestro                       No modificado.
  -----------------------------------------------------------------------

## 13. Registro de aprobación de la definición funcional de API-001

**Estado:** APROBADA por el usuario el 18/11/2026.

**Alcance aprobado:**
- API-001 crea únicamente el recurso conversación; no envía un mensaje inicial.
- Se mantienen los destinos `ORION` y `AGENT`; para `AGENT` se exige
  `agent_id` canónico registrado.
- La creación no exige que el agente esté ejecutándose. El Backend debe
  comprobar registro y autorización; la disponibilidad operativa se
  verifica al enviar mensajes.
- La selección del destino no concede permisos ni implica disponibilidad.
- El destino queda inmutable después de creada la conversación.
- `title` es opcional y se representa como `null` cuando no se proporciona.
- `metadata` es opcional y debe ser un objeto JSON.
- No se incorpora una política nueva de idempotencia en esta aprobación;
  la necesidad y semántica de idempotencia permanecen pendientes.

**No queda aprobado todavía:** el contrato técnico completo, los límites
cuantitativos, el esquema definitivo de `metadata`, el catálogo de errores
y códigos HTTP, la autorización técnica detallada, la política de
idempotencia y los esquemas finales de request/response.

**Trazabilidad:** esta aprobación es una definición funcional registrada
en el documento temporal. No crea un ID normativo BP3-DEC, FE03-DEC o
M16-DEC, no modifica DT-BE v1.9 y no implica implementación ni pruebas.


## 14. Registro de aprobación técnica parcial de API-001

**Fecha:** 18/11/2026  
**Estado:** APROBACIÓN EXPRESA PARCIAL — criterios 1 a 6 de §4.7.9.

El usuario aprobó los criterios técnicos concretos de §4.7.9. Se registra
el siguiente alcance:

| N.º §4.7.9 | Criterio | Estado y alcance de aprobación |
|---:|---|---|
| 1 | Límites | **APROBADO:** `title` máximo 200 caracteres; `metadata` máximo 16 KiB y profundidad máxima 8 niveles; cuerpo JSON total máximo 64 KiB. |
| 2 | Propiedades desconocidas | **APROBADO:** rechazar propiedades desconocidas en el objeto superior y en `target`. |
| 3 | `title` | **APROBADO:** se omite en la solicitud cuando no hay título; en el recurso/respuesta se representa como `null`. `title: null` explícito en la solicitud se rechaza. |
| 4 | `metadata` | **APROBADO:** se omite en la solicitud cuando no hay metadatos; en el recurso/respuesta se representa como `{}`. |
| 5 | `Location` | **APROBADO:** incluir `Location: /api/v1/conversations/{conversation_id}` en la respuesta `201 Created`. |
| 6 | Estados HTTP candidatos | **APROBADO COMO MAPA PROVISIONAL:** aceptar los estados candidatos `400`, `415`, `422`, `413`, `401`, `403`, `404`, `429`, `500` y `503` según las condiciones descritas en §4.7.5. Esto no cierra el catálogo público definitivo, no aprueba códigos `error.code` concretos ni importa R06 del canal interno. |

### 14.1 Cuestiones que permanecen pendientes

Los puntos siguientes de §4.7.9 no contenían una decisión técnica concreta
para aprobar; por tanto, no se marcan como aprobados por extensión:

7. **Agente registrado pero administrativamente deshabilitado:** pendiente
   definir si se permite crear la conversación o se rechaza, y con qué
   condición/código.
8. **Ocultamiento de existencia del agente:** pendiente definir si una
   solicitud no autorizada debe distinguir entre agente inexistente y
   agente existente sin permiso.
9. **Envelope y catálogo definitivo de errores públicos:** pendiente
   definir estructura, campos obligatorios, códigos y correspondencia
   HTTP. R06 sigue limitado a su ámbito interno.
10. **`request_id` y `correlation_id`:** pendiente fijar generación,
    propagación y reglas de aceptación para la API pública.
11. **Idempotencia:** pendiente decidir si API-001 admite una clave de
    idempotencia y, en tal caso, su alcance y comportamiento. Hasta esa
    decisión, no se garantiza que repetir un POST no cree otro recurso.

### 14.2 Estado resultante

- Definición funcional de API-001: **APROBADA** (§13).
- Criterios técnicos concretos 1 a 5: **APROBADOS**.
- Criterio 6: **APROBADO COMO MAPA PROVISIONAL**, con catálogo público
  definitivo pendiente.
- Criterios 7 a 11: **PENDIENTES**.
- Contrato técnico completo de API-001: **NO CERRADO**.
- API-002 y API-003: **NO APROBADAS**.
- Implementación: **NO EVALUADA**.
- Pruebas: **NO EJECUTADAS / NO ACREDITADAS**.
- DT-BE v1.9: **NO MODIFICADO**.

Esta aprobación no crea IDs normativos BP3-DEC, FE03-DEC o M16-DEC.
Los identificadores `BE004-CONV-xxx` continúan siendo editoriales y
locales a este documento temporal.



# 15. Cierre y aprobación del paquete P1 — API-001, API-002 y API-003

**Fecha de aprobación:** 18/11/2026  
**Estado:** APROBADO POR EL USUARIO — DISEÑO CONTRACTUAL.  
**Alcance:** las doce decisiones P1-01 a P1-12 y las especificaciones
contractuales consolidadas que se derivan de ellas.

Esta sección constituye el registro consolidado vigente del paquete P1.
Cuando una descripción anterior de este documento conserve las palabras
«propuesta», «pendiente» o «por aprobar» respecto de un punto resuelto
expresamente aquí, prevalece el estado y la definición de esta sección.
No se alteran las decisiones previas de BE-PEND-001, BE-PEND-002 o
BE-PEND-003.

## 15.1 Registro de las doce decisiones aprobadas

| ID editorial | Decisión aprobada | Estado |
|---|---|---|
| P1-01 | Solo agentes administrativamente `ACTIVE` y habilitados (`enabled=true`) pueden recibir nuevas conversaciones. | APROBADA |
| P1-02 | La disponibilidad del proceso del agente no condiciona la creación de la conversación. | APROBADA |
| P1-03 | Responder `404` tanto para agentes inexistentes como para agentes existentes a los que el solicitante no está autorizado a acceder. | APROBADA |
| P1-04 | Adoptar para la API pública el envelope de éxito/error de DT-BE-03 v0.1, manteniéndolo separado del modelo R06 interno. | APROBADA |
| P1-05 | Backend genera `request_id`; administra `correlation_id`, lo genera si no se proporciona y propaga uno válido suministrado por el cliente. | APROBADA |
| P1-06 | Incorporar `Idempotency-Key` opcional en API-001, con retención de 24 horas y las reglas de repetición/conflicto descritas en §15.2. | APROBADA |
| P1-07 | API-002 utiliza `limit` y `cursor`; `limit` predeterminado 20 y máximo 100. | APROBADA |
| P1-08 | API-002 ordena por `created_at` descendente y, como desempate, `conversation_id` descendente. | APROBADA |
| P1-09 | API-002 devuelve solo conversaciones accesibles; sin resultados devuelve `items: []`. | APROBADA |
| P1-10 | API-002 utiliza `ConversationSummary`, sin `metadata`. | APROBADA |
| P1-11 | API-003 devuelve `ConversationResource`, incluyendo `metadata`. | APROBADA |
| P1-12 | API-003 responde `404` tanto para conversaciones inexistentes como para conversaciones existentes no accesibles. | APROBADA |

Los identificadores P1-01 a P1-12 son editoriales de este documento.
No son IDs normativos BP3-DEC, FE03-DEC ni M16-DEC.

## 15.2 API-001 — Contrato consolidado aprobado

### 15.2.1 Creación y destino

- Método y ruta: `POST /api/v1/conversations`.
- El cuerpo contiene `target`, y opcionalmente `title` y `metadata`.
- `target.type` admite `ORION` o `AGENT`.
- Para `AGENT`, `target.agent_id` debe identificar un agente canónico
  registrado. Para `ORION`, no se envía `agent_id`.
- El Backend comprueba autenticación, autorización y estado administrativo
  aplicable.
- Para destino `AGENT`, solo se permite crear si el agente está
  administrativamente `ACTIVE` y `enabled=true`.
- `REGISTERED`, `DISABLED`, `DEPRECATED`, `RETIRED` o cualquier condición
  que no satisfaga simultáneamente `ACTIVE` y `enabled=true` no permite
  crear una nueva conversación.
- Si el agente está registrado y habilitado, pero su proceso no está
  ejecutándose o no está disponible en ese instante, la conversación
  igualmente puede crearse. La disponibilidad se comprueba en el flujo
  de envío de mensajes.
- Para evitar revelar información del registro, un agente inexistente y
  uno existente pero no accesible producen la misma respuesta `404`.
  La respuesta no debe permitir distinguir ambos casos.
- El destino es inmutable después de crear el recurso.
- API-001 no envía un mensaje inicial ni inicia una operación del agente.

### 15.2.2 Solicitud y validaciones

```http
POST /api/v1/conversations
Content-Type: application/json
Accept: application/json
```

```json
{
  "target": {
    "type": "AGENT",
    "agent_id": "ORION-ROBOTICS"
  },
  "title": "Análisis del modelo robótico",
  "metadata": {
    "origin": "frontend"
  }
}
```

| Campo | Tipo | Regla aprobada |
|---|---|---|
| `target` | object | Obligatorio. |
| `target.type` | string | Obligatorio; `ORION` o `AGENT`. |
| `target.agent_id` | string | Obligatorio solo para `AGENT`; ID canónico registrado. No se envía para `ORION`. |
| `title` | string | Opcional; máximo 200 caracteres. Se omite cuando no hay título; `null` explícito en la solicitud se rechaza. |
| `metadata` | object | Opcional; máximo 16 KiB y profundidad máxima de 8 niveles. Si se omite, el recurso almacena/devuelve `{}`. |

Reglas adicionales:
- Cuerpo JSON total máximo: 64 KiB.
- Se rechazan propiedades desconocidas en el objeto superior y en
  `target`.
- Se rechaza `title` vacío o compuesto solo por espacios.
- Se mantiene la regla previamente aprobada de que `metadata` es un objeto
  JSON; no puede sustituir campos contractuales ni controles de
  autorización.
- La interpretación del límite de 200 caracteres y la medición de los
  límites de bytes se aplican sobre la representación recibida, con
  validación UTF-8 estricta.

### 15.2.3 Idempotencia

Se admite el header opcional:

```http
Idempotency-Key: <opaque-key>
```

Reglas aprobadas:
1. La clave se aplica al ámbito de API-001 y queda vinculada a la identidad
   solicitante y al contenido semántico de la solicitud.
2. Misma identidad, misma clave y mismo contenido dentro de la ventana de
   retención: no se crea otro recurso; se devuelve la representación de
   la conversación creada originalmente.
3. Misma identidad y misma clave con contenido semántico diferente:
   `409 Conflict`, código `IDEMPOTENCY_CONFLICT`.
4. Retención de la asociación clave/solicitud/resultado: 24 horas.
5. La clave no sustituye la autorización. La repetición debe seguir
   respetando la identidad y el acceso aplicables.
6. La ausencia de `Idempotency-Key` no impide crear la conversación; en
   ese caso no se garantiza deduplicación de reintentos.
7. Esta regla es específica de API-001 y no modifica A4 ni sus claves de
   idempotencia.

### 15.2.4 Respuesta exitosa

```http
HTTP/1.1 201 Created
Content-Type: application/json
Location: /api/v1/conversations/conv-example
```

```json
{
  "success": true,
  "request_id": "req-example",
  "correlation_id": "corr-example",
  "timestamp": "2026-11-18T13:00:00Z",
  "data": {
    "conversation_id": "conv-example",
    "target": {
      "type": "AGENT",
      "agent_id": "ORION-ROBOTICS"
    },
    "title": "Análisis del modelo robótico",
    "metadata": {
      "origin": "frontend"
    },
    "created_at": "2026-11-18T13:00:00Z"
  }
}
```

- `201 Created` se devuelve una vez confirmada la persistencia del
  recurso.
- `Location` contiene la ruta relativa del recurso creado.
- `conversation_id` es opaco y generado por Backend.
- `created_at` lo asigna Backend en UTC, formato RFC 3339.
- `title` se devuelve como string o `null`.
- `metadata` se devuelve siempre como objeto; `{}` cuando no se envió.

### 15.2.5 Errores públicos de API-001

Se aprueba el envelope público:

```json
{
  "success": false,
  "request_id": "req-example",
  "correlation_id": "corr-example",
  "timestamp": "2026-11-18T13:00:00Z",
  "error": {
    "code": "RESOURCE_NOT_FOUND",
    "message": "El recurso solicitado no existe.",
    "details": {},
    "retryable": false
  }
}
```

La tabla de correspondencia aprobada para el paquete P1 es:

| HTTP | `error.code` público | Condición |
|---:|---|---|
| 400 | `INVALID_REQUEST` | JSON mal formado, estructura inválida o parámetros incorrectos. |
| 401 | `UNAUTHENTICATED` | No existe autenticación válida. |
| 403 | `FORBIDDEN` | Solicitante autenticado sin permiso para realizar la acción general solicitada, sin revelar la existencia del agente. Para el acceso a un agente concreto se aplica la regla 404 de ocultamiento. |
| 404 | `RESOURCE_NOT_FOUND` | Agente inexistente o existente pero no accesible. |
| 409 | `AGENT_NOT_ACTIVE` | Agente registrado y accesible, pero no cumple `ACTIVE` y `enabled=true`. |
| 409 | `IDEMPOTENCY_CONFLICT` | Misma clave idempotente reutilizada con contenido semántico diferente. |
| 413 | `PAYLOAD_TOO_LARGE` | Cuerpo o metadatos superan los límites aprobados. |
| 415 | `UNSUPPORTED_MEDIA_TYPE` | `Content-Type` no admitido. |
| 422 | `VALIDATION_ERROR` | JSON válido con combinación semántica de campos inválida. |
| 429 | `RATE_LIMIT_EXCEEDED` | Límite de solicitudes configurado alcanzado. |
| 500 | `INTERNAL_ERROR` | Error interno no clasificado. |
| 503 | `DEPENDENCY_UNAVAILABLE` | Dependencia necesaria no disponible para verificar registro/autorización o persistir el recurso. |

Los códigos de error públicos anteriores pertenecen a la API
Frontend→Backend. No son `reason_code` de R06 y no amplían ni alteran el
catálogo de errores interno Backend↔agente. La respuesta `404` de
ocultamiento debe usar el mismo status y código para los dos casos
indicados; el mensaje y los detalles tampoco deben permitir distinguirlos.

## 15.3 Correlación de solicitudes públicas

Se aprueba la siguiente regla para API-001, API-002 y API-003:

- Backend genera un `request_id` nuevo para cada solicitud HTTP recibida.
- Backend genera `correlation_id` cuando el cliente no proporciona uno.
- Si el cliente proporciona un `correlation_id` válido, Backend lo
  conserva y propaga dentro del flujo correspondiente.
- Una solicitud HTTP nueva recibe un `request_id` nuevo, aunque conserve
  el mismo `correlation_id`.
- Ambos identificadores se incluyen en las respuestas exitosas y de error.
- No se fija en este paquete un formato UUID obligatorio. El formato,
  longitud máxima, caracteres permitidos y validación formal de un
  `correlation_id` suministrado por el cliente quedan sujetos a la
  convención común de identificadores de la API pública; no deben
  confundirse con `event_id`, `operation_id` o `sequence` de A3/A4.

## 15.4 API-002 — Contrato consolidado aprobado

**Método y ruta:** `GET /api/v1/conversations`

### Parámetros

| Parámetro | Tipo | Obligatorio | Regla aprobada |
|---|---|---:|---|
| `limit` | integer | No | Por defecto 20; máximo 100. |
| `cursor` | string | No | Cursor opaco emitido por Backend para continuar una página. |

- Un `limit` fuera del rango permitido se rechaza con `400 INVALID_REQUEST`.
- El cursor no es interpretable ni modificable por el cliente.
- Un cursor inválido o no aceptable se rechaza con `400 INVALID_REQUEST`.
- No se incorporan filtros por destino, agente, fecha o texto en este
  contrato.

### Orden y autorización

- Orden descendente por `created_at`.
- Desempate descendente por `conversation_id`.
- El orden es determinista para la paginación.
- Solo se incluyen conversaciones accesibles para la identidad
  solicitante.
- No se devuelven recursos no autorizados ni se revela su existencia.
- Si no hay resultados, se devuelve `200 OK` con `items: []`.
- No se incluyen mensajes, último mensaje, estado operativo del agente
  ni `metadata` en los elementos del listado.

### Modelo `ConversationSummary`

```json
{
  "conversation_id": "conv-001",
  "target": {
    "type": "AGENT",
    "agent_id": "ORION-ROBOTICS"
  },
  "title": "Análisis del modelo robótico",
  "created_at": "2026-11-18T10:00:00Z"
}
```

### Respuesta

```json
{
  "success": true,
  "request_id": "req-example",
  "correlation_id": "corr-example",
  "timestamp": "2026-11-18T13:00:00Z",
  "data": {
    "items": [],
    "page": {
      "next_cursor": null,
      "has_more": false
    }
  }
}
```

La colección se devuelve en `data.items`; `data.page.next_cursor` es
string o `null`; `data.page.has_more` es boolean. La envoltura común
pública y los identificadores siguen §15.3 y §15.6.

### Errores API-002

| HTTP | `error.code` | Condición |
|---:|---|---|
| 400 | `INVALID_REQUEST` | `limit` fuera de rango, cursor inválido o parámetros mal formados. |
| 401 | `UNAUTHENTICATED` | Solicitante no autenticado. |
| 500 | `INTERNAL_ERROR` | Error interno. |
| 503 | `DEPENDENCY_UNAVAILABLE` | Dependencia necesaria temporalmente no disponible. |

## 15.5 API-003 — Contrato consolidado aprobado

**Método y ruta:** `GET /api/v1/conversations/{conversation_id}`

- `conversation_id` es obligatorio en la ruta.
- No se definen parámetros de consulta adicionales.
- El Backend comprueba existencia y autorización.
- Para conversación inexistente y conversación existente pero no
  accesible, se devuelve el mismo `404 RESOURCE_NOT_FOUND`.
- No devuelve mensajes; estos corresponden a API-005.
- No devuelve estado de operaciones; corresponde a API-006.
- No comprueba la disponibilidad del agente.
- Devuelve el recurso completo, incluyendo `metadata`.

### Modelo `ConversationResource`

```json
{
  "conversation_id": "conv-001",
  "target": {
    "type": "AGENT",
    "agent_id": "ORION-ROBOTICS"
  },
  "title": "Análisis del modelo robótico",
  "metadata": {
    "origin": "frontend"
  },
  "created_at": "2026-11-18T10:00:00Z"
}
```

### Respuesta exitosa

HTTP `200 OK`, con el envelope público de éxito y el objeto
`ConversationResource` dentro de `data`.

### Errores API-003

| HTTP | `error.code` | Condición |
|---:|---|---|
| 400 | `INVALID_REQUEST` | Identificador de ruta mal formado según la convención de IDs que se defina. |
| 401 | `UNAUTHENTICATED` | Solicitante no autenticado. |
| 404 | `RESOURCE_NOT_FOUND` | Conversación inexistente o no accesible. |
| 500 | `INTERNAL_ERROR` | Error interno. |
| 503 | `DEPENDENCY_UNAVAILABLE` | Dependencia necesaria temporalmente no disponible. |

## 15.6 Envelope común e identificadores

Las tres API utilizan la misma envoltura pública de éxito/error de §15.2.5.
`request_id` es nuevo por cada solicitud HTTP; `correlation_id` se
conserva o genera según §15.3. El campo `timestamp` indica el instante de
generación de la respuesta, en UTC y formato RFC 3339.

El envelope público no es el protocolo interno Backend↔agente ni
reemplaza los contratos G1, SSE, ACK, A4 o PAY.

## 15.7 Modelos compartidos

| Campo | `ConversationSummary` (API-002) | `ConversationResource` (API-001/API-003) |
|---|---|---|
| `conversation_id` | Sí | Sí |
| `target` | Sí | Sí |
| `target.type` | Sí | Sí |
| `target.agent_id` | Condicional para `AGENT` | Condicional para `AGENT` |
| `title` | Sí; string o `null` | Sí; string o `null` |
| `created_at` | Sí | Sí |
| `metadata` | No | Sí; objeto JSON |

`ConversationSummary` es una proyección resumida del mismo recurso
canónico, no un tipo de conversación distinto. API-002 no incluye
`metadata`; API-003 y la respuesta de creación de API-001 sí lo incluyen.

## 15.8 Matriz de decisiones P1

| ID | Estado final |
|---|---|
| P1-01 a P1-12 | APROBADAS |
| BE004-CONV-008 — idempotencia API-001 | RESUELTA por P1-06 |
| BE004-CONV-010 — ocultamiento 403/404 | RESUELTA para agentes y conversaciones conforme a P1-03/P1-12 |
| BE004-CONV-012 — errores públicos | RESUELTA para el alcance de API-001/002/003 por §15.2.5, §15.4 y §15.5 |
| BE004-CONV-024 — errores públicos vs R06 | RESUELTA: catálogo público separado de R06 interno |
| BE004-CONV-025 — agente deshabilitado | RESUELTA por P1-01 |
| BE004-CONV-026 — ocultamiento de agente | RESUELTA por P1-03 |
| BE004-CONV-027 — envelope público | RESUELTA por P1-04 |
| BE004-CONV-028 — IDs request/correlation | RESUELTA en cuanto a generación/propagación por P1-05; formato detallado pendiente de convención común |

## 15.9 Verificación de no regresión

El paquete P1 se define como API pública Frontend→Backend. No modifica:
- la interfaz abstracta común de adaptadores de BE-PEND-001;
- transporte interno, separación de procesos, mTLS, autorización
  interna ni recuperación de BE-PEND-002;
- G1 HTTP/NDJSON, SSE Backend→Frontend, ACK, A3/A4, PAY, persistencia
  SQLite/WAL ni sus estados de BE-PEND-003;
- Message Broker de ORION CORE ni contratos internos de agentes;
- responsabilidades administrativas de Backend ni el principio de que
  Frontend no escribe directamente en archivos de configuración.

La idempotencia de API-001 es propia de la creación de conversaciones y
no reutiliza ni altera la semántica de idempotencia de A4. El envelope
público y los códigos de error de este paquete no sustituyen R06 interno.

**Resultado de revisión documental:** no se identifica contradicción
deliberada con BE-PEND-001/002/003. Esta verificación es de diseño; no
equivale a integración, implementación ni prueba ejecutada.

## 15.10 Estado y criterios de cierre del paquete P1

| Elemento | Estado |
|---|---|
| API-001 | CONTRATO DEFINIDO Y APROBADO |
| API-002 | CONTRATO DEFINIDO Y APROBADO |
| API-003 | CONTRATO DEFINIDO Y APROBADO |
| Paquete P1 | CERRADO EN DISEÑO DOCUMENTAL |
| Implementación | NO EVALUADA |
| Integración | NO EVALUADA |
| Pruebas | NO EJECUTADAS / NO ACREDITADAS |
| BE-PEND-004.c global | PARCIAL; quedan otros paquetes |
| DT-BE maestro | NO MODIFICADO |

El cierre de P1 significa que el diseño contractual de estos tres
endpoints queda aprobado para su posterior consolidación. No implica que
el software esté implementado ni que las pruebas estén diseñadas,
ejecutadas o superadas.


**Fin del documento temporal BE-PEND-004 --- Desarrollo contractual
API-001 a API-003 --- v0.5.**
