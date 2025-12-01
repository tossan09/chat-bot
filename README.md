# 💬 Projeto Chat Bot

Este projeto é uma aplicação cliente-servidor simples que integra uma **API externa de IA (Gemini)** através de um backend em **Express** e um frontend em **React/Vite**.

O objetivo é demonstrar na prática a **integração cliente-servidor**, utilizando **Axios** para comunicação com a API e **TailwindCSS** para estilização responsiva e moderna da interface.

---

## 🚀 Tecnologias utilizadas

### Frontend

- **React** — criação de componentes e gerenciamento de estado
- **Vite** — bundler rápido para desenvolvimento moderno em React
- **Axios** — comunicação com o backend via HTTP
- **TailwindCSS** — estilização rápida e responsiva
- **Hooks (useState)** — controle de estado e ciclo de vida

### Backend

- **Node.js** — ambiente de execução
- **Express** — framework web para criação de rotas e APIs REST
- **Cors** — habilitação de CORS para comunicação entre cliente e servidor

---

## 🎯 Objetivo do projeto

O foco principal deste projeto é **demonstrar domínio técnico** sobre:

- Integração entre React/Vite e Express
- Comunicação cliente-servidor com Axios
- Estilização moderna com TailwindCSS
- Boas práticas de organização em projetos fullstack

---

## 📦 Funcionalidades implementadas

### Frontend (React + Vite)

- ✅ **Interface de chat com IA**
- ✅ **Envio de mensagens do usuário**
- ✅ **Recebimento de resposta do backend**
- ✅ **Exibição diferenciada de mensagens (usuário vs bot)**
- ✅ **Feedback visual de carregamento ("Digitando...")**
- ✅ **Estilização responsiva com TailwindCSS**

### Backend (Express)

- ✅ **Rota de teste (`GET /`)** → retorna mensagem simples
- ✅ **Rota de chat (`POST /chat`)**
  - Recebe a mensagem do usuário
  - Integração com API externa (Gemini) para gerar resposta
  - Retorna a resposta ao frontend
- ✅ **Configuração de CORS** → permite integração com o frontend
- ✅ **Tratamento de erros** → mensagens claras em caso de falha na API

### Integração

- ✅ **Comunicação cliente-servidor com Axios**
- ✅ **Fluxo completo de mensagens**
  - Usuário envia → servidor processa → IA responde → frontend exibe

---

## 👨‍💻 Sobre mim

Este projeto foi desenvolvido por **jean Kazuki** como parte do portfólio técnico. O foco é mostrar domínio prático das tecnologias MERN e boas práticas de desenvolvimento web.

---

## 📌 Observações

Este projeto ainda não está publicado online, mas pode ser executado localmente com `npm install` e `npm run dev` em ambas as pastas (`client` e `server`). -->
