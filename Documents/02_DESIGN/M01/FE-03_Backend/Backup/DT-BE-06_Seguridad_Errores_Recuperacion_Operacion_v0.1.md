# GIAR-ORION — Technical Design

## DT-BE-06 — Seguridad, errores y recuperación del Backend

**Código:** DT-BE-06  
**Versión:** 0.1  
**Fecha:** 14/11/2026  
**Estado:** BORRADOR PARA REVISIÓN  
**Ámbito:** FE-03 — Backend de la interfaz principal  
**Documento funcional de referencia:** REG-001 — GIAR-ORION, Especificación Funcional Maestra  
**Documentos técnicos relacionados:** DT-BE-01, DT-BE-02, DT-BE-03, DT-BE-04 y DT-BE-05; DES-M01; DES-M16; DES-M20 v0.8  
**Ubicación prevista:** `GIAR-ORION/02_DESIGN/FE-03/`

> **Nota de estado:** este documento desarrolla propuestas técnicas y registra definiciones pendientes. No acredita implementación ni pruebas. Las decisiones arquitectónicas y funcionales previamente aprobadas se conservan; ninguna propuesta de este documento se considera aprobada hasta su aceptación expresa.

---

# Control documental

## Historial de versiones

| Versión | Fecha | Cambios | Estado |
|:--|:--|:--|:--|
| 0.1 | 14/11/2026 | Primera especificación de seguridad, autorización, protección de secretos, catálogo de errores y recuperación del Backend. | Borrador para revisión |

## Convenciones de estado

- **APROBADA:** decisión aceptada expresamente.
- **PROPUESTA:** solución técnica planteada que requiere aprobación.
- **PENDIENTE:** definición que debe resolverse.
- **DERIVADA:** consecuencia técnica de una decisión o requisito aprobado.
- **NO IMPLEMENTADO:** no debe interpretarse como funcionalidad existente.
- **NO PROBADO:** no existen resultados de pruebas que permitan afirmar conformidad.

## Referencias y restricciones aplicables

1. El Backend inicial utiliza Python + FastAPI + Uvicorn y API REST local, JSON y escucha inicial en `127.0.0.1` (FE03-DEC-001, APROBADA).
2. El Backend admite agentes mediante adaptadores y procesos independientes cuando corresponda (FE03-DEC-006, APROBADA).
3. Un gestor de arranque independiente inicia Backend y ORION como procesos separados. El Backend no inicia ni ejecuta internamente ORION (FE03-DEC-007, APROBADA).
4. El Backend es el único responsable de modificar el registro global de agentes. El Frontend solicita operaciones al Backend y no escribe directamente esos archivos (DES-M01, decisión aprobada).
5. Se debe preservar la última configuración válida ante cambios inválidos; el detalle de actualización y persistencia pertenece a DT-BE-04.
6. Los estados administrativos y operativos son dimensiones distintas. El estado operativo de referencia es el definido en DES-M16 y desarrollado en DT-BE-05.
7. ORION conserva su rol de coordinador multiagente; la conversación individual con un agente especializado no requiere intermediación obligatoria de ORION (FE03-DEC-008).
8. La comunicación entre agentes especializados dentro de ORION CORE se rige por ARC-003 de DES-M20 v0.8. Este documento no modifica el Message Broker ni los contratos de M20.
9. El diseño debe funcionar localmente, ser compatible con Windows 11 y Ubuntu y no depender obligatoriamente de servicios externos.

---

# 1. Objetivo

Definir el diseño técnico de seguridad, autorización, tratamiento de errores y recuperación aplicable al Backend de GIAR-ORION, estableciendo límites verificables que protejan la API local, las operaciones administrativas, la configuración, los adaptadores y la comunicación con agentes.

El diseño busca reducir accesos no autorizados, exposición de información, ejecución de operaciones fuera de alcance, corrupción de configuración y fallos que impidan recuperar el servicio.

# 2. Alcance

## 2.1 Incluido

