/** Utilidades pequeñas compartidas por los componentes visuales. */
export function byId(id) {
  const element = document.getElementById(id);
  if (!element) throw new Error(`No se encontró el elemento requerido #${id}`);
  return element;
}

export function createElement(tag, className = "") {
  const element = document.createElement(tag);
  if (className) element.className = className;
  return element;
}
