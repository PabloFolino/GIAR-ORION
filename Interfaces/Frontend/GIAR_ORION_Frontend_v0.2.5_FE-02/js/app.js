/* GIAR-ORION Frontend v0.2.1 — FE-02 standalone runtime bundle.
   Compatible with file:// and local HTTP. Modular source is retained in js/modules/. */
(function () {
  "use strict";

  const AGENTS = [
    {id:"ORION",name:"ORION",role:"Coordinador Central",glyph:"△",initials:"OR",color:"#00cfff"},
    {id:"ORION-ROBOTICS",name:"ORION-ROBOTICS",role:"Robótica y Aprendizaje RL",glyph:"⚙",initials:"RB",color:"#ff9d24"},
    {id:"ORION-SOFTWARE",name:"ORION-SOFTWARE",role:"Ingeniería de Software",glyph:"⌘",initials:"SW",color:"#00dca5"},
    {id:"ORION-SECURITY",name:"ORION-SECURITY",role:"Seguridad Informática",glyph:"⬡",initials:"SE",color:"#ff526d"},
    {id:"ORION-LANGUAGES",name:"ORION-LANGUAGES",role:"Idiomas y Traducción",glyph:"文",initials:"LA",color:"#d27bff"},
    {id:"ORION-MARKETING",name:"ORION-MARKETING",role:"Mercado y Compras",glyph:"▥",initials:"MK",color:"#f4d52d"}
  ];
  const ICONS = {
    "ORION":"assets/icons/orion.svg",
    "ORION-ROBOTICS":"assets/icons/orion_robotics.svg",
    "ORION-SOFTWARE":"assets/icons/orion_software.svg",
    "ORION-SECURITY":"assets/icons/orion_security.svg",
    "ORION-LANGUAGES":"assets/icons/orion_languages.svg",
    "ORION-MARKETING":"assets/icons/orion_marketing.svg"
  };
  // Configuración de respaldo generada desde avatar_config.json.
  // Se usa cuando el HTML se abre mediante file://, donde Edge bloquea XHR a JSON local.
  const embeddedAvatarConfig = {
    "schema_version": "1.0.0",
    "description": "Fotografías aportadas como referencia visual. Rutas relativas a la raíz del Frontend.",
    "agents": {
        "ORION": {
            "image": "assets/avatars/orion.png",
            "hero_image": "assets/avatars/orion_hero.png",
            "alt": "Avatar de ORION",
            "object_position": "50% 43%",
            "fallback": "OR"
        },
        "ORION-ROBOTICS": {
            "image": "assets/avatars/orion_robotics.png",
            "alt": "Avatar de ORION-ROBOTICS",
            "object_position": "50% 42%",
            "fallback": "RB"
        },
        "ORION-SOFTWARE": {
            "image": "assets/avatars/orion_software.png",
            "alt": "Avatar de ORION-SOFTWARE",
            "object_position": "50% 40%",
            "fallback": "SW"
        },
        "ORION-SECURITY": {
            "image": "assets/avatars/orion_security.png",
            "alt": "Avatar de ORION-SECURITY",
            "object_position": "50% 42%",
            "fallback": "SE"
        },
        "ORION-LANGUAGES": {
            "image": "assets/avatars/orion_languages.png",
            "alt": "Avatar de ORION-LANGUAGES",
            "object_position": "50% 42%",
            "fallback": "LA"
        },
        "ORION-MARKETING": {
            "image": "assets/avatars/orion_marketing.png",
            "alt": "Avatar de ORION-MARKETING",
            "object_position": "50% 42%",
            "fallback": "MK"
        }
    }
};
  const defaultAvatarConfig = embeddedAvatarConfig;

  function loadAvatarConfig(done) {
    // Bajo HTTP/localhost se lee el JSON externo, que es la fuente editable.
    // Bajo file:// se conserva la configuración embebida para que las fotos carguen
    // sin requerir permisos especiales ni cambiar la política de seguridad del navegador.
    if (window.location.protocol === "file:") {
      done(embeddedAvatarConfig);
      return;
    }
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "avatar_config.json", true);
    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const externalConfig = JSON.parse(xhr.responseText);
          if (externalConfig && externalConfig.agents) {
            done(externalConfig);
            return;
          }
        } catch (error) {
          console.warn("avatar_config.json no pudo interpretarse; se usa la configuración incorporada.", error);
        }
      }
      done(embeddedAvatarConfig);
    };
    xhr.onerror = function () {
      console.warn("No se pudo leer avatar_config.json; se usa la configuración incorporada.");
      done(embeddedAvatarConfig);
    };
    try { xhr.send(); } catch (error) { done(embeddedAvatarConfig); }
  }

  const state = {
    agents: AGENTS,
    statuses: Object.fromEntries(AGENTS.map(a => [a.id, {state:"UNAVAILABLE",label:"Sin conexión",detail:"Backend no conectado"}])),
    avatarConfig: defaultAvatarConfig,
    activeAgentId:"ORION",
    activeConversationId:"CONV-001",
    modeLabel:"Coordinador",
    conversations:[{
      id:"CONV-001",title:"Diseño de la plataforma multiagente",updatedAt:"10:24",
      messages:[
        {id:"MSG-001",role:"user",text:"Quiero continuar con el diseño de la plataforma multiagente.",timestamp:"10:24",agentId:null},
        {id:"MSG-002",role:"assistant",agentId:"ORION",text:"Perfecto. Podemos continuar con el diseño de la plataforma.\n\nPropongo avanzar en los siguientes aspectos:\n1. Pantalla principal: distribución y elementos.\n2. Identidad de los agentes: avatares, voces y estados.\n3. Centro de comunicaciones: interacción entre agentes.\n4. Gestión de tareas: asignación, seguimiento y resultados.\n5. Administración: configuración, conocimiento y permisos.\n\n¿Te gustaría que desarrollemos primero la pantalla principal en mayor detalle?",timestamp:"10:24"}
      ]
    }]
  };
  let messageSeq = 2, conversationSeq = 1;

  const $ = id => document.getElementById(id);
  const esc = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const agentById = id => state.agents.find(a => a.id === id) || state.agents[0];
  const activeConversation = () => state.conversations.find(c => c.id === state.activeConversationId);

  function avatarMarkup(agent, sizeClass, imageOverride = null) {
    const cfg = (state.avatarConfig.agents || {})[agent.id] || {};
    const image = imageOverride || cfg.image;
    const fallback = cfg.fallback || agent.initials;
    if (image) {
      const src = esc(image);
      return `<span class="${sizeClass} photo-avatar" style="--accent:${agent.color}">
        <img src="${src}" alt="${esc(cfg.alt || ("Avatar de "+agent.name))}" style="object-position:${esc(cfg.object_position || "50% 35%")}" onerror="this.parentNode.classList.add('avatar-failed');this.remove()">
        <span class="avatar-fallback">${esc(fallback)}</span></span>`;
    }
    return `<span class="${sizeClass} photo-avatar avatar-fallback-only" style="--accent:${agent.color}"><span class="avatar-fallback">${esc(fallback)}</span></span>`;
  }

  function renderAgents() {
    $("agent-list").innerHTML = state.agents.map(agent => {
      const status = state.statuses[agent.id];
      return `<button class="agent-card ${agent.id===state.activeAgentId?"selected":""}" data-agent="${agent.id}" aria-pressed="${agent.id===state.activeAgentId}">
        ${avatarMarkup(agent,"agent-avatar")}
        <span class="agent-glyph"><img src="${ICONS[agent.id]}" alt="" aria-hidden="true"></span>
        <span class="agent-copy"><b>${agent.name}</b><small>${agent.role}</small></span>
        <i class="dot status-dot state-unavailable" title="${status.label}" aria-label="${status.label}"></i>
      </button>`;
    }).join("");
    $("mini-agents").innerHTML = state.agents.map(agent =>
      `<span class="mini-avatar-wrap" title="${agent.name}: Sin conexión">${avatarMarkup(agent,"mini-avatar")}</span>`
    ).join("");
  }

  function renderConversations() {
    $("conversation-list").innerHTML = state.conversations.map(c =>
      `<button class="conversation-item ${c.id===state.activeConversationId?"active":""}" data-conversation="${c.id}">
        ${esc(c.title)}<small>${esc(c.updatedAt)}</small></button>`
    ).join("");
  }

  function renderMessages() {
    const conversation = activeConversation();
    if (!conversation) return;
    const box = $("messages");
    box.innerHTML = conversation.messages.map(message => {
      if (message.role === "user") {
        return `<div class="message user-message"><div class="message-content"><div class="message-meta"><b>● &nbsp;Tú</b><time>${esc(message.timestamp)}</time></div>${esc(message.text).replace(/\n/g,"<br>")}</div></div>`;
      }
      const agent = agentById(message.agentId);
      return `<div class="message assistant-message">${avatarMarkup(agent,"message-avatar")}<div class="message-content">
        <div class="message-meta"><b>${esc(agent.name)}</b><time>${esc(message.timestamp)}</time></div>
        ${esc(message.text).split("\n").map(line => line ? `<p>${line}</p>` : "<br>").join("")}
      </div></div>`;
    }).join("");
    box.scrollTop = box.scrollHeight;
  }

  function renderRightPanel() {
    const agent = agentById(state.activeAgentId), status = state.statuses[agent.id];
    $("chat-agent-name").textContent = agent.name;
    $("chat-agent-role").textContent = agent.role;
    // El avatar principal sigue al agente seleccionado en el panel izquierdo.
    $("avatar-agent-name").textContent = agent.name;
    $("avatar-agent-role").textContent = agent.role;
    $("selected-agent-state").textContent = status.detail;
    $("system-agent-count").textContent = state.agents.length + " registrados · 0 conectados";
    $("system-agent-state").textContent = "Backend no conectado";
    $("session-agent-name").textContent = agent.name;
    $("mode-label").textContent = state.modeLabel;
    $("message-input").placeholder = "Escribí un mensaje para " + agent.name + "...";
    const mark = document.querySelector(".active-agent-mark");
    mark.innerHTML = `<img src="${ICONS[agent.id]}" alt="" aria-hidden="true">`;
    mark.style.borderColor = agent.color;
    const orb = document.querySelector(".avatar-orb");
    const heroCfg = (state.avatarConfig.agents || {})[agent.id] || {};
    // Si el agente tiene hero_image se usa para el panel grande; en su defecto,
    // se amplía su imagen individual configurada en avatar_config.json.
    const heroImage = heroCfg.hero_image || heroCfg.image;
    orb.innerHTML = avatarMarkup(agent,"hero-avatar",heroImage);
    const availability = document.querySelector(".availability");
    availability.classList.add("is-unavailable");
    document.querySelector(".availability-label").textContent = "Sin conexión";
    renderAgents();
  }

  function renderAll() {
    renderAgents(); renderConversations(); renderRightPanel(); renderMessages();
  }
  function addMessage(conversationId, message) {
    const conv = state.conversations.find(c => c.id === conversationId);
    if (!conv) return;
    conv.messages.push(message);
    conv.updatedAt = message.timestamp;
    renderConversations();
    if (conversationId === state.activeConversationId) renderMessages();
  }
  function stamp() {
    return new Date().toLocaleTimeString("es-AR",{hour:"2-digit",minute:"2-digit"});
  }
  function createConversation() {
    conversationSeq++;
    const id = "CONV-" + String(conversationSeq).padStart(3,"0");
    const agent = agentById(state.activeAgentId);
    const welcome = {id:"MSG-"+(++messageSeq),role:"assistant",agentId:agent.id,
      text:"Nueva conversación iniciada. ¿En qué puedo ayudarte?",timestamp:stamp()};
    state.conversations.unshift({id,title:"Nueva conversación "+conversationSeq,updatedAt:"Ahora",messages:[welcome]});
    state.activeConversationId = id;
    renderConversations(); renderMessages();
  }
  function bindEvents() {
    $("agent-list").addEventListener("click", event => {
      const button = event.target.closest("[data-agent]");
      if (!button) return;
      state.activeAgentId = button.dataset.agent;
      renderRightPanel(); renderMessages();
    });
    $("conversation-list").addEventListener("click", event => {
      const button = event.target.closest("[data-conversation]");
      if (!button) return;
      state.activeConversationId = button.dataset.conversation;
      renderConversations(); renderMessages();
    });
    $("new-chat").addEventListener("click", createConversation);
    $("message-form").addEventListener("submit", event => {
      event.preventDefault();
      const text = $("message-input").value.trim();
      if (!text) return;
      const agentId = state.activeAgentId;
      const conversationId = state.activeConversationId;
      addMessage(conversationId,{id:"MSG-"+(++messageSeq),role:"user",text,timestamp:stamp(),agentId:null});
      $("message-input").value = "";
      window.setTimeout(() => {
        const agent = agentById(agentId);
        addMessage(conversationId,{id:"MSG-"+(++messageSeq),role:"assistant",agentId,
          text:"He recibido tu mensaje. Soy "+agent.name+" y estoy respondiendo en modo de prototipo.",timestamp:stamp()});
      },450);
    });
    document.querySelectorAll(".quick-action[data-prompt]").forEach(button => button.addEventListener("click",() => {
      $("message-input").value = button.dataset.prompt; $("message-input").focus();
    }));
    $("mode-select").addEventListener("change",event => {
      state.modeLabel = event.target.value.replace("Modo ",""); renderRightPanel();
    });
    $("voice-button").addEventListener("click",() => alert("Control de voz de demostración. La captura y reproducción de audio se integrarán posteriormente."));
    $("more-actions").addEventListener("click",() => addMessage(state.activeConversationId,{
      id:"MSG-"+(++messageSeq),role:"assistant",agentId:state.activeAgentId,
      text:"Acciones adicionales: adjuntos, historial, exportación y configuración se incorporarán progresivamente.",timestamp:stamp()
    }));
    document.querySelectorAll(".nav-item").forEach(button => button.addEventListener("click",() => {
      document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      if (button.dataset.section !== "Conversación") addMessage(state.activeConversationId,{
        id:"MSG-"+(++messageSeq),role:"assistant",agentId:state.activeAgentId,
        text:"La sección «"+button.dataset.section+"» está representada en la navegación. Su módulo funcional se desarrollará en una etapa posterior.",timestamp:stamp()
      });
    }));
  }

  loadAvatarConfig(config => {
    if (config && config.agents) state.avatarConfig = config;
    bindEvents();
    renderAll();
  });
})();