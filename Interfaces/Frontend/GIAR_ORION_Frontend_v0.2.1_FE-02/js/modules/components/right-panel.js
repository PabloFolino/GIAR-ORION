import { byId } from "../utils/dom.js";

export function createRightPanel({ state }) {
  function render() {
    const agent = state.agents.find(item => item.id === state.activeAgentId) ?? state.agents[0];
    const status = state.agentStatuses[agent.id];

    byId("chat-agent-name").textContent = agent.name;
    byId("chat-agent-role").textContent = agent.role;
    const mark = document.querySelector(".active-agent-mark");
    mark.textContent = agent.glyph;
    mark.style.borderColor = agent.color;

    document.querySelector(".availability-label").textContent = status.label;
    document.querySelector(".availability").classList.toggle("is-unavailable", status.state === "UNAVAILABLE");

    byId("avatar-agent-name").textContent = agent.name;
    byId("avatar-agent-role").textContent = agent.role;
    const avatar = document.querySelector(".avatar-symbol");
    avatar.textContent = agent.glyph;
    avatar.style.color = agent.color;

    byId("selected-agent-state").textContent = status.detail;
    byId("system-agent-state").textContent = "Backend no conectado";
    byId("system-agent-count").textContent = `${state.agents.length} registrados · 0 conectados`;
    byId("session-agent-name").textContent = agent.name;
    byId("mode-label").textContent = state.modeLabel;
    byId("message-input").placeholder = `Escribí un mensaje para ${agent.name}...`;
  }

  return { render };
}
