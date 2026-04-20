# Backlog — chatbot institucional CoreRock

Não implementado no escopo atual. Referência para evolução do produto.

## Objetivos

- Chatbot institucional e comercial no site (pt-BR e es-CL).
- Qualificação de leads: segmento, tema de interesse, urgência, região.
- Respostas alinhadas à voz premium e técnica da marca.
- Encaminhamento para formulário humano ou e-mail quando necessário.

## Requisitos futuros

- Idioma conforme locale da rota (`/pt-br` vs `/es-cl`), com fallback claro.
- Integração com base de conteúdo (Insights, Soluções, FAQ) para respostas fundamentadas.
- Telemetria (eventos de conversão, abandono, handoff).
- Políticas de privacidade e opt-in explícitos para dados coletados no chat.

## Integração técnica (sugestão)

- API dedicada ou provider (ex.: widget + backend) com variáveis de ambiente.
- Não substituir o formulário de contato; complementar o funil.
