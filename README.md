# Microfrontends Cardápio e Pedido

Projeto desenvolvido para praticar **Micro Frontends** usando **React**, **JavaScript** e **Webpack Module Federation**.

## Estrutura

O projeto é um monorepo com três aplicações independentes:

```text
microfrontends-cardapio-pedido/
├── container-app      # Aplicação principal
├── micro-cardapio     # Microfrontend com a lista de pratos
└── micro-pedido       # Microfrontend com os itens selecionados
```

## Tecnologias utilizadas

- React
- JavaScript
- Webpack 5
- Module Federation
- CSS
- Eventos globais com `window.dispatchEvent`

## Como instalar

Na pasta raiz do projeto, execute:

```bash
npm install
```

## Como rodar

Na pasta raiz do projeto, execute:

```bash
npm start
```

Esse comando inicia as três aplicações ao mesmo tempo:

- Container App: http://localhost:3000
- Micro Cardápio: http://localhost:3001
- Micro Pedido: http://localhost:3002

Abra no navegador:

```text
http://localhost:3000
```

## Como funciona a integração

A aplicação `container-app` importa os micros `micro-cardapio` e `micro-pedido` usando **Webpack Module Federation**.

No `container-app`, os micros são carregados com:

```javascript
React.lazy(() => import('cardapio/CardapioApp'))
React.lazy(() => import('pedido/PedidoApp'))
```

## Como funciona a comunicação entre os micros

A comunicação é feita por eventos globais do navegador.

Quando o usuário clica em **Adicionar ao pedido** no micro Cardápio, o sistema dispara um evento:

```javascript
window.dispatchEvent(new CustomEvent('adicionar-pedido', { detail: prato }))
```

O micro Pedido escuta esse evento e atualiza a lista de itens selecionados:

```javascript
window.addEventListener('adicionar-pedido', adicionarItem)
```

## Funcionalidades

- Exibir uma lista de pratos disponíveis.
- Adicionar pratos ao pedido.
- Listar itens adicionados ao pedido.
- Remover itens do pedido.
- Rodar cada microfrontend de forma independente.
- Integrar os micros por meio do Container App.

## Observação

Este projeto foi criado para fins educacionais, simulando uma arquitetura de microfrontends em um cenário simples e organizado.
