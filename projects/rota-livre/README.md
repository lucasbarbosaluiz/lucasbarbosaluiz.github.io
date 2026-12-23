# Rota-Livre

Projeto de estudo reimplementado a partir de `projeto_07.rar (site com inscrição, cards de lugares, seções de conteúdo)`. O código e a identidade visual foram recriados; não são uma cópia literal do material original.

## Funcionalidades

Busca, filtro por categoria, favoritos, modal e inscrição local.

## Executar

Abra `index.html` no navegador ou use a extensão Live Server do VS Code. Também é possível executar `python -m http.server 8000` nesta pasta e abrir `http://localhost:8000`. Não há dependências nem etapa de build.

## Estrutura

- `index.html`: estrutura semântica.
- `style.css`: layout responsivo, Grid, Flexbox e variáveis CSS.
- `app.js`: manipulação do DOM, eventos e armazenamento local.

## Limitações

Projeto demonstrativo, sem servidor, autenticação, envio de e-mail ou banco de dados. Use apenas dados fictícios. O localStorage depende do navegador e da origem; pode ser apagado pelo usuário. Para publicação, prefira hospedar a pasta em GitHub Pages e revisar as funcionalidades e o código. Não há imagens de terceiros incluídas.

## Créditos

Inspiração estrutural: material de estudo Danki Code, indicado pelo usuário. Reimplementação com assistência de IA. Antes de apresentar como trabalho pessoal, estude, personalize e esteja preparado para explicar as decisões de código.
