# Revisión controlada de esquemas — GIAR-ORION

## Alcance
Se revisaron los tres esquemas incluidos en `Configuration.zip`. Se conservaron sin cambios los archivos de datos `agents_registry.json` y `agents_display.json`.

## Cambios aplicados

### `Schemas/agent.schema.json`
- `runtime.entry_point` ahora admite `null` o una ruta relativa válida, permitiendo registrar agentes aún no implementados.
- Se agregó una condición: cuando `lifecycle_state` es `ACTIVE`, `runtime.entry_point` debe ser una ruta relativa válida y no puede ser `null`.
- Se conservaron las reglas existentes de estado y `enabled`.

### `Schemas/agents_display.schema.json`
- Se unificaron los patrones de `schema_version` y `display_version` con el formato estricto `MAJOR.MINOR.PATCH`, igual al utilizado por los otros esquemas.

### `Schemas/agents_registry.schema.json`
- Sin cambios. La estructura ya referenciaba correctamente `agent.schema.json` y exigía exactamente un registro ORION de tipo `coordinator`.

## Pruebas ejecutadas

- `agents_display.json` contra `agents_display.schema.json`: **PASS**.
- `agents_registry.json` contra `agents_registry.schema.json` y la referencia local a `agent.schema.json`: **PASS**.
- Los seis agentes individualmente contra `agent.schema.json`: **PASS**.
- Caso negativo: agente `ACTIVE` con `entry_point: null`: **rechazado correctamente**.
- Caso positivo: agente `ACTIVE` con `entry_point: "Core/main.py"`: **PASS estructural**.
- Caso negativo: versión `1.0.`: **rechazada correctamente**.
- Integridad de los dos JSON de datos respecto del ZIP original: **PASS, bytes idénticos**.

## Validaciones que siguen correspondiendo al Backend
Los esquemas no sustituyen las validaciones semánticas y físicas. El Backend deberá comprobar, entre otras:
- unicidad global de `agent_id`;
- unicidad de `display_order` y `agent_id` en `visible_agents`;
- correspondencia entre los cinco IDs visibles y los agentes del registro;
- existencia física y compatibilidad del `entry_point` para agentes `ACTIVE`;
- normalización y confinamiento de rutas dentro de la raíz autorizada;
- regla especial de ORION como punto de entrada permanente, independientemente de la semántica ordinaria de `enabled`.

La última regla queda **pendiente de formalización funcional**. No se modificó el registro para resolverla por inferencia.

## Estado
Revisión estructural aplicada a dos esquemas. El tercer esquema fue inspeccionado y se conserva intacto por no requerir cambios para resolver los errores detectados. No se afirma que el Backend ni la ejecución de agentes estén implementados o probados.
