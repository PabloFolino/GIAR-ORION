# GIAR-ORION — Technical Design

## DT-BE-07 — Plan de pruebas y validación multiplataforma del Backend

**Código:** DT-BE-07  
**Versión:** 0.2  
**Fecha:** 19/11/2026  
**Estado:** PLAN DE PRUEBAS APROBADO — ACTUALIZACIÓN v0.2 PREPARADA PARA APROBACIÓN  
**Ámbito:** FE-03 — Backend de la interfaz principal  
**Documentos relacionados:** DT-BE-01 a DT-BE-06; DES-M01; DES-M16; DES-M20 v0.8  
**Ubicación prevista:** `GIAR-ORION/02_DESIGN/FE-03/`

> **Nota de estado:** este documento define un plan y criterios de validación. No contiene resultados de ejecución. No se declara que el Backend, sus adaptadores ni sus mecanismos de seguridad estén implementados. Las pruebas que dependan de contratos o mecanismos todavía pendientes deberán completarse cuando esas definiciones estén aprobadas.

---

# Control documental

## Historial de versiones

| Versión | Fecha | Cambios | Estado |
|:--|:--|:--|:--|
| 0.1 | 14/11/2026 | Primera versión del plan de pruebas funcionales, arquitectónicas, de seguridad, recuperación y compatibilidad multiplataforma del Backend. | Borrador para revisión |
| 0.2 | 19/11/2026 | Integra trazabilidad A4 mediante R08-10, referencias a CAT-A4/MAT-A4 y límites de no duplicación con G1/A3/PAY. No crea ni renumera casos; no acredita ejecución. | Preparado para aprobación de la actualización |

## Convenciones de estado

- **APROBADA:** decisión aceptada expresamente.
- **PROPUESTA:** solución técnica pendiente de aprobación.
- **PENDIENTE:** definición o evidencia que debe completarse.
- **PLANIFICADA:** prueba definida, todavía no ejecutada.
- **PASS:** prueba ejecutada con resultado conforme y evidencia registrada.
- **FAIL:** prueba ejecutada con resultado no conforme.
- **BLOCKED:** prueba no ejecutable por dependencia pendiente.
- **NOT RUN:** prueba todavía no ejecutada.
- **NO APLICA:** prueba justificada como no aplicable.

---

# 1. Objetivo

Establecer el plan de pruebas y los criterios de aceptación del Backend de GIAR-ORION, verificando su arquitectura, contratos, comportamiento funcional, seguridad, manejo de errores, recuperación y compatibilidad con Windows 11 y Ubuntu.

El documento define qué debe probarse, bajo qué condiciones y qué evidencia debe conservarse. No sustituye la implementación ni acredita resultados.

# 2. Alcance

## 2.1 Incluido

- Instalación y preparación del entorno de pruebas.
- Arranque, disponibilidad y cierre del Backend como proceso independiente.
- API REST local y contratos JSON.
- Separación de responsabilidades y límites arquitectónicos.
- Registro y consulta de agentes.
- Enrutamiento de solicitudes a agentes y coordinación con ORION.
- Integración mediante adaptadores.
- Gestión de configuración y validación.
- Estados operativos y ciclo de vida.
- Seguridad, autenticación y autorización una vez definidos sus mecanismos.
- Tratamiento de errores, timeouts y límites.
- Logs, auditoría y correlación.
- Recuperación ante fallos.
- Pruebas multiplataforma Windows 11 y Ubuntu.
- Pruebas de operación local sin conectividad externa obligatoria.
- Regresión para preservar los comportamientos y decisiones aprobados.

## 2.2 Fuera del alcance

- Validación interna de la calidad de inferencia de cada agente.
- Pruebas de entrenamiento o rendimiento de modelos de IA.
- Validación funcional interna de ORION CORE o del Message Broker.
- Pruebas internas de los contratos C20-001 a C20-012 y C20-T01 a C20-T04.
- Certificación formal de seguridad.
- Pruebas de carga a gran escala o despliegue distribuido, salvo que se aprueben requisitos cuantitativos específicos.
- Pruebas de la interfaz gráfica que no dependan del Backend.

# 3. Referencias y restricciones de diseño

