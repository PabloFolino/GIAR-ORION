import { createConversation, createMessage } from "../core/conversation-model.js";

/**
 * Casos de uso de conversaciones. Mantiene el aislamiento de mensajes por conversación.
 * Almacenamiento exclusivamente en memoria durante FE-02.
 */
export function createConversationService(state, onChange = () => {}) {
  function getActive() {
    return state.conversations.find(item => item.id === state.activeConversationId) ?? null;
  }

  function select(conversationId) {
    if (!state.conversations.some(item => item.id === conversationId)) return false;
    state.activeConversationId = conversationId;
    onChange("conversation-selected");
    return true;
  }

  function createNew(agentId) {
    const welcome = createMessage({
      role: "assistant",
      agentId,
      text: "Nueva conversación iniciada. ¿En qué puedo ayudarte?"
    });
    const conversation = createConversation({ messages: [welcome] });
    state.conversations.unshift(conversation);
    state.activeConversationId = conversation.id;
    onChange("conversation-created");
    return conversation;
  }

  function addMessage(conversationId, message) {
    const conversation = state.conversations.find(item => item.id === conversationId);
    if (!conversation) return false;
    conversation.messages.push(message);
    conversation.updatedAt = message.timestamp;
    onChange("message-added");
    return true;
  }

  function addUserMessage(conversationId, text) {
    return addMessage(conversationId, createMessage({ role: "user", text }));
  }

  function addDemoReply(conversationId, agentId) {
    const agent = state.agents.find(item => item.id === agentId);
    if (!agent) return false;
    return addMessage(conversationId, createMessage({
      role: "assistant",
      agentId,
      text: `He recibido tu mensaje. Soy ${agent.name} y estoy respondiendo en modo de prototipo.`
    }));
  }

  return { getActive, select, createNew, addMessage, addUserMessage, addDemoReply };
}
