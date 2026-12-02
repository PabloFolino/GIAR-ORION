import { byId, createElement } from "../utils/dom.js";

export function createChatPanel({ state, conversationService, onSelectMode }) {
  const messagesElement = byId("messages");
  const form = byId("message-form");
  const input = byId("message-input");

  function renderMessages() {
    const conversation = conversationService.getActive();
    if (!conversation) return;
    messagesElement.replaceChildren();

    for (const message of conversation.messages) {
      const node = createElement("div",
        `message ${message.role === "user" ? "user-message" : "assistant-message"}`);
      const content = createElement("div", "message-content");
      const meta = createElement("div", "message-meta");
      const author = createElement("b");
      const time = createElement("time");
      time.textContent = message.timestamp;

      if (message.role === "user") {
        author.textContent = "●  Tú";
        meta.append(author, time);
        content.append(meta, document.createTextNode(message.text));
      } else {
        const agent = state.agents.find(item => item.id === message.agentId) ?? state.agents[0];
        author.textContent = agent.name;
        meta.append(author, time);
        const avatar = createElement("div", "message-avatar");
        avatar.textContent = agent.glyph;
        avatar.style.borderColor = agent.color;
        content.append(meta);
        for (const line of message.text.split("\n")) {
          if (!line) {
            content.append(document.createElement("br"));
          } else {
            const paragraph = createElement("p");
            paragraph.textContent = line;
            content.append(paragraph);
          }
        }
        node.append(avatar);
      }
      node.append(content);
      messagesElement.append(node);
    }
    messagesElement.scrollTop = messagesElement.scrollHeight;
  }

  function bind() {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const text = input.value.trim();
      if (!text) return;

      // Snapshot: la respuesta diferida queda asociada al agente y conversación originales.
      const submittedAgentId = state.activeAgentId;
      const submittedConversationId = state.activeConversationId;

      conversationService.addUserMessage(submittedConversationId, text);
      input.value = "";

      window.setTimeout(() => {
        conversationService.addDemoReply(submittedConversationId, submittedAgentId);
      }, 450);
    });

    document.querySelectorAll(".quick-action[data-prompt]").forEach(button => {
      button.addEventListener("click", () => {
        input.value = button.dataset.prompt;
        input.focus();
      });
    });

    byId("mode-select").addEventListener("change", event => {
      onSelectMode(event.target.value.replace("Modo ", ""));
    });

    byId("voice-button").addEventListener("click", () => {
      alert("Control de voz de demostración. La captura y reproducción de audio se integrarán posteriormente.");
    });

    byId("more-actions").addEventListener("click", () => {
      const conversationId = state.activeConversationId;
      const agentId = state.activeAgentId;
      conversationService.addMessage(conversationId, {
        id: `MSG-ACTION-${Date.now()}`,
        role: "assistant",
        agentId,
        text: "Acciones adicionales: adjuntos, historial, exportación y configuración se incorporarán progresivamente.",
        timestamp: new Date().toLocaleTimeString("es-AR", {hour:"2-digit", minute:"2-digit"})
      });
    });
  }

  function updateAgentPlaceholder(agent) {
    input.placeholder = `Escribí un mensaje para ${agent.name}...`;
  }

  return { renderMessages, bind, updateAgentPlaceholder };
}
