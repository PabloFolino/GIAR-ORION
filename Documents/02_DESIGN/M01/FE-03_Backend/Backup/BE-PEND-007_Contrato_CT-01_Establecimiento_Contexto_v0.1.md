# BE-PEND-007 — Especificación del contrato CT-01
## Solicitud de establecimiento de contexto controlado

**Identificador documental:** BE-PEND-007-CT01  
**Versión:** 0.1  
**Estado:** BORRADOR DE ESPECIFICACIÓN CONTRACTUAL — CRITERIOS CT01-P01 A CT01-P04 APROBADOS  
**Fecha:** 26/11/2026  
**Documento de referencia:** BE-PEND-007 v1.5  
**Documento relacionado:** BE-PEND-007_Registro_MCI-005_a_MCI-008_Estructura_JSON_Comun_v0.1.md

---

## 1. Propósito

Este documento registra y organiza el trabajo realizado sobre el contrato **CT-01 — Solicitud de establecimiento de contexto**, perteneciente a BE-PEND-007.

Incluye los criterios aprobados CT01-P01 a CT01-P04, las tablas de responsabilidades, los ejemplos JSON conceptuales y los aspectos que todavía requieren definición técnica.

Su finalidad es preservar la trazabilidad de las decisiones y servir como base para la posterior especificación técnica del contrato.

## 2. Alcance y límites

CT-01 representa una solicitud de **ORION CORE hacia Message Broker** para establecer un contexto controlado.

Este documento:

- registra criterios conceptuales y funcionales aprobados para CT-01;
- presenta ejemplos JSON ilustrativos compatibles con los criterios MCI-005 a MCI-008;
- diferencia las responsabilidades de CORE y Broker;
- identifica aspectos técnicos todavía pendientes.

Este documento **no**:

- reemplaza ni modifica BE-PEND-007 v1.5;
- modifica DES-M20 ni el DT-BE maestro;
- constituye un esquema JSON normativo;
- define endpoints, protocolo, transporte, colas o mecanismo interno de comunicación;
- selecciona un algoritmo o formato definitivo para `context_id`;
- define la implementación física de persistencia, concurrencia o idempotencia;
- declara CT-01 implementado, integrado o probado.

## 3. Ubicación de CT-01 en el modelo de supervisión

CT-01 es la primera operación del modelo contractual conceptual CORE–Broker definido en BE07-DT-009.

| Código | Operación conceptual | Dirección |
|---|---|---|
| CT-01 | Solicitud de establecimiento de contexto | ORION CORE → Message Broker |
| CT-02 | Resultado del establecimiento | Message Broker → ORION CORE |
| CT-03 | Autorización de comienzo | ORION CORE → Message Broker |
| CT-04 | Confirmación de inicio efectivo | Message Broker → ORION CORE |
| CT-05 | Renovación de autorización | ORION CORE → Message Broker |
| CT-06 | Eventos y transiciones | Message Broker → ORION CORE |
| CT-07 | Notificación de interrupción | Message Broker → ORION CORE |
| CT-08 | Notificación de finalización | Message Broker → ORION CORE |
| CT-09 | Solicitud de cierre | ORION CORE → Message Broker |
| CT-10 | Confirmación de cierre | Message Broker → ORION CORE |

CT-01 solicita establecer el contexto. **No autoriza el comienzo de la comprobación ni equivale a la confirmación de aislamiento**. Esas etapas permanecen diferenciadas conforme a BE07-DT-003 y BE07-DT-004 y deberán reflejarse en CT-02 y CT-03.

## 4. Base documental y decisiones relacionadas

El diseño de CT-01 debe mantenerse compatible con:

- **BE07-DT-002:** CORE genera la identidad del contexto; Broker verifica legitimidad, registra el contexto y aplica las restricciones.
- **BE07-DT-003:** define los estados internos del contexto, que no deben confundirse con estados globales.
- **BE07-DT-004:** define las transiciones y autoridades del ciclo de vida.
- **BE07-DT-009:** define las diez operaciones contractuales conceptuales CORE–Broker.
- **BE07-DT-010:** contempla recuperación, reconciliación y tratamiento de duplicados/fuera de orden.
- **BE07-DT-011:** establece principios de seguridad contractual, sin seleccionar mecanismos técnicos concretos.
- **BE07-DT-012:** establece criterios de persistencia y conservación.
- **BE07-DT-014:** diferencia identidades, correlación, secuenciación y marcas temporales.
- **MCI-005:** `message_id` identifica cada mensaje individual.
- **MCI-006:** `sender` y `recipient` contienen `component_id` e `instance_id`.
- **MCI-007:** diferencia `timestamp`, `emitted_at` y `received_at`.
- **MCI-008:** contempla `sequence` cuando el intercambio requiera reconstrucción de orden lógico.

