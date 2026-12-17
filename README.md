# Secretaria MCP Server

Projeto de exemplo de um assistente de secretaria que conecta o Gemini a ferramentas de calendário e e-mail por meio do Model Context Protocol (MCP).

## O que o projeto faz

- Inicia um servidor MCP via transporte stdio (`index.js`).
- O cliente (`secretaria.js`) conecta ao servidor MCP e disponibiliza suas ferramentas ao Gemini.
- O Gemini pode chamar as ferramentas e responder com base nos resultados.
- Os dados atuais são exemplos guardados em memória; alterações feitas durante a execução não são persistidas depois que o processo termina.

### Ferramentas

As ferramentas de calendário estão em `tools/calendar.ts`:

- `getTodayDate`: retorna a data atual configurada no exemplo.
- `getEvents`: lista eventos para uma data (`YYYY-MM-DD`).
- `scheduleEvent`: adiciona um evento.
- `rescheduleEvent`: altera o horário de um evento existente.

As ferramentas de e-mail estão em `tools/email.ts`:

- `getEmails`: retorna as mensagens de exemplo da caixa de entrada.
- `sendEmail`: adiciona uma mensagem à caixa de entrada simulada.

O servidor em `index.ts` registra atualmente apenas as ferramentas de calendário. Para disponibilizar também as ferramentas de e-mail, importe `allDefinitions` de `tools/email.js` e registre ambas as listas.

## Requisitos

- Node.js 26 ou superior (o cliente usa `process.loadEnvFile`).
- Uma chave de API do Google AI Studio para usar o Gemini.

## Instalação e configuração

Na pasta do projeto, instale as dependências:

```sh
npm install
```

Crie um arquivo `.env` na raiz do projeto com sua chave:

```env
GOOGLE_API_KEY=sua_chave_aqui
```

Não compartilhe nem envie o arquivo `.env` ao repositório.

## Como executar

Na raiz do projeto, rode:

```sh
node secretaria.js
```

O cliente inicia o servidor MCP automaticamente. Digite uma pergunta no prompt `Você:`. Para encerrar, pressione `Ctrl+C`.

Exemplos de perguntas:

- Que dia é hoje?
- Quais eventos tenho em 2025-04-28?
- Agende uma reunião para 2025-05-10 às 14:00.

## Arquivos principais

- `secretaria.js`: cliente de terminal, integração com Gemini e chamadas de ferramentas MCP.
- `index.ts` / `index.js`: servidor MCP e registro das ferramentas de calendário.
- `tools/calendar.ts`: ferramentas e dados de exemplo do calendário.
- `tools/email.ts`: ferramentas e dados de exemplo de e-mail (ainda não registrados no servidor atual).
- `.env`: chave de API local; não deve ser versionada.
