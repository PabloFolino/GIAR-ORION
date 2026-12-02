# Avatares de GIAR-ORION

Las imágenes de los agentes se configuran en `avatar_config.json`.

1. Copiar cada foto dentro de `assets/avatars/` (por ejemplo `orion.png`).
2. En `avatar_config.json`, completar el campo `image` del agente con la ruta relativa, por ejemplo `assets/avatars/orion.png`.
3. Se admiten formatos habituales de navegador: PNG, JPG, JPEG y WebP.
4. Si `image` es `null` o la imagen no se encuentra, se muestra el identificador gráfico de respaldo.

Las imágenes se usan en la lista izquierda, los mensajes, el panel derecho y los avatares pequeños del sistema.