Las referencias anteriores no amplían por sí solas el alcance aprobado de CT-01. Los detalles de implementación que no estén expresamente aprobados permanecen pendientes.

## 5. Modelo conceptual del mensaje CT-01

### 5.1. Sobre del mensaje

La propuesta de sobre utiliza la estructura común trabajada para los intercambios:

| Campo | Función conceptual | Criterio |
|---|---|---|
| `message_id` | Identifica una transmisión individual. | Cada transmisión tiene identidad propia. |
| `message_type` | Clasifica el mensaje. | `REQUEST` para CT-01. |
| `sender` | Identifica al emisor. | Incluye `component_id` e `instance_id`. |
| `recipient` | Identifica al destinatario. | Incluye `component_id` e `instance_id`. |
| `request_id` | Identifica la solicitud. | Se conserva en los reenvíos de la misma solicitud. |
| `operation_id` | Identifica la operación solicitada. | Se conserva en los reenvíos de la misma solicitud. |
| `correlation_id` | Permite correlacionar el intercambio. | Se conserva en los reenvíos de la misma solicitud. |
| `timestamp` | Marca temporal del mensaje según el modelo MCI. | No se confunde con recepción. |
| `emitted_at` | Momento de emisión. | Se registra conforme al modelo temporal aprobado. |
| `received_at` | Momento de recepción. | Lo registra el receptor; no modifica la marca temporal original. |
| `sequence` | Secuencia lógica local, cuando corresponda. | No se establece como campo universal obligatorio. |
| `payload` | Contenido propio de la operación. | Para CT-01 contiene inicialmente `operation` y `context_id`. |

La tabla documenta el modelo conceptual. No constituye todavía una definición normativa de obligatoriedad, tipos, formatos o validaciones de esquema para todos los campos.

### 5.2. Payload aprobado para CT-01

| Campo | Función | Criterio aprobado |
|---|---|---|
| `operation` | Identifica la operación solicitada. | Valor `ESTABLISH_CONTEXT`. |
| `context_id` | Identifica el contexto cuyo establecimiento se solicita. | Lo genera ORION CORE. |

No se incorporan inicialmente al `payload` de CT-01 parámetros de aislamiento, permisos, vigencia temporal, agentes ni casos de prueba.

La aplicación de las restricciones de aislamiento corresponde a Broker según el diseño aprobado. La autorización y su vigencia se tratan en las operaciones y decisiones correspondientes, no como parámetros que CORE impone en CT-01.

## 6. CT01-P01 — Identificación de la instancia Broker destinataria

**Estado: APROBADO**

Criterios aprobados:

1. CORE debe conocer la identidad de la instancia concreta de Broker destinataria antes de emitir CT-01.
2. `recipient.component_id` identifica a `MESSAGE_BROKER`.
3. `recipient.instance_id` identifica la instancia concreta destinataria.
4. CORE no emite CT-01 con una identidad de instancia desconocida o indeterminada.
5. Si CORE no puede verificar la identidad de la instancia, no emite CT-01.
6. El mecanismo para obtener y verificar esa identidad queda pendiente de especificación y debe respetar BE07-DT-011.

Ejemplo conceptual:

```json
{
  "recipient": {
    "component_id": "MESSAGE_BROKER",
    "instance_id": "broker-instance-001"
  }
}
```

No se selecciona todavía un mecanismo de descubrimiento, registro de instancias, selección entre varias instancias ni resolución de destino.

## 7. CT01-P02 — Información de la solicitud

**Estado: APROBADO**

Criterios aprobados:

1. El `payload` de CT-01 contendrá inicialmente `operation` y `context_id`.
2. `operation` tendrá el valor `ESTABLISH_CONTEXT`.
3. `context_id` será generado por ORION CORE.
4. CT-01 no incluirá parámetros de aislamiento, permisos ni vigencia temporal.
5. Broker aplicará las políticas de aislamiento definidas en el diseño, sin depender de parámetros enviados por CORE.
6. Cualquier ampliación del contenido deberá justificarse y mantener compatibilidad con las decisiones MCI y BE07-DT aprobadas.