- Seguridad de la API REST local.
- Validación de origen y controles de acceso.
- Autenticación y autorización de operaciones.
- Separación de permisos por tipo de operación y recurso.
- Protección y tratamiento de secretos.
- Validación de entradas y límites de recursos.
- Seguridad de adaptadores y procesos de agentes.
- Registro de auditoría y protección de datos sensibles.
- Catálogo inicial de errores.
- Clasificación de fallos y estrategia de recuperación.
- Aislamiento de fallos y degradación controlada.
- Recuperación de configuración y continuidad del Backend.
- Consideraciones de apagado y reinicio coordinados, sin asumir funciones del gestor de arranque que aún no estén aprobadas.

## 2.2 Fuera del alcance

- Implementación de mecanismos de seguridad.
- Selección definitiva de bibliotecas, algoritmos criptográficos o almacenes de secretos.
- Diseño de autenticación de usuarios finales del Frontend, si se resuelve en un documento específico.
- Seguridad interna de ORION-ROBOTICS y de los demás agentes.
- Seguridad del Message Broker de ORION CORE y contratos internos M20.
- Política definitiva del gestor de arranque externo.
- Pruebas de penetración, auditorías y resultados de compatibilidad, que deberán documentarse en DT-BE-07 o en el plan de pruebas correspondiente.

# 3. Principios de seguridad

1. **Mínimo privilegio:** cada componente y operación dispondrá únicamente de los permisos necesarios.
2. **Denegación por defecto:** una operación no autorizada explícitamente no se ejecutará.
3. **Validación en Backend:** el Frontend no constituye una frontera de seguridad ni puede imponer permisos.
4. **Límites locales:** la API escucha inicialmente sólo en `127.0.0.1`; cualquier exposición de red requiere decisión específica.
5. **Separación de responsabilidades:** API, aplicación, dominio e infraestructura conservan los límites de DT-BE-01/02.
6. **No ejecución arbitraria:** no se aceptarán comandos de sistema, rutas arbitrarias ni fragmentos ejecutables enviados por el Frontend.
7. **Protección de secretos:** credenciales, tokens y material sensible no se registrarán ni devolverán en respuestas.
8. **Trazabilidad proporcionada:** las operaciones relevantes serán auditables sin registrar contenido sensible innecesario.
9. **Recuperación segura:** recuperar disponibilidad no implica restaurar permisos, credenciales o autorizaciones obsoletas.
10. **Aislamiento:** el fallo de un agente no debe derribar el Backend ni impedir el acceso a los demás agentes cuando sea técnicamente posible.
11. **Multiplataforma:** los controles deberán ser realizables en Windows 11 y Ubuntu.
12. **Evolución controlada:** no se incorporarán servicios externos de seguridad obligatorios para el funcionamiento local inicial.

# 4. Modelo de amenazas y superficies de exposición

Se consideran, como mínimo, las siguientes superficies:

| Superficie | Riesgo principal | Control requerido | Estado |
|:--|:--|:--|:--|
| API REST local | Solicitudes no autorizadas o malformadas | Autenticación/autorización y validación | PROPUESTA |
| Navegador/Frontend | Origen no confiable, CSRF o solicitudes cruzadas | Política de origen y protección aplicable | PENDIENTE |
| Archivos de configuración | Modificación indebida o contenido inválido | Escritura exclusiva del Backend, validación y permisos del sistema | DERIVADA |
| Adaptadores | Entradas maliciosas, bloqueo o fuga de datos | Contratos validados, límites y aislamiento | PROPUESTA |
| Procesos de agentes | Suplantación, terminación o acceso indebido | Identificación del proceso/canal y permisos mínimos | PENDIENTE |
| Logs | Exposición de secretos o datos personales | Redacción, minimización y control de acceso | PROPUESTA |
| Sistema operativo | Manipulación de archivos o procesos | Permisos del usuario y directorios restringidos | PENDIENTE |
| Gestor de arranque | Inicio de binarios o argumentos manipulados | Integridad de configuración y permisos | PENDIENTE |

Este modelo es inicial y no equivale a un análisis de riesgos exhaustivo ni a una certificación de seguridad.

