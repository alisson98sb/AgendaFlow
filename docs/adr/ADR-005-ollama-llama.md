# ADR-005 - Ollama e Llama

## Status

Aceita.

## Contexto

O projeto precisa interpretar linguagem natural com baixo custo inicial e controle local do ambiente.

## Decisao

Usar Ollama + Llama como primeira implementacao do agente de IA.

## Consequencias positivas

- Execucao local.
- Menor custo de desenvolvimento.
- Controle do ambiente.
- Substituicao futura por outro provider atraves de contrato.

## Consequencias negativas

- Qualidade e latencia dependem do hardware local.
- Modelos locais podem exigir ajustes de prompt e fallback.

## Alternativas consideradas

- APIs comerciais de LLM desde o inicio.
- Regras deterministicas sem LLM.