## 8. CT01-P03 — Unicidad, generación y no reutilización de context_id

**Estado: APROBADO**

Criterios aprobados:

1. ORION CORE genera `context_id` antes de emitir CT-01.
2. La identidad debe ser única en toda la instalación de GIAR-ORION, independientemente de la instancia CORE que la genere.
3. Message Broker verifica que el identificador no haya sido utilizado anteriormente.
4. Broker debe impedir registros duplicados, incluso ante solicitudes concurrentes.
5. Los identificadores utilizados deben conservarse históricamente, incluidos los contextos `CERRADO` y `RECHAZADO`.
6. Una identidad previamente registrada no puede utilizarse para crear un contexto nuevo.
7. Los reenvíos de solicitudes anteriores se diferenciarán de las nuevas solicitudes mediante las reglas de idempotencia de CT01-P04.

### 8.1. Límites de la decisión

No se selecciona todavía:

- UUID u otro formato;
- algoritmo de generación;
- longitud o representación;
- tecnología o estructura física de persistencia;
- mecanismo técnico de coordinación entre instancias;
- implementación de la operación atómica de registro.

## 9. CT01-P04 — Idempotencia y tratamiento de solicitudes duplicadas

**Estado: APROBADO**

Criterios aprobados:

1. Cada transmisión de CT-01 tendrá un `message_id` propio.
2. Los reenvíos de una misma solicitud conservarán `request_id`, `operation_id`, `correlation_id` y `context_id`.
3. Broker deberá reconocer las solicitudes previamente recibidas mediante su identidad de solicitud.
4. Un reenvío no podrá provocar la repetición de los efectos de establecimiento.
5. Si la solicitud original está en procesamiento, Broker no iniciará otra operación de establecimiento.
6. Si la solicitud ya fue procesada, Broker recuperará y comunicará el resultado anterior.
7. La reutilización de un `request_id` con contenido diferente será considerada una inconsistencia contractual.
8. La detección de duplicados deberá funcionar ante concurrencia y reinicios.
9. La idempotencia no permitirá reutilizar un `context_id` para crear un contexto nuevo.
10. Los registros necesarios para garantizar la idempotencia deberán conservarse de acuerdo con las reglas de persistencia de BE07-DT-012.

### 9.1. Aclaración sobre resultados no recuperables

La idempotencia evita repetir una operación; no autoriza a Broker a inventar una respuesta si perdió la evidencia o no puede reconstruir el resultado.

En ese caso, debe conservar la incertidumbre y comunicar una situación no concluyente, sin crear otro contexto.

## 10. Ejemplo JSON conceptual de CT-01

El siguiente ejemplo reúne la estructura conceptual trabajada y el `payload` aprobado. Es ilustrativo: **no es un esquema JSON normativo ni una especificación completa de validación**.

```json
{
  "message_id": "msg-000001",
  "message_type": "REQUEST",
  "sender": {
    "component_id": "ORION_CORE",
    "instance_id": "core-instance-001"
  },
  "recipient": {
    "component_id": "MESSAGE_BROKER",
    "instance_id": "broker-instance-001"
  },
  "request_id": "req-000001",
  "operation_id": "op-000001",
  "correlation_id": "corr-000001",
  "timestamp": "2026-11-26T15:30:00Z",
  "emitted_at": "2026-11-26T15:30:00Z",
  "payload": {
    "operation": "ESTABLISH_CONTEXT",
    "context_id": "ctx-000001"
  }
}
```

`received_at` no aparece en el mensaje emitido en este ejemplo porque corresponde al registro efectuado por el receptor. Su representación concreta dentro de los registros o mensajes posteriores queda sujeta a la especificación del intercambio.

## 11. Ejemplo conceptual de reenvío

Si CORE reenvía la misma solicitud por no haber recibido la respuesta, la propuesta aprobada establece:

- un nuevo `message_id` para la nueva transmisión;
- conservación de `request_id`;
- conservación de `operation_id`;
- conservación de `correlation_id`;
- conservación de `context_id`;
- nuevas marcas temporales correspondientes a la nueva transmisión.

Ejemplo ilustrativo:

