# Tarefa Mestre do Codex — Landing Page Os Carvalhos

## Missão

Construir uma nova versão premium da página atualmente publicada em:

`https://oscarvalhosdorecreio.com/oscarvalhosdorecreiohomecenter.html`

O resultado deve permanecer **uma única landing page pública**, rápida, responsiva e orientada à conversão. Não criar portal, e-commerce, checkout, login, páginas individuais de produto, páginas por bairro ou blog separado.

## Fluxo obrigatório

1. Auditar o site atual e registrar o que será preservado, corrigido e substituído.
2. Criar branch `feature/landing-page-premium-v1`.
3. Não alterar produção nem fazer push direto na `main`.
4. Implementar a nova landing page em ambiente local/de preview.
5. Executar testes e registrar resultados.
6. Abrir pull request em modo draft para aprovação.

Criar:

- `docs/AUDITORIA-LANDING-PAGE.md`
- `docs/PLANO-DE-RESTAURACAO.md`
- `docs/GUIA-DE-ATUALIZACAO.md`
- `docs/CHECKLIST-DE-HOMOLOGACAO.md`

## Direção visual

- Aparência premium, moderna, comercial e impactante.
- Azul predominante: `#141B7A` e `#0A1A66`.
- Branco e cinza claro como apoio.
- Amarelo apenas em pequenos destaques e CTAs.
- Grandes áreas azuis, tipografia forte, espaços generosos, cards elegantes e fotografias amplas.
- Sem aparência de template genérico.
- Sem animações pesadas, vídeo automático ou bibliotecas desnecessárias.
- Não deformar logotipos nem imagens de produtos.

## Estrutura da única página

1. Barra superior com entrega expressa, condomínios, aluguel, WhatsApp e endereço.
2. Cabeçalho com logo, navegação por âncoras e CTA “Solicitar orçamento”.
3. Hero de alto impacto com foto real da loja ou placeholder identificado.
4. Busca de produtos no cliente.
5. Cards de categorias que filtram produtos na própria página.
6. Grade inicial com 30 produtos sem preços.
7. Diferenciais da empresa.
8. Serviços: entrega, condomínios, aluguel, assistência e orientação.
9. Marcas confirmadas.
10. Dicas para obra e reforma exibidas na mesma página por acordeões ou modais acessíveis.
11. Avaliações reais e link para Google.
12. História resumida.
13. Atendimento regional em texto natural.
14. Localização, mapa, horários, telefone, WhatsApp e Instagram.
15. Rodapé com copyright automático.

## Categorias iniciais

- Construção
- Tintas
- Pisos e revestimentos
- Ferramentas
- Elétrica
- Hidráulica
- Impermeabilização
- Iluminação
- Banheiro
- Cozinha
- Jardim
- Organização
- Ferragens
- EPIs
- Utilidades

## Produtos

A planilha oficial será armazenada em `data/produtos-fonte.xlsx`. Usá-la como fonte para selecionar 30 produtos reais e variados.

Regras:

- Sem preços.
- Não inventar marca, código, disponibilidade, especificação ou estoque.
- Quando faltar informação, deixar o campo vazio ou marcar como aguardando confirmação.
- Usar imagens provisórias claramente identificadas até a substituição por fotos oficiais.
- Criar estrutura de dados simples, preferencialmente `data/produtos.json`.
- Busca por nome, marca, categoria, aplicação e palavra parcial.
- CTA por produto: “Consultar disponibilidade”.
- Mensagem do WhatsApp: `Olá! Vi o produto [NOME DO PRODUTO] no site dos Os Carvalhos e gostaria de consultar disponibilidade e condições.`
- Validar IDs duplicados, categorias inválidas, imagens ausentes e campos obrigatórios.

## Conteúdo recorrente

Preparar dados e componentes para:

- adicionar 10 produtos por sábado;
- inserir dois conteúdos por semana;
- manter tudo dentro da mesma landing page;
- limitar o volume exibido para não comprometer desempenho;
- documentar o processo em `docs/GUIA-DE-ATUALIZACAO.md`.

## Google Ads e conversão

Preparar eventos, sem inventar IDs de conta, para:

- clique no WhatsApp principal;
- clique no WhatsApp de produto;
- clique no telefone;
- clique em Como chegar;
- uso da busca;
- filtro de categoria;
- abertura de conteúdo;
- envio de formulário, caso exista.

Preservar parâmetros UTM e permitir entrada por âncoras como `#produtos`, `#tintas`, `#pisos`, `#ferramentas`, `#aluguel`, `#condominios` e `#localizacao`.

## SEO técnico

Implementar:

- HTML semântico;
- um H1 principal;
- H2/H3 organizados;
- title e meta description;
- canonical;
- Open Graph;
- favicon;
- robots.txt;
- sitemap.xml;
- alt text;
- JSON-LD válido para Organization, LocalBusiness e WebSite;
- dados consistentes de nome, endereço e telefone;
- links internos por âncora;
- conteúdo regional natural, sem repetição artificial de bairros.

Título sugerido:

`Home Center no Recreio | Materiais de Construção, Tintas, Pisos e Ferramentas | Os Carvalhos`

Meta description sugerida:

`Encontre materiais de construção, tintas, pisos, ferramentas, elétrica, hidráulica, decoração e aluguel de equipamentos nos Os Carvalhos do Recreio. Solicite seu orçamento pelo WhatsApp.`

Não incluir preço, estoque, oferta ou avaliações no schema sem dados confirmados.

## Performance e acessibilidade

- Mobile first.
- Imagens WebP/AVIF e responsivas.
- Lazy loading abaixo da dobra.
- Reservar dimensões das imagens.
- JavaScript mínimo.
- Sem rolagem horizontal.
- Contraste adequado.
- Navegação por teclado.
- Foco visível.
- Labels e ARIA corretos.
- Respeitar `prefers-reduced-motion`.
- Testar em 360, 390, 768, 1024, 1366 e 1440 px.

## Dados oficiais iniciais

- Empresa: Os Carvalhos do Recreio Home Center
- Endereço: Rua Professora Edna Côrte Silveira, 46 — Recreio dos Bandeirantes — Rio de Janeiro
- WhatsApp: (21) 98436-0453
- Instagram: @oscarvalhosdorecreio
- Segunda a sexta: 7h às 18h
- Sábado: 8h às 15h30
- Domingo: fechado

Marcar qualquer divergência encontrada como “aguardando confirmação”.

## Proibições

- Não publicar em produção.
- Não apagar o site atual.
- Não criar mais de uma landing page pública.
- Não criar checkout, login, painel ou banco de dados nesta fase.
- Não criar páginas por bairro ou por produto.
- Não inventar produtos, preços, avaliações, contatos ou horários.
- Não usar imagens ou logos sem autorização.
- Não misturar este projeto com o Assistente de Vendas IA nesta fase.

## Critérios de conclusão

Entregar no pull request:

- auditoria do site atual;
- landing page completa;
- 30 produtos reais selecionados da planilha;
- busca e filtros;
- placeholders de imagem identificados;
- SEO técnico;
- eventos preparados;
- documentação;
- testes e resultados;
- capturas desktop e mobile;
- instruções de preview, publicação e restauração;
- lista objetiva de dados ainda pendentes de confirmação.
