import { byId } from "../utils/dom.js";

export function createAgentPanel({ state, onSelectAgent }) {
  const list = byId("agent-list");
  const mini = byId("mini-agents");

  function render() {
    list.innerHTML = state.agents.map(agent => {
      const status = state.agentStatuses[agent.id];
      return `<button class="agent-card ${agent.id === state.activeAgentId ? "selected" : ""}"
          data-agent="${agent.id}" aria-pressed="${agent.id === state.activeAgentId}">
        <span class="agent-avatar" style="--accent:${agent.color}">${agent.initials}</span>
        <span class="agent-glyph">${agent.glyph}</span>
        <span class="agent-copy"><b>${agent.name}</b><small>${agent.role}</small></span>
        <i class="dot status-dot state-unavailable" title="${status.label}" aria-label="${status.label}"></i>
      </button>`;
    }).join("");

    mini.innerHTML = state.agents.map(agent =>
      `<span class="mini-avatar" style="--accent:${agent.color}" title="${agent.name}: ${state.agentStatuses[agent.id].label}">${agent.initials}</span>`
    ).join("");
  }

  function bind() {
    list.addEventListener("click", event => {
      const button = event.target.closest("[data-agent]");
      if (button) onSelectAgent(button.dataset.agent);
    });
  }

  return { render, bind };
}