1. FE03-DEC-001: Backend inicial con Python + FastAPI + Uvicorn, API REST local, JSON, Windows 11/Ubuntu y escucha inicial en `127.0.0.1`.
2. FE03-DEC-006: arquitectura compatible con agentes en procesos independientes mediante adaptadores, sin exigir que todos lo sean desde el inicio.
3. FE03-DEC-007: gestor de arranque externo inicia Backend y ORION como procesos separados; Backend no inicia ni ejecuta ORION internamente.
4. FE03-DEC-008: conversación individual directa con agente especializado y coordinación multiagente a cargo de ORION; no se debe introducir intermediación obligatoria de ORION en una conversación individual.
5. DES-M01: Backend como único responsable de modificar el registro global; Frontend no escribe directamente archivos globales.
6. DES-M16: separación entre estado administrativo, visibilidad, habilitación y estado operativo.
7. DT-BE-02: estructura y límites internos del Backend aprobados.
8. DT-BE-03: contratos REST y modelos JSON; los casos que dependan de contratos exactos deben cotejar su versión aprobada.
9. DT-BE-04: servicio de configuración, validación y persistencia.
10. DT-BE-05: estados, disponibilidad y ciclo de vida.
11. DT-BE-06 v0.1: seguridad, errores y recuperación, aprobado por el usuario en esta continuidad documental.
12. DES-M20 v0.8: ARC-003 establece que la comunicación entre agentes especializados pasa inicialmente por el Message Broker de ORION CORE. Este plan no prueba ni modifica el Broker.

La aprobación documental de una decisión no demuestra implementación ni conformidad técnica.

# 4. Estrategia general de pruebas

## 4.1 Niveles

| Nivel | Propósito | Ejemplos | Evidencia |
|:--|:--|:--|:--|
| Unitarias | Verificar funciones y reglas aisladas | Validadores, dominio, autorización, mapeo de errores | Reporte de test |
| Integración | Verificar interacción entre componentes | API-servicios, servicios-adaptadores, configuración | Logs y resultados |
| Contrato | Verificar compatibilidad de interfaces | Requests/responses JSON, códigos HTTP, adaptadores | Casos contractuales |
| Sistema | Verificar el Backend como servicio | Arranque, consulta, operación, cierre | Reporte de ejecución |
| Seguridad | Verificar controles y límites | Acceso no autorizado, secretos, entradas inválidas | Informe de seguridad |
| Recuperación | Verificar comportamiento ante fallos | Agente caído, timeout, configuración dañada | Registro antes/después |
| Compatibilidad | Verificar Windows 11 y Ubuntu | Instalación, arranque y casos comunes | Matriz por plataforma |
| Regresión | Evitar romper decisiones y funciones aprobadas | API, registro, rutas, adaptadores, estados | Comparación de resultados |

## 4.2 Principios

- Las pruebas deben ser reproducibles y registrar versión de código, configuración, sistema operativo y dependencias.
- Los resultados deben distinguirse de las expectativas y de los criterios de aceptación.
- Una prueba bloqueada por una definición pendiente no se marcará como PASS.
- No se simulará evidencia de ejecución.
- Los fallos deberán vincularse a un requisito, contrato, decisión o componente.
- Se preservarán los logs y datos mínimos necesarios para reproducir el problema.
- Las pruebas destructivas se ejecutarán en entornos aislados y con datos descartables.
- Las pruebas de seguridad usarán valores señuelo, nunca credenciales reales.

# 5. Plataformas y entornos

## 5.1 Plataformas objetivo

| Plataforma | Objetivo | Estado de validación |
|:--|:--|:--|
| Windows 11 | Compatibilidad obligatoria | PENDIENTE de ejecución |
| Ubuntu | Compatibilidad obligatoria | PENDIENTE de ejecución |

La versión exacta de Ubuntu y sus requisitos de sistema deberán fijarse en la matriz de entorno antes de ejecutar la campaña formal. No se presume compatibilidad por el mero hecho de utilizar Python.

## 5.2 Registro de entorno

Cada ejecución debe registrar:

- Sistema operativo y versión/build.
- Arquitectura (x86-64 u otra, si se incorpora).
- Versión de Python utilizada.
- Versiones de FastAPI, Uvicorn y dependencias instaladas.
- Versión/commit del Backend.
- Configuración efectiva sin secretos.
- Fecha y hora de ejecución.
- Identificador de campaña y ejecutor.
- Resultado y ubicación de evidencias.

## 5.3 Entornos separados

Se recomienda mantener, como mínimo:

- **DEV:** desarrollo y pruebas unitarias.
- **TEST:** integración, contratos y sistema.
- **SECURITY:** pruebas de seguridad aisladas.
- **PRE-RELEASE:** regresión y validación previa a una versión.

Esta separación es una propuesta organizativa. No exige infraestructura distribuida ni servicios externos.

# 6. Preparación y precondiciones

Antes de ejecutar pruebas de sistema:

1. El código del Backend debe estar disponible en `Interfaces/Backend/`.
2. La configuración global debe encontrarse en `Interfaces/Configuration/`, según la estructura aprobada.
3. Los esquemas y datos de prueba deben corresponder a las versiones documentales aprobadas.
4. Los agentes de prueba deben identificarse claramente como simulados o reales.
5. ORION debe iniciarse por el mecanismo externo previsto, no importarse ni iniciarse desde el Backend.
6. Los procesos de prueba deben ejecutarse con permisos mínimos.
7. Los directorios de datos deben ser descartables o contar con respaldo.
8. Los secretos de prueba deben ser ficticios y no reutilizar credenciales reales.
9. Las pruebas que requieran contratos todavía no consolidados deberán marcarse BLOCKED.

# 7. Matriz de pruebas arquitectónicas y de arranque

| ID | Prueba | Procedimiento resumido | Resultado esperado | Estado |
|:--|:--|:--|:--|:--|
| BE07-ARC-001 | Backend como proceso independiente | Iniciar Backend sin iniciar Frontend | Backend inicia y atiende su API de forma independiente | PLANIFICADA |
| BE07-ARC-002 | Separación Frontend/Backend | Detener Frontend durante operación controlada | Backend conserva su proceso y estado | PLANIFICADA |
| BE07-ARC-003 | Escucha local | Inspeccionar dirección de escucha | Sólo `127.0.0.1` en configuración inicial | PLANIFICADA |
| BE07-ARC-004 | No exposición por defecto | Intentar conexión desde otra interfaz/equipo de prueba | No existe exposición de red no autorizada | PLANIFICADA |
| BE07-ARC-005 | Separación de ORION | Iniciar Backend sin importar ni ejecutar ORION | Backend no crea ni inicia el proceso ORION | PLANIFICADA |
| BE07-ARC-006 | Supervisión de ORION | Iniciar ORION externamente y consultar disponibilidad | Backend observa y comunica el estado mediante el adaptador definido | BLOCKED hasta contrato/adaptador |
| BE07-ARC-007 | Estructura de dependencias | Inspeccionar imports y dependencias | Se respetan los límites API → Application → Domain y adaptadores | PLANIFICADA |
| BE07-ARC-008 | Preservación de ORION-ROBOTICS | Verificar configuración de integración | Se conserva `main_multilinea.py` como entrada oficial | PLANIFICADA |

# 8. Matriz de API y contratos

Los métodos, rutas, payloads y códigos exactos deberán tomarse de la versión aprobada de DT-BE-03. Este plan no fija rutas ni contratos nuevos.

| ID | Prueba | Procedimiento resumido | Resultado esperado | Estado |
|:--|:--|:--|:--|:--|
| BE07-API-001 | Contrato de salud | Consultar operación de salud definida en DT-BE-03 | Respuesta conforme al esquema aprobado | BLOCKED si contrato no consolidado |
| BE07-API-002 | Contrato de agentes | Consultar listado/detalle según contrato | Datos y tipos conforme al esquema | BLOCKED |
| BE07-API-003 | Solicitud directa a agente | Enviar solicitud a agente habilitado | Se enruta al agente seleccionado sin intermediación obligatoria de ORION | BLOCKED |
| BE07-API-004 | Solicitud a ORION | Enviar solicitud dirigida a ORION | ORION recibe la solicitud mediante adaptador y conserva coordinación | BLOCKED |
| BE07-API-005 | Campos obligatorios | Omitir campos obligatorios | Error contractual definido, sin ejecución | BLOCKED |
| BE07-API-006 | Tipos inválidos | Enviar tipos incompatibles | Rechazo de validación | PLANIFICADA |
| BE07-API-007 | Identificador inexistente | Solicitar agente inexistente | Error de recurso no encontrado según contrato | PLANIFICADA |
| BE07-API-008 | Compatibilidad JSON | Enviar y recibir JSON válido | Serialización/deserialización conforme al contrato | PLANIFICADA |
| BE07-API-009 | Error uniforme | Provocar errores controlados | Formato común y código estable | BLOCKED hasta cotejo DT-BE-03/06 |
| BE07-API-010 | Operación asíncrona, si está prevista | Solicitar operación asíncrona y consultar resultado | Identificador y resultado conforme al contrato aprobado | BLOCKED |