# 5. Seguridad de la API REST

## 5.1 Interfaz y exposición

- El Backend escuchará inicialmente en `127.0.0.1`, conforme a FE03-DEC-001.
- No se habilitará escucha en `0.0.0.0` ni en interfaces de red por defecto.
- La habilitación futura de acceso desde otros equipos requerirá una decisión formal que incluya autenticación, transporte protegido, autorización y pruebas.
- La documentación interactiva de API y los endpoints de diagnóstico no deberán exponer información sensible en un entorno operativo.

**Estado:** la escucha local está APROBADA; los controles detallados de autenticación y exposición son PROPUESTAS/PENDIENTES.

## 5.2 Validación de solicitudes

Toda solicitud deberá validar, según corresponda:

- Método HTTP y ruta admitidos.
- Tipo de contenido esperado.
- Estructura y tipos de datos del cuerpo.
- Longitud máxima de campos y tamaño máximo del cuerpo.
- Identificadores de agente y de operación.
- Parámetros permitidos y rangos válidos.
- Valores enumerados contra catálogos definidos.
- Codificación y formato JSON.
- Coherencia semántica de la operación solicitada.

La validación de entrada no reemplaza la autorización. Una solicitud bien formada puede igualmente estar prohibida.

## 5.3 CORS, CSRF y origen

**PROPUESTA:**
- Mantener una lista explícita de orígenes permitidos para el Frontend.
- No utilizar comodines de origen con credenciales.
- Restringir métodos y cabeceras a los estrictamente necesarios.
- Si el mecanismo de autenticación utiliza cookies, aplicar protección CSRF adecuada.
- Si se utiliza un token enviado explícitamente por el cliente, documentar su almacenamiento y transmisión segura y evaluar igualmente los riesgos de XSS.
- Rechazar solicitudes con origen no permitido cuando el contexto requiera validación de origen.

**PENDIENTE:** determinar el mecanismo de autenticación y el modo de entrega del Frontend para fijar la política exacta.

# 6. Autenticación y autorización

## 6.1 Autenticación

La autenticación permite establecer qué cliente o principal realiza una solicitud. No concede por sí misma permiso para ejecutar cualquier operación.

**PROPUESTA:** utilizar un mecanismo local de autenticación de cliente entre Frontend y Backend, con credenciales generadas y protegidas localmente. El mecanismo concreto (token de sesión, token de acceso u otro) queda pendiente de evaluación.

Requisitos mínimos:
- No incluir credenciales en el código fuente ni en archivos versionados.
- No transmitir secretos en URL o parámetros de consulta.
- Evitar credenciales permanentes compartidas sin mecanismo de rotación.
- Establecer expiración, revocación y renovación si el mecanismo elegido lo permite.
- Proteger el almacenamiento local mediante permisos del sistema operativo.
- No depender obligatoriamente de un proveedor remoto de identidad.

## 6.2 Autorización

**PROPUESTA:** aplicar autorización basada en principal, acción y recurso, con denegación por defecto.

La autorización deberá distinguir, como mínimo:

| Categoría | Ejemplos de acciones | Control |
|:--|:--|:--|
| Lectura | Consultar agentes, estados y configuración visible | Permiso de lectura |
| Conversación | Enviar solicitud a un agente | Permiso de uso del agente/capacidad |
| Administración | Habilitar, deshabilitar o modificar registro | Permiso administrativo |
| Runtime | Solicitar operaciones de ciclo de vida admitidas | Permiso específico y reglas de estado |
| Diagnóstico | Consultar salud y registros técnicos | Permiso de diagnóstico |
| Sistema | Operaciones internas de mantenimiento | Acceso restringido al proceso/administrador |

Las capacidades declaradas por un agente (`inference`, `execution`, `analysis`, `research`, `management`, `communication`) no constituyen permisos concedidos al usuario ni al propio agente.

## 6.3 Reglas especiales

- El Backend es la autoridad de escritura del registro global de agentes.
- El Frontend no puede modificar archivos globales directamente.
- La visibilidad en la interfaz no concede autorización.
- Estar registrado o habilitado no implica estar disponible ni autorizado para toda operación.
- ORION no podrá deshabilitarse mediante la administración ordinaria, conforme al diseño funcional vigente.
- La autorización para una conversación directa con un agente no debe transformarse en autorización para administrar ese agente.
- Los adaptadores no podrán ampliar los permisos concedidos por el Backend.
- El Backend no debe ejecutar operaciones privilegiadas del sistema operativo a partir de parámetros arbitrarios del usuario.

**PENDIENTE:** catálogo definitivo de roles/principales, asignación de permisos y procedimiento de administración de credenciales.

# 7. Protección de secretos y datos sensibles

## 7.1 Clasificación

Se consideran sensibles, al menos:
- Contraseñas, tokens, claves y credenciales.
- Datos de autenticación y sesión.
- Rutas privadas o información del entorno que facilite ataques.
- Contenido de conversaciones cuando su registro no sea necesario.
- Datos personales o información confidencial que pueda circular por agentes.

## 7.2 Reglas

1. No almacenar secretos en el repositorio ni en archivos de configuración ordinarios en texto claro, salvo decisión documentada y control compensatorio explícito.
2. No incluir secretos en logs, trazas, mensajes de error ni respuestas REST.
3. No exponer variables de entorno completas ni volcados de configuración en endpoints de diagnóstico.
4. Limitar el acceso a archivos y directorios sensibles mediante permisos del sistema operativo.
5. Definir un procedimiento de generación, almacenamiento, rotación y revocación.
6. No enviar secretos a agentes que no los necesiten para la tarea.
7. Redactar valores sensibles antes de registrar eventos o excepciones.

**PENDIENTE:** selección del almacén local de secretos compatible con Windows 11 y Ubuntu y definición de su comportamiento cuando no esté disponible.

# 8. Seguridad de adaptadores y procesos

Los adaptadores constituyen una frontera entre el Backend y la implementación de cada agente.

**PROPUESTA:**
- Validar solicitudes antes de entregarlas al adaptador.
- Validar identidad del agente y correspondencia con el adaptador registrado.
- Aplicar límites de tiempo y tamaño de entrada/salida.
- No aceptar rutas, comandos o ejecutables proporcionados libremente por el Frontend.
- Resolver el punto de entrada desde la configuración validada, con rutas relativas a la raíz autorizada y controles contra traversal.
- Restringir el directorio de trabajo y los permisos del proceso cuando la modalidad de ejecución lo permita.
- Capturar stdout/stderr de forma controlada, evitando registrar secretos.
- Tratar la salida del agente como dato no confiable: validar formato y contrato antes de devolverla al cliente.
- Aislar fallos de un agente para que no comprometan el proceso Backend.
- No importar ni manipular estructuras privadas de los agentes.

La modalidad inicial prevista `local_process` no debe confundirse con evidencia de que todos los agentes ya se ejecuten de ese modo.

## 8.1 ORION y ORION-ROBOTICS

- El Backend se comunica con ORION mediante un adaptador y no inicia ni importa su lógica interna.
- El gestor de arranque independiente inicia Backend y ORION como procesos separados.
- La entrada oficial de ORION-ROBOTICS continúa siendo `main_multilinea.py`; DT-BE-06 no autoriza cambios en ese agente.
- La seguridad interna de ORION CORE y del Message Broker se rige por sus propios diseños y no se redefine aquí.

# 9. Catálogo inicial de errores

El Backend deberá devolver errores consistentes, sin filtrar trazas internas ni secretos.

**PROPUESTA de estructura lógica común:**

```json
{
  "error": {
    "code": "AGENT_UNAVAILABLE",
    "message": "El agente solicitado no está disponible.",
    "details": null,
    "request_id": "identificador-de-correlacion",
    "retryable": true
  }
}
```

El ejemplo es conceptual. Los nombres definitivos de campos deben cotejarse con DT-BE-03 antes de incorporarse a la API.

## 9.1 Clases de error