```json
{
  "message_id": "msg-000002",
  "message_type": "REQUEST",
  "sender": {
    "component_id": "ORION_CORE",
    "instance_id": "core-instance-001"
  },
  "recipient": {
    "component_id": "MESSAGE_BROKER",
    "instance_id": "broker-instance-001"
  },
  "request_id": "req-000001",
  "operation_id": "op-000001",
  "correlation_id": "corr-000001",
  "timestamp": "2026-11-26T15:30:10Z",
  "emitted_at": "2026-11-26T15:30:10Z",
  "payload": {
    "operation": "ESTABLISH_CONTEXT",
    "context_id": "ctx-000001"
  }
}
```

El ejemplo no define por sí solo el algoritmo de comparación del contenido ni una huella digital de la solicitud. Esos detalles permanecen pendientes.

## 12. Matriz resumida de responsabilidades

| Aspecto | ORION CORE | Message Broker |
|---|---|---|
| Generar `context_id` | Responsable | No lo genera |
| Identificar instancia destinataria | Debe conocerla y verificarla antes de emitir CT-01 | Expone/participa según mecanismo futuro, aún no definido |
| Emitir CT-01 | Responsable | Receptor |
| Verificar legitimidad de la solicitud | Emisor aporta identidad y solicitud | Responsable según BE07-DT-002 y DT-011 |
| Verificar uso previo de `context_id` | Debe generar identidad única | Responsable de verificar y evitar reutilización |
| Registrar contexto | Solicita establecimiento | Responsable |
| Aplicar aislamiento | No impone parámetros en CT-01 | Responsable |
| Reconocer reenvíos | Conserva identidad de solicitud | Detecta duplicados y evita repetir efectos |
| Conservar registros de idempotencia | Según responsabilidades propias de CORE | Responsable de los registros operativos del Broker |

La forma concreta de intercambio, autenticación, descubrimiento y persistencia no queda definida por esta matriz.

## 13. Aspectos pendientes de especificación técnica

Los criterios funcionales de CT-01 están aprobados, pero restan decisiones técnicas antes de contar con un contrato implementable.

| ID | Aspecto pendiente | Observación |
|---|---|---|
| CT01-T01 | Esquema JSON normativo | Definir estructura, tipos, obligatoriedad, restricciones y versionado. |
| CT01-T02 | Formato y generación de `context_id` | Seleccionar algoritmo, representación y garantías técnicas de unicidad. |
| CT01-T03 | Descubrimiento/verificación de instancia Broker | Definir cómo CORE obtiene y verifica `recipient.instance_id`. |
| CT01-T04 | Clave y comparación de idempotencia | Precisar cómo se reconoce una solicitud repetida y cómo se determina que el contenido es diferente. |
| CT01-T05 | Concurrencia y atomicidad | Definir el mecanismo técnico que impide registros simultáneos duplicados. |
| CT01-T06 | Persistencia e historial | Definir almacenamiento, integridad, recuperación y conservación de registros. |
| CT01-T07 | Respuesta a reenvíos | Precisar cómo se recupera y comunica el resultado anterior, incluido el caso no concluyente. |
| CT01-T08 | Errores y resultados | Definir catálogo, códigos, estructura y relación con CT-02, respetando BE07-DT-016. |
| CT01-T09 | Seguridad | Especificar autenticación, autorización e integridad conforme a BE07-DT-011, sin anticipar tecnologías. |
| CT01-T10 | Secuencia y temporalidad | Definir uso técnico de `sequence` y representación temporal, respetando MCI-007/MCI-008. |

## 14. Estado de CT-01

| Nivel | Estado |
|---|---|
| Definición conceptual de CT-01 | CERRADA |
| Criterios CT01-P01 | APROBADOS |
| Criterios CT01-P02 | APROBADOS |
| Criterios CT01-P03 | APROBADOS |
| Criterios CT01-P04 | APROBADOS |
| Modelo JSON conceptual | DOCUMENTADO; NO NORMATIVO |
| Esquema JSON normativo | PENDIENTE |
| Especificación técnica implementable | PENDIENTE |
| Implementación | NO EVALUADA |
| Integración | NO EVALUADA |
| Pruebas funcionales | NO REALIZADAS / NO EVALUADAS |

El cierre de los criterios P01–P04 no implica que CT-01 esté implementado, integrado o probado.

## 15. Control de cambios

| Versión | Fecha | Descripción |
|---|---|---|
| 0.1 | 26/11/2026 | Primera consolidación documental de CT-01: criterios P01–P04 aprobados, ejemplos JSON conceptuales, responsabilidades y pendientes técnicos. |

---

**Fin del documento.**
