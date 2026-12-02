# GIAR-ORION --- M16.1 Consolidación funcional

**Código:** DES-M16.1\
**Versión:** 0.1\
**Estado:** Borrador consolidado para revisión\
**Base:** REG-001 --- Especificación Funcional Maestra v1.0 y decisiones
M16-DEC-001 a M16-DEC-047 aprobadas/rechazadas posteriormente.\
**Naturaleza:** Consolidación funcional. No es todavía un diseño técnico
detallado ni acredita implementación o pruebas.

## 1. Propósito y alcance

Este documento reúne las decisiones adoptadas para Administration Center
y el bloque M16.1, de modo que exista una referencia única antes de
continuar con la ingeniería.

M16 administra agentes, modelos, recursos, permisos, seguridad,
integraciones, conocimiento/memoria, dispositivos, configuración,
actualizaciones, auditoría y autonomía configurable.

Esta consolidación cubre: 1. Administración Center y Dashboard. 2.
Registro, configuración y gestión de agentes. 3. Estados, validación,
supervisión, alertas y recuperación. 4. Comunicación y visualización de
la arquitectura multiagente. 5. Exportación, importación y plantillas.
6. Permisos, roles y autorización reforzada. 7. Auditoría. 8. Copias de
seguridad y restauración. 9. Planificador y prioridades de tareas
administrativas.

La gestión detallada de modelos, recursos, integraciones y
configuración/autonomía global continúa pendiente de especificación.

## 2. Principios y límites

-   El Backend valida y ejecuta las operaciones administrativas.
-   El Frontend presenta datos proporcionados por el Backend y solicita
    operaciones mediante sus interfaces.
-   La aprobación funcional no significa implementación ni pruebas
    superadas.
-   El Frontend no inventa estados operativos.
-   Las operaciones relevantes son trazables y auditables.
-   Las operaciones críticas requieren controles reforzados.
-   ORION, coordinador central, tiene protecciones especiales.
-   La supervisión no altera configuraciones ni ejecuta acciones
    correctivas no autorizadas.
-   Se preservan registros de auditoría y copias originales frente a
    cambios no autorizados.
-   No existen permisos temporales: M16-DEC-037 fue RECHAZADA.

## 3. Administration Center

### 3.1 Navegación

El acceso `ADMINISTRATION` desde la barra superior abre
`ADMINISTRATION CENTER` en pantalla completa. Incluye navegación lateral
persistente, área central de trabajo, identificación de sección activa y
acceso permanente para volver a la interfaz principal. La navegación
permanece visible al recorrer secciones y fichas.

Áreas: 1. Dashboard. 2. Agentes. 3. Modelos. 4. Recursos. 5. Permisos y
seguridad. 6. Configuración y autonomía. 7. Auditoría y actualizaciones.

### 3.2 Dashboard

Es la pantalla inicial. Incluye seis tarjetas: Agentes, Modelos,
Recursos, Seguridad, Servicios y Aprobaciones. Cada tarjeta permite
acceso directo a su sección. También incluye actividad administrativa
reciente y alertas/notificaciones.

La información procede del Backend. La actualización es híbrida: eventos
del sistema y consultas periódicas de respaldo. Frecuencias, protocolo y
contratos quedan pendientes de diseño técnico.

## 4. Gestión de agentes

### 4.1 Registro y visualización

-   `agents_registry.json` contiene el registro general.
-   `agents_display.json` determina selección y orden de los cinco
    agentes especializados visibles en la interfaz principal.
-   El listado administrativo incluye los seis agentes: ORION y los
    cinco especializados.
-   El Backend es el único componente autorizado para modificar ambos
    archivos.
-   El Frontend no escribe directamente en JSON.

### 4.2 Listado, búsqueda y filtros

El listado muestra datos administrativos y operativos y las acciones
disponibles. Permite buscar por ID/nombre; filtrar por tipo, estado
administrativo, estado operativo y modalidad de ejecución; ordenar por
nombre, ID, versión y estados; combinar filtros y restablecerlos.
Buscar, filtrar y ordenar no modifica datos ni estados.

### 4.3 Ficha individual

