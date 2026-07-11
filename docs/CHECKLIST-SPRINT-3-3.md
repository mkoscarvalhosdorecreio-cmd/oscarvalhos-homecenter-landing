# Checklist — Sprint 3.3

## Escopo concluído

- [x] Landing page única mantida, sem páginas internas.
- [x] Vitrine institucional implementada com produtos carregados por `data/produtos.json`.
- [x] Aproximadamente 30 produtos iniciais cadastrados, sem preços, estoque ou promoções.
- [x] Cards com placeholder de imagem oficial, nome, categoria, marca quando confirmada, descrição breve e CTA “Solicitar orçamento”.
- [x] Busca integrada à vitrine por nome, categoria e marca, com filtro instantâneo.
- [x] Filtros de categoria na própria seção, sem navegação para páginas internas.
- [x] Seção “Por que escolher a Os Carvalhos?” com dados confirmados e placeholders para validação.
- [x] Layout mobile first, moderno e institucional, sem aparência de marketplace ou checkout.

## Dados que ainda dependem de validação

- [ ] Fotos oficiais dos produtos e da loja.
- [ ] Marcas de produtos não confirmadas.
- [ ] Afirmações comerciais como grande variedade, atendimento especializado, entrega rápida e atendimento para condomínios.
- [ ] Descrições técnicas, aplicações, medidas, cores e linhas específicas de cada produto.

## Evidências

- Preview local usado: `python3 -m http.server 4173`.
- Prints desktop/mobile: pendentes no ambiente; tentativa com Playwright bloqueada por erro 403 no registry npm. O preview funcional foi validado por servidor HTTP local e carregamento do JSON.
