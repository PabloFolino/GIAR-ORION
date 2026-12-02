/* GIAR-ORION — Frontend v0.2 / FE-01
 * Interacciones locales de demostración. No representa estados reales del Backend.
 */
const agents = [
  { id:"ORION", name:"ORION", role:"Coordinador Central", glyph:"△", initials:"OR", color:"#00cfff" },
  { id:"ORION-ROBOTICS", name:"ORION-ROBOTICS", role:"Robótica y Aprendizaje RL", glyph:"♟", initials:"RB", color:"#ff9d24" },
  { id:"ORION-SOFTWARE", name:"ORION-SOFTWARE", role:"Ingeniería de Software", glyph:"</>", initials:"SW", color:"#00dca5" },
  { id:"ORION-SECURITY", name:"ORION-SECURITY", role:"Seguridad Informática", glyph:"⬡", initials:"SE", color:"#ff526d" },
  { id:"ORION-LANGUAGES", name:"ORION-LANGUAGES", role:"Idiomas y Traducción", glyph:"文", initials:"LA", color:"#d27bff" },
  { id:"ORION-MARKETING", name:"ORION-MARKETING", role:"Mercado y Compras", glyph:"▥", initials:"MK", color:"#f4d52d" }
];

// En esta versión no existe conexión con Backend: el estado se declara explícitamente.
const demoOperationalState = Object.fromEntries(agents.map(a => [a.id, {
  state: "UNAVAILABLE", label: "Sin conexión", detail: "Backend no conectado"
}]));

const agentList = document.querySelector("#agent-list");
const miniAgents = document.querySelector("#mini-agents");
const messagesEl = document.querySelector("#messages");
let activeAgentId = "ORION";
let conversationSequence = 1;
let messageSequence = 0;

const nowTime = () => new Date().toLocaleTimeString("es-AR", {hour:"2-digit", minute:"2-digit"});
const makeId = prefix => `${prefix}-${Date.now()}-${++messageSequence}`;
const currentAgent = () => agents.find(a => a.id === activeAgentId) || agents[0];

const conversations = [{
  id: "CONV-001",
  title: "Diseño de la plataforma multiagente",
  updatedAt: "10:24",
  messages: [
    { id:"MSG-001", role:"user", text:"Quiero continuar con el diseño de la plataforma multiagente.", timestamp:"10:24" },
    { id:"MSG-002", role:"assistant", agentId:"ORION", text:"Perfecto. Podemos continuar con el diseño de la plataforma.\n\nPropongo avanzar en los siguientes aspectos:\n1. Pantalla principal: distribución y elementos.\n2. Identidad de los agentes: avatares, voces y estados.\n3. Centro de comunicaciones: interacción entre agentes.\n4. Gestión de tareas: asignación, seguimiento y resultados.\n5. Administración: configuración, conocimiento y permisos.\n\n¿Te gustaría que desarrollemos primero la pantalla principal en mayor detalle?", timestamp:"10:24" }
  ]
}];
let activeConversationId = conversations[0].id;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"}[c]));
}
function getActiveConversation() {
  return conversations.find(c => c.id === activeConversationId);
}
function renderAgents() {
  agentList.innerHTML = agents.map(a => {
    const status = demoOperationalState[a.id];
    return `<button class="agent-card ${a.id === activeAgentId ? "selected" : ""}" data-agent="${a.id}" aria-pressed="${a.id === activeAgentId}">
      <span class="agent-avatar" style="--accent:${a.color}">${a.initials}</span><span class="agent-glyph">${a.glyph}</span>
      <span class="agent-copy"><b>${a.name}</b><small>${a.role}</small></span><i class="dot status-dot state-unavailable" title="${status.label}" aria-label="${status.label}"></i></button>`;
  }).join("");
  miniAgents.innerHTML = agents.map(a => `<span class="mini-avatar" style="--accent:${a.color}" title="${a.name}: ${demoOperationalState[a.id].label}">${a.initials}</span>`).join("");
}
function renderConversationList() {
  const list = document.querySelector("#conversation-list");
  list.innerHTML = conversations.map(c => `<button class="conversation-item ${c.id === activeConversationId ? "active" : ""}" data-conversation="${c.id}">
    ${escapeHtml(c.title)}<small>${escapeHtml(c.updatedAt)}</small></button>`).join("");
}
function renderSelectedAgent() {
  const a = currentAgent();
  const status = demoOperationalState[a.id];
  document.querySelector("#chat-agent-name").textContent = a.name;
  document.querySelector("#chat-agent-role").textContent = a.role;
  document.querySelector(".active-agent-mark").textContent = a.glyph;
  document.querySelector(".active-agent-mark").style.borderColor = a.color;
  document.querySelector(".availability-label").textContent = status.label;
  document.querySelector(".availability").classList.toggle("is-unavailable", status.state === "UNAVAILABLE");
  document.querySelector("#avatar-agent-name").textContent = a.name;
  document.querySelector("#avatar-agent-role").textContent = a.role;
  document.querySelector(".avatar-symbol").textContent = a.glyph;
  document.querySelector(".avatar-symbol").style.color = a.color;
  document.querySelector("#selected-agent-state").textContent = status.detail;
  document.querySelector("#system-agent-state").textContent = "Backend no conectado";
  document.querySelector("#system-agent-count").textContent = "6 registrados · 0 conectados";
  document.querySelector("#session-agent-name").textContent = a.name;
  document.querySelector("#message-input").placeholder = `Escribí un mensaje para ${a.name}...`;
}
function selectAgent(agentId) {
  if (!agents.some(a => a.id === agentId)) return;
  activeAgentId = agentId;
  renderAgents();
  renderSelectedAgent();
}
function appendMessage(message, conversationId = activeConversationId) {
  const conversation = conversations.find(c => c.id === conversationId);
  if (!conversation) return;
  conversation.messages.push(message);
  conversation.updatedAt = message.timestamp;
  if (conversationId === activeConversationId) renderMessages();
  renderConversationList();
}
function renderMessages() {
  const conversation = getActiveConversation();
  if (!conversation) return;
  messagesEl.replaceChildren();
  conversation.messages.forEach(message => {
    const node = document.createElement("div");
    node.className = `message ${message.role === "user" ? "user-message" : "assistant-message"}`;
    const content = document.createElement("div");
    content.className = "message-content";
    const meta = document.createElement("div");
    meta.className = "message-meta";
    const author = document.createElement("b");
    const time = document.createElement("time");
    time.textContent = message.timestamp;
    if (message.role === "user") {
      author.textContent = "●  Tú";
      meta.append(author, time);
      content.append(meta, document.createTextNode(message.text));
    } else {
      const agent = agents.find(a => a.id === message.agentId) || agents[0];
      author.textContent = agent.name;
      meta.append(author, time);
      const avatar = document.createElement("div");
      avatar.className = "message-avatar";
      avatar.textContent = agent.glyph;
      avatar.style.borderColor = agent.color;
      const paragraphs = message.text.split("\n");
      content.append(meta);
      paragraphs.forEach(line => {
        if (!line) return content.append(document.createElement("br"));
        const p = document.createElement("p");
        p.textContent = line;
        content.append(p);
      });
      node.append(avatar);
    }
    node.append(content);
    messagesEl.append(node);
  });
  messagesEl.scrollTop = messagesEl.scrollHeight;
}
function selectConversation(conversationId) {
  if (!conversations.some(c => c.id === conversationId)) return;
  activeConversationId = conversationId;
  renderConversationList();
  renderMessages();
}