Ficha común dentro de Administration Center, con pestañas: 1. General.
2. Ejecución. 3. Capacidades. 4. Modelos. 5. Herramientas. 6.
Dependencias. 7. Recursos. 8. Actividad. 9. Configuración.

Solo muestra información disponible y validada. Las modificaciones pasan
por Backend y respetan permisos y auditoría.

### 4.4 Acciones

`Ver`, `Configurar`, `Habilitar`, `Deshabilitar`, `Consultar actividad`,
`Consultar dependencias`, `Validar` y `Actualizar`.

Las acciones dependen del estado y permisos. El Backend verifica
condiciones antes de operar. Las operaciones se auditan. Las
actualizaciones requieren controles de integridad y compatibilidad.

### 4.5 Alta

Asistente de cuatro etapas: 1. Identificación: ID, nombre, versión, tipo
y descripción. 2. Ubicación y ejecución: directorio, punto de entrada,
directorio de trabajo y modalidad. 3. Capacidades y dependencias:
capacidades, requisitos y dependencias. 4. Validación y registro.

El agente debe existir previamente en `Agents/<AGENT_ID>/`. El asistente
no genera código ni estructura interna. El Backend verifica directorios
y componentes. El registro solo se modifica si la validación es
satisfactoria. El alta es transaccional y auditable. El nuevo agente
ingresa como `REGISTERED`, `enabled:false`.

### 4.6 Protección de ORION

ORION aparece en el listado y dispone de ficha consultable. No puede
deshabilitarse ni eliminarse mediante operaciones ordinarias. Los
cambios críticos requieren autorización reforzada. El Backend aplica las
restricciones con independencia del Frontend. Actualizaciones,
restauraciones, recuperaciones y reinicios de ORION tienen controles
especiales. ORION no se reinicia automáticamente por supervisión
ordinaria.

### 4.7 Configuración individual

Se separan identidad/parámetros generales, ejecución/entorno,
capacidades/requisitos, modelos, herramientas, dependencias y recursos.
La configuración del Core se mantiene separada de avatar/apariencia y
voz. Se preservan `avatar_config.json` y `voice_config.json`.

`runtime.entry_point` identifica el archivo o módulo de inicio del Core;
no es una configuración de avatar o voz.

### 4.8 Estados

**Administrativo persistente:** `REGISTERED`, `ACTIVE`, `DISABLED`,
`DEPRECATED`, `RETIRED`.

**Operativo dinámico:** `INITIALIZING`, `READY`, `BUSY`, `DEGRADED`,
`UNAVAILABLE`, `ERROR`.

El Frontend presenta ambos estados por separado. Un agente `ACTIVE` no
necesariamente está operativo. El Backend actualiza y comunica el estado
operativo. Las transiciones respetan ciclo de vida y dependencias.

### 4.9 Actualización dinámica y errores

El Backend notifica cambios relevantes mediante eventos y se realizan
consultas periódicas de respaldo. Los cambios se reflejan sin recargar
la interfaz. Si se pierde conexión, el Frontend advierte que los datos
pueden estar desactualizados; al recuperarla, sincroniza con Backend.

Toda operación devuelve resultado identificable. Códigos: -
`VALIDATION_ERROR` - `PERMISSION_ERROR` - `DEPENDENCY_ERROR` -
`RESOURCE_ERROR` - `EXECUTION_ERROR` - `INTERNAL_ERROR`

El Backend entrega código, descripción y contexto. El Frontend no expone
información sensible. Una operación fallida no deja cambios parciales.
Errores relevantes quedan en logs/auditoría según corresponda.

### 4.10 Historial, validación y actualización de versiones

Cada modificación registra ID de operación, agente, responsable,
fecha/hora, parámetros, valores anterior/nuevo y resultado. La pestaña
Actividad permite consultar el historial. Los registros históricos no se
modifican desde la interfaz ordinaria. Se distinguen operaciones
administrativas de eventos operativos.

Validaciones individuales o globales: integridad del registro;
existencia de directorios/archivos; validez del punto de entrada;
compatibilidad de configuración; disponibilidad de dependencias;
cumplimiento de requisitos. Resultados `PASS`, `WARNING`, `FAIL`. Una
validación fallida no cambia automáticamente la configuración.

