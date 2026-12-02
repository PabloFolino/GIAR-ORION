/**
 * Punto de composición del Frontend.
 * Ensambla modelos, servicios y componentes; no contiene lógica de presentación detallada.
 */
import { createAppState } from "./core/app-state.js";
import { findAgent } from "./core/agent-model.js";
import { loadAgents } from "./services/demo-agent-service.js";
import { createConversationService } from "./services/conversation-service.js";
import { createAgentPanel } from "./components/agent-panel.js";
import { createConversationPanel } from "./components/conversation-panel.js";
import { createChatPanel } from "./components/chat-panel.js";
import { createRightPanel } from "./components/right-panel.js";

const state = createAppState();
const loaded = loadAgents();
state.agents = loaded.agents;
state.agentStatuses = loaded.statuses;

let agentPanel;
let conversationPanel;
let chatPanel;
let rightPanel;

function renderConversationViews() {
  conversationPanel.render();
  chatPanel.renderMessages();
}

const conversationService = createConversationService(state, () => {
  renderConversationViews();
});

function selectAgent(agentId) {
  if (!state.agents.some(agent => agent.id === agentId)) return;
  state.activeAgentId = agentId;
  agentPanel.render();
  rightPanel.render();
  chatPanel.updateAgentPlaceholder(findAgent(agentId));
}

function selectConversation(conversationId) {
  conversationService.select(conversationId);
}

function createConversation() {
  conversationService.createNew(state.activeAgentId);
}

function selectMode(modeLabel) {
  state.modeLabel = modeLabel;
  rightPanel.render();
}

agentPanel = createAgentPanel({ state, onSelectAgent: selectAgent });
conversationPanel = createConversationPanel({
  state,
  onSelectConversation: selectConversation,
  onCreateConversation: createConversation
});
chatPanel = createChatPanel({ state, conversationService, onSelectMode: selectMode });
rightPanel = createRightPanel({ state });

agentPanel.bind();
conversationPanel.bind();
chatPanel.bind();

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    if (button.dataset.section !== "Conversación") {
      conversationService.addMessage(state.activeConversationId, {
        id: `MSG-NAV-${Date.now()}`,
        role: "assistant",
        agentId: state.activeAgentId,
        text: `La sección «${button.dataset.section}» está representada en la navegación. Su módulo funcional se desarrollará en una etapa posterior.`,
        timestamp: new Date().toLocaleTimeString("es-AR", {hour:"2-digit", minute:"2-digit"})
      });
    }
  });
});

agentPanel.render();
conversationPanel.render();
rightPanel.render();
chatPanel.renderMessages();
