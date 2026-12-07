# Sistema de Gestão - 1º Campeonato de Futebol 7 (AEC)

Este projeto tem como objetivo implementar uma aplicação web responsiva para gerenciar e divulgar o 1º Campeonato de Futebol 7 da AEC (Associação Esportiva de Candói). O sistema permite o registro de súmulas de partidas pelo painel do mesário, além de exibir a tabela de classificação, as últimas súmulas registradas e o regulamento oficial. O frontend consome uma API local (JSON Server) para persistência e listagem dos dados do torneio e APIs públicas reais para a previsão do tempo na sede esportiva e preenchimento automático de endereço por CEP.

**Autor:** Luiz Eduardo Menegazzo Pereira da Silva

---

## 📚 Documentação do Projeto

Para entender as regras de negócio, o escopo e a arquitetura técnica da aplicação, consulte os documentos abaixo:

- [Product Requirements Document (PRD)](./docs/prd.md) - Visão geral, atores e histórias de usuário.
- [Especificação Técnica (Tech Spec)](./docs/spec.md) - Diagrama de banco de dados (DER), dicionário de dados, versões das tecnologias e rotas da API.

## 🎨 Design

- [Design System](./docs/design-system.md) - Identidade visual baseada no "The Stadium Archive".
- [Protótipo no Figma](https://www.figma.com/design/9zAXHil8vW4nC4XTbg2AQM/gestao-campeonatos-aec?node-id=0-1&t=vK8sQqbf2f3TU2pX-1) - Telas interativas da aplicação.
- [Protótipo no Stitch](https://stitch.withgoogle.com/projects/1915889823401437527) - Visão de componentes isolados gerados por IA.

## 🌐 Site em Produção - GitHub Pages

- [Acessar aplicação no GitHub Pages](https://luizeduardomps.github.io/gestao-campeonatos-aec/)

> **Nota sobre o JSON Server:** o GitHub Pages serve apenas arquivos estáticos. Para listar os times/súmulas e registrar novas partidas, mantenha o JSON Server rodando localmente em `http://localhost:3000`. Caso o servidor local esteja desligado, a aplicação exibe avisos claros de indisponibilidade na tela.

## 💻 Tecnologias e Dependências

- **Framework CSS (Bootstrap 5.3.3 via CDN):** Escolhido pelo sistema de grid responsivo *mobile-first* (ideal para a tabela de classificação), componentes prontos (cards, formulários, navbar) e independência de jQuery para interações nativas.
- **API Pública de Clima (Open-Meteo API):** Fornece as condições climáticas em tempo real da Sede Esportiva em Candói-PR sem exigir chaves de autenticação (API Keys).
- **API Pública de Endereçamento (ViaCEP API):** Automatiza o preenchimento de rua, bairro e cidade no registro de súmulas a partir do CEP informado, mantendo os campos editáveis em caso de falha.
- **jQuery (v3.7.1) & jQuery Mask Plugin (v1.14.16) via CDN:** Utilizados para manipulação dinâmica do DOM, animações (`fadeIn`), tratamento de eventos e máscaras de entrada para celular e CEP.
- **JSON Server (v0.17.4):** Utilizado para simular uma API REST de backend no ambiente de desenvolvimento (`GET` e `POST` em `/times` e `/partidas`).

---

## ✅ Checklist de Funcionalidades (Indicadores de Desempenho)

### RA1 - Utilizar Frameworks CSS para estilização e layouts responsivos

- [x] **ID 01** - Prototipa interfaces adaptáveis para mobile e desktop.
- [x] **ID 02** - Implementa layout responsivo com Framework CSS usando Flexbox ou Grid.
- [x] **ID 03** - Implementa layout responsivo com CSS puro, usando Flexbox ou Grid Layout.
- [x] **ID 04** - Utiliza componentes prontos de um Framework CSS (card, button) e componentes JS (modal, carousel).
- [x] **ID 05** - Cria layout fluido usando unidades relativas (vw, vh, %, em, rem).
- [x] **ID 06** - Aplica um Design System consistente em toda a aplicação.
- [x] **ID 07** - Utiliza Sass (SCSS) aplicando variáveis, mixins e funções.
- [x] **ID 08** - Aplica tipografia responsiva ou tipografia fluida.
- [x] **ID 09** - Aplica técnicas de responsividade de imagens usando CSS (object-fit).
- [x] **ID 10** - Otimiza imagens usando formatos modernos (WebP) e carregamento adaptativo.

### RA2 - Tratar formulários e aplicar validações no lado cliente

- [x] **ID 11** - Implementa validação HTML nativa com mensagens de erro/sucesso.
- [x] **ID 12** - Aplica expressões regulares (REGEX) para validações customizadas.
- [x] **ID 13** - Utiliza elementos de seleção em formulários (checkbox, radio, select).
- [x] **ID 14** - Implementa leitura e escrita no Web Storage para persistir dados localmente.

### RA3 - Aplicar ferramentas para otimização do desenvolvimento

- [x] **ID 15** - Configura ambiente com Node.js e NPM.
- [x] **ID 16** - Utiliza boas práticas de versionamento no Git/GitHub.
- [x] **ID 17** - Mantém um README.md padronizado, com checklist preenchido.
- [x] **ID 18** - Organiza arquivos do projeto de forma modular.
- [x] **ID 19** - Configura linters e formatadores (ESLint, Prettier).

### RA4 - Aplicar bibliotecas JavaScript para interatividade

- [x] **ID 20** - Utiliza jQuery para manipulação do DOM e interatividade.
- [x] **ID 21** - Integra e configura um plugin jQuery (jQuery Mask Plugin).

### RA5 - Efetuar requisições assíncronas (APIs)

- [x] **ID 22** - Realiza requisições assíncronas para uma API fake (JSON Server) para persistir dados.
- [x] **ID 23** - Realiza requisições assíncronas para uma API fake para exibir dados.
- [x] **ID 24** - Realiza requisições assíncronas para APIs públicas reais (ex: Open-Meteo).

---

## 🚀 Manual de Execução

### Pré-requisitos
- [Node.js](https://nodejs.org/) (v18 ou superior)
- [Visual Studio Code](https://code.visualstudio.com/) com a extensão **Live Server**

### Passo a passo
1. Clonar o repositório:
   ```bash
   git clone [https://github.com/luizeduardomps/gestao-campeonatos-aec.git](https://github.com/luizeduardomps/gestao-campeonatos-aec.git)
   cd gestao-campeonatos-aec
   ```
2. Instalar as dependências contidas no `package.json`:
   ```bash
   npm install
   ```
3. Iniciar a API Fake (JSON Server) na porta `3000`:
   ```bash
   npm run backend
   ```
   *(Os endpoints ficarão disponíveis em `http://localhost:3000/times` e `http://localhost:3000/partidas`.)*
4. Em um segundo terminal (ou direto no VS Code), abrir o arquivo `index.html` utilizando a extensão **Live Server** (botão *Go Live*).

---

## 📸 Telas da Aplicação

| Home (Classificação e Clima) | Registro de Súmula | Regulamento |
| :---: | :---: | :---: |
| ![Home](https://github.com/user-attachments/assets/f5a866c9-3b4e-4528-a117-9e89b0605ced) | ![Registro de Súmula](https://github.com/user-attachments/assets/202c340c-2549-4ad3-9fb0-2721544b8e08) | ![Regulamento](https://github.com/user-attachments/assets/88d40850-06b1-4f9a-a272-f21d069fe0cd) |