Las actualizaciones verifican identidad, versiones, integridad,
compatibilidad de plataforma y dependencias; generan copia de seguridad;
se ejecutan de forma controlada; permiten recuperar la versión anterior;
se auditan y protegen especialmente en ORION.

### 4.11 Supervisión, alertas y recuperación

La supervisión consulta disponibilidad, detecta fallos de
inicialización/ejecución, revisa requisitos de recursos, errores y
advertencias, identifica estados degradados/no disponibles/error y
genera informes.

La supervisión periódica: - es ejecutada por Backend; - tiene frecuencia
configurable y controles específicos por agente; - revisa
disponibilidad, estado, dependencias y recursos; - alimenta alertas y
conserva historial; - da prioridad especial a ORION; - no realiza
acciones correctivas salvo política explícita y autorizada.

Alertas: fallos de inicialización/ejecución, pérdida de disponibilidad,
dependencias no disponibles, recursos insuficientes, cambios inesperados
de estado, fallos de validación y problemas de actualización.
Severidades: `INFO`, `WARNING`, `ERROR`, `CRITICAL`. Cada alerta incluye
ID, agente, fecha/hora, descripción, severidad y estado. Se consulta
desde Dashboard y ficha; se conserva historial. Alertar no ejecuta por
sí solo acciones correctivas.

Estados de alerta: `OPEN`, `ACKNOWLEDGED`, `RESOLVED`, `CLOSED`.
Reconocer no equivale a resolver. El cierre exige resolución o
justificación. Los cambios quedan registrados. Las alertas críticas no
desaparecen sin registro.

Recuperación/reinicio: requiere permisos y autorización; Backend
verifica estado y dependencias; registra motivo, responsable,
fecha/hora, estado previo y resultado; verifica el estado posterior y
genera alerta si falla. ORION requiere procedimiento especial.

### 4.12 Comunicación y vista de arquitectura

Se consultan relaciones entre agentes, servicios utilizados,
disponibilidad de canales, errores, interrupciones y demoras. Backend
registra eventos relevantes. La información aparece en ficha y vista
general. La supervisión no modifica conexiones ni rutas automáticamente.

La vista gráfica muestra ORION como coordinador y los cinco
especializados, relaciones, canales, dependencias y estados. Permite
seleccionar agentes y alternar vista general/detallada. Se actualiza con
datos Backend. Es informativa y no modifica arquitectura ni conexiones.

### 4.13 Exportación, importación y plantillas

Exportación: listado, configuración individual, informes de
validación/supervisión/diagnóstico, actividad y alertas. Formatos
`JSON`, `CSV`, `HTML`, `PDF`. Permisos protegen información sensible;
exportaciones auditadas.

Importación/restauración: archivos exportados o configuración anterior;
validar estructura, versión y compatibilidad; verificar identidad;
mostrar vista previa; requerir autorización; permitir cancelar sin
alterar configuración; auditar; proteger ORION.

Plantillas: crear/consultar plantillas reutilizables; asociar a
tipo/modalidad; utilizarlas como punto de partida; adaptar antes de
registrar; validar compatibilidad; versionar; auditar
cambios/aplicaciones; no modificar automáticamente agentes existentes.

## 5. Permisos, roles y autorización

### 5.1 Permisos de agente

-   `AGENT_VIEW`
-   `AGENT_CREATE`
-   `AGENT_CONFIGURE`
-   `AGENT_ENABLE`
-   `AGENT_DISABLE`
-   `AGENT_VALIDATE`
-   `AGENT_UPDATE`
-   `AGENT_RESTORE`
-   `AGENT_EXPORT`
-   `AGENT_DELETE`
-   `AGENT_RECOVER`

`AGENT_DELETE` permite solicitar una eliminación; no elimina las
protecciones de ORION ni reglas de integridad. Backend verifica
permisos. Pueden asignarse por usuario/agente. Asignación y cambios se
auditan. La interfaz muestra operaciones autorizadas.

### 5.2 Roles

