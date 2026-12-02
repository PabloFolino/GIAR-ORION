import { AGENTS } from "../core/agent-model.js";

/**
 * Adaptador temporal de datos locales.
 * FE-03 lo reemplazará por un servicio que consulte al Backend.
 */
export function loadAgents() {
  const statuses = Object.fromEntries(AGENTS.map(agent => [agent.id, {
    state: "UNAVAILABLE",
    label: "Sin conexión",
    detail: "Backend no conectado"
  }]));
  return { agents: [...AGENTS], statuses };
}
