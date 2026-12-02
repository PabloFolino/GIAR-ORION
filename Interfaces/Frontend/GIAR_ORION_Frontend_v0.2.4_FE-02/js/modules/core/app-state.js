import { createInitialConversation } from "./conversation-model.js";

/**
 * Estado de interfaz en memoria. No es persistencia ni estado operativo del Backend.
 */
export function createAppState() {
  const initialConversation = createInitialConversation();
  return {
    agents: [],
    agentStatuses: {},
    activeAgentId: "ORION",
    conversations: [initialConversation],
    activeConversationId: initialConversation.id,
    modeLabel: "Coordinador"
  };
}
