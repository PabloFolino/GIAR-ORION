# FE-01 — Estabilización del Frontend

**Base:** `GIAR_ORION_Frontend_Responsive_v0.2.zip`  
**Revisión:** corrección controlada FE-01  
**Alcance:** `app.js`, `styles.css`, `index.html` y documentación.

## 1. FE-001 — Identidad inmutable de mensajes anteriores

**Problema:** al seleccionar otro agente se modificaba el nombre de autor de todos los mensajes del asistente.

**Corrección:** cada mensaje de asistente almacena `agentId`. El renderizado obtiene nombre, avatar e identidad a partir de ese dato histórico; `selectAgent()` solo actualiza la identidad seleccionada para mensajes nuevos.

**Criterio de aceptación:** enviar un mensaje con ORION, seleccionar ORION-ROBOTICS y comprobar que el mensaje anterior continúa atribuido a ORION.

## 2. FE-002 — Atribución de respuestas demoradas

**Problema:** el callback del temporizador consultaba el agente seleccionado al momento de responder, no al momento de enviar.

**Corrección:** al enviar se capturan `submittedAgent` y `submittedConversationId`. La respuesta diferida utiliza esas referencias capturadas.

**Criterio de aceptación:** enviar con ORION, cambiar inmediatamente a ORION-ROBOTICS y comprobar que la respuesta diferida se atribuye a ORION.

## 3. FE-003 — Separación de conversaciones

**Problema:** todas las conversaciones compartían el mismo contenedor de mensajes y crear una nueva borraba el contenido anterior.

**Corrección:** cada conversación mantiene `id`, `title`, `updatedAt` y su propio arreglo `messages`. La lista lateral permite cambiar entre conversaciones. Una respuesta diferida se agrega a la conversación donde se originó, incluso si se está visualizando otra.

**Criterio de aceptación:** crear dos conversaciones, intercambiar entre ellas y comprobar que cada una conserva sus mensajes. Enviar un mensaje y cambiar de conversación antes de la respuesta diferida; la respuesta debe aparecer en la conversación de origen.

**Límite:** el almacenamiento es en memoria; una recarga de página reinicia las conversaciones. La persistencia no forma parte de FE-01.

## 4. FE-004 — Cascada responsive del panel izquierdo

**Problema:** una regla anterior para `max-width:760px` ocultaba `.left-panel`; las reglas posteriores de `max-width:850px` no restablecían explícitamente su propiedad `display`.

**Corrección:** se agrega `display:flex` en el bloque `max-width:850px`, posterior a la regla que lo ocultaba. Se conserva el comportamiento compacto horizontal en móvil.

**Criterio de aceptación:** probar anchos de escritorio, 850 px, 760 px y 600 px. En el rango compacto debe mantenerse visible el selector horizontal de agentes.

## 5. FE-005 — Indicadores de estado no representativos

**Problema:** los indicadores verdes y el texto «Disponible» presentaban como reales estados que eran estáticos y no provenían de un Backend.

**Corrección:** se declara explícitamente el estado local de demostración `UNAVAILABLE`, con etiquetas «Sin conexión» y «Backend no conectado». La selección del agente actualiza la ficha contextual, el avatar y la información de sesión. El resumen indica seis agentes registrados y cero conectados; no se afirma que estén activos.

**Criterio de aceptación:** seleccionar cada agente y verificar que la identidad del panel contextual cambia, mientras el estado deja claro que no existe conexión con Backend.

**Límite:** los estados continúan siendo una representación local explícita de ausencia de Backend; no son un mecanismo de monitoreo real. El estado operativo real corresponde a FE-03.

## 6. Verificaciones técnicas ejecutadas

- `node --check js/app.js`: **PASS** (sintaxis JavaScript).
- Verificación de presencia de los nuevos selectores HTML utilizados por el script: **PASS**.
- Verificación de orden de la regla responsive correctiva respecto de los breakpoints anteriores: **PASS**.
- Revisión de los flujos de atribución y separación en el código: **PASS por inspección estática**.

No se ejecutó una prueba automatizada en navegador ni una prueba de integración con Backend. Los criterios de aceptación indicados requieren validación visual/manual en los navegadores objetivo.

## 7. Resultado

Los cinco problemas FE-001 a FE-005 tienen corrección incorporada en el prototipo. Esto no significa que FE-02, FE-03 o la integración de ORION-ROBOTICS estén implementados.
