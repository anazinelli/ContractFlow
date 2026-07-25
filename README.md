# ContractFlow

> Do dado à decisão: inteligência para contratos e fornecedores.

O ContractFlow é um MVP de apoio à gestão de contratos e fornecedores. A aplicação centraliza informações de ERP, Financeiro e Catálogo, identifica inconsistências e gera recomendações para apoiar decisões internas.

## Funcionalidades

- Pesquisa centralizada de fornecedores
- Comparação de valores entre três fontes
- Identificação de cadastros ausentes
- Análise inteligente com OpenAI API
- Análise local baseada em regras quando a API não está disponível
- Recomendações para acompanhamento contratual

## Tecnologias

- React
- Vite
- Node.js
- Express
- OpenAI API
- JavaScript
- JSON

## Como executar

### 1. Instale as dependências

```bash
npm install
```

### 2. Configure a variável de ambiente

Copie `.env.example` para `.env` e adicione sua chave:

```env
OPENAI_API_KEY=sua_chave_aqui
```

Nunca publique o arquivo `.env`.

### 3. Inicie o backend

```bash
npm run server
```

### 4. Inicie o frontend

Em outro terminal:

```bash
npm run dev
```

## Estrutura

```text
src/
├── components/
├── data/
├── services/
├── App.jsx
└── main.jsx
server/
└── server.js
```

## Dados

Os dados incluídos neste repositório são fictícios e utilizados apenas para demonstração técnica.

## Autora

Desenvolvido por [Ana Zinelli](https://github.com/anazinelli), estudante de Engenharia de Software.
