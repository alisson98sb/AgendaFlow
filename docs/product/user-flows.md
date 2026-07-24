# Fluxos de usuario

## Agendamento via WhatsApp

```text
Cliente envia mensagem
  -> Gateway recebe via Baileys
  -> Gateway normaliza evento
  -> Laravel registra mensagem
  -> Laravel consulta contexto e IA
  -> IA sugere intencao e ferramenta
  -> Laravel valida e executa Action
  -> Gateway envia resposta
```

## Agendamento manual pelo painel

```text
Usuario acessa calendario
  -> seleciona profissional, servico, cliente e horario
  -> Laravel valida disponibilidade
  -> Laravel cria compromisso em transacao
  -> painel atualiza calendario
```

## Atendimento humano

```text
Bot identifica necessidade humana
  -> conversa muda para HUMAN
  -> atendente acompanha historico
  -> atendente responde ou ajusta compromisso
  -> conversa pode voltar para BOT ou ser fechada
```