| Código lógico propuesto | Significado | Tratamiento esperado | HTTP orientativo |
|:--|:--|:--|:--:|
| `INVALID_REQUEST` | Solicitud malformada o inválida | Rechazar sin ejecutar | 400 |
| `VALIDATION_FAILED` | Error de validación de datos/configuración | Informar campos o reglas no sensibles | 422 |
| `AUTHENTICATION_REQUIRED` | Falta autenticación válida | Rechazar | 401 |
| `PERMISSION_DENIED` | Principal autenticado sin permiso | Rechazar y auditar | 403 |
| `RESOURCE_NOT_FOUND` | Agente/recurso inexistente | Informar sin revelar datos internos | 404 |
| `RESOURCE_CONFLICT` | Estado incompatible o conflicto de concurrencia | No aplicar operación; permitir resolver conflicto | 409 |
| `AGENT_DISABLED` | Agente deshabilitado administrativamente | No enviar solicitud | 409 |
| `AGENT_UNAVAILABLE` | Agente no disponible | Informar y permitir reintento según contexto | 503 |
| `AGENT_TIMEOUT` | Tiempo de espera agotado | Cancelar/aislar según contrato | 504 |
| `ADAPTER_FAILURE` | Fallo del adaptador | Aislar agente y registrar correlación | 502/503 |
| `CONFIGURATION_INVALID` | Configuración inválida | Mantener última configuración válida | 422 |
| `CONFIGURATION_CONFLICT` | Conflicto de actualización | Rechazar escritura concurrente | 409 |
| `RATE_LIMITED` | Límite de solicitudes alcanzado | Rechazar temporalmente | 429 |
| `INTERNAL_ERROR` | Error interno no clasificado | Respuesta genérica y registro interno | 500 |

Los códigos y correspondencias HTTP son propuestas y deberán reconciliarse con los contratos aprobados de DT-BE-03. No crear códigos duplicados si ya existe un catálogo normativo.

## 9.2 Reglas de exposición

- La respuesta pública no incluirá stack traces, rutas privadas, variables de entorno ni detalles de credenciales.
- El detalle técnico completo quedará en logs internos protegidos, asociado a `request_id` o identificador de correlación.
- Los errores previsibles deberán convertirse en códigos estables.
- Una excepción inesperada no deberá finalizar el Backend.
- El mensaje público será comprensible y no revelará información que facilite enumeración o explotación.

# 10. Timeouts, límites y reintentos

**PROPUESTA:**
- Establecer límites configurables para solicitudes HTTP, operaciones de agente, lectura de archivos y cierre de procesos.
- No permitir esperas ilimitadas.
- Distinguir timeout de la API, timeout del adaptador y timeout propio del agente.
- Aplicar reintentos sólo cuando la operación sea segura para repetir o exista idempotencia definida.
- No reintentar automáticamente operaciones administrativas no idempotentes.
- Evitar reintentos simultáneos ilimitados o en cascada.
- Registrar número de intento y correlación sin duplicar contenido sensible.
- La cancelación de una solicitud no debe asumirse equivalente a la terminación inmediata del proceso del agente.

**PENDIENTE:** valores cuantitativos, política de backoff, idempotencia y semántica de cancelación. Deben definirse en coordinación con DT-BE-03 y DT-BE-05, sin inventar umbrales en este documento.

# 11. Registro, auditoría y observabilidad

## 11.1 Eventos que deben poder auditarse

- Inicio y cierre del Backend.
- Fallos de autenticación y denegaciones de autorización.
- Cambios administrativos de agentes.
- Cambios de configuración aceptados o rechazados.
- Cambios de estado operativo relevantes.
- Fallos de adaptadores y agentes.
- Operaciones de runtime autorizadas.
- Inicio de recuperación y resultado.
- Errores internos no clasificados.

## 11.2 Campos mínimos propuestos

- Fecha/hora con zona horaria o marca temporal normalizada.
- Nivel y categoría del evento.
- Identificador de evento.
- `request_id` o correlación cuando exista.
- Principal/componente emisor, cuando corresponda.
- Acción y recurso afectados.
- Resultado (permitido, rechazado, exitoso, fallido).
- Código de error estable, si corresponde.

