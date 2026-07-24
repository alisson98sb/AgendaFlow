# Diagramas

## Visao de alto nivel

```mermaid
flowchart TD
  W["WhatsApp"] --> G["Node.js + Baileys"]
  G --> A["Laravel API"]
  A --> P["PostgreSQL"]
  A --> O["Ollama + Llama"]
  R["React Admin"] --> A
```

## Fluxo de mensagem WhatsApp

```mermaid
sequenceDiagram
  participant Cliente
  participant Gateway
  participant Laravel
  participant IA as Ollama/Llama
  Cliente->>Gateway: Mensagem WhatsApp
  Gateway->>Laravel: Evento normalizado
  Laravel->>Laravel: Tenant, cliente, conversa e idempotencia
  Laravel->>IA: Contexto e prompt
  IA-->>Laravel: Intencao e ferramenta sugerida
  Laravel->>Laravel: Validacao e Action
  Laravel-->>Gateway: Resposta
  Gateway-->>Cliente: Mensagem WhatsApp
```
