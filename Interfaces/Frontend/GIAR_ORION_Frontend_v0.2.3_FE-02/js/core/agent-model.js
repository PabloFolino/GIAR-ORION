/**
 * Modelo de dominio de agentes.
 * Los datos son locales de demostración hasta integrar el Backend (FE-03).
 */
export const AGENTS = Object.freeze([
  { id:"ORION", name:"ORION", role:"Coordinador Central", glyph:"△", initials:"OR", color:"#00cfff" },
  { id:"ORION-ROBOTICS", name:"ORION-ROBOTICS", role:"Robótica y Aprendizaje RL", glyph:"♟", initials:"RB", color:"#ff9d24" },
  { id:"ORION-SOFTWARE", name:"ORION-SOFTWARE", role:"Ingeniería de Software", glyph:"</>", initials:"SW", color:"#00dca5" },
  { id:"ORION-SECURITY", name:"ORION-SECURITY", role:"Seguridad Informática", glyph:"⬡", initials:"SE", color:"#ff526d" },
  { id:"ORION-LANGUAGES", name:"ORION-LANGUAGES", role:"Idiomas y Traducción", glyph:"文", initials:"LA", color:"#d27bff" },
  { id:"ORION-MARKETING", name:"ORION-MARKETING", role:"Mercado y Compras", glyph:"▥", initials:"MK", color:"#f4d52d" }
]);

export function findAgent(agentId) {
  return AGENTS.find(agent => agent.id === agentId) ?? AGENTS[0];
}
