# Lucas Luiz — Portfólio Web

Portfólio estático responsivo em HTML, CSS e JavaScript. Inclui cinco demonstrações interativas, sem frameworks, dependências ou necessidade de back-end.

## Como executar

1. Extraia o ZIP e abra a pasta `portfolio-lucas` no VS Code.
2. Execute `index.html` com a extensão Live Server ou um servidor local (por exemplo, `python -m http.server 8000`).
3. Abra a página no navegador e teste as demonstrações.

## Antes de publicar

- Confira seu e-mail e o endereço do GitHub no `index.html` (foram usados os dados fornecidos em currículo anterior). O e-mail ficará público se você publicar o site.
- Adicione seu LinkedIn real no bloco `contact-actions`, se desejar. Não foi inserido um link não confirmado.
- Revise o texto de apresentação e a descrição das tecnologias. Adicione links para os repositórios individuais quando forem criados.
- Mantenha os créditos e a descrição do processo: projetos educacionais adaptados de exercícios da Danki Code, com auxílio de IA. Estude o código antes de apresentar em uma entrevista.
- Não insira dados reais nas demonstrações; formulários e persistência são locais e não possuem back-end.

## Publicar no GitHub Pages

1. Crie um repositório público, por exemplo `portfolio`.
2. Envie **o conteúdo** da pasta `portfolio-lucas` (index.html, style.css, app.js, assets, projects e README.md) para a raiz do repositório.
3. Em Settings > Pages, selecione Deploy from a branch, branch `main` e pasta `/ (root)`, e salve.
4. Abra o endereço publicado e teste os links e o menu no celular. Os caminhos são relativos, então também funcionam em um repositório de projeto.

## Estrutura

- `index.html`: conteúdo e navegação
- `style.css`: layout, cores, responsividade e acessibilidade
- `app.js`: menu mobile e ano do rodapé
- `assets/`: favicon e capturas reais das demonstrações
- `projects/`: código e documentação de DeskFlow, Rota Livre, Nexora, HabitFlow e Autovitrine

## Personalização

As principais cores estão nas variáveis `:root` do CSS. O conteúdo e os links ficam no HTML. Os projetos são independentes: cada pasta possui seu próprio HTML, CSS, JS e README.