No registrar contraseñas, tokens, claves, cabeceras de autenticación ni cuerpos completos de conversación por defecto.

**PENDIENTE:** formato, rotación, retención, ubicación, control de acceso y política de eliminación de logs.

# 12. Recuperación y continuidad

## 12.1 Principios

- Recuperar el Backend no debe corromper la configuración.
- Un agente fallido no debe provocar el reinicio del Backend salvo que exista una causa sistémica demostrada.
- La recuperación debe distinguir fallos transitorios de fallos persistentes.
- La última configuración válida debe conservarse conforme a DT-BE-04.
- La restauración de estado operativo debe basarse en comprobaciones actuales, no en copiar ciegamente un estado previo.
- La recuperación de datos históricos no restaura automáticamente permisos o autorizaciones anteriores.

## 12.2 Recuperación por clase de fallo

| Fallo | Respuesta del Backend | Recuperación | Estado |
|:--|:--|:--|:--|
| Solicitud inválida | Rechazar solicitud | Ninguna; corregir solicitud | DERIVADA |
| Configuración inválida | Rechazar cambio y conservar última válida | Corregir configuración | DERIVADA |
| Agente no disponible | Marcar estado operativo según DT-BE-05 y rechazar/deferir nuevas solicitudes | Nueva comprobación según política | PROPUESTA |
| Timeout de agente | Finalizar espera de la solicitud y registrar incidente | Reintento sólo si es seguro | PROPUESTA |
| Adaptador defectuoso | Aislar adaptador/agente cuando sea posible | Reinicializar adaptador bajo política aprobada | PROPUESTA |
| Backend pierde conexión con ORION | Informar indisponibilidad de ORION sin asumir que el proceso terminó | Reintentar comprobación/comunicación | DERIVADA |
| Backend se cierra inesperadamente | No puede recuperarse por sí mismo | Responsabilidad potencial del gestor externo, pendiente | PENDIENTE |
| Gestor de arranque falla | Backend no lo sustituye ni lo reinicia | Política del gestor externo pendiente | PENDIENTE |
| Archivo de configuración dañado | No cargar contenido inválido como configuración activa | Recuperar última copia válida si el mecanismo existe | PENDIENTE |
| Sistema operativo reinicia | Arranque según configuración y gestor externo | Verificar dependencias y estados reales | PENDIENTE |

## 12.3 Aislamiento y degradación

El Backend deberá poder representar la indisponibilidad de un agente sin declarar caída toda la plataforma. La indisponibilidad de ORION tampoco debe confundirse automáticamente con indisponibilidad de los agentes especializados: la posibilidad de conversación directa se mantiene sólo si Backend, adaptador y agente seleccionado continúan operativos y el flujo no depende de ORION.

Esta regla deriva de FE03-DEC-008 y no garantiza por sí sola que todos los flujos actuales puedan continuar.

## 12.4 Apagado y reinicio

El gestor de arranque independiente inicia Backend y ORION como procesos separados. Este documento no le atribuye todavía políticas de apagado coordinado, reinicio automático, supervisión de procesos huérfanos ni recuperación del propio gestor.

**PENDIENTE:** definir en conjunto con DT-BE-05 el protocolo de apagado del Backend, tratamiento de solicitudes activas y coordinación con ORION, y en DT-BE-06/DT-BE-07 los escenarios de recuperación y sus pruebas.

# 13. Integridad y recuperación de configuración

En coordinación con DT-BE-04:

- El Backend será el único escritor autorizado del registro global.
- Los cambios deberán validarse antes de aplicarse.
- Una configuración inválida no reemplazará la última configuración válida.
- Las operaciones de escritura deberán evitar estados parcialmente escritos.
- La recuperación no debe convertir un archivo temporal o incompleto en configuración activa.
- Las copias de seguridad, si se adoptan, deberán protegerse con los mismos controles de acceso.
- No se restaurarán automáticamente permisos o credenciales obsoletos desde una copia histórica.

