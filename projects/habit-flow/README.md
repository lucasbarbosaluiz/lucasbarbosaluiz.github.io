# HabitFlow

Aplicação web de controle diário de hábitos. Uma evolução do projeto de estudos inicialmente descrito neste repositório, desenvolvida com HTML, CSS e JavaScript puro, com apoio de IA.

## Funcionalidades
- Adicionar, concluir e excluir hábitos.
- Filtrar por status ou pesquisar por nome/categoria.
- Visualizar o progresso diário e os últimos sete dias.
- Persistir informações via localStorage, sem servidor.

A conclusão é específica à data local do dispositivo. Excluir um hábito remove também o seu histórico. Os exemplos iniciais podem ser excluídos.

## Executar
Abra `index.html` ou use a extensão Live Server no VS Code. Recomendamos servir a página via HTTP para persistência consistente:
```bash
python -m http.server 8000
```
Acesse http://localhost:8000.

## Testar
Com Node.js instalado:
```bash
node --test model.test.js
```

## Publicação
GitHub Pages: Settings → Pages → Deploy from a branch → main → / (root).
Todos os recursos são locais, sem dependências de CDN. O aplicativo não sincroniza dados entre dispositivos.

## Estrutura
- index.html — estrutura semântica
- style.css — layout responsivo
- model.js — regras de negócio
- app.js — DOM, eventos e armazenamento
- model.test.js — testes de regras de negócio
