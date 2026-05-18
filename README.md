# Sistema de Comentários Vue.js

Um projeto simples de sistema de comentários desenvolvido com Vue.js 3 e Vite.

## Descrição

Este projeto é uma aplicação web que permite adicionar, listar e excluir comentários. Os dados são persistidos no localStorage do navegador, garantindo que os comentários permaneçam salvos mesmo após o refresh da página.

## Funcionalidades

- Adicionar novos comentários com nome e mensagem
- Listar todos os comentários cadastrados
- Excluir comentários individualmente
- Persistência de dados via localStorage
- Validação para evitar mensagens vazias

## Tecnologias

- **Vue.js 3** - Framework progressivo para construção de interfaces
- **Vite** - Build tool rápida para projetos Vue
- **JavaScript (ES6+)** - Linguagem de programação

## Pré-requisitos

- Node.js versão 20.19.0 ou superior

## Instalação

Clone o repositório e instale as dependências:

```bash
npm install
```

## Como Executar

### Desenvolvimento

Inicia o servidor de desenvolvimento com hot reload:

```bash
npm run dev
```

### Produção

Gera os arquivos otimizados para produção:

```bash
npm run build
```

### Visualizar Build

Executa uma prévia do build de produção:

```bash
npm run preview
```

## Estrutura do Projeto

```
src/
├── components/
│   ├── Comments.vue      # Componente principal de comentários
│   └── FormToDo.vue     # Formulário para adicionar comentários
├── composables/
│   └── useComments.js    # Lógica compartilhada (state e funções)
├── assets/
│   ├── base.css         # Estilos base
│   └── main.css         # Estilos principais
├── App.vue              # Componente raiz
└── main.js              # Ponto de entrada da aplicação
```

## Licença

[![Licença MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)