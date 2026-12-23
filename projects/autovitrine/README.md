# Autovitrine — Catálogo de veículos

Versão front-end modernizada da ideia original de e-commerce de carros de 2023 (HTML, CSS e PHP). A nova demonstração foi reconstruída em JavaScript puro com apoio de IA e está separada em `docs/`. Preserve o projeto legado e seu histórico no GitHub.

## Funcionalidades
- Catálogo responsivo com seis veículos de exemplo.
- Busca por marca/modelo, filtro por carroceria e orçamento, ordenação.
- Favoritos persistidos no navegador.
- Modal com informações e manifestação de interesse simulada.

Os valores e especificações são dados de exemplo. Nenhuma compra, cadastro, envio de mensagens ou integração financeira é realizada. A versão estática não usa PHP ou banco de dados; os arquivos antigos não foram atualizados nem auditados.

## Executar
Abra `index.html` com Live Server ou:
```bash
python -m http.server 8000
```
Acesse http://localhost:8000.

Os testes da lógica estão no pacote separado do repositório e-commerce_carro.

## Publicar
Esta pasta é uma cópia da versão estática para o portfólio. O repositório e-commerce_carro pode ser publicado separadamente em /docs. NÃO use o projeto legado PHP em produção sem revisar credenciais, consultas e segurança.
