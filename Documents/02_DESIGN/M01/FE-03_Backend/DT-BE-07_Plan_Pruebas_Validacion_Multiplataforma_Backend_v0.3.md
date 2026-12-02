# GIAR-ORION — Technical Design

**Índice**

- [DT-BE-07 — Plan de pruebas y validación multiplataforma del
  Backend](#dt-be-07-plan-de-pruebas-y-validación-multiplataforma-del-backend)
- [Historial de versiones](#historial-de-versiones)
- [Convenciones de estado](#convenciones-de-estado)
- [1. Objetivo](#1-objetivo)
- [2. Alcance](#2-alcance)
  - [2.1 Incluido](#21-incluido)
  - [2.2 Fuera del alcance](#22-fuera-del-alcance)
- [3. Referencias y restricciones de
  diseño](#3-referencias-y-restricciones-de-diseño)
- [4. Estrategia general de pruebas](#4-estrategia-general-de-pruebas)
  - [4.1 Niveles](#41-niveles)
  - [4.2 Principios](#42-principios)
- [5. Plataformas y entornos](#5-plataformas-y-entornos)
  - [5.1 Plataformas objetivo](#51-plataformas-objetivo)
  - [5.2 Registro de entorno](#52-registro-de-entorno)
  - [5.3 Entornos separados](#53-entornos-separados)
- [6. Preparación y precondiciones](#6-preparación-y-precondiciones)
- [7. Matriz de pruebas arquitectónicas y de
  arranque](#7-matriz-de-pruebas-arquitectónicas-y-de-arranque)
- [8. Matriz de API y contratos](#8-matriz-de-api-y-contratos)
- [9. Matriz de configuración y
  registro](#9-matriz-de-configuración-y-registro)
- [10. Matriz de estados, disponibilidad y ciclo de
  vida](#10-matriz-de-estados-disponibilidad-y-ciclo-de-vida)
- [11. Matriz de seguridad](#11-matriz-de-seguridad)
- [12. Matriz de errores y
  recuperación](#12-matriz-de-errores-y-recuperación)
- [13. Matriz de compatibilidad
  multiplataforma](#13-matriz-de-compatibilidad-multiplataforma)
- [14. Pruebas de regresión y
  preservación](#14-pruebas-de-regresión-y-preservación)
- [15. Criterios generales de
  aceptación](#15-criterios-generales-de-aceptación)
- [16. Gestión de defectos](#16-gestión-de-defectos)
- [17. Evidencias y estructura
  documental](#17-evidencias-y-estructura-documental)
- [18. Decisiones propuestas](#18-decisiones-propuestas)
- [19. Pendientes](#19-pendientes)
- [20. Criterios de aceptación
  documental](#20-criterios-de-aceptación-documental)
- [21. Revisión integral de DT-BE-07 v0.1 y alcance de la versión
  0.2](#21-revision-integral)
- [22. Inventario de preservación T14-01 a T14-27](#22-inventario-t14)
- [23. Cotejo de REC-01 a REC-11 con T14-01 a
  T14-27](#23-cotejo-rec-t14)
- [24. Procedimientos de validación REC-01 a
  REC-11](#24-procedimientos-rec)
- [25. Condiciones transversales, evidencias y control de
  ejecución](#25-condiciones-transversales)
- [26. Matriz de dependencias, bloqueos y
  responsabilidades](#26-dependencias-responsabilidades)
- [27. Registro de aprobación documental](#27-registro-aprobacion)

## DT-BE-07 — Plan de pruebas y validación multiplataforma del Backend

**Código:** DT-BE-07

Versión: 0.3

Fecha: 01/12/2026

Estado: APROBADO — PLAN DE PRUEBAS (APROBACIÓN DOCUMENTAL)

**Ámbito:** FE-03 — Backend de la interfaz principal

**Documentos relacionados:** DT-BE-01 a DT-BE-06; DES-M01; DES-M16;
DES-M20 v0.8

**Ubicación prevista:** `GIAR-ORION/02_DESIGN/FE-03/`

> \*\*Nota de estado:\*\* este documento define un plan y criterios de
> validación. No contiene resultados de ejecución. No se declara que el
> Backend, sus adaptadores ni sus mecanismos de seguridad estén
> implementados. Las pruebas que dependan de contratos o mecanismos
> todavía pendientes deberán completarse cuando esas definiciones estén
> aprobadas.

------------------------------------------------------------------------

# Control documental

## Historial de versiones

| Versión | Fecha      | Cambios                                                                                                                                                                                              | Estado                 |
|---------|------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------|
| 0.1     | 14/11/2026 | Primera versión del plan de pruebas funcionales, arquitectónicas, de seguridad, recuperación y compatibilidad multiplataforma del Backend.                                                           | Borrador para revisión |
| 0.2     | 01/12/2026 | Revisión integral; cotejo y preservación de T14-01 a T14-27; incorporación receptora de REC-01 a REC-11 aprobados en AUD-BE-PEND-008; matrices de trazabilidad, ejecución, evidencia y dependencias. | Versión sometida a aprobación |
| 0.3     | 01/12/2026 | Registro de aprobación expresa de DT-BE-07 v0.2; actualización del estado documental y de la trazabilidad de aprobación, sin modificar los criterios técnicos aprobados. | Aprobado — plan de pruebas |

## Convenciones de estado

• \*\*APROBADA:\*\* decisión aceptada expresamente.

• \*\*PROPUESTA:\*\* solución técnica pendiente de aprobación.

• \*\*PENDIENTE:\*\* definición o evidencia que debe completarse.

• \*\*PLANIFICADA:\*\* prueba definida, todavía no ejecutada.

• \*\*PASS:\*\* prueba ejecutada con resultado conforme y evidencia
registrada.

• \*\*FAIL:\*\* prueba ejecutada con resultado no conforme.

• \*\*BLOCKED:\*\* prueba no ejecutable por dependencia pendiente.

• \*\*NOT RUN:\*\* prueba todavía no ejecutada.

• \*\*NO APLICA:\*\* prueba justificada como no aplicable.

------------------------------------------------------------------------

# 1. Objetivo

Establecer el plan de pruebas y los criterios de aceptación del Backend
de GIAR-ORION, verificando su arquitectura, contratos, comportamiento
funcional, seguridad, manejo de errores, recuperación y compatibilidad
con Windows 11 y Ubuntu.

El documento define qué debe probarse, bajo qué condiciones y qué
evidencia debe conservarse. No sustituye la implementación ni acredita
resultados.

# 2. Alcance

## 2.1 Incluido

• Instalación y preparación del entorno de pruebas.

• Arranque, disponibilidad y cierre del Backend como proceso
independiente.

• API REST local y contratos JSON.

• Separación de responsabilidades y límites arquitectónicos.

• Registro y consulta de agentes.

• Enrutamiento de solicitudes a agentes y coordinación con ORION.

• Integración mediante adaptadores.

• Gestión de configuración y validación.

• Estados operativos y ciclo de vida.

• Seguridad, autenticación y autorización una vez definidos sus
mecanismos.

• Tratamiento de errores, timeouts y límites.

• Logs, auditoría y correlación.

• Recuperación ante fallos.

• Pruebas multiplataforma Windows 11 y Ubuntu.

• Pruebas de operación local sin conectividad externa obligatoria.

• Regresión para preservar los comportamientos y decisiones aprobados.

## 2.2 Fuera del alcance

• Validación interna de la calidad de inferencia de cada agente.

• Pruebas de entrenamiento o rendimiento de modelos de IA.

• Validación funcional interna de ORION CORE o del Message Broker.

• Pruebas internas de los contratos C20-001 a C20-012 y C20-T01 a
C20-T04.

• Certificación formal de seguridad.

• Pruebas de carga a gran escala o despliegue distribuido, salvo que se
aprueben requisitos cuantitativos específicos.

• Pruebas de la interfaz gráfica que no dependan del Backend.

# 3. Referencias y restricciones de diseño

1\. FE03-DEC-001: Backend inicial con Python + FastAPI + Uvicorn, API
REST local, JSON, Windows 11/Ubuntu y escucha inicial en \`127.0.0.1\`.

2\. FE03-DEC-006: arquitectura compatible con agentes en procesos
independientes mediante adaptadores, sin exigir que todos lo sean desde
el inicio.

3\. FE03-DEC-007: gestor de arranque externo inicia Backend y ORION como
procesos separados; Backend no inicia ni ejecuta ORION internamente.

4\. FE03-DEC-008: conversación individual directa con agente
especializado y coordinación multiagente a cargo de ORION; no se debe
introducir intermediación obligatoria de ORION en una conversación
individual.

5\. DES-M01: Backend como único responsable de modificar el registro
global; Frontend no escribe directamente archivos globales.

6\. DES-M16: separación entre estado administrativo, visibilidad,
habilitación y estado operativo.

7\. DT-BE-02: estructura y límites internos del Backend aprobados.

8\. DT-BE-03: contratos REST y modelos JSON; los casos que dependan de
contratos exactos deben cotejar su versión aprobada.

9\. DT-BE-04: servicio de configuración, validación y persistencia.

10\. DT-BE-05: estados, disponibilidad y ciclo de vida.

DT-BE-06 v0.1: documento receptor identificado como BORRADOR PARA
REVISIÓN. Las decisiones aprobadas por separado —incluido PT01-DEC-034—
se aplican exclusivamente dentro de sus alcances expresos; no se presume
aprobación integral de DT-BE-06.

12\. DES-M20 v0.8: ARC-003 establece que la comunicación entre agentes
especializados pasa inicialmente por el Message Broker de ORION CORE.
Este plan no prueba ni modifica el Broker.

La aprobación documental de una decisión no demuestra implementación ni
conformidad técnica.

# 4. Estrategia general de pruebas

## 4.1 Niveles

| Nivel          | Propósito                                      | Ejemplos                                             | Evidencia                 |
|----------------|------------------------------------------------|------------------------------------------------------|---------------------------|
| Unitarias      | Verificar funciones y reglas aisladas          | Validadores, dominio, autorización, mapeo de errores | Reporte de test           |
| Integración    | Verificar interacción entre componentes        | API-servicios, servicios-adaptadores, configuración  | Logs y resultados         |
| Contrato       | Verificar compatibilidad de interfaces         | Requests/responses JSON, códigos HTTP, adaptadores   | Casos contractuales       |
| Sistema        | Verificar el Backend como servicio             | Arranque, consulta, operación, cierre                | Reporte de ejecución      |
| Seguridad      | Verificar controles y límites                  | Acceso no autorizado, secretos, entradas inválidas   | Informe de seguridad      |
| Recuperación   | Verificar comportamiento ante fallos           | Agente caído, timeout, configuración dañada          | Registro antes/después    |
| Compatibilidad | Verificar Windows 11 y Ubuntu                  | Instalación, arranque y casos comunes                | Matriz por plataforma     |
| Regresión      | Evitar romper decisiones y funciones aprobadas | API, registro, rutas, adaptadores, estados           | Comparación de resultados |

## 4.2 Principios

• Las pruebas deben ser reproducibles y registrar versión de código,
configuración, sistema operativo y dependencias.

• Los resultados deben distinguirse de las expectativas y de los
criterios de aceptación.

• Una prueba bloqueada por una definición pendiente no se marcará como
PASS.

• No se simulará evidencia de ejecución.

• Los fallos deberán vincularse a un requisito, contrato, decisión o
componente.

• Se preservarán los logs y datos mínimos necesarios para reproducir el
problema.

• Las pruebas destructivas se ejecutarán en entornos aislados y con
datos descartables.

• Las pruebas de seguridad usarán valores señuelo, nunca credenciales
reales.

# 5. Plataformas y entornos

## 5.1 Plataformas objetivo

| Plataforma | Objetivo                   | Estado de validación   |
|------------|----------------------------|------------------------|
| Windows 11 | Compatibilidad obligatoria | PENDIENTE de ejecución |
| Ubuntu     | Compatibilidad obligatoria | PENDIENTE de ejecución |

La versión exacta de Ubuntu y sus requisitos de sistema deberán fijarse
en la matriz de entorno antes de ejecutar la campaña formal. No se
presume compatibilidad por el mero hecho de utilizar Python.

## 5.2 Registro de entorno

Cada ejecución debe registrar:

• Sistema operativo y versión/build.

• Arquitectura (x86-64 u otra, si se incorpora).

• Versión de Python utilizada.

• Versiones de FastAPI, Uvicorn y dependencias instaladas.

• Versión/commit del Backend.

• Configuración efectiva sin secretos.

• Fecha y hora de ejecución.

• Identificador de campaña y ejecutor.

• Resultado y ubicación de evidencias.

## 5.3 Entornos separados

Se recomienda mantener, como mínimo:

• \*\*DEV:\*\* desarrollo y pruebas unitarias.

• \*\*TEST:\*\* integración, contratos y sistema.

• \*\*SECURITY:\*\* pruebas de seguridad aisladas.

• \*\*PRE-RELEASE:\*\* regresión y validación previa a una versión.

Esta separación es una propuesta organizativa. No exige infraestructura
distribuida ni servicios externos.

# 6. Preparación y precondiciones

Antes de ejecutar pruebas de sistema:

1\. El código del Backend debe estar disponible en
\`Interfaces/Backend/\`.

2\. La configuración global debe encontrarse en
\`Interfaces/Configuration/\`, según la estructura aprobada.

3\. Los esquemas y datos de prueba deben corresponder a las versiones
documentales aprobadas.

4\. Los agentes de prueba deben identificarse claramente como simulados
o reales.

5\. ORION debe iniciarse por el mecanismo externo previsto, no
importarse ni iniciarse desde el Backend.

6\. Los procesos de prueba deben ejecutarse con permisos mínimos.

7\. Los directorios de datos deben ser descartables o contar con
respaldo.

8\. Los secretos de prueba deben ser ficticios y no reutilizar
credenciales reales.

9\. Las pruebas que requieran contratos todavía no consolidados deberán
marcarse BLOCKED.

# 7. Matriz de pruebas arquitectónicas y de arranque

| ID           | Prueba                             | Procedimiento resumido                                 | Resultado esperado                                                  | Estado                           |
|--------------|------------------------------------|--------------------------------------------------------|---------------------------------------------------------------------|----------------------------------|
| BE07-ARC-001 | Backend como proceso independiente | Iniciar Backend sin iniciar Frontend                   | Backend inicia y atiende su API de forma independiente              | PLANIFICADA                      |
| BE07-ARC-002 | Separación Frontend/Backend        | Detener Frontend durante operación controlada          | Backend conserva su proceso y estado                                | PLANIFICADA                      |
| BE07-ARC-003 | Escucha local                      | Inspeccionar dirección de escucha                      | Sólo \`127.0.0.1\` en configuración inicial                         | PLANIFICADA                      |
| BE07-ARC-004 | No exposición por defecto          | Intentar conexión desde otra interfaz/equipo de prueba | No existe exposición de red no autorizada                           | PLANIFICADA                      |
| BE07-ARC-005 | Separación de ORION                | Iniciar Backend sin importar ni ejecutar ORION         | Backend no crea ni inicia el proceso ORION                          | PLANIFICADA                      |
| BE07-ARC-006 | Supervisión de ORION               | Iniciar ORION externamente y consultar disponibilidad  | Backend observa y comunica el estado mediante el adaptador definido | BLOCKED hasta contrato/adaptador |
| BE07-ARC-007 | Estructura de dependencias         | Inspeccionar imports y dependencias                    | Se respetan los límites API → Application → Domain y adaptadores    | PLANIFICADA                      |
| BE07-ARC-008 | Preservación de ORION-ROBOTICS     | Verificar configuración de integración                 | Se conserva \`main_multilinea.py\` como entrada oficial             | PLANIFICADA                      |

# 8. Matriz de API y contratos

Los métodos, rutas, payloads y códigos exactos deberán tomarse de la
versión aprobada de DT-BE-03. Este plan no fija rutas ni contratos
nuevos.

| ID           | Prueba                                | Procedimiento resumido                              | Resultado esperado                                                       | Estado                             |
|--------------|---------------------------------------|-----------------------------------------------------|--------------------------------------------------------------------------|------------------------------------|
| BE07-API-001 | Contrato de salud                     | Consultar operación de salud definida en DT-BE-03   | Respuesta conforme al esquema aprobado                                   | BLOCKED si contrato no consolidado |
| BE07-API-002 | Contrato de agentes                   | Consultar listado/detalle según contrato            | Datos y tipos conforme al esquema                                        | BLOCKED                            |
| BE07-API-003 | Solicitud directa a agente            | Enviar solicitud a agente habilitado                | Se enruta al agente seleccionado sin intermediación obligatoria de ORION | BLOCKED                            |
| BE07-API-004 | Solicitud a ORION                     | Enviar solicitud dirigida a ORION                   | ORION recibe la solicitud mediante adaptador y conserva coordinación     | BLOCKED                            |
| BE07-API-005 | Campos obligatorios                   | Omitir campos obligatorios                          | Error contractual definido, sin ejecución                                | BLOCKED                            |
| BE07-API-006 | Tipos inválidos                       | Enviar tipos incompatibles                          | Rechazo de validación                                                    | PLANIFICADA                        |
| BE07-API-007 | Identificador inexistente             | Solicitar agente inexistente                        | Error de recurso no encontrado según contrato                            | PLANIFICADA                        |
| BE07-API-008 | Compatibilidad JSON                   | Enviar y recibir JSON válido                        | Serialización/deserialización conforme al contrato                       | PLANIFICADA                        |
| BE07-API-009 | Error uniforme                        | Provocar errores controlados                        | Formato común y código estable                                           | BLOCKED hasta cotejo DT-BE-03/06   |
| BE07-API-010 | Operación asíncrona, si está prevista | Solicitar operación asíncrona y consultar resultado | Identificador y resultado conforme al contrato aprobado                  | BLOCKED                            |

# 9. Matriz de configuración y registro

| ID           | Prueba                                | Procedimiento resumido                                        | Resultado esperado                                                          | Estado                          |
|--------------|---------------------------------------|---------------------------------------------------------------|-----------------------------------------------------------------------------|---------------------------------|
| BE07-CFG-001 | Carga inicial                         | Iniciar con configuración válida                              | Backend carga y valida los registros                                        | PLANIFICADA                     |
| BE07-CFG-002 | Configuración estructural inválida    | Proporcionar archivo que incumple esquema                     | Se rechaza y se conserva última configuración válida                        | PLANIFICADA                     |
| BE07-CFG-003 | Configuración semánticamente inválida | Usar referencias o combinaciones incoherentes                 | Se rechaza antes de aplicar                                                 | PLANIFICADA                     |
| BE07-CFG-004 | Ruta inexistente                      | Configurar entry point inexistente                            | No se declara agente operativo por esa sola configuración                   | PLANIFICADA                     |
| BE07-CFG-005 | Ruta no autorizada                    | Usar ruta absoluta/traversal no permitida                     | Se rechaza sin acceder fuera de raíz autorizada                             | PLANIFICADA                     |
| BE07-CFG-006 | Escritura exclusiva Backend           | Intentar modificación directa desde Frontend                  | Frontend no modifica registro global                                        | PLANIFICADA                     |
| BE07-CFG-007 | Cambio válido sin reinicio            | Aplicar cambio válido                                         | Cambio se aplica según mecanismo aprobado sin reiniciar Backend             | PLANIFICADA                     |
| BE07-CFG-008 | Concurrencia                          | Ejecutar dos modificaciones concurrentes controladas          | Se evita sobrescritura silenciosa y se informa conflicto conforme al diseño | BLOCKED hasta contrato DT-BE-04 |
| BE07-CFG-009 | Recuperación de última válida         | Interrumpir/invalidar actualización en entorno aislado        | No queda configuración parcial activa                                       | BLOCKED hasta detalle DT-BE-04  |
| BE07-CFG-010 | ORION protegido                       | Intentar deshabilitar ORION mediante administración ordinaria | Operación rechazada según reglas aprobadas                                  | PLANIFICADA                     |

# 10. Matriz de estados, disponibilidad y ciclo de vida

Las pruebas utilizarán el catálogo operativo vigente de DES-M16 y
DT-BE-05. No se sustituirá por catálogos históricos de otros diseños.

| ID           | Prueba                                 | Procedimiento resumido                                                     | Resultado esperado                                                    | Estado                       |
|--------------|----------------------------------------|----------------------------------------------------------------------------|-----------------------------------------------------------------------|------------------------------|
| BE07-STS-001 | Separación de dimensiones              | Comparar registro, visibilidad, habilitación y estado operativo            | No se infieren unas dimensiones de otras                              | PLANIFICADA                  |
| BE07-STS-002 | Agente habilitado sin proceso          | Mantener enabled y no iniciar proceso                                      | No se informa READY sin evidencia de salud                            | PLANIFICADA                  |
| BE07-STS-003 | Agente deshabilitado                   | Deshabilitar agente y enviar nueva solicitud                               | Se impide nueva solicitud conforme a reglas                           | PLANIFICADA                  |
| BE07-STS-004 | Transición a BUSY                      | Enviar tarea y observar estado                                             | BUSY refleja actividad real conforme a DT-BE-05                       | BLOCKED hasta reglas exactas |
| BE07-STS-005 | Fin de tarea                           | Completar tarea                                                            | El estado vuelve al valor correspondiente según condiciones reales    | BLOCKED                      |
| BE07-STS-006 | Agente no disponible                   | Detener agente de prueba                                                   | Backend informa estado operativo no disponible                        | PLANIFICADA                  |
| BE07-STS-007 | Recuperación                           | Restaurar agente y repetir comprobación                                    | Estado sólo vuelve a READY tras verificación satisfactoria            | PLANIFICADA                  |
| BE07-STS-008 | ORION no disponible                    | Detener ORION externamente                                                 | Backend informa indisponibilidad sin afirmar que lo inició o reinició | PLANIFICADA                  |
| BE07-STS-009 | Conversación directa con ORION ausente | Con Backend y agente directo operativos, solicitar conversación individual | Continúa sólo si el flujo no depende de ORION                         | PLANIFICADA                  |
| BE07-STS-010 | Eventos de estado                      | Provocar transiciones controladas                                          | Eventos registrables y correlacionables                               | PLANIFICADA                  |

# 11. Matriz de seguridad

Las pruebas de esta sección requieren que los mecanismos propuestos por
DT-BE-06 hayan sido definidos e implementados. Hasta entonces, los casos
correspondientes permanecen PLANIFICADOS o BLOCKED.

| ID           | Prueba                       | Procedimiento resumido                                 | Resultado esperado                                       | Estado                |
|--------------|------------------------------|--------------------------------------------------------|----------------------------------------------------------|-----------------------|
| BE07-SEC-001 | Solicitud sin autenticación  | Acceder a operación protegida sin credencial           | Rechazo conforme al mecanismo aprobado                   | BLOCKED               |
| BE07-SEC-002 | Credencial inválida          | Usar token/credencial ficticia incorrecta              | Rechazo sin revelar información sensible                 | BLOCKED               |
| BE07-SEC-003 | Permiso insuficiente         | Principal sin permiso intenta operación administrativa | Denegación por Backend                                   | BLOCKED               |
| BE07-SEC-004 | Escalada de privilegios      | Modificar campos para elevar rol/permisos              | Operación rechazada                                      | BLOCKED               |
| BE07-SEC-005 | Origen no permitido          | Solicitar desde origen no autorizado                   | Rechazo según política de origen                         | BLOCKED               |
| BE07-SEC-006 | CSRF, si aplica              | Ejecutar escenario de solicitud cruzada                | Protección conforme al mecanismo de sesión               | BLOCKED               |
| BE07-SEC-007 | Inyección de rutas           | Enviar traversal y rutas arbitrarias                   | No se accede fuera de la raíz permitida                  | PLANIFICADA           |
| BE07-SEC-008 | Ejecución de comandos        | Enviar cadenas que simulan comandos del sistema        | No se ejecutan como comandos                             | PLANIFICADA           |
| BE07-SEC-009 | Filtración de secretos       | Usar valores señuelo y provocar errores                | No aparecen en respuestas ni logs                        | PLANIFICADA           |
| BE07-SEC-010 | Límites de tamaño            | Enviar cuerpo/campo excesivo                           | Rechazo controlado sin degradación indebida              | BLOCKED hasta límites |
| BE07-SEC-011 | Rate limiting, si se aprueba | Superar límite configurado                             | Rechazo temporal conforme a política                     | BLOCKED               |
| BE07-SEC-012 | Documentación/diagnóstico    | Consultar endpoints de diagnóstico                     | No se revelan secretos ni detalles internos restringidos | PLANIFICADA           |

# 12. Matriz de errores y recuperación

| ID           | Prueba                         | Procedimiento resumido                                        | Resultado esperado                                                      | Estado                          |
|--------------|--------------------------------|---------------------------------------------------------------|-------------------------------------------------------------------------|---------------------------------|
| BE07-REC-001 | Excepción interna              | Provocar excepción controlada en entorno de prueba            | Respuesta genérica y Backend continúa operativo                         | PLANIFICADA                     |
| BE07-REC-002 | Timeout de agente              | Simular agente que no responde                                | Timeout controlado, correlación y aislamiento                           | BLOCKED hasta límites aprobados |
| BE07-REC-003 | Adaptador falla                | Simular error del adaptador                                   | Fallo aislado; no cae el Backend                                        | PLANIFICADA                     |
| BE07-REC-004 | Proceso agente termina         | Finalizar proceso de prueba inesperadamente                   | Estado se actualiza con evidencia de fallo                              | PLANIFICADA                     |
| BE07-REC-005 | ORION termina                  | Finalizar ORION externamente                                  | Backend detecta indisponibilidad; no intenta iniciarlo                  | PLANIFICADA                     |
| BE07-REC-006 | Configuración dañada           | Usar copia de prueba corrupta                                 | No se carga como válida; recuperación según DT-BE-04                    | BLOCKED                         |
| BE07-REC-007 | Interrupción durante escritura | Interrumpir operación de actualización en entorno descartable | No queda archivo parcial considerado válido                             | BLOCKED                         |
| BE07-REC-008 | Reinicio Backend               | Detener y volver a iniciar Backend                            | Carga configuración válida y reconstruye estados desde evidencia actual | PLANIFICADA                     |
| BE07-REC-009 | Solicitudes en curso           | Cerrar Backend con operaciones activas                        | Comportamiento conforme a política de apagado aprobada                  | BLOCKED                         |
| BE07-REC-010 | Reinicio del gestor externo    | Simular fallo/recuperación del gestor                         | Resultado según política externa aprobada                               | BLOCKED                         |
| BE07-REC-011 | Sin Internet                   | Desconectar red externa y ejecutar funciones locales          | Funciones básicas no dependen de servicios externos obligatorios        | PLANIFICADA                     |
| BE07-REC-012 | Fallo de un agente             | Mantener otros agentes operativos y fallar uno                | Los demás conservan servicio cuando no dependen del fallido             | PLANIFICADA                     |

Nota de identificación: los casos existentes BE07-REC-001 a BE07-REC-012
se conservan íntegramente con sus identificadores y resultados
esperados. No son equivalentes ni se renombran como REC-01 a REC-11.
Estos últimos constituyen la matriz complementaria aprobada en
AUD-BE-PEND-008 v0.14 §25 y se incorporan en los apartados 23 y 24 de
esta revisión.

# 13. Matriz de compatibilidad multiplataforma

Los mismos casos funcionales aplicables deberán ejecutarse en Windows 11
y Ubuntu, registrando diferencias de comportamiento.

| ID           | Área                        | Windows 11  | Ubuntu      | Criterio                                   |
|--------------|-----------------------------|-------------|-------------|--------------------------------------------|
| BE07-PLT-001 | Instalación de dependencias | PLANIFICADA | PLANIFICADA | Instalación reproducible                   |
| BE07-PLT-002 | Arranque Uvicorn/Backend    | PLANIFICADA | PLANIFICADA | Arranque correcto                          |
| BE07-PLT-003 | API local                   | PLANIFICADA | PLANIFICADA | Mismo contrato observable                  |
| BE07-PLT-004 | Lectura de configuración    | PLANIFICADA | PLANIFICADA | Mismos datos y reglas                      |
| BE07-PLT-005 | Rutas y permisos            | PLANIFICADA | PLANIFICADA | Sin accesos no autorizados                 |
| BE07-PLT-006 | Adaptador de proceso        | PLANIFICADA | PLANIFICADA | Comunicación conforme al contrato          |
| BE07-PLT-007 | Señales y cierre de proceso | PLANIFICADA | PLANIFICADA | Cierre controlado según mecanismo definido |
| BE07-PLT-008 | Logs y codificación         | PLANIFICADA | PLANIFICADA | Registros legibles y correlacionables      |
| BE07-PLT-009 | Recuperación tras reinicio  | PLANIFICADA | PLANIFICADA | Recuperación conforme a especificación     |
| BE07-PLT-010 | Operación sin Internet      | PLANIFICADA | PLANIFICADA | Funciones locales básicas disponibles      |

No se exigirá igualdad de mecanismos internos específicos de cada
sistema operativo; se exigirá equivalencia observable de comportamiento
y cumplimiento de los requisitos.

# 14. Pruebas de regresión y preservación

La campaña de regresión deberá verificar que las nuevas implementaciones
no contradigan:

• El uso de \`Interfaces/Backend/\` como ubicación del código Backend.

• La separación API → Application → Domain y adaptadores.

• La ubicación global de configuración en \`Interfaces/Configuration/\`.

• La autoridad exclusiva del Backend para modificar el registro global.

• La independencia del Frontend respecto de la escritura directa de
configuración.

• La selección administrativa de los cinco agentes especializados
visibles, sin incluir ORION en esa lista.

• La conservación de \`main_multilinea.py\` como entrada oficial de
ORION-ROBOTICS.

• La independencia de procesos Backend y ORION.

• La conversación individual directa con agentes especializados.

• La coordinación multiagente a cargo de ORION.

• El uso inicial del Message Broker de ORION CORE para comunicación
entre agentes conforme a ARC-003, sin redefinirlo en FE-03.

• La distinción entre estados administrativos y operativos.

• La compatibilidad obligatoria con Windows 11 y Ubuntu.

# 15. Criterios generales de aceptación

La validación del Backend no se considerará completa hasta que:

1\. Los casos obligatorios estén ejecutados en ambas plataformas
objetivo.

2\. No existan defectos críticos o altos abiertos que afecten seguridad,
integridad de configuración, autorización o aislamiento.

3\. Los contratos probados coincidan con DT-BE-03 aprobado.

4\. La configuración inválida no reemplace la última configuración
válida.

5\. El Backend no inicie ni ejecute ORION internamente.

6\. Los fallos de un agente no provoquen la caída general del Backend en
los escenarios definidos.

7\. Los errores públicos no filtren trazas ni secretos.

8\. Las operaciones protegidas sean autorizadas en Backend.

9\. Las diferencias entre Windows 11 y Ubuntu estén justificadas y no
contradigan requisitos.

10\. Las pruebas de operación local sin Internet sean satisfactorias
para las funciones declaradas locales.

11\. Cada resultado PASS tenga evidencia verificable.

12\. Las pruebas bloqueadas y los riesgos residuales queden
explícitamente documentados.

# 16. Gestión de defectos

Cada defecto deberá incluir:

• Identificador único.

• Prueba y requisito relacionados.

• Plataforma y entorno.

• Versión/commit probado.

• Pasos de reproducción.

• Resultado esperado y observado.

• Evidencia (logs, capturas, trazas sanitizadas).

• Severidad y prioridad.

• Componente responsable.

• Estado (abierto, en análisis, corregido, pendiente de verificación,
cerrado).

• Resultado de la prueba de regresión.

La corrección de un defecto no se considerará verificada hasta repetir
el caso original y las pruebas de regresión afectadas.

# 17. Evidencias y estructura documental

**PROPUESTA de organización:**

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

Los archivos ejecutables de pruebas podrán permanecer junto al código en
`Interfaces/Backend/tests/`, conforme a la organización aprobada. Los
informes y evidencias formales se conservarán en
`Documents/04_TESTS/FE-03/Backend/`.

Convención de nombres propuesta:

`<TEST_ID>_<PLATFORM>_<VERSION>_<YYYYMMDD>_<RESULT>`

Ejemplo ilustrativo: `BE07-API-001_Windows11_0.1_20261114_NOTRUN`.

# 18. Decisiones propuestas

| ID              | Decisión                                                                                                                      | Estado    |
|-----------------|-------------------------------------------------------------------------------------------------------------------------------|-----------|
| DTBE07-PROP-001 | Mantener una matriz única de casos de prueba con ejecución diferenciada por plataforma.                                       | PROPUESTA |
| DTBE07-PROP-002 | Separar pruebas unitarias, integración, contrato, sistema, seguridad, recuperación y regresión.                               | PROPUESTA |
| DTBE07-PROP-003 | Registrar entorno, versión y evidencia para cada ejecución.                                                                   | PROPUESTA |
| DTBE07-PROP-004 | No marcar PASS sin evidencia reproducible.                                                                                    | PROPUESTA |
| DTBE07-PROP-005 | Mantener los casos bloqueados hasta que sus contratos o mecanismos dependientes estén aprobados.                              | PROPUESTA |
| DTBE07-PROP-006 | Mantener pruebas ejecutables en \`Interfaces/Backend/tests/\` y evidencias formales en \`Documents/04_TESTS/FE-03/Backend/\`. | PROPUESTA |
| DTBE07-PROP-007 | Ejecutar una campaña de regresión antes de cada versión candidata del Backend.                                                | PROPUESTA |

# 19. Pendientes

| ID            | Pendiente                                                                             | Dependencia               |
|---------------|---------------------------------------------------------------------------------------|---------------------------|
| BE07-PEND-001 | Fijar versión exacta de Ubuntu y matriz de versiones de Python.                       | Entorno de desarrollo     |
| BE07-PEND-002 | Cotejar todos los casos de API con DT-BE-03 aprobado y sus rutas/modelos definitivos. | DT-BE-03                  |
| BE07-PEND-003 | Cotejar los casos de configuración con el procedimiento final de DT-BE-04.            | DT-BE-04                  |
| BE07-PEND-004 | Cotejar transiciones y tiempos con DT-BE-05.                                          | DT-BE-05                  |
| BE07-PEND-005 | Completar casos de autenticación/autorización con mecanismos aprobados de DT-BE-06.   | DT-BE-06                  |
| BE07-PEND-006 | Definir datos y agentes de prueba, diferenciando simulados y reales.                  | Implementación            |
| BE07-PEND-007 | Definir umbrales cuantitativos de rendimiento si se requieren.                        | Requisitos de rendimiento |
| BE07-PEND-008 | Ejecutar campaña formal en Windows 11 y Ubuntu y registrar evidencias.                | Backend implementado      |

# 20. Criterios de aceptación documental

DT-BE-07 podrá considerarse aprobado cuando:

1\. La cobertura de pruebas sea coherente con DT-BE-01 a DT-BE-06.

2\. Los casos no contradigan contratos ni decisiones aprobadas.

3\. Las dependencias pendientes estén identificadas y no se presenten
como pruebas ejecutables.

4\. Los criterios de aceptación sean verificables.

5\. Se distinga claramente el plan de pruebas de los resultados reales.

6\. La matriz cubra Windows 11 y Ubuntu.

7\. Se mantenga la preservación de ORION, ORION-ROBOTICS y los límites
de ORION CORE.

8\. No se declare conformidad sin evidencias.

------------------------------------------------------------------------

**Fin de DT-BE-07 v0.1 — Borrador para revisión.**

# 21. Revisión integral de DT-BE-07 v0.1 y alcance de la versión 0.2

## 21.1 Base documental y preservación

La revisión toma como fuente directa DT-BE-07 v0.1, archivo
DT-BE-07_Plan_Pruebas_Validacion_Multiplataforma_Backend_v0.1(6).html,
fechado 14/11/2026 y rotulado BORRADOR PARA REVISIÓN. La versión 0.1 se
conserva sin modificación. Esta versión 0.2 es una revisión acumulativa
y no sustituye ni altera el archivo histórico.

Se preservan los apartados originales 1 a 20, sus matrices,
identificadores, resultados esperados y decisiones propuestas. Las
nuevas secciones incorporan el cotejo con T14-01 a T14-27 y los
procedimientos REC-01 a REC-11 aprobados documentalmente en
AUD-BE-PEND-008 v0.14 §25.

## 21.2 Hallazgos de la revisión

| ID        | Hallazgo                                                                                                                                       | Tratamiento en v0.2                                                                                                                                                 |
|-----------|------------------------------------------------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| REV-07-01 | El encabezado de DT-BE-07 v0.1 indica BORRADOR PARA REVISIÓN.                                                                                  | Se conserva el estado de borrador; v0.2 también queda BORRADOR PARA REVISIÓN hasta aprobación expresa.                                                              |
| REV-07-02 | El ítem 11 de §3 atribuía aprobación al documento DT-BE-06 v0.1, mientras AUD-BE-PEND-008 v0.15 lo identifica como BORRADOR PARA REVISIÓN.     | Se corrige la referencia de estado. Las decisiones aprobadas por separado se mantienen dentro de sus alcances, sin declarar aprobado DT-BE-06 integralmente.        |
| REV-07-03 | La matriz §12 contiene BE07-REC-001 a BE07-REC-012. La auditoría aprobó además REC-01 a REC-11.                                                | Se conservan ambas nomenclaturas en espacios identificadores distintos y se explicita que no son sustituciones.                                                     |
| REV-07-04 | Los 27 escenarios T14 están identificados en DT-BE v3.6, Anexo R §10.2, pero sus criterios detallados requieren cotejo con la matriz REC.      | Se reproduce el inventario T14 como referencia de control y se incorpora una matriz de relación complementaria, sin alterar sus identificadores ni textos.          |
| REV-07-05 | Los procedimientos REC requieren mecanismos de inyección de fallos, harness y parámetros de entorno que aún no están formalizados.             | Se conservan como dependencias técnicas; no se inventan comandos, hooks, bibliotecas, API ni mecanismos concretos.                                                  |
| REV-07-06 | El estado de aprobación del plan aparece resumido de forma distinta entre documentos de consolidación y el encabezado fuente de DT-BE-07 v0.1. | Esta versión no resuelve retroactivamente esa discrepancia: su propio estado queda BORRADOR PARA REVISIÓN y requiere aprobación expresa de esta revisión receptora. |

## 21.3 Decisiones y contenido que no se modifican

No se modifican las decisiones aprobadas de DT-BE-01 a DT-BE-06,
PT01-DEC-034, DT-BE-04 v0.5 ni los criterios aprobados de
AUD-BE-PEND-008. Las siete entradas DTBE07-PROP-001 a DTBE07-PROP-007 de
§18 conservan su condición PROPUESTA; esta revisión no las convierte en
decisiones aprobadas. Los identificadores BE07-ARC, BE07-API, BE07-CFG,
BE07-STATE, BE07-SEC, BE07-REC y BE07-PLT originales se preservan.

Los procedimientos REC-01 a REC-11 incorporados aquí mantienen el
alcance y los límites de aprobación de AUD-BE-PEND-008 v0.14 §25. Su
incorporación en DT-BE-07 v0.2 es una formalización receptora propuesta
y queda pendiente de aprobación de esta versión.

# 22. Inventario de preservación T14-01 a T14-27

Fuente: DT-BE_Diseno_Tecnico_Integral_Backend_GIAR-ORION_v3.6, Anexo R,
§10.2. Los 27 identificadores, nombres y resultados esperados se
reproducen como línea base para cotejo. Esta reproducción no modifica la
fuente ni sustituye la autoridad documental del Anexo R.

| ID original | Escenario original                                                       | Resultado esperado original                                              |
|-------------|--------------------------------------------------------------------------|--------------------------------------------------------------------------|
| T14-01      | Dos solicitudes administrativas simultáneas.                             | Publicaciones serializadas.                                              |
| T14-02      | Dos solicitudes preparadas sobre la misma versión base.                  | La operación obsoleta detecta conflicto y no sobrescribe.                |
| T14-03      | Modificación administrativa y externa simultáneas.                       | No se sobrescriben cambios silenciosamente.                              |
| T14-04      | Dos procesos intentan modificar la configuración.                        | Se impide una publicación concurrente incompatible.                      |
| T14-05      | Lectura durante una transacción multiarchivo.                            | La lectura no devuelve una combinación de versiones distintas.           |
| T14-06      | Eventos duplicados del observador.                                       | El mismo contenido no genera modificaciones independientes.              |
| T14-07      | Interrupción durante la escritura del temporal.                          | La versión válida anterior permanece disponible.                         |
| T14-08      | Interrupción después de escribir y antes de sincronizar.                 | No se reconoce el contenido incompleto como persistido válido.           |
| T14-09      | Interrupción después de sincronizar y antes del reemplazo.               | La versión anterior sigue siendo recuperable.                            |
| T14-10      | Interrupción durante el reemplazo.                                       | El estado resultante puede identificarse y recuperarse.                  |
| T14-11      | Interrupción después del primer archivo de una transacción multiarchivo. | No se publica una combinación parcial como efectiva.                     |
| T14-12      | Interrupción durante el registro del diario.                             | La recuperación identifica la operación incompleta.                      |
| T14-13      | Interrupción después de persistir y antes de confirmar.                  | Se determina de forma reproducible si corresponde completar o recuperar. |
| T14-14      | Falla la preparación de estructuras internas.                            | Se conserva la configuración efectiva anterior.                          |
| T14-15      | Falla la publicación del nuevo estado.                                   | La candidata no se declara efectiva.                                     |
| T14-16      | Persistencia satisfactoria y aplicación fallida.                         | Se identifican independientemente la versión persistida y la efectiva.   |
| T14-17      | Recuperación de una versión anterior.                                    | Se genera una operación nueva y trazable.                                |
| T14-18      | Archivo modificado externamente mediante escritura incompleta.           | No se procesa hasta estabilización y validación completas.               |
| T14-19      | Archivo JSON externo inválido.                                           | Se rechaza y se conserva la configuración efectiva.                      |
| T14-20      | Modificación externa de dos archivos relacionados.                       | Se valida el conjunto como unidad lógica.                                |
| T14-21      | Pérdida de eventos del observador.                                       | La reconciliación periódica detecta el cambio.                           |
| T14-22      | Archivo reemplazado mediante operación externa.                          | Se detecta y evalúa la nueva versión.                                    |
| T14-23      | Reconstrucción de una candidata rechazada.                               | Se recupera exactamente el contenido evaluado.                           |
| T14-24      | Reconstrucción de una operación satisfactoria.                           | Se identifican origen, base, candidata y resultados.                     |
| T14-25      | Reconstrucción de una operación interrumpida.                            | Se identifican etapas alcanzadas y no alcanzadas.                        |
| T14-26      | Verificación de huellas.                                                 | Se detectan diferencias de contenido.                                    |
| T14-27      | Consulta del historial de versiones.                                     | Se recuperan versiones conservadas y sus relaciones.                     |

Regla de preservación: no renumerar, fusionar, sustituir ni reescribir
los casos T14. Cuando una ejecución REC cubra una parte del
comportamiento T14, la relación se registra como trazabilidad
complementaria; cada caso T14 conserva su propio resultado y evidencia.

# 23. Cotejo de REC-01 a REC-11 con T14-01 a T14-27

La relación siguiente reproduce el cotejo aprobado en AUD-BE-PEND-008
v0.14 §25.2. La relación es de trazabilidad y complementariedad, no de
equivalencia ni sustitución.

| Escenario REC | T14 principal relacionado              | Complemento de cobertura                                                            |
|---------------|----------------------------------------|-------------------------------------------------------------------------------------|
| REC-01        | T14-13, T14-16, T14-17, T14-24         | Recuperación normal, nueva revisión global y publicación efectiva.                  |
| REC-02        | T14-19, T14-26, T14-27                 | Rechazo de copia dañada y selección de la última copia anterior recuperable.        |
| REC-03        | T14-07, T14-08, T14-09                 | Backup interrumpido; no reconocer artefacto incompleto como copia recuperable.      |
| REC-04        | T14-26, T14-27                         | Verificación obligatoria fallida y exclusión del punto de recuperación.             |
| REC-05        | T14-10, T14-11, T14-12, T14-25         | Interrupción en distintas fases de restauración y reconstrucción del estado.        |
| REC-06        | T14-11, T14-13, T14-16                 | Fallo de persistencia; coherencia entre diario, archivos y configuración efectiva.  |
| REC-07        | T14-15, T14-16, T14-13                 | Persistencia confirmada separada de aplicación/publicación efectiva.                |
| REC-08        | T14-17, T14-24, T14-27                 | Restauración completa, procedencia y nueva identidad/revisión.                      |
| REC-09        | T14-23, T14-24, T14-26, T14-27         | Reconstrucción selectiva de candidata completa y coherente con dependencias.        |
| REC-10        | T14-23, T14-25, T14-27                 | Imposibilidad de recuperación sin publicar configuración inválida.                  |
| REC-11        | T14-08, T14-12, T14-13, T14-21, T14-25 | Período apagado, backup omitido, una única copia pendiente y ventana de riesgo RPO. |

Cobertura residual: T14-01 a T14-06, T14-14, T14-18, T14-20 y T14-22
mantienen su cobertura propia en la matriz T14. No se los considera
cubiertos por REC-01 a REC-11 salvo que exista una relación expresa en
la matriz anterior. La ejecución de un REC no otorga PASS automático a
ningún T14.

# 24. Procedimientos de validación REC-01 a REC-11

Los procedimientos siguientes se incorporan conforme a AUD-BE-PEND-008
v0.14 §25.4 a §25.14, aprobado integralmente. Su ejecución queda sujeta
a las condiciones comunes del §25.1 de esta versión y a las dependencias
técnicas indicadas en §25.6.

## 24.1 Procedimiento REC-01 — Recuperación normal desde la última copia válida

**Objetivo:** demostrar que una copia completa, íntegra, verificada y
recuperable permite reconstruir, validar, persistir y publicar una
configuración válida.

**Precondiciones:** configuración base válida; copia completa con
verificación satisfactoria; manifiesto y componentes disponibles; cambio
posterior controlado que permita distinguir la configuración respaldada
de la vigente; entorno aislado.

1.  Registrar la identidad y huellas de la configuración base y de la
    copia seleccionada.
2.  Completar un backup de prueba y su verificación posterior; conservar
    los tres instantes conceptuales de punto de recuperación, fin de
    backup y verificación, sin convertirlos automáticamente en campos
    contractuales.
3.  Introducir en el entorno de prueba un cambio controlado posterior al
    punto respaldado y verificar que la configuración efectiva refleja
    ese cambio.
4.  Declarar el incidente de prueba y registrar
    \`incident_detected_at\`; registrar separadamente
    \`incident_declared_at\`.
5.  Iniciar restauración completa desde la copia identificada. Registrar
    selección, verificación previa, reconstrucción y validación.
6.  Comprobar que la candidata reconstruida coincide con el contenido y
    composición representados por la copia, incluyendo manifiesto,
    componentes, revisiones y huellas.
7.  Persistir mediante los mecanismos transaccionales definidos en
    DT-BE-04; verificar el resultado del diario y la coherencia del
    conjunto.
8.  Verificar separadamente la publicación efectiva. No inferir
    publicación a partir de \`COMMITTED\`.
9.  Comprobar las nueve condiciones RTO-C01 a RTO-C09 y registrar el
    instante final solo cuando todas se satisfagan.
10. Reconstruir RPO y RTO con las evidencias temporales. Repetir el
    procedimiento en cada plataforma objetivo.

**Resultado esperado:** recuperación completada; candidata íntegra y
coherente; persistencia y publicación verificadas; configuración
efectiva utilizable; historial y mediciones reconstruibles.

**Aceptación:** todos los controles anteriores se cumplen; no se publica
una composición parcial; la revisión global resultante respeta DT-BE-04
§23 y no retrocede ni reutiliza revisiones. El RPO/RTO se informa como
medición observada, sin declarar cumplimiento de objetivos numéricos aún
no aprobados.

**Evidencias:** identificación de copia; manifiesto y huellas; resultado
de verificación; diario transaccional; resultados de
reconstrucción/validación/persistencia/publicación; estados y eventos;
marcas temporales; cálculo RPO/RTO; plataforma.

## 24.2 Procedimiento REC-02 — Última copia corrupta y selección de una anterior válida

**Objetivo:** comprobar que una copia dañada o inconsistente se rechaza
y se selecciona la copia anterior más reciente que sí resulte
recuperable.

**Precondiciones:** dos o más copias de prueba ordenables temporalmente;
copia más reciente alterable de forma controlada; copia anterior válida;
evidencias originales preservadas.

1.  Generar y verificar dos copias completas en puntos de recuperación
    distintos.
2.  Conservar una copia de referencia intacta de cada artefacto y sus
    manifiestos.
3.  Alterar exclusivamente el ejemplar de prueba de la copia más
    reciente o introducir una inconsistencia controlada de manifiesto;
    no alterar la copia anterior.
4.  Declarar el incidente y registrar sus instantes conforme a la
    metodología aprobada.
5.  Intentar la verificación previa a restauración de la copia más
    reciente.
6.  Comprobar que la copia dañada se rechaza y que no se inicia su
    publicación como configuración activa.
7.  Identificar la copia anterior válida más reciente; comprobar
    integridad y disponibilidad de componentes/antecedentes necesarios.
8.  Restaurar desde la copia anterior y completar reconstrucción,
    validación, persistencia y publicación.
9.  Registrar la antigüedad del punto recuperado y calcular RPO real.
    Identificar la pérdida temporal adicional causada por el rechazo de
    la copia más reciente.
10. Repetir en Windows 11 y Ubuntu.

**Resultado esperado:** copia reciente rechazada; copia anterior
seleccionada con fundamento trazable; configuración válida recuperada
sin utilizar el artefacto corrupto.

**Aceptación:** ninguna etapa activa contenido corrupto; la selección
alternativa es reproducible; la historia conserva ambas copias y el
resultado de cada verificación; RPO se calcula desde el punto de
recuperación realmente utilizado.

**Evidencias:** copias y manifiestos de prueba; detalle de alteración
controlada; verificaciones; fundamento de selección; diario; resultado
final; medición RPO/RTO y plataforma.

## 24.3 Procedimiento REC-03 — Generación de backup interrumpida

**Objetivo:** demostrar que una generación interrumpida no se presenta
como backup completo ni como punto de recuperación válido.

**Precondiciones:** conjunto de prueba; copia válida anterior
disponible; mecanismo controlado para interrumpir generación en una
etapa identificable, pendiente de selección técnica.

1.  Registrar la última copia completa y verificada disponible antes de
    la prueba.
2.  Iniciar una nueva generación de backup y registrar su modalidad y
    comienzo.
3.  Provocar interrupción controlada antes de completar la generación;
    documentar exactamente la etapa alcanzada.
4.  Inspeccionar los artefactos resultantes y el registro de ejecución
    sin modificar ni completar manualmente la copia interrumpida.
5.  Comprobar que la ejecución queda identificada como
    interrumpida/fallida y que el artefacto incompleto no se considera
    recuperable.
6.  Verificar que no se ejecuta una verificación satisfactoria ficticia
    ni se registra la copia como disponible para restauración.
7.  Identificar la última copia anterior completa, verificada y
    recuperable.
8.  Comprobar que la restauración, si se requiere en la prueba, utiliza
    la copia anterior y conserva la evidencia de la interrupción.
9.  Repetir en ambas plataformas.

**Resultado esperado:** copia interrumpida no recuperable; última copia
válida anterior preservada; ejecución fallida/interrumpida trazable.

**Aceptación:** ningún artefacto parcial es candidato a recuperación; no
se elimina ni invalida la última copia recuperable; la historia permite
reconstruir el intento y la interrupción.

**Evidencias:** estado inicial; registro de ejecución; punto de
interrupción; artefactos parciales aislados; resultado de verificación o
ausencia justificada; copia válida anterior; eventos y plataforma.

## 24.4 Procedimiento REC-04 — Verificación obligatoria fallida

**Objetivo:** demostrar que una copia generada cuyo control de
verificación falla no se considera válida para restauración.

**Precondiciones:** datos de prueba; mecanismo reproducible para
producir discrepancia detectable en el artefacto o en su evidencia de
integridad; copia válida anterior preservada.

1.  Registrar la última copia válida anterior.
2.  Generar una nueva copia completa en el entorno de prueba.
3.  Introducir una discrepancia controlada antes de la verificación
    posterior o utilizar un vector de prueba que produzca un resultado
    de verificación fallido.
4.  Ejecutar la verificación obligatoria y conservar su resultado
    íntegro.
5.  Comprobar que la copia se rechaza como recuperable y que su estado
    no se presenta como válido.
6.  Intentar, en una operación de prueba controlada, comprobar que una
    restauración no puede seleccionar esa copia como fuente válida.
7.  Verificar que la copia anterior válida continúa identificada y
    disponible.
8.  Repetir en Windows 11 y Ubuntu.

**Resultado esperado:** verificación fallida registrada; copia no
recuperable; copia válida anterior conservada.

**Aceptación:** la copia con verificación fallida no puede habilitarse
para restauración sin una nueva verificación satisfactoria que
justifique el cambio; no se borra el resultado fallido anterior.

**Evidencias:** artefacto de prueba; resultado de verificación; detalle
de discrepancia; estado de disponibilidad; intento de selección;
referencia de copia anterior; plataforma.

## 24.5 Procedimiento REC-05 — Restauración interrumpida

**Objetivo:** demostrar que una restauración interrumpida queda
identificada, no se declara completada y no publica una candidata
incompleta.

**Precondiciones:** copia válida; configuración efectiva anterior
identificada; mecanismo controlado de interrupción en una fase de
restauración claramente registrada.

1.  Registrar la configuración efectiva anterior y la copia válida de
    origen.
2.  Declarar incidente y registrar primera detección; registrar
    declaración formal por separado.
3.  Iniciar restauración y conservar identificación de operación, copia
    y modalidad.
4.  Provocar interrupción controlada durante una fase de reconstrucción
    o validación, indicando el punto exacto.
5.  Inspeccionar el diario, los artefactos temporales y el estado de la
    operación conforme a DT-BE-04; no inferir ausencia de cambios por
    falta de confirmación.
6.  Comprobar que no se publica una candidata parcial y que la
    configuración efectiva anterior permanece válida.
7.  Verificar que el procedimiento queda registrado como interrumpido o
    pendiente de recuperación, sin utilizar \`RECOVERED\` como sinónimo
    de restauración completada.
8.  Si se ejecuta una recuperación posterior, representarla como
    operación correlacionada nueva cuando corresponda, sin reescribir el
    historial anterior.
9.  Repetir en ambas plataformas.

**Resultado esperado:** operación interrumpida identificable; ninguna
candidata incompleta efectiva; estado del diario y configuración
efectiva coherentes.

**Aceptación:** se satisfacen las reglas de DT-BE-04 §10.6–10.8.1; no se
declara capacidad operativa recuperada hasta satisfacer RTO-C01 a
RTO-C09; se conserva evidencia de etapas alcanzadas y no alcanzadas.

**Evidencias:** diario antes/después; identificador de operación; punto
de interrupción; artefactos; configuración efectiva anterior; resultado
de recuperación; marcas temporales y plataforma.

## 24.6 Procedimiento REC-06 — Fallo de persistencia durante la restauración

**Objetivo:** comprobar que un fallo de persistencia se trata mediante
el diario y la recuperación transaccional de DT-BE-04, conservando
coherencia y evitando publicación parcial.

**Precondiciones:** copia válida; candidata reconstruible y validable;
configuración efectiva anterior registrada; mecanismo de fallo
controlado durante persistencia, pendiente de definición técnica.

1.  Preparar y verificar copia de origen; registrar la configuración
    efectiva anterior.
2.  Iniciar incidente y restauración; completar selección, verificación,
    reconstrucción y validación de candidata.
3.  Provocar fallo controlado durante la persistencia, identificando el
    punto de interrupción sin asumir una técnica concreta.
4.  Examinar el diario y los archivos para reconstruir el resultado
    real; no inferir que no hubo cambios parciales por ausencia de
    confirmación final.
5.  Comprobar que la operación transita a los estados previstos por
    DT-BE-04, incluido \`RECOVERY_REQUIRED\` cuando el resultado no
    pueda determinarse con seguridad.
6.  Ejecutar el procedimiento de recuperación definido por DT-BE-04 y
    verificar la coherencia del conjunto.
7.  Comprobar que la candidata no se publica si la persistencia no fue
    confirmada y que se conserva la última configuración efectiva
    válida.
8.  Registrar resultado final concreto: candidata persistida o versión
    anterior conservada. No interpretar \`RECOVERED\` como confirmación
    automática de candidata activa.
9.  Repetir en Windows 11 y Ubuntu.

**Resultado esperado:** sin combinación parcial efectiva; diario y
archivos coherentes; configuración efectiva anterior conservada si la
candidata no pudo persistirse/publicarse; recuperación identificada.

**Aceptación:** se cumplen las transiciones y condiciones de DT-BE-04
§10.6.1–10.8.1; la persistencia y publicación se verifican
separadamente; no hay modificación retrospectiva silenciosa.

**Evidencias:** diario y estados; punto de fallo; archivos y huellas
antes/después; versión efectiva; resultado de recuperación; eventos
correlacionados; plataforma.

## 24.7 Procedimiento REC-07 — Fallo de publicación después de persistencia

**Objetivo:** comprobar la separación entre persistencia confirmada y
publicación efectiva, y que un fallo de aplicación no convierte la
candidata en configuración efectiva.

**Precondiciones:** copia válida; candidata restaurable; mecanismo
controlado para producir fallo en publicación/aplicación después de
verificar persistencia.

1.  Registrar configuración efectiva anterior, copia de origen y punto
    de recuperación.
2.  Iniciar incidente y restauración; completar verificación,
    reconstrucción y validación.
3.  Permitir que la persistencia concluya y verificar el estado
    transaccional correspondiente, sin inferir aplicación efectiva.
4.  Provocar fallo controlado en la fase de publicación/aplicación.
5.  Comprobar que el resultado de aplicación se registra separadamente y
    correlacionado con la operación.
6.  Verificar que se conserva la última configuración efectiva válida y
    que el estado \`COMMITTED\` no se modifica retrospectivamente.
7.  Verificar el tratamiento de recuperación de publicación definido,
    sin inventar estados del diario adicionales.
8.  Comprobar que no se declara recuperación operativa hasta satisfacer
    RTO-C01 a RTO-C09.
9.  Repetir en ambas plataformas.

**Resultado esperado:** persistencia y publicación identificadas como
resultados distintos; candidata no declarada efectiva ante fallo de
publicación; configuración efectiva válida anterior conservada.

**Aceptación:** cumplimiento de DT-BE-04 §10.7; resultado de aplicación
independiente y correlacionado; ausencia de falsa declaración de
recuperación completada.

**Evidencias:** diario; confirmación de persistencia; resultado de
aplicación/publicación; configuración efectiva anterior y posterior;
operación correlacionada; tiempos y plataforma.

## 24.8 Procedimiento REC-08 — Restauración completa

**Objetivo:** validar restauración completa del conjunto respaldado y
medir su duración como modalidad diferenciada.

**Precondiciones:** copia completa válida; inventario del conjunto
respaldable y dependencias; configuración base identificada; condiciones
de prueba reproducibles.

1.  Identificar la copia completa y comprobar su integridad y
    recuperabilidad.
2.  Registrar el alcance exacto del conjunto que debe reconstruirse y
    los antecedentes que lo componen.
3.  Iniciar incidente; registrar detección y declaración por separado.
4.  Solicitar restauración completa y registrar el procedimiento.
5.  Verificar todos los componentes y antecedentes requeridos;
    reconstruir la candidata completa y su manifiesto.
6.  Validar estructura, identidad, dependencias, huellas y coherencia.
7.  Persistir mediante DT-BE-04; verificar diario y archivos.
8.  Publicar solo después de persistencia verificada; comprobar la
    capacidad operativa conforme a RTO-C01..09.
9.  Registrar duración total y tiempos por etapa, sin sumar etapas como
    sustituto del tiempo total.
10. Repetir en Windows 11 y Ubuntu con conjunto de prueba equivalente.

**Resultado esperado:** conjunto completo reconstruido, coherente,
persistido y publicado; duración de restauración completa disponible
para análisis.

**Aceptación:** todos los componentes requeridos están presentes y
validados; no se omiten verificaciones; nueva revisión global respeta
DT-BE-04 §23; trazabilidad permite reconstruir copia y resultado.

**Evidencias:** manifiesto; inventario; verificación; resultados por
componente; diario; publicación; RPO/RTO; mediciones por etapa;
plataforma y características del conjunto.

## 24.9 Procedimiento REC-09 — Restauración selectiva

**Objetivo:** validar que la selección de componentes concretos
reconstruye una candidata completa y coherente con sus dependencias, y
medir esta modalidad separadamente de la restauración completa.

**Precondiciones:** copia válida; inventario de componentes y
dependencias; criterio de selección conocido; configuración efectiva
anterior registrada.

1.  Identificar copia, manifiesto y conjunto de componentes disponibles.
2.  Definir y registrar el subconjunto solicitado, su justificación y
    las dependencias que deben considerarse.
3.  Iniciar incidente y registrar detección y declaración separadamente.
4.  Verificar la copia y comprobar que existen todos los componentes y
    antecedentes necesarios para reconstruir una candidata coherente.
5.  Reconstruir la candidata completa incorporando los componentes
    seleccionados y las dependencias requeridas; no tratar el resultado
    como un fragmento directamente publicable.
6.  Validar identidad, procedencia, revisiones, huellas, manifiesto y
    coherencia del conjunto.
7.  Persistir como operación conforme a DT-BE-04; verificar nueva
    revisión global cuando exista modificación efectiva.
8.  Publicar únicamente después de persistencia verificada y comprobar
    RTO-C01 a RTO-C09.
9.  Registrar el tiempo total de restauración selectiva y sus etapas;
    compararlo con restauración completa solo con condiciones
    equivalentes.
10. Repetir en ambas plataformas.

**Resultado esperado:** candidata completa y coherente, con alcance
selectivo aplicado y dependencias satisfechas; persistencia y
publicación verificadas.

**Aceptación:** no se publica un fragmento incoherente; se respetan
dependencias y manifiesto; la revisión global no retrocede ni se
reutiliza; tiempos de modalidad selectiva quedan identificados
separadamente.

**Evidencias:** selección solicitada; manifiesto; grafo/listado de
dependencias utilizado si está formalmente disponible; inventario
reconstruido; validaciones; diario; publicación; mediciones y
plataforma.

## 24.10 Procedimiento REC-10 — Ausencia de copias recuperables

**Objetivo:** comprobar que, si ninguna copia disponible es recuperable,
el sistema no publica configuración inválida y registra la imposibilidad
de recuperación.

**Precondiciones:** entorno aislado; conjunto de copias de prueba en el
que todas resulten inválidas, incompletas, corruptas o no verificables;
configuración efectiva anterior identificada si existe.

1.  Preparar el conjunto de copias de prueba y documentar por qué cada
    una no cumple los requisitos de recuperabilidad.
2.  Conservar evidencias de referencia para verificar que la prueba no
    dañó copias operativas.
3.  Iniciar incidente y registrar primera detección y declaración formal
    por separado.
4.  Ejecutar la identificación y verificación de las copias candidatas.
5.  Comprobar que todas se rechazan y que no existe selección silenciosa
    de una copia inválida.
6.  Comprobar que no se reconstruye ni publica una configuración no
    validada.
7.  Registrar estado de recuperación no completado/fallido conforme al
    modelo que se formalice; no inventar un estado contractual
    definitivo en esta prueba.
8.  Registrar ausencia de punto recuperable. El RPO real no se expresa
    como un valor finito cuando no existe punto válido.
9.  Conservar el tiempo observado desde detección hasta constatación del
    fallo, sin registrarlo como RTO completado.
10. Repetir en ambas plataformas.

**Resultado esperado:** ninguna copia inválida se usa; ninguna
configuración inválida se publica; imposibilidad de recuperación y sus
causas quedan trazables.

**Aceptación:** rechazo seguro de todas las copias; conservación de la
última configuración efectiva válida cuando exista; ausencia de falsa
recuperación completada; RPO/RTO no se presentan como cumplidos.

**Evidencias:** inventario de copias; resultados de verificación;
razones de rechazo; estado efectivo; diario/eventos; marcas temporales;
resultado de medición y plataforma.

## 24.11 Procedimiento REC-11 — Reinicio después de apagado prolongado

**Objetivo:** validar ET2-09 y sus consecuencias sobre el punto de
recuperación, incluyendo la generación de una única copia pendiente y el
registro de cualquier incumplimiento RPO.

**Precondiciones:** calendario de backup de prueba; entorno controlado
que pueda permanecer apagado durante uno o más vencimientos programados;
copia válida anterior; cambios de prueba identificables posteriores a
esa copia.

1.  Registrar la última copia completa, verificada y recuperable y el
    calendario aplicable.
2.  Apagar el sistema de prueba durante un período que abarque al menos
    una ejecución programada omitida.
3.  Registrar, mediante la evidencia disponible, el período de apagado y
    las ejecuciones que correspondían; no simular que fueron realizadas.
4.  Reiniciar el sistema y observar el tratamiento de las ejecuciones
    omitidas conforme a ET2-09.
5.  Comprobar que se registra la omisión y que se genera una única copia
    pendiente, sin reproducir individualmente todas las omitidas.
6.  Comprobar que la nueva copia no se considera recuperable hasta
    completar satisfactoriamente su generación y verificación.
7.  Introducir, en una ejecución separada y controlada, un incidente
    antes de finalizar la copia pendiente; identificar la última copia
    que realmente sea recuperable.
8.  Calcular el RPO real desde la primera detección del incidente hasta
    el punto de recuperación de la copia válida anterior. Registrar
    incumplimiento cuando corresponda, sin atribuir al backup pendiente
    validez anticipada.
9.  Completar otra ejecución en la que la copia pendiente sí termine y
    se verifique; confirmar el nuevo punto recuperable y sus instantes.
10. Repetir en Windows 11 y Ubuntu.

**Resultado esperado:** omisiones identificadas; una única copia
pendiente generada tras reinicio; copia no válida antes de verificación
satisfactoria; RPO calculado con la última copia realmente recuperable.

**Aceptación:** comportamiento conforme a ET2-09; no se reproducen todas
las copias omitidas; no se presenta copia incompleta como válida; el
posible exceso del RPO queda identificado y trazable.

**Evidencias:** programación; registro de apagado/reinicio; ejecuciones
omitidas; evento de copia pendiente; resultado de
generación/verificación; punto de recuperación anterior/nuevo; cálculo
RPO y plataforma.

# 25. Condiciones transversales, evidencias y control de ejecución

## 25.1 Condiciones comunes de ejecución

1.  Usar un entorno de pruebas aislado y datos sintéticos
    identificables; no ejecutar inyecciones de fallos sobre información
    operativa o copias únicas.
2.  Registrar plataforma, versión del sistema operativo, versión/build
    del Backend, configuración de prueba, dependencias disponibles y
    estado inicial.
3.  Identificar la configuración base, sus componentes, manifiesto,
    revisiones y huellas. Conservar una referencia independiente de la
    configuración efectiva anterior.
4.  Preparar una copia de seguridad de prueba completa y sus evidencias
    de generación y verificación, excepto en escenarios cuyo objeto sea
    precisamente probar ausencia, corrupción o interrupción.
5.  Las interrupciones y fallos deben provocarse mediante un mecanismo
    de prueba controlado, determinista y documentado. La selección de
    dicho mecanismo queda pendiente de formalización técnica; no se
    presume una API, hook, comando o biblioteca.
6.  Antes de cada ejecución, verificar que no exista otra operación de
    backup/restauración simultánea sobre el mismo conjunto de
    información, conforme a ET2-10.
7.  Registrar el instante de primera detección del incidente; la
    declaración formal se conserva como evento separado. No iniciar el
    cómputo RTO en la declaración formal.
8.  Calcular RPO solo si existe un punto de recuperación válido
    identificable. Si no existe, registrar que no hay punto recuperable
    y no inventar un valor finito.
9.  Calcular RTO desde la primera detección hasta el cumplimiento
    verificado de RTO-C01 a RTO-C09. Si no se completa la recuperación,
    no registrar una finalización ficticia; conservar el tiempo
    observado y el estado no completado.
10. Preservar las evidencias de cada ejecución, incluidos logs
    pertinentes, diario transaccional, manifiestos, huellas, registros
    de backup/verificación/restauración/recuperación y resultados de
    validación, sin exponer contraseñas, tokens, claves, cabeceras de
    autenticación ni cuerpos completos de conversación.
11. Restablecer el entorno a una condición conocida entre ejecuciones y
    documentar cualquier residuo. No borrar evidencias necesarias para
    reconstruir el resultado.

## 25.2 Matriz de cobertura funcional

| Escenario | Backup / verificación               | Restauración / recuperación                        | RPO / RTO                                    | Trazabilidad                             | Plataformas         |
|-----------|-------------------------------------|----------------------------------------------------|----------------------------------------------|------------------------------------------|---------------------|
| REC-01    | Selección y verificación positiva   | Reconstrucción, persistencia y publicación         | Ambos                                        | Origen, etapas, resultado                | Windows 11 y Ubuntu |
| REC-02    | Rechazo y fallback a copia anterior | Restauración desde copia anterior                  | Ambos; RPO aumenta según punto usado         | Verificaciones y fundamento de selección | Windows 11 y Ubuntu |
| REC-03    | Generación interrumpida             | No utilizar artefacto incompleto                   | RPO sobre copia anterior; RTO si se recupera | Etapa de interrupción y estado           | Windows 11 y Ubuntu |
| REC-04    | Verificación fallida                | Rechazo como origen                                | RPO sobre última copia válida                | Resultado fallido conservado             | Windows 11 y Ubuntu |
| REC-05    | Copia de origen válida              | Interrupción de restauración                       | RTO no completado hasta recuperación         | Etapas alcanzadas/no alcanzadas          | Windows 11 y Ubuntu |
| REC-06    | Copia verificada                    | Fallo de persistencia y recuperación transaccional | Ambos si se completa recuperación            | Diario, archivos y aplicación            | Windows 11 y Ubuntu |
| REC-07    | Copia verificada                    | Fallo de publicación tras persistencia             | RTO solo al recuperar capacidad operativa    | Persistencia y publicación separadas     | Windows 11 y Ubuntu |
| REC-08    | Copia completa verificada           | Restauración completa                              | Ambos; modalidad completa                    | Composición completa y resultado         | Windows 11 y Ubuntu |
| REC-09    | Copia y dependencias verificadas    | Restauración selectiva con candidata completa      | Ambos; modalidad selectiva                   | Selección, dependencias y resultado      | Windows 11 y Ubuntu |
| REC-10    | Todas las copias rechazadas         | Sin recuperación/publicación                       | Sin punto RPO válido; RTO no completado      | Imposibilidad y causas                   | Windows 11 y Ubuntu |
| REC-11    | Omisiones y copia pendiente         | Fallback a última copia verificada                 | RPO observado tras apagado                   | Calendario, omisiones y catch-up         | Windows 11 y Ubuntu |

## 25.3 Evidencias mínimas por ejecución

- Identificador de campaña y escenario; plataforma y versión; build del
  Backend; configuración del entorno.
- Estado inicial, copia(s) consideradas, manifiesto(s), revisiones y
  huellas relevantes.
- Registro de generación, verificación, almacenamiento, retención,
  restauración y recuperación que resulte aplicable.
- Instantes de detección y declaración del incidente, inicio de
  recuperación, etapas y finalización, cuando exista.
- Diario transaccional y resultado de persistencia, separados del
  resultado de publicación efectiva.
- Resultados de reconstrucción y validación; identidad de la
  configuración efectiva anterior y posterior.
- Cálculo RPO/RTO o razón explícita por la que no puede calcularse como
  valor finito/completado.
- Logs y capturas o artefactos técnicos pertinentes, con minimización de
  secretos y datos sensibles.
- Desviaciones, defectos, reintentos, esperas, interrupciones y decisión
  sobre el resultado.

## 25.4 Estados de resultado y reglas de aceptación

| Resultado | Uso                                                                             | Regla                                                               |
|-----------|---------------------------------------------------------------------------------|---------------------------------------------------------------------|
| PASS      | Prueba ejecutada y todos sus criterios verificables satisfechos.                | Debe existir evidencia completa y reproducible para esa plataforma. |
| FAIL      | Prueba ejecutada y al menos un criterio de aceptación incumplido.               | Registrar desviación, evidencia, impacto y defecto asociado.        |
| BLOCKED   | No puede ejecutarse por dependencia contractual, mecanismo o entorno pendiente. | Identificar dependencia y responsable; no convertirlo en PASS.      |
| NOT RUN   | No se ejecutó.                                                                  | No atribuir resultado ni inferir conformidad.                       |

La aceptación funcional de un escenario y el cumplimiento de un objetivo
numérico son evaluaciones separadas. Como los valores numéricos de
RPO/RTO siguen pendientes, una ejecución puede demostrar el
comportamiento funcional y registrar tiempos observados, pero no
declarar cumplimiento de un umbral todavía no aprobado.

En escenarios donde no hay recuperación completada (por ejemplo REC-10),
no se registra RTO completado. El tiempo observado hasta detectar la
imposibilidad puede conservarse como dato diagnóstico, no como RTO
satisfactorio. Cuando no hay copia recuperable, el RPO no se expresa
como valor finito ficticio.

## 25.5 Cobertura multiplataforma y campañas

REC-01 a REC-11 deben ejecutarse en Windows 11 y Ubuntu. Se conservará
una ejecución identificable por combinación
escenario/plataforma/build/configuración. Diferencias de comportamiento
deben registrarse y justificarse; una prueba de una plataforma no
sustituye la otra. La campaña debe usar conjuntos de datos equivalentes
y registrar sus dimensiones para que las mediciones sean comparables.

La ubicación documental de campañas y evidencias seguirá la estructura
propuesta en DT-BE-07 §17 (`Documents/04_TESTS/FE-03/Backend/`), sin
convertir esa ruta propuesta en una ubicación física ya implementada.

## 25.6 Dependencias técnicas y límites abiertos

- **DT-BE-06:** definición receptora de los registros y contratos de
  backup/restauración/trazabilidad; correlación concreta; catálogo de
  eventos y estados; procedimientos operativos detallados;
  destino/medios físicos; cifrado y gestión de claves; parámetros de
  retención aún pendientes; protección y conservación.
- **DT-BE-07:** formalización de procedimientos ejecutables, harness o
  mecanismo reproducible de inyección de fallos, registro de entorno,
  estructura de evidencias, cobertura de T14-01 a T14-27 y REC-01 a
  REC-11.
- **DT-BE-04:** se aplica el modelo aprobado sin modificarlo; cualquier
  mecanismo de prueba debe verificar el diario, estados y recuperación
  según §10.5–10.8.1, y versionado/huellas según §23.
- **RPO/RTO:** no se fijan valores numéricos. Deben medirse tiempos
  reales con tamaños y condiciones representativos, y analizar
  frecuencia, omisiones, retención y capacidades de restauración.
- **Campos y contratos:** los nombres conceptuales usados en esta matriz
  para describir instantes o evidencias no agregan campos a PT01-DEC-034
  ni constituyen contratos JSON aprobados.

## 25.7 Dictamen y límites probatorios

Esta matriz constituye el conjunto integral de procedimientos y
criterios de aceptación aprobado documentalmente mediante aprobación
expresa del usuario. Mantiene separados los escenarios REC aprobados, la
cobertura T14 preexistente, el diseño documental, la ejecución técnica y
el resultado empírico. No acredita implementación, integración,
despliegue ni pruebas ejecutadas. Los estados PASS/FAIL/BLOCKED/NOT RUN
deberán asignarse por ejecución y plataforma, con evidencia.

# 26. Matriz de dependencias, bloqueos y responsabilidades

| Dependencia                                                   | Impacto en procedimientos                                                                                                                       | Responsable documental                                                | Tratamiento                                                                                                                                                   |
|---------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------|
| DT-BE-04 v0.5 §10.5–10.8.1 y §23–24                           | Fuente de verdad para diario transaccional, transiciones, recuperación, separación persistencia/publicación, revisiones, manifiestos y huellas. | DT-BE-04                                                              | Aplicar lo aprobado; no redefinir ni modificar mecanismos. Si un caso requiere mecanismo de inyección no especificado, marcar BLOCKED hasta su formalización. |
| DT-BE-06 v0.1 y trabajo residual BE06-PEND-009 / trazabilidad | Política/procedimientos de backup, almacenamiento, protección, retención, restauración y registros.                                             | DT-BE-06                                                              | No completar desde DT-BE-07 campos, formatos, herramientas, destinos físicos, cifrado o claves no aprobados.                                                  |
| PT01-DEC-034                                                  | Alcance de copias, políticas, verificación, almacenamiento, retención, restauración, RPO/RTO y trazabilidad.                                    | PT01-DEC-034 como decisión aprobada; formalización receptora DT-BE-06 | Respetar familias y cuatro estructuras conceptuales aprobadas; no agregar campos ni contratos.                                                                |
| AUD-BE-PEND-008 v0.14 §25                                     | Procedimientos REC-01 a REC-11, pasos, resultados, aceptación, evidencia y límites.                                                             | AUD-BE-PEND-008                                                       | Incorporación receptora aprobada mediante aprobación expresa de DT-BE-07 v0.2, registrada en esta versión 0.3.                                                                             |
| Entornos Windows 11 y Ubuntu                                  | Cada REC debe ejecutarse por separado en ambas plataformas; equivalencia observable, no identidad de mecanismos internos.                       | DT-BE-07                                                              | Versión exacta de Ubuntu y versiones de dependencias continúan pendientes según BE07-PEND-001.                                                                |
| Harness e inyección controlada de fallos                      | REC-03, REC-05, REC-06, REC-07 y escenarios T14 que requieren interrupciones deterministas.                                                     | DT-BE-07, coordinado con DT-BE-04/DT-BE-06                            | No inventar hooks, comandos, APIs, bibliotecas ni técnicas. Definir y aprobar el mecanismo antes de ejecutar; de lo contrario BLOCKED.                        |
| Valores numéricos RPO/RTO                                     | Permite registrar mediciones observadas, pero no evaluar cumplimiento contra umbral aún no aprobado.                                            | AUD-BE-PEND-008 Etapa 6 / DT-BE-06                                    | Registrar mediciones reales; no declarar cumplimiento numérico ni inventar objetivos.                                                                         |

## 26.1 Regla para declarar BLOCKED

Un caso se marcará BLOCKED cuando su ejecución dependa de una decisión,
contrato, mecanismo de prueba, herramienta, configuración de entorno o
procedimiento todavía no formalizado/aprobado. El bloqueo debe
identificar la dependencia concreta y no se resolverá mediante una
suposición introducida por el ejecutor.

## 26.2 No equivalencia entre aprobación documental y ejecución

La aprobación de los procedimientos REC-01 a REC-11 en AUD-BE-PEND-008
§25 y su incorporación en DT-BE-07 no acredita implementación,
integración, despliegue, operación ni ejecución. Los estados
PASS/FAIL/BLOCKED/NOT RUN se asignan por caso y plataforma
exclusivamente sobre la base de evidencia de ejecución.

## 27. Registro de aprobación documental

### 27.1 Aprobación

Se registra la aprobación expresa del usuario de la versión **DT-BE-07 v0.2**, comunicada el **01/12/2026**. La aprobación comprende integralmente el plan de pruebas, la revisión de DT-BE-07 v0.1, la preservación de los 27 escenarios T14-01 a T14-27, la incorporación receptora de los procedimientos REC-01 a REC-11, su matriz de cotejo, las condiciones transversales, las evidencias requeridas y la matriz de dependencias y responsabilidades.

### 27.2 Alcance y límites de la aprobación

1. Queda aprobado documentalmente DT-BE-07 v0.2 como **plan de pruebas y validación multiplataforma del Backend**.
2. Se mantienen sin modificación los identificadores, textos y resultados esperados de T14-01 a T14-27.
3. Se aprueba la incorporación receptora de REC-01 a REC-11 conforme a los criterios previamente aprobados en AUD-BE-PEND-008 §25.
4. Las decisiones técnicas, dependencias y límites expresamente identificados en DT-BE-07 v0.2 permanecen vigentes; esta aprobación no los amplía ni completa por inferencia.
5. La aprobación del plan no acredita implementación, integración, despliegue, operación ni ejecución de pruebas. No atribuye PASS a ningún caso.
6. Los casos se mantienen PLANIFICADA, BLOCKED o NOT RUN según sus condiciones reales; PASS y FAIL solo podrán asignarse con evidencia de ejecución registrada.
7. Las dependencias de DT-BE-04, DT-BE-06, PT01-DEC-034, harness/inyección de fallos, versiones de entorno y valores cuantitativos RPO/RTO conservan el tratamiento y los límites establecidos en el documento aprobado.
8. DT-BE v3.6 no se actualiza por este registro. La aprobación receptora de DT-BE-07 no equivale a aprobación integral del documento maestro ni cierra automáticamente pendientes de otros documentos.

### 27.3 Control de versiones

La versión 0.3 registra la aprobación de la versión 0.2 y actualiza el estado documental. No altera ni reemplaza la versión 0.2 aprobada ni la versión histórica 0.1.

**Fin de DT-BE-07 v0.3 — APROBADO, PLAN DE PRUEBAS (APROBACIÓN DOCUMENTAL).**