# 9. Matriz de configuración y registro

| ID | Prueba | Procedimiento resumido | Resultado esperado | Estado |
|:--|:--|:--|:--|:--|
| BE07-CFG-001 | Carga inicial | Iniciar con configuración válida | Backend carga y valida los registros | PLANIFICADA |
| BE07-CFG-002 | Configuración estructural inválida | Proporcionar archivo que incumple esquema | Se rechaza y se conserva última configuración válida | PLANIFICADA |
| BE07-CFG-003 | Configuración semánticamente inválida | Usar referencias o combinaciones incoherentes | Se rechaza antes de aplicar | PLANIFICADA |
| BE07-CFG-004 | Ruta inexistente | Configurar entry point inexistente | No se declara agente operativo por esa sola configuración | PLANIFICADA |
| BE07-CFG-005 | Ruta no autorizada | Usar ruta absoluta/traversal no permitida | Se rechaza sin acceder fuera de raíz autorizada | PLANIFICADA |
| BE07-CFG-006 | Escritura exclusiva Backend | Intentar modificación directa desde Frontend | Frontend no modifica registro global | PLANIFICADA |
| BE07-CFG-007 | Cambio válido sin reinicio | Aplicar cambio válido | Cambio se aplica según mecanismo aprobado sin reiniciar Backend | PLANIFICADA |
| BE07-CFG-008 | Concurrencia | Ejecutar dos modificaciones concurrentes controladas | Se evita sobrescritura silenciosa y se informa conflicto conforme al diseño | BLOCKED hasta contrato DT-BE-04 |
| BE07-CFG-009 | Recuperación de última válida | Interrumpir/invalidar actualización en entorno aislado | No queda configuración parcial activa | BLOCKED hasta detalle DT-BE-04 |
| BE07-CFG-010 | ORION protegido | Intentar deshabilitar ORION mediante administración ordinaria | Operación rechazada según reglas aprobadas | PLANIFICADA |

# 10. Matriz de estados, disponibilidad y ciclo de vida

Las pruebas utilizarán el catálogo operativo vigente de DES-M16 y DT-BE-05. No se sustituirá por catálogos históricos de otros diseños.

| ID | Prueba | Procedimiento resumido | Resultado esperado | Estado |
|:--|:--|:--|:--|:--|
| BE07-STS-001 | Separación de dimensiones | Comparar registro, visibilidad, habilitación y estado operativo | No se infieren unas dimensiones de otras | PLANIFICADA |
| BE07-STS-002 | Agente habilitado sin proceso | Mantener enabled y no iniciar proceso | No se informa READY sin evidencia de salud | PLANIFICADA |
| BE07-STS-003 | Agente deshabilitado | Deshabilitar agente y enviar nueva solicitud | Se impide nueva solicitud conforme a reglas | PLANIFICADA |
| BE07-STS-004 | Transición a BUSY | Enviar tarea y observar estado | BUSY refleja actividad real conforme a DT-BE-05 | BLOCKED hasta reglas exactas |
| BE07-STS-005 | Fin de tarea | Completar tarea | El estado vuelve al valor correspondiente según condiciones reales | BLOCKED |
| BE07-STS-006 | Agente no disponible | Detener agente de prueba | Backend informa estado operativo no disponible | PLANIFICADA |
| BE07-STS-007 | Recuperación | Restaurar agente y repetir comprobación | Estado sólo vuelve a READY tras verificación satisfactoria | PLANIFICADA |
| BE07-STS-008 | ORION no disponible | Detener ORION externamente | Backend informa indisponibilidad sin afirmar que lo inició o reinició | PLANIFICADA |
| BE07-STS-009 | Conversación directa con ORION ausente | Con Backend y agente directo operativos, solicitar conversación individual | Continúa sólo si el flujo no depende de ORION | PLANIFICADA |
| BE07-STS-010 | Eventos de estado | Provocar transiciones controladas | Eventos registrables y correlacionables | PLANIFICADA |

# 11. Matriz de seguridad

Las pruebas de esta sección requieren que los mecanismos propuestos por DT-BE-06 hayan sido definidos e implementados. Hasta entonces, los casos correspondientes permanecen PLANIFICADOS o BLOCKED.