renderAgents();
renderSelectedAgent();
renderConversationList();
renderMessages();

agentList.addEventListener("click", e => {
  const button = e.target.closest("[data-agent]");
  if (button) selectAgent(button.dataset.agent);
});
document.querySelector("#conversation-list").addEventListener("click", e => {
  const button = e.target.closest("[data-conversation]");
  if (button) selectConversation(button.dataset.conversation);
});

document.querySelector("#message-form").addEventListener("submit", e => {
  e.preventDefault();
  const input = document.querySelector("#message-input");
  const value = input.value.trim();
  if (!value) return;

  // Se capturan agente y conversación al enviar: un cambio posterior no altera la atribución.
  const submittedAgent = currentAgent();
  const submittedConversationId = activeConversationId;
  appendMessage({id:makeId("MSG"), role:"user", text:value, timestamp:nowTime()}, submittedConversationId);
  input.value = "";

  window.setTimeout(() => {
    appendMessage({
      id: makeId("MSG"), role:"assistant", agentId:submittedAgent.id,
      text:`He recibido tu mensaje. Soy ${submittedAgent.name} y estoy respondiendo en modo de prototipo.`,
      timestamp:nowTime()
    }, submittedConversationId);
  }, 450);
});

document.querySelectorAll(".quick-action[data-prompt]").forEach(button => button.addEventListener("click", () => {
  const input = document.querySelector("#message-input");
  input.value = button.dataset.prompt;
  input.focus();
}));
document.querySelector("#mode-select").addEventListener("change", e => {
  const value = e.target.value.replace("Modo ", "");
  document.querySelector("#mode-label").textContent = value;
});
document.querySelector("#new-chat").addEventListener("click", () => {
  conversationSequence++;
  const id = `CONV-${String(conversationSequence).padStart(3, "0")}`;
  conversations.unshift({id, title:`Nueva conversación ${conversationSequence}`, updatedAt:"Ahora", messages:[{
    id:makeId("MSG"), role:"assistant", agentId:activeAgentId,
    text:"Nueva conversación iniciada. ¿En qué puedo ayudarte?", timestamp:nowTime()
  }]});
  selectConversation(id);
});
document.querySelectorAll(".nav-item").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  if (button.dataset.section !== "Conversación") {
    appendMessage({id:makeId("MSG"), role:"assistant", agentId:activeAgentId,
      text:`La sección «${button.dataset.section}» está representada en la navegación. Su módulo funcional se desarrollará en una etapa posterior.`, timestamp:nowTime()});
  }
}));
document.querySelector("#voice-button").addEventListener("click", () => alert("Control de voz de demostración. La captura y reproducción de audio se integrarán posteriormente."));
document.querySelector("#more-actions").addEventListener("click", () => appendMessage({
  id:makeId("MSG"), role:"assistant", agentId:activeAgentId,
  text:"Acciones adicionales: adjuntos, historial, exportación y configuración se incorporarán progresivamente.", timestamp:nowTime()
}));
