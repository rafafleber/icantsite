# Análise da referência e decisões originais

## Estrutura observada

A referência utiliza uma arquitetura de e-commerce direta e editorial:

- Barra promocional repetitiva.
- Cabeçalho claro e minimalista.
- Menu lateral no mobile.
- Símbolo central isolado.
- Busca, conta e carrinho.
- Banners principais de coleção.
- Bloco de diferenciais.
- Vitrine de produtos.
- Links para comunidade e redes sociais.
- Newsletter.
- Manifesto tipográfico repetido.
- Rodapé com links institucionais e área do cliente.

## Elementos reproduzidos como lógica, não como cópia

- Cabeçalho com composição central.
- Símbolo animado no centro.
- Ritmo editorial preto e branco.
- Navegação lateral animada.
- Rodapé de alto impacto com símbolo central e tipografia contornada.
- Barra promocional contínua.
- Seções amplas e vitrines horizontais.

## Diferenças obrigatórias

- Nome, slogan e símbolo da ICANT.
- Textos originais ou marcados como exemplo.
- Imagens próprias/temporárias.
- Componentes desenvolvidos do zero.
- Fluxo exclusivo de encomendas.
- Cupom por encomenda.
- Editor visual e painel administrativo próprios.
- Importador Red DROP.
- Identidade visual e estrutura de dados independentes.

## Hipóteses

Comportamentos internos não visíveis publicamente, regras comerciais, integrações, painel administrativo e lógica de checkout da referência não foram presumidos. O projeto usa implementações próprias e configuráveis.

## Mapa de páginas

```text
/                       página inicial
/shop                   catálogo
/produto/[slug]          detalhe do produto
/drops                  drops
/outfits                montagem de outfit
/encomendas             catálogo e solicitação de encomendas
/carrinho                carrinho
/cadastro                cadastro
/login                   login
/verificar-email         código enviado por e-mail
/conta                   conta, cupons, pedidos e encomendas
/contato                 contato
/politicas/[slug]        páginas institucionais
/admin                   dashboard
/admin/editor            editor visual
/admin/produtos          produtos, variações e estoque
/admin/encomendas        gestão de encomendas
/admin/importar          importador Red DROP
/admin/configuracoes     identidade e configuração completa
```

## Componentes principais

- `Header`
- `LogoLoader`
- `SearchOverlay`
- `CartDrawer`
- `DynamicSections`
- `ProductCard`
- `ProductDetail`
- `PreorderClient`
- `NewsletterSignup`
- `FooterExperience`
- `AdminShell`
- `VisualEditor`
- `ProductsAdmin`
- `OrdersAdmin`
- `ImporterAdmin`
- `SettingsAdmin`

## Animações

- Virada lateral 3D da logo central.
- Loader com escala, blur e fade.
- Menu mobile deslizante.
- Overlay de busca.
- Carrinho lateral.
- Entrada de seções por rolagem.
- Parallax leve no símbolo do rodapé.
- Texto contornado em marquee.
- Hover e feedback em cards e botões.
- Fallback completo para redução de movimento.
