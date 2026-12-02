# GIAR-ORION — Frontend Responsive v0.2 / FE-02

## Estado
FE-02 — Modularización inicial del JavaScript. Esta entrega conserva el diseño visual y el CSS del prototipo v0.2 y las correcciones FE-01.

## Organización

```text
GIAR_ORION_Frontend/
├── index.html
├── css/
│   └── styles.css
└── js/
    ├── app.js
    ├── core/
    │   ├── agent-model.js
    │   ├── conversation-model.js
    │   └── app-state.js
    ├── services/
    │   ├── demo-agent-service.js
    │   └── conversation-service.js
    ├── components/
    │   ├── agent-panel.js
    │   ├── conversation-panel.js
    │   ├── chat-panel.js
    │   └── right-panel.js
    └── utils/
        └── dom.js
```

### Responsabilidades

- `core/`: modelos de dominio y estado en memoria.
- `services/`: casos de uso y acceso a datos. `demo-agent-service.js` es un adaptador temporal que FE-03 deberá reemplazar por la consulta al Backend.
- `components/`: renderizado y eventos de cada área de interfaz.
- `utils/`: utilidades DOM compartidas.
- `app.js`: composición e inicialización; conecta servicios y componentes.

## Ejecución

La aplicación utiliza módulos ES nativos del navegador. Por la política de seguridad de los navegadores, no debe abrirse mediante `file://`. Ejecutar un servidor HTTP estático desde la carpeta que contiene `index.html`, por ejemplo:

```bash
python -m http.server 8000
```

Luego abrir `http://localhost:8000`.

No requiere dependencias externas ni conexión a Internet.

## Límites de esta entrega

- No se implementa Backend ni contrato API.
- Los agentes y sus estados siguen siendo datos locales explícitos de demostración.
- Las conversaciones permanecen en memoria y se pierden al recargar.
- No se altera el diseño visual, CSS, distribución responsive ni los identificadores HTML existentes.
- No se modifica la arquitectura interna de ORION-ROBOTICS.
