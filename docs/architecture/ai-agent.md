# Agente de IA

O agente sera executado com Ollama + Llama.

## Responsabilidades da IA

- Classificar intencoes.
- Extrair entidades.
- Compreender datas.
- Compreender periodos.
- Compreender servicos.
- Compreender profissionais.
- Identificar dados ausentes.
- Selecionar uma ferramenta.
- Formular respostas naturais.

## Fora da responsabilidade da IA

- Executar SQL.
- Acessar diretamente o PostgreSQL.
- Confirmar disponibilidade.
- Criar compromissos sem validacao.
- Cancelar compromissos sem regra.
- Determinar precos.
- Ignorar o tenant.
- Alterar regras de negocio.

## Contrato de resposta estruturada

```json
{
  "intent": "FIND_AVAILABLE_SLOTS",
  "confidence": 0.94,
  "entities": {
    "service": "corte de cabelo",
    "professional": null,
    "date": "2026-07-25",
    "period": "afternoon"
  },
  "missingFields": [],
  "tool": {
    "name": "find_available_slots",
    "arguments": {
      "serviceName": "corte de cabelo",
      "date": "2026-07-25",
      "period": "afternoon"
    }
  }
}
```

Toda resposta estruturada deve ser validada pelo Laravel antes da execucao de qualquer Action.