| ID | Prueba | Procedimiento resumido | Resultado esperado | Estado |
|:--|:--|:--|:--|:--|
| BE07-SEC-001 | Solicitud sin autenticación | Acceder a operación protegida sin credencial | Rechazo conforme al mecanismo aprobado | BLOCKED |
| BE07-SEC-002 | Credencial inválida | Usar token/credencial ficticia incorrecta | Rechazo sin revelar información sensible | BLOCKED |
| BE07-SEC-003 | Permiso insuficiente | Principal sin permiso intenta operación administrativa | Denegación por Backend | BLOCKED |
| BE07-SEC-004 | Escalada de privilegios | Modificar campos para elevar rol/permisos | Operación rechazada | BLOCKED |
| BE07-SEC-005 | Origen no permitido | Solicitar desde origen no autorizado | Rechazo según política de origen | BLOCKED |
| BE07-SEC-006 | CSRF, si aplica | Ejecutar escenario de solicitud cruzada | Protección conforme al mecanismo de sesión | BLOCKED |
| BE07-SEC-007 | Inyección de rutas | Enviar traversal y rutas arbitrarias | No se accede fuera de la raíz permitida | PLANIFICADA |
| BE07-SEC-008 | Ejecución de comandos | Enviar cadenas que simulan comandos del sistema | No se ejecutan como comandos | PLANIFICADA |
| BE07-SEC-009 | Filtración de secretos | Usar valores señuelo y provocar errores | No aparecen en respuestas ni logs | PLANIFICADA |
| BE07-SEC-010 | Límites de tamaño | Enviar cuerpo/campo excesivo | Rechazo controlado sin degradación indebida | BLOCKED hasta límites |
| BE07-SEC-011 | Rate limiting, si se aprueba | Superar límite configurado | Rechazo temporal conforme a política | BLOCKED |
| BE07-SEC-012 | Documentación/diagnóstico | Consultar endpoints de diagnóstico | No se revelan secretos ni detalles internos restringidos | PLANIFICADA |

# 12. Matriz de errores y recuperación

| ID | Prueba | Procedimiento resumido | Resultado esperado | Estado |
|:--|:--|:--|:--|:--|
| BE07-REC-001 | Excepción interna | Provocar excepción controlada en entorno de prueba | Respuesta genérica y Backend continúa operativo | PLANIFICADA |
| BE07-REC-002 | Timeout de agente | Simular agente que no responde | Timeout controlado, correlación y aislamiento | BLOCKED hasta límites aprobados |
| BE07-REC-003 | Adaptador falla | Simular error del adaptador | Fallo aislado; no cae el Backend | PLANIFICADA |
| BE07-REC-004 | Proceso agente termina | Finalizar proceso de prueba inesperadamente | Estado se actualiza con evidencia de fallo | PLANIFICADA |
| BE07-REC-005 | ORION termina | Finalizar ORION externamente | Backend detecta indisponibilidad; no intenta iniciarlo | PLANIFICADA |
| BE07-REC-006 | Configuración dañada | Usar copia de prueba corrupta | No se carga como válida; recuperación según DT-BE-04 | BLOCKED |
| BE07-REC-007 | Interrupción durante escritura | Interrumpir operación de actualización en entorno descartable | No queda archivo parcial considerado válido | BLOCKED |
| BE07-REC-008 | Reinicio Backend | Detener y volver a iniciar Backend | Carga configuración válida y reconstruye estados desde evidencia actual | PLANIFICADA |
| BE07-REC-009 | Solicitudes en curso | Cerrar Backend con operaciones activas | Comportamiento conforme a política de apagado aprobada | BLOCKED |
| BE07-REC-010 | Reinicio del gestor externo | Simular fallo/recuperación del gestor | Resultado según política externa aprobada | BLOCKED |
| BE07-REC-011 | Sin Internet | Desconectar red externa y ejecutar funciones locales | Funciones básicas no dependen de servicios externos obligatorios | PLANIFICADA |
| BE07-REC-012 | Fallo de un agente | Mantener otros agentes operativos y fallar uno | Los demás conservan servicio cuando no dependen del fallido | PLANIFICADA |

# 13. Matriz de compatibilidad multiplataforma

Los mismos casos funcionales aplicables deberán ejecutarse en Windows 11 y Ubuntu, registrando diferencias de comportamiento.

| ID | Área | Windows 11 | Ubuntu | Criterio |
|:--|:--|:--|:--|:--|
| BE07-PLT-001 | Instalación de dependencias | PLANIFICADA | PLANIFICADA | Instalación reproducible |
| BE07-PLT-002 | Arranque Uvicorn/Backend | PLANIFICADA | PLANIFICADA | Arranque correcto |
| BE07-PLT-003 | API local | PLANIFICADA | PLANIFICADA | Mismo contrato observable |
| BE07-PLT-004 | Lectura de configuración | PLANIFICADA | PLANIFICADA | Mismos datos y reglas |
| BE07-PLT-005 | Rutas y permisos | PLANIFICADA | PLANIFICADA | Sin accesos no autorizados |
| BE07-PLT-006 | Adaptador de proceso | PLANIFICADA | PLANIFICADA | Comunicación conforme al contrato |
| BE07-PLT-007 | Señales y cierre de proceso | PLANIFICADA | PLANIFICADA | Cierre controlado según mecanismo definido |
| BE07-PLT-008 | Logs y codificación | PLANIFICADA | PLANIFICADA | Registros legibles y correlacionables |
| BE07-PLT-009 | Recuperación tras reinicio | PLANIFICADA | PLANIFICADA | Recuperación conforme a especificación |
| BE07-PLT-010 | Operación sin Internet | PLANIFICADA | PLANIFICADA | Funciones locales básicas disponibles |

No se exigirá igualdad de mecanismos internos específicos de cada sistema operativo; se exigirá equivalencia observable de comportamiento y cumplimiento de los requisitos.

# 14. Pruebas de regresión y preservación

La campaña de regresión deberá verificar que las nuevas implementaciones no contradigan:

- El uso de `Interfaces/Backend/` como ubicación del código Backend.
- La separación API → Application → Domain y adaptadores.
- La ubicación global de configuración en `Interfaces/Configuration/`.
- La autoridad exclusiva del Backend para modificar el registro global.
- La independencia del Frontend respecto de la escritura directa de configuración.
- La selección administrativa de los cinco agentes especializados visibles, sin incluir ORION en esa lista.
- La conservación de `main_multilinea.py` como entrada oficial de ORION-ROBOTICS.
- La independencia de procesos Backend y ORION.
- La conversación individual directa con agentes especializados.
- La coordinación multiagente a cargo de ORION.
- El uso inicial del Message Broker de ORION CORE para comunicación entre agentes conforme a ARC-003, sin redefinirlo en FE-03.
- La distinción entre estados administrativos y operativos.
- La compatibilidad obligatoria con Windows 11 y Ubuntu.

# 15. Criterios generales de aceptación

La validación del Backend no se considerará completa hasta que:

1. Los casos obligatorios estén ejecutados en ambas plataformas objetivo.
2. No existan defectos críticos o altos abiertos que afecten seguridad, integridad de configuración, autorización o aislamiento.
3. Los contratos probados coincidan con DT-BE-03 aprobado.
4. La configuración inválida no reemplace la última configuración válida.
5. El Backend no inicie ni ejecute ORION internamente.
6. Los fallos de un agente no provoquen la caída general del Backend en los escenarios definidos.
7. Los errores públicos no filtren trazas ni secretos.
8. Las operaciones protegidas sean autorizadas en Backend.
9. Las diferencias entre Windows 11 y Ubuntu estén justificadas y no contradigan requisitos.
10. Las pruebas de operación local sin Internet sean satisfactorias para las funciones declaradas locales.
11. Cada resultado PASS tenga evidencia verificable.
12. Las pruebas bloqueadas y los riesgos residuales queden explícitamente documentados.

# 16. Gestión de defectos

Cada defecto deberá incluir:

- Identificador único.
- Prueba y requisito relacionados.
- Plataforma y entorno.
- Versión/commit probado.
- Pasos de reproducción.
- Resultado esperado y observado.
- Evidencia (logs, capturas, trazas sanitizadas).
- Severidad y prioridad.
- Componente responsable.
- Estado (abierto, en análisis, corregido, pendiente de verificación, cerrado).
- Resultado de la prueba de regresión.

La corrección de un defecto no se considerará verificada hasta repetir el caso original y las pruebas de regresión afectadas.

# 17. Evidencias y estructura documental

**PROPUESTA de organización:**