-   `SYSTEM_ADMIN`: administración general.
-   `AGENT_ADMIN`: administración de agentes.
-   `AGENT_OPERATOR`: operaciones habituales y supervisión.
-   `AGENT_VIEWER`: consulta sin modificaciones.
-   `SECURITY_ADMIN`: permisos y políticas de seguridad.

Un usuario puede tener varios roles. Se permiten permisos adicionales
específicos cuando estén autorizados. Backend determina permisos
efectivos. Las operaciones críticas requieren autorización reforzada
independientemente del rol.

### 5.3 Autorización reforzada

Aplica a eliminación de agentes, cambios de roles/permisos, cambios de
seguridad, actualizaciones críticas, restauraciones que puedan afectar
integridad y operaciones críticas sobre ORION. La autorización se
vincula a una operación concreta y no se reutiliza. Se registra
responsable, autorizador, fecha, motivo y resultado. ORION tiene
controles adicionales.

### 5.4 Permisos temporales

**M16-DEC-037 --- RECHAZADA.** No se implementan permisos temporales ni
vencimiento automático. Los permisos permanecen vigentes hasta
modificación o revocación por administrador autorizado. Toda
modificación/revocación se audita. Esta decisión sustituye la mención
heredada a permisos temporales en REG-001 v1.0.

## 6. Auditoría

### 6.1 Accesos

Se registran usuario, fecha/hora, inicio/finalización de sesión,
resultado de autenticación y origen de conexión cuando corresponda.

### 6.2 Operaciones

Se registran responsable, fecha/hora, sección, tipo de operación,
recurso/agente afectado, resultado y motivo cuando corresponda.

### 6.3 Consulta y conservación

Los registros no se modifican desde la interfaz ordinaria. Acceso
restringido por permisos. Se registran intentos no autorizados.
Operaciones críticas tienen trazabilidad reforzada. Auditoría de ORION
tiene protección especial.

Se permite búsqueda por usuario, agente, fecha, tipo y resultado.
Consultas y exportaciones también quedan auditadas.

Los registros tienen conservación persistente; no se eliminan
automáticamente por antigüedad sin política aprobada. Se prevén
almacenamiento y archivo histórico. Las copias de seguridad incluyen
auditoría. Eliminación excepcional requiere autorización reforzada y
documentación.

### 6.4 Integridad

Protección contra modificación/manipulación; ID único y referencia
temporal; detección de alteraciones/inconsistencias; trazabilidad y
orden cronológico; permisos específicos; registro de
consulta/exportación/archivo/eliminación excepcional; verificación de
integridad. ORION no modifica ni elimina unilateralmente registros de
auditoría.

## 7. Copias de seguridad y restauración

### 7.1 Generación

Backend genera copias antes de modificaciones importantes. Se permiten
copias manuales desde Administration Center. Cada copia incluye ID,
fecha/hora, responsable y descripción. Incluye archivos necesarios para
restaurar configuración. Se verifica integridad. Restaurar requiere
autorización. Copias/restauraciones quedan auditadas. Copias de ORION
tienen protección especial.

### 7.2 Restauración

Antes de restaurar: verificar integridad y compatibilidad con versión
actual; mostrar vista previa de archivos/configuraciones afectadas;
generar copia del estado actual. Restauración transaccional. Si falla,
recuperar estado anterior. Después, validar integridad. ORION requiere
controles especiales. Auditar toda la operación.

### 7.3 Almacenamiento y retención

Directorio específico de GIAR-ORION; organización por agente, fecha y
versión; metadatos conservados; inventario consultable; política
configurable; sin eliminación automática hasta aprobar retención;
protección especial de ORION; eliminación con permisos y auditoría.

### 7.4 Verificación periódica programable

Comprobar integridad, completitud y legibilidad; correspondencia de
metadatos con agente/versión; detectar copias dañadas, incompletas o
inconsistentes.

La programación es configurable: intervalos por horas, diarios,
semanales o mensuales; fecha/hora de inicio; verificaciones manuales
bajo demanda. Backend administra y ejecuta. Un administrador autorizado
puede modificar o desactivar la programación. Se conserva historial;
programación y ejecuciones se auditan. La verificación no modifica ni
elimina copias originales.