La estrategia concreta de escritura atómica, control de versiones, concurrencia y backup corresponde a DT-BE-04 y no se redefine aquí.

# 14. Organización de responsabilidades

| Componente | Responsabilidad de seguridad/recuperación | Límite |
|:--|:--|:--|
| API | Validación HTTP, autenticación inicial, traducción segura de errores | No decide reglas de negocio |
| Application | Autorización de casos de uso y coordinación de recuperación | No accede directamente a detalles del sistema operativo |
| Domain | Invariantes y reglas de autorización del dominio | No depende de FastAPI ni filesystem |
| Infrastructure | Implementar controles, adaptadores, logs y acceso a recursos | No define por sí sola políticas de dominio |
| Adaptadores | Validar contrato y aislar fallos de agentes | No conceden permisos |
| Backend | Autoridad de configuración global y estado que le corresponde | No inicia ORION |
| Gestor de arranque externo | Inicio independiente de Backend y ORION | Política de recuperación aún pendiente |
| Frontend | Presentar errores y solicitar operaciones | No aplica permisos ni escribe configuración global |

# 15. Requisitos técnicos derivados

| ID | Requisito | Criterio verificable | Estado |
|:--|:--|:--|:--|
| BE06-REQ-001 | La API no se expondrá a la red por defecto | Verificar escucha en `127.0.0.1` | DERIVADO |
| BE06-REQ-002 | Toda operación protegida deberá autorizarse en Backend | Solicitud sin permiso es rechazada | PROPUESTA |
| BE06-REQ-003 | El Backend no expondrá secretos en respuestas ni logs | Pruebas con valores señuelo | PROPUESTA |
| BE06-REQ-004 | Las entradas se validarán antes de ejecutar operaciones | Solicitudes inválidas no alcanzan adaptadores | DERIVADO |
| BE06-REQ-005 | Los errores tendrán códigos estables | Pruebas de catálogo de errores | PROPUESTA |
| BE06-REQ-006 | Los errores internos no expondrán trazas al cliente | Respuesta pública genérica y detalle interno correlacionado | PROPUESTA |
| BE06-REQ-007 | Los fallos de agentes se aislarán del Backend | Simulación de fallo de un agente | PROPUESTA |
| BE06-REQ-008 | La recuperación conservará la última configuración válida | Prueba de configuración inválida/corrupta | DERIVADO; prueba pendiente |
| BE06-REQ-009 | Los eventos administrativos y de seguridad serán auditables | Verificar eventos y correlación | PROPUESTA |
| BE06-REQ-010 | Los reintentos respetarán idempotencia y límites | Pruebas de repetición y timeout | PENDIENTE |
| BE06-REQ-011 | Los controles serán compatibles con Windows 11 y Ubuntu | Ejecución de pruebas en ambos sistemas | PENDIENTE |
| BE06-REQ-012 | El Backend no iniciará ni ejecutará ORION internamente | Inspección de arquitectura y pruebas de proceso | DERIVADO |

# 16. Decisiones propuestas

| ID | Decisión | Estado |
|:--|:--|:--|
| DTBE06-PROP-001 | Adoptar denegación por defecto y mínimo privilegio para las operaciones del Backend. | PROPUESTA |
| DTBE06-PROP-002 | Mantener la API limitada a `127.0.0.1` en la configuración inicial. | DERIVADA de FE03-DEC-001 |
| DTBE06-PROP-003 | Incorporar autenticación local entre Frontend y Backend sin dependencia obligatoria de proveedor remoto. | PROPUESTA |
| DTBE06-PROP-004 | Autorizar cada operación por principal, acción y recurso. | PROPUESTA |
| DTBE06-PROP-005 | No almacenar ni registrar secretos en texto claro en logs, respuestas o repositorio. | PROPUESTA |
| DTBE06-PROP-006 | Aplicar validación de entradas y límites antes de invocar adaptadores. | PROPUESTA |
| DTBE06-PROP-007 | Mantener un catálogo común de errores, reconciliado con DT-BE-03. | PROPUESTA |
| DTBE06-PROP-008 | Aislar fallos de agentes y adaptadores para preservar el Backend y los demás agentes. | PROPUESTA |
| DTBE06-PROP-009 | Aplicar reintentos sólo cuando la operación sea segura y su semántica esté definida. | PROPUESTA |
| DTBE06-PROP-010 | Registrar eventos de seguridad y operación con correlación, minimizando datos sensibles. | PROPUESTA |
| DTBE06-PROP-011 | No restaurar automáticamente permisos o autorizaciones históricas durante la recuperación. | PROPUESTA |
| DTBE06-PROP-012 | Mantener separada la recuperación del Backend de la política de recuperación del gestor de arranque externo. | DERIVADA de FE03-DEC-007 |

