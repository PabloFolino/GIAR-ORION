# GIAR-ORION — Prototipo Frontend v0.2 / FE-01

Prototipo navegable de la interfaz multiagente. Esta revisión aplica correcciones de estabilización FE-01 sin cambiar la distribución visual general ni incorporar todavía un Backend.

## Ejecutar
1. Descomprimir la carpeta.
2. Abrir `index.html` en un navegador moderno, o abrir la carpeta en Visual Studio Code.
3. Para desarrollo, se puede utilizar Live Server de VS Code.

## Archivos
- `index.html`: estructura de la interfaz.
- `css/styles.css`: estilos y adaptación responsive.
- `js/app.js`: interacciones locales de demostración.
- `FE-01_CAMBIOS_Y_PRUEBAS.md`: detalle de correcciones y pruebas de aceptación.

## Correcciones FE-01
- La identidad del agente queda asociada a cada mensaje al momento de crearlo; cambiar el agente seleccionado no reescribe mensajes anteriores.
- La respuesta simulada conserva el agente y la conversación capturados al enviar el mensaje, aunque el usuario cambie de agente o de conversación antes de que llegue la respuesta.
- Cada conversación mantiene su propio conjunto de mensajes y puede recuperarse desde la lista lateral. Las conversaciones viven en memoria de la página y todavía no persisten al recargar.
- Se corrige la cascada responsive para que el panel de agentes vuelva a mostrarse como selector horizontal en ventanas estrechas y móviles.
- Los indicadores ya no declaran agentes disponibles ni conectados. El prototipo informa explícitamente que el Backend no está conectado y muestra estados de demostración no operativos.

## Límites
Esta versión sigue siendo únicamente frontend. No incluye API, persistencia en disco, conexión a Ollama ni integración con `main_multilinea.py`. Los estados operativos reales deberán proceder del Backend cuando se implemente FE-03. La respuesta de demostración no es una inferencia real.