```text
Documents/
└── 04_TESTS/
    └── FE-03/
        └── Backend/
            ├── campaigns/
            │   └── YYYY-MM-DD_<campaign_id>/
            │       ├── environment/
            │       ├── results/
            │       ├── logs/
            │       ├── defects/
            │       └── summary/
            ├── test-cases/
            └── reports/
```

Los archivos ejecutables de pruebas podrán permanecer junto al código en `Interfaces/Backend/tests/`, conforme a la organización aprobada. Los informes y evidencias formales se conservarán en `Documents/04_TESTS/FE-03/Backend/`.

Convención de nombres propuesta:

`<TEST_ID>_<PLATFORM>_<VERSION>_<YYYYMMDD>_<RESULT>`

Ejemplo ilustrativo: `BE07-API-001_Windows11_0.1_20261114_NOTRUN`.

# 18. Decisiones propuestas

| ID | Decisión | Estado |
|:--|:--|:--|
| DTBE07-PROP-001 | Mantener una matriz única de casos de prueba con ejecución diferenciada por plataforma. | PROPUESTA |
| DTBE07-PROP-002 | Separar pruebas unitarias, integración, contrato, sistema, seguridad, recuperación y regresión. | PROPUESTA |
| DTBE07-PROP-003 | Registrar entorno, versión y evidencia para cada ejecución. | PROPUESTA |
| DTBE07-PROP-004 | No marcar PASS sin evidencia reproducible. | PROPUESTA |
| DTBE07-PROP-005 | Mantener los casos bloqueados hasta que sus contratos o mecanismos dependientes estén aprobados. | PROPUESTA |
| DTBE07-PROP-006 | Mantener pruebas ejecutables en `Interfaces/Backend/tests/` y evidencias formales en `Documents/04_TESTS/FE-03/Backend/`. | PROPUESTA |
| DTBE07-PROP-007 | Ejecutar una campaña de regresión antes de cada versión candidata del Backend. | PROPUESTA |

# 19. Pendientes

| ID | Pendiente | Dependencia |
|:--|:--|:--|
| BE07-PEND-001 | Fijar versión exacta de Ubuntu y matriz de versiones de Python. | Entorno de desarrollo |
| BE07-PEND-002 | Cotejar todos los casos de API con DT-BE-03 aprobado y sus rutas/modelos definitivos. | DT-BE-03 |
| BE07-PEND-003 | Cotejar los casos de configuración con el procedimiento final de DT-BE-04. | DT-BE-04 |
| BE07-PEND-004 | Cotejar transiciones y tiempos con DT-BE-05. | DT-BE-05 |
| BE07-PEND-005 | Completar casos de autenticación/autorización con mecanismos aprobados de DT-BE-06. | DT-BE-06 |
| BE07-PEND-006 | Definir datos y agentes de prueba, diferenciando simulados y reales. | Implementación |
| BE07-PEND-007 | Definir umbrales cuantitativos de rendimiento si se requieren. | Requisitos de rendimiento |
| BE07-PEND-008 | Ejecutar campaña formal en Windows 11 y Ubuntu y registrar evidencias. | Backend implementado |

# 20. Criterios de aceptación documental

DT-BE-07 podrá considerarse aprobado cuando:

1. La cobertura de pruebas sea coherente con DT-BE-01 a DT-BE-06.
2. Los casos no contradigan contratos ni decisiones aprobadas.
3. Las dependencias pendientes estén identificadas y no se presenten como pruebas ejecutables.
4. Los criterios de aceptación sean verificables.
5. Se distinga claramente el plan de pruebas de los resultados reales.
6. La matriz cubra Windows 11 y Ubuntu.
7. Se mantenga la preservación de ORION, ORION-ROBOTICS y los límites de ORION CORE.
8. No se declare conformidad sin evidencias.

---

**Fin de DT-BE-07 v0.1 — Borrador para revisión.**


# 21. Actualización integrada A4 — R08-10

## 21.1 Propósito y autoridad de la referencia

Se incorpora la trazabilidad de A4-PEND-007 al plan mediante el identificador de cobertura `R08-10`. R08-10 es un índice de cobertura, no una batería independiente ni un nuevo identificador de caso. Los procedimientos y resultados esperados permanecen en CAT-A4 v0.4; la relación escenario por escenario permanece en MAT-A4 v0.4.

## 21.2 Matriz de cobertura A4

