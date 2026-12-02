# GIAR-ORION — Frontend v0.2.1 / FE-02

## Esta versión corrige la ejecución directa
El punto de entrada `js/app.js` es un bundle JavaScript clásico, sin `import`/`export`, por lo que la interfaz vuelve a funcionar al abrir `index.html` directamente con `file://` (doble clic). Se conservan los módulos fuente de FE-02 en `js/modules/` como estructura modular de referencia y evolución.

## Estructura principal
- `index.html`: interfaz.
- `css/styles.css`: estilos responsive y ajustes de nitidez.
- `js/app.js`: bundle runtime compatible con `file://`.
- `js/modules/`: fuentes modulares de FE-02 (core, services, components y utils).
- `avatar_config.json`: configuración de las fotos de los seis agentes.
- `assets/giar-orion-logo.svg`: logo vectorial.
- `assets/icons/`: iconos SVG individuales.
- `assets/avatars/`: ubicación de las fotos de los agentes.

## Avatares
Editar `avatar_config.json` y completar `image` con una ruta relativa, por ejemplo:
`"image": "assets/avatars/orion.png"`.

Copiar la foto correspondiente dentro de `assets/avatars/`. Se admiten PNG, JPG, JPEG y WebP. Si `image` es `null`, se muestra un identificador de respaldo.

La lectura de `avatar_config.json` se realiza mediante XMLHttpRequest. En los navegadores que bloquean la lectura de JSON local bajo `file://`, la interfaz conserva sus avatares de respaldo. Para que los cambios del JSON se apliquen de forma consistente, ejecutar un servidor HTTP local (sin Internet):
`python -m http.server 8000`
y abrir `http://localhost:8000`.

## Alcance funcional
- Conserva FE-01: selección de agentes, separación de conversaciones y atribución correcta de respuestas demoradas.
- Conversaciones solo en memoria; no hay persistencia.
- Los estados son explícitamente de demostración: Backend no conectado.
- No se modifica ORION-ROBOTICS ni `main_multilinea.py`.


## FE-02.2 — recursos visuales aportados
- `assets/giar-orion-logo.png`: logo preferido aportado por el usuario, ampliado con remuestreo de alta calidad y enfoque moderado.
- `assets/avatars/`: seis retratos recortados del strip de referencia, sin recreación generativa.
- `assets/avatars/orion_hero.png`: retrato grande de ORION recortado de la imagen de referencia.
- `avatar_config.json`: rutas individuales `image` y, para ORION, `hero_image`.


## FE-02.3 — comportamiento del panel derecho
El retrato principal del panel derecho representa siempre a ORION (coordinador de la plataforma). El agente elegido se muestra en el encabezado de conversación y en "Información de la Sesión". Las iniciales de respaldo solo aparecen si una fotografía no está configurada o no se puede cargar.


## Corrección FE-02.4 — carga de avatares en Edge
La captura de prueba mostraba que se abría `index.html` con `file://`. Edge bloquea la lectura de JSON local por XMLHttpRequest. Ahora `js/app.js` incorpora una copia de respaldo de `avatar_config.json` para ese escenario, por lo que las fotos se cargan sin servidor. Para que los cambios de JSON se lean externamente, usar `INICIAR_GIAR_ORION.bat`, que inicia un servidor local sin Internet.


## FE-02.5 — avatar principal dinámico
El avatar grande de la esquina superior derecha ahora sigue al agente seleccionado en el panel izquierdo. Se usa `hero_image` si existe y, de lo contrario, `image` del mismo agente. El nombre y el rol del panel también se actualizan.