Resultados `PASS`, `WARNING`, `FAIL`; fallos generan alertas.

### 7.5 Notificaciones

Notificar finalización satisfactoria, fallos de generación, fallos de
integridad, finalización/error de restauración, próximas verificaciones,
incumplimiento de programación y falta de espacio. Tienen severidad y se
vinculan al sistema general de alertas.

## 8. Planificador de tareas administrativas

Se aprueba un gestor centralizado reutilizable por módulos. Permite
crear tareas, definir fecha/hora/frecuencia, consultar tareas,
modificar/desactivar programaciones, revisar historial, identificar
pendientes/en ejecución/finalizadas/fallidas, generar alertas y auditar
cambios/ejecuciones. Cada módulo administra sus tareas mediante este
mecanismo.

Ejemplos: verificación de copias, supervisión de agentes y validaciones
periódicas.

### 8.1 Prioridades

Niveles: `CRITICAL`, `HIGH`, `NORMAL`, `LOW`. Cada tarea tiene prioridad
configurable. El planificador ordena tareas pendientes según prioridad.
Se pueden establecer prioridades por módulo y tipo. Tareas críticas de
integridad/recuperación tienen tratamiento prioritario. Se evita que
tareas de baja prioridad bloqueen indefinidamente las críticas. Cambios
de prioridad auditados.

## 9. Registro de decisiones

### 9.1 Aprobadas

  -------------------------------------------------------------------------
  Decisión                Tema                      Estado
  ----------------------- ------------------------- -----------------------
  M16-DEC-001             Acceso y apertura de      APROBADA
                          Administration Center     

  M16-DEC-002             Navegación lateral        APROBADA
                          persistente               

  M16-DEC-003             Dashboard como pantalla   APROBADA
                          inicial                   

  M16-DEC-004             Seis tarjetas resumen     APROBADA

  M16-DEC-005             Acceso directo desde      APROBADA
                          tarjetas                  

  M16-DEC-006             Actividad reciente y      APROBADA
                          alertas en Dashboard      

  M16-DEC-007             Backend como fuente de    APROBADA
                          información               

  M16-DEC-008             Actualización híbrida     APROBADA

  M16-DEC-009             Listado centralizado de   APROBADA
                          agentes                   

  M16-DEC-010             Búsqueda, filtros y       APROBADA
                          ordenamiento              

  M16-DEC-011             Ficha individual del      APROBADA
                          agente                    

  M16-DEC-012             Acciones administrativas  APROBADA

  M16-DEC-013             Asistente de registro     APROBADA

  M16-DEC-014             Protección especial de    APROBADA
                          ORION                     

  M16-DEC-015             Backend único modificador APROBADA
                          de registros              

  M16-DEC-016             Estados administrativos y APROBADA
                          operativos                

  M16-DEC-017             Actualización dinámica    APROBADA

  M16-DEC-018             Gestión de errores        APROBADA

  M16-DEC-019             Historial y trazabilidad  APROBADA

  M16-DEC-020             Validación de integridad  APROBADA
                          de agentes                

  M16-DEC-021             Actualización de          APROBADA
                          versiones                 

  M16-DEC-022             Configuración individual  APROBADA

  M16-DEC-023             Separación                APROBADA
                          configuración/operación   

  M16-DEC-024             Supervisión y diagnóstico APROBADA

  M16-DEC-025             Gestión de alertas        APROBADA

  M16-DEC-026             Ciclo de vida de alertas  APROBADA

  M16-DEC-027             Supervisión automática    APROBADA

  M16-DEC-028             Recuperación y reinicio   APROBADA
                          controlado                

  M16-DEC-029             Comunicación entre        APROBADA
                          agentes                   

  M16-DEC-030             Visualización de          APROBADA
                          arquitectura multiagente  

  M16-DEC-031             Exportación e informes    APROBADA

  M16-DEC-032             Importación y             APROBADA
                          restauración de           
                          configuraciones           

  M16-DEC-033             Perfiles y plantillas     APROBADA

  M16-DEC-034             Permisos sobre agentes    APROBADA

  M16-DEC-035             Roles administrativos     APROBADA

  M16-DEC-036             Autorización reforzada    APROBADA

  M16-DEC-038             Auditoría de accesos y    APROBADA
                          operaciones               

  M16-DEC-039             Conservación de registros APROBADA
                          de auditoría              

  M16-DEC-040             Integridad de registros   APROBADA
                          de auditoría              

  M16-DEC-041             Copias de seguridad de    APROBADA
                          configuración             

  M16-DEC-042             Gestión y verificación de APROBADA
                          restauraciones            

  M16-DEC-043             Almacenamiento y          APROBADA
                          retención de copias       

  M16-DEC-044             Verificación periódica    APROBADA
                          programable               

  M16-DEC-045             Notificaciones de copias  APROBADA

  M16-DEC-046             Gestor centralizado de    APROBADA
                          tareas                    

  M16-DEC-047             Prioridades de tareas     APROBADA
                          programadas               
  -------------------------------------------------------------------------

