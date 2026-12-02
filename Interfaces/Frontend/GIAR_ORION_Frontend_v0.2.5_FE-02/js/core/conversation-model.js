/** Fábricas y utilidades del modelo de conversación. */
let messageSequence = 0;
let conversationSequence = 1;

export function createMessage({ role, text, agentId = null, timestamp = null }) {
  messageSequence += 1;
  return {
    id: `MSG-${Date.now()}-${messageSequence}`,
    role,
    text: String(text),
    agentId,
    timestamp: timestamp ?? new Date().toLocaleTimeString("es-AR", {
      hour: "2-digit", minute: "2-digit"
    })
  };
}

export function createConversation({ title, messages = [], updatedAt = "Ahora" } = {}) {
  conversationSequence += 1;
  return {
    id: `CONV-${String(conversationSequence).padStart(3, "0")}`,
    title: title ?? `Nueva conversación ${conversationSequence}`,
    updatedAt,
    messages: [...messages]
  };
}

export function createInitialConversation() {
  return {
    id: "CONV-001",
    title: "Diseño de la plataforma multiagente",
    updatedAt: "10:24",
    messages: [
      {
        id:"MSG-001", role:"user",
        text:"Quiero continuar con el diseño de la plataforma multiagente.",
        timestamp:"10:24", agentId:null
      },
      {
        id:"MSG-002", role:"assistant", agentId:"ORION",
        text:"Perfecto. Podemos continuar con el diseño de la plataforma.\n\nPropongo avanzar en los siguientes aspectos:\n1. Pantalla principal: distribución y elementos.\n2. Identidad de los agentes: avatares, voces y estados.\n3. Centro de comunicaciones: interacción entre agentes.\n4. Gestión de tareas: asignación, seguimiento y resultados.\n5. Administración: configuración, conocimiento y permisos.\n\n¿Te gustaría que desarrollemos primero la pantalla principal en mayor detalle?",
        timestamp:"10:24"
      }
    ]
  };
}