# 17. Definiciones pendientes

| ID | Definición pendiente | Documento/ámbito |
|:--|:--|:--|
| BE06-PEND-001 | Mecanismo concreto de autenticación local y ciclo de vida de credenciales. | DT-BE-06 |
| BE06-PEND-002 | Roles/principales y matriz definitiva de permisos. | DT-BE-06 |
| BE06-PEND-003 | Orígenes permitidos, CORS y protección CSRF según el mecanismo de sesión. | DT-BE-06 |
| BE06-PEND-004 | Almacén local de secretos compatible con Windows 11 y Ubuntu. | DT-BE-06 |
| BE06-PEND-005 | Catálogo definitivo de errores y correspondencia HTTP, cotejado con DT-BE-03. | DT-BE-03/06 |
| BE06-PEND-006 | Límites cuantitativos, timeouts, reintentos y backoff. | DT-BE-03/05/06 |
| BE06-PEND-007 | Idempotencia y cancelación para operaciones de agente y administración. | DT-BE-03/06 |
| BE06-PEND-008 | Formato, ubicación, rotación y retención de logs. | DT-BE-06 |
| BE06-PEND-009 | Procedimiento de backup y restauración de configuración, coordinado con DT-BE-04. | DT-BE-04/06 |
| BE06-PEND-010 | Política de apagado, reinicio, procesos huérfanos y recuperación del gestor de arranque. | DT-BE-05/06 |
| BE06-PEND-011 | Aislamiento de procesos y permisos efectivos por agente en Windows y Ubuntu. | DT-BE-06/07 |
| BE06-PEND-012 | Pruebas de seguridad, fallos, recuperación y compatibilidad. | DT-BE-07 |

# 18. Criterios de aceptación

DT-BE-06 podrá considerarse consolidado cuando:

1. Las políticas propuestas hayan sido revisadas y aprobadas o descartadas expresamente.
2. La seguridad de la API respete la exposición local aprobada.
3. Se haya definido autenticación y autorización sin confundir capacidades con permisos.
4. Se hayan fijado las reglas de protección de secretos y datos sensibles.
5. El catálogo de errores no contradiga ni duplique los contratos de DT-BE-03.
6. La recuperación preserve la última configuración válida y no restaure autorizaciones obsoletas.
7. Se mantenga el aislamiento entre Backend, ORION y agentes.
8. La política del gestor de arranque no contradiga FE03-DEC-007.
9. Los requisitos verificables estén vinculados a pruebas de DT-BE-07.
10. No se declare implementación ni conformidad sin evidencia.

# 19. Relación con los siguientes documentos

- **DT-BE-03:** cotejar estructura de errores, códigos, respuestas HTTP, autenticación y operaciones de API.
- **DT-BE-04:** coordinar integridad, escritura atómica, concurrencia, backup y recuperación de configuración.
- **DT-BE-05:** coordinar estados operativos, timeouts, disponibilidad, ciclo de vida y apagado.
- **DT-BE-07:** definir y ejecutar pruebas de seguridad, errores, recuperación y compatibilidad Windows 11/Ubuntu.

DT-BE-06 no modifica DT-BE-01 a DT-BE-05 ni los diseños DES-M01, DES-M16 o DES-M20.

---

**Fin de DT-BE-06 v0.1 — Borrador para revisión.**