| ID de cobertura | Área | Casos fuente | Referencia de trazabilidad | Estado |
|---|---|---|---|---|
| R08-10 | Idempotencia, fingerprint, persistencia, concurrencia, retención, recuperación y reconciliación A4 | A4-TST-01 (01.01–01.08); A4-TST-02 (02.01–02.16); A4-TST-03 (03.01–03.12); A4-TST-04 (04.01–04.14); A4-TST-05 (05.01–05.13); A4-TST-06 (06.01–06.33) | CAT-A4 v0.4 §§1–2; MAT-A4 v0.4 §§1–3; REG-A4 v0.6 | PLANIFICADA — PENDIENTE DE APROBACIÓN FORMAL Y EJECUCIÓN |

## 21.3 Relación con los grupos existentes

| Grupo DT-BE-07 / R08 | Relación con A4 | Regla de no duplicación |
|---|---|---|
| R08-02 — Transporte/API/JSON | Contratos API-004/API-005 y adaptador que participan en escenarios A4 | Mantener casos contractuales originales; A4 sólo prueba su secuencia/idempotencia/reconciliación cuando corresponde. |
| R08-04 — Concurrencia | A4-TST-04 | R08-10 referencia los casos A4; no replica CFG-008 ni sustituye su alcance. |
| R08-05 — Fallos y aislamiento | A4-TST-03/04/06 en fallos de persistencia y recuperación | Reutilizar fixture de fallo sólo si precondiciones y evidencia satisfacen ambos casos; mantener IDs separados. |
| R08-06 — Recuperación y reinicio | A4-TST-06 | R08-10 agrega detalle A4 sin sustituir REC-007..010 ni PLT-009. |
| R08-08 — Regresión multiplataforma | Todos los grupos A4 que deban ejecutarse en Windows 11 y Ubuntu | Ejecutar cada caso A4 en plataformas objetivo según su ficha; R08-08 no crea casos. |
| R08-09 — G1 | Dependencia de integración para recepción de eventos/ACK | Conservar G1-TEST-001..048 sin renumerar ni duplicar. |

## 21.4 Límites de cobertura G1/A3/PAY

- G1 conserva su suite G1-TEST-001..048, integrada en DT-BE §11.29 y referenciada por R08-09. La pérdida de respuesta `submit_message` A4 (06.18) no es equivalente a un fallo genérico de transporte G1.
- A3 y A4 comparten SQLite/WAL, pero no su modelo lógico ni sus pruebas funcionales. La verificación de configuración física puede compartirse cuando el entorno/fixture sea idéntico; persistencia de eventos, cursores y ACK siguen bajo A3; unicidad, fingerprint, retención y recuperación de operaciones bajo A4.
- PAY conserva sus pruebas propias de transferencia, integridad, publicación y reanudación. A4 verifica asociación durable, disponibilidad, protección y reconciliación; no sustituye los casos internos PAY.
- No se dispone en esta actualización de un catálogo íntegro de IDs A3 y PAY para cotejo individual. La trazabilidad se limita a las responsabilidades y contratos visibles en DT-BE v1.9 y BE-PEND-003-MAT v0.5.

## 21.5 Dependencias y bloqueos

1. Los casos A4 dependientes de canonicalización exacta (02.05–02.09 y 02.16) conservan BLOCKED hasta aprobar el perfil de serialización y sus reglas por campo. JCS/RFC 8785 no está aprobado.
2. Los casos de límites temporales de retención requieren reloj de referencia y método de simulación formalizados.
3. CAT-A4 y MAT-A4 continúan pendientes de aprobación formal; R08-10 no convierte el plan en aprobado ni ejecutado.
4. Windows 11 y Ubuntu siguen siendo plataformas objetivo obligatorias; la versión exacta de Ubuntu permanece pendiente.

## 21.6 Criterio de aceptación de la integración documental

La incorporación se considera documentalmente trazada cuando: los 96 IDs CAT-A4 son preservados; los 20 escenarios MAT-A4 mantienen sus IDs y resultados; las referencias G1 se conservan; A3/PAY permanecen delimitados; los bloqueos se explicitan; y no se asigna PASS sin evidencia reproducible.

**Estado de ejecución A4:** NO EJECUTADA / NO ACREDITADA.  
**Estado de esta actualización DT-BE-07 v0.2:** PREPARADA PARA APROBACIÓN; el plan original mantiene su aprobación en el alcance registrado.

---

**Fin de DT-BE-07 v0.2 — Plan aprobado; actualización integrada preparada para aprobación.**
