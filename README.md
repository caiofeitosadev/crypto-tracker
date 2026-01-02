# 💰 Crypto Tracker

Aplicação web desenvolvida em **React + TypeScript** para listagem e visualização de criptomoedas em tempo real, consumindo a **API do CoinCap**.  
O projeto foi construído com foco em boas práticas do React moderno, organização de estado, tipagem forte e arquitetura limpa.

---

## 🚀 Funcionalidades

- 📊 **Listagem** das principais criptomoedas.
- 🔍 **Busca** por nome da moeda.
- ➕ **Paginação incremental** (Botão "Carregar mais").
- 📄 **Página de detalhes** dedicada para cada cripto.
- 💲 **Formatação de valores** (preço, volume e market cap).
- 📉 **Indicação visual** de variação positiva ou negativa em 24h.
- ⏳ **Feedback de Loading** durante o carregamento de dados.
- ⚠️ **Tratamento de erros** de requisição.

---

## 🧠 Tecnologias Utilizadas

- **React** (Hooks e Router)
- **TypeScript** (Tipagem estática)
- **React Router** (Navegação SPA)
- **Fetch API** (Consumo de dados)
- **CSS Modules** (Estilização isolada)
- **CoinCap API** (Fonte de dados)

---

## 📂 Estrutura do Projeto

```text
src/
├── pages/
│   ├── home/
│   │   ├── index.tsx
│   │   └── home.module.css
│   └── detail/
│       ├── index.tsx
│       └── detail.module.css
├── api_key.ts
├── main.tsx
└── router.tsx
```

---

## 📂 Estrutura do Projeto

**Página Home**

- Busca inicial: Realiza o fetch das moedas com paginação via offset.\*\*

- Estado: Armazena a lista completa no estado coins.

- Filtro: Cria uma lista derivada para o filtro de busca sem mutar o estado original.

- Renderização: Tabela dinâmica com dados formatados.

- Ação: Botão "Carregar mais" para buscar novas páginas de dados.

**Página Detail**

- Parâmetros: Obtém o identificador da moeda via useParams.

- Fetch: Busca os dados individuais e detalhados da criptomoeda.

- UX: Exibe loading enquanto os dados foram carregados e redireciona para a Home em caso de erro.

---

## 🧩 Boas Práticas Aplicadas

- Hooks: Uso correto de useEffect e controle de dependências.

- Performance: Funções assíncronas declaradas internamente e uso de setState funcional.

- Estado: Separação clara entre estado base e estado derivado.

- Tipagem: Forte uso de interfaces TypeScript para garantir integridade dos dados.

- Código Limpo: JSX focado em renderização, com lógica de formatação isolada.

---

### 🔐 Configuração da API

Crie um arquivo **api_key.ts** na raiz do projeto com o seguinte conteúdo:

```text
export const API_KEY = 'SUA_API_KEY_AQUI';
```

**Nota**: A API utilizada é a <a href="https://coincap.io/" target="_blank">CoinCap API</a>.

---

## ▶️ Como Executar o Projeto

1. Instalar dependências:

```text
npm install
```

2. Rodar o projeto em ambiente de desenvolvimento:

```text
npm run dev
```

---

## 👨‍💻 Autor

**Desenvolvido por Caio Eduardo**, o projeto é voltado para aprendizado prático e consolidação de conceitos de React moderno e TypeScript.
