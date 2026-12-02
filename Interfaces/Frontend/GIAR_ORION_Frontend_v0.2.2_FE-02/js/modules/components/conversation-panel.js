import { byId } from "../utils/dom.js";

export function createConversationPanel({ state, onSelectConversation, onCreateConversation }) {
  const list = byId("conversation-list");

  function render() {
    list.innerHTML = state.conversations.map(conversation =>
      `<button class="conversation-item ${conversation.id === state.activeConversationId ? "active" : ""}"
          data-conversation="${conversation.id}">
        ${escapeText(conversation.title)}<small>${escapeText(conversation.updatedAt)}</small>
      </button>`
    ).join("");
  }

  function bind() {
    list.addEventListener("click", event => {
      const button = event.target.closest("[data-conversation]");
      if (button) onSelectConversation(button.dataset.conversation);
    });
    byId("new-chat").addEventListener("click", onCreateConversation);
  }

  return { render, bind };
}

function escapeText(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[character]);
}