### 9.2 Rechazada

  -----------------------------------------------------------------------
  Decisión          Tema              Estado            Regla resultante
  ----------------- ----------------- ----------------- -----------------
  M16-DEC-037       Permisos          RECHAZADA         Sin vencimiento
                    temporales                          automático;
                                                        vigencia hasta
                                                        modificación o
                                                        revocación
                                                        autorizada y
                                                        auditada.

  -----------------------------------------------------------------------

## 10. Pendientes

La aprobación funcional no resuelve todavía:

1.  Contratos/API del Backend y esquemas técnicos.
2.  Versionado definitivo de archivos de configuración.
3.  Protocolo de eventos y sincronización Frontend--Backend.
4.  Frecuencias por defecto y límites de programación.
5.  Máquina formal de estados y transiciones.
6.  Concurrencia, bloqueos y ejecución simultánea de tareas.
7.  Matriz rol--permiso y semántica de permisos efectivos.
8.  Mecanismo técnico de autorización reforzada y autenticación.
9.  Protección criptográfica, almacenamiento e inmutabilidad de
    auditoría.
10. Retención cuantitativa y capacidad de almacenamiento de
    auditoría/backups.
11. Estrategia de backup, cifrado, destinos, deduplicación y
    recuperación ante desastre.
12. Comportamiento ante apagado/suspensión del equipo durante tareas
    programadas.
13. Métricas, umbrales y pruebas de supervisión.
14. Modelo técnico de comunicación entre agentes y visualización.
15. Formatos, límites y tratamiento de datos sensibles en exportaciones.
16. Actualización y rollback de agentes y componentes administrativos.
17. Especificación de M16.2 Gestión de modelos, M16.3 Recursos,
    integraciones/servicios y M16.5 Configuración/autonomía.

## 11. Coherencia con REG-001 v1.0

REG-001 v1.0 menciona permisos temporales en el alcance general de M16.
Esa mención queda superada por M16-DEC-037, rechazada. En la próxima
versión de REG-001 se deberá retirar la referencia a permisos temporales
y consignar que los permisos permanecen vigentes hasta modificación o
revocación autorizada.

REG-001 v1.0 documenta M16-DEC-001 a M16-DEC-015. Esta consolidación
amplía el registro hasta M16-DEC-047. No se modifica aquí el documento
maestro original: su integración requiere una nueva versión documental y
revisión global.

## 12. Estado y próximos pasos

**Estado del documento:** BORRADOR CONSOLIDADO PARA REVISIÓN.\
**Estado funcional:** M16-DEC-001 a M16-DEC-036 y M16-DEC-038 a
M16-DEC-047 APROBADAS; M16-DEC-037 RECHAZADA.\
**Estado de ingeniería:** diseño técnico, contratos, implementación y
pruebas pendientes.

Próximos pasos: 1. Revisar y aprobar esta consolidación. 2. Incorporar
la corrección de permisos temporales en una nueva versión de REG-001. 3.
Completar trazabilidad decisión--requisito--interfaz--API--prueba. 4.
Definir contratos técnicos del Backend y esquemas de datos. 5. Continuar
con M16.2 --- Gestión de modelos.

------------------------------------------------------------------------

**Fin --- DES-M16.1 v0.1**
