# ICANT Commerce Studio — versão Netlify

> Para publicar, leia primeiro `NETLIFY_LEIA_PRIMEIRO.txt`. O arquivo `netlify.toml` na raiz define o diretório, o comando de build e a saída automaticamente.

# ICANT Commerce Studio

Projeto original de e-commerce streetwear com loja responsiva, editor visual, painel administrativo, encomendas, verificação de e-mail por código, cupons, importador de produtos e base para APK Android.

A referência visual foi usada apenas para estudar arquitetura, ritmo, composição, cabeçalho centralizado, rodapé editorial e microinterações. Código, textos, componentes e identidade deste projeto são próprios da ICANT.

## Principais recursos

- Next.js com App Router, React e TypeScript.
- Loja responsiva para desktop, tablet e celular.
- Cabeçalho com símbolo central animado, incluindo efeito de virar de um lado para o outro.
- Loader inicial configurável e compatível com `prefers-reduced-motion`.
- Home modular montada a partir de seções editáveis.
- Editor visual com criação, exclusão, ordenação e ativação de seções.
- Canvas livre com textos, imagens, botões, logos e formas posicionáveis.
- Controle de posição X/Y, largura, altura, rotação, opacidade, camada, cor e animação.
- Configuração avançada completa por JSON com backup e restauração.
- Catálogo, busca, filtros, detalhes do produto, carrinho persistente e checkout preparado para Mercado Pago.
- Produtos com cores, tamanhos, SKU, estoque geral e estoque por variação.
- Produtos normais e produtos disponíveis apenas por encomenda.
- Cadastro e login com Firebase Authentication.
- Verificação de cadastro por código de seis dígitos enviado pelo Gmail SMTP.
- Encomenda protegida por autenticação e confirmação de e-mail.
- Cupom individual gerado depois do registro da encomenda.
- Painel para acompanhar e mudar o status das encomendas.
- Importador especial de links com proteção contra SSRF.
- Leitura de parâmetros de URL, JSON, JSON-LD, Open Graph e metadados de produto.
- Upload de imagens no Firebase Storage.
- Firestore Security Rules e Storage Rules incluídas.
- Estrutura para transformar o site em APK Android com Capacitor.

## Estrutura

```text
app/
  admin/                 painel administrativo
  api/                   rotas protegidas do servidor
  cadastro/              criação de conta
  verificar-email/       confirmação do código
  encomendas/            catálogo e solicitação de encomendas
  produto/[slug]/        produto individual
  politicas/[slug]/      páginas institucionais
components/
  admin/                  editor, produtos, pedidos, importador e configurações
  auth/                   autenticação, proteção e verificação
  store/                  header, footer, home, carrinho, busca e vitrines
hooks/                    sincronização com Firestore
lib/                      tipos, validação, Firebase, importador e e-mail
stores/                   estado persistente do carrinho
public/brand/             logos e símbolos substituíveis
public/demo/              imagens temporárias
scripts/                  criação da permissão de administrador
```

## Instalação

Requisitos: Node.js 20 ou superior, npm e uma conta Firebase.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abra `http://localhost:3000`.

## Variáveis de ambiente

Copie `.env.example` para `.env.local` e preencha:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

FIREBASE_ADMIN_PROJECT_ID=
FIREBASE_ADMIN_CLIENT_EMAIL=
FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"

NEXT_PUBLIC_SITE_URL=http://localhost:3000
GMAIL_USER=
GMAIL_APP_PASSWORD=
MERCADO_PAGO_ACCESS_TOKEN=
IMPORT_ALLOWED_HOSTS=
ADMIN_EMAIL=
```

### Gmail

Use uma senha de app da conta Google, não a senha normal. O servidor envia o código de seis dígitos e armazena somente hash, salt, expiração, limite de reenvio e contador de tentativas.

## Firebase

1. Crie um projeto no Firebase.
2. Ative Authentication por e-mail e senha.
3. Crie o Firestore.
4. Ative o Storage.
5. Crie uma credencial de conta de serviço para o Firebase Admin.
6. Preencha as variáveis de ambiente.
7. Publique as regras:

```bash
npx firebase-tools login
npx firebase-tools use SEU_PROJECT_ID
npx firebase-tools deploy --only firestore:rules,storage
```

## Criar o primeiro administrador

Crie a conta normalmente no site e depois execute:

```bash
ADMIN_EMAIL=seuemail@gmail.com npm run set-admin
```

Saia e entre novamente. O token será atualizado e `/admin` será liberado.

## Como personalizar

### Logo principal e símbolo central

Arquivos padrão:

```text
public/brand/logo-symbol.png
public/brand/logo-symbol-white.png
public/brand/logo-wordmark.svg
```

Também é possível alterar a URL da logo no painel:

```text
/admin/configuracoes
```

A animação do símbolo central aceita:

- `flipY`: vira lateralmente, como solicitado.
- `spin`: rotação contínua.
- `float`: movimento vertical leve.
- `none`: sem animação.

Duração, tamanho, altura do cabeçalho e ativação são editáveis no painel.

### Editor visual

Acesse:

```text
/admin/editor
```

É possível:

- Criar seções.
- Reordenar seções.
- Ativar ou ocultar uma seção.
- Editar título, subtítulo, texto, imagem, botão e fundo.
- Criar um canvas livre.
- Adicionar elementos em qualquer posição.
- Controlar animação, rotação, opacidade e camada.

Para campos que ainda não possuem controle gráfico, use o JSON completo em `/admin/configuracoes`.

### Textos marcados como exemplo

Todos os conteúdos ainda não definidos pelo proprietário aparecem como:

```text
EX: O QUE EU TENHO QUE PÔR
```

Substitua esses textos no editor ou no painel de configurações.

## Encomendas

Fluxo implementado:

1. O administrador marca o produto como `Aceita encomenda`.
2. O cliente cria uma conta.
3. O sistema envia um código pelo Gmail.
4. O cliente confirma o código no site.
5. O cliente seleciona produto, cor, tamanho e observações.
6. A API registra a encomenda no Firestore.
7. Um cupom individual é criado.
8. O administrador acompanha o pedido em `/admin/encomendas`.
9. O cliente acompanha pela área da conta.

A solicitação não confirma disponibilidade automaticamente. O administrador deve confirmar fornecedor, preço final e prazo.

## Importador Red DROP

Acesse:

```text
/admin/importar
```

O importador aceita links HTTPS públicos e tenta extrair:

- Nome.
- Descrição.
- Preço.
- Preço antigo.
- Marca.
- Categoria.
- Até oito imagens.

Ele suporta parâmetros no link, respostas JSON, JSON-LD de produto, Open Graph e meta tags comuns.

O formato exato do conversor Red DROP precisa ser validado com um link real. Quando o conversor não expõe dados públicos, adicione um adaptador em:

```text
lib/importer.ts
```

Use `IMPORT_ALLOWED_HOSTS` para permitir apenas domínios específicos em produção.

## Vercel

1. Suba a pasta no GitHub.
2. Importe o repositório na Vercel.
3. Cadastre todas as variáveis de ambiente.
4. Execute o deploy.
5. Atualize `NEXT_PUBLIC_SITE_URL` com o domínio final.

Comandos locais:

```bash
npm run typecheck
npm run lint
npm run build
```

## Cloudflare

As rotas de servidor usam runtime Node.js. Para Cloudflare Workers, utilize OpenNext for Cloudflare ou mantenha o frontend no Cloudflare e as APIs na Vercel/Firebase Functions. A opção mais simples e estável para esta versão é Vercel + Firebase.

## APK Android

A configuração do Capacitor está em `capacitor.config.ts`. Depois de publicar o site em HTTPS:

```bash
CAPACITOR_SERVER_URL=https://seu-dominio.com npm run cap:init
CAPACITOR_SERVER_URL=https://seu-dominio.com npm run cap:sync
npm run cap:open
```

Abra o projeto no Android Studio e gere o APK/AAB. O APK utiliza o site publicado como aplicação remota, mantendo painel, produtos e configurações sincronizados sem recompilar a cada mudança de conteúdo.

## Segurança incluída

- Senhas administradas pelo Firebase Authentication.
- Nenhuma senha administrativa armazenada em texto puro.
- Custom Claim `admin` para autorização.
- Verificação de token nas APIs privadas.
- Código de e-mail armazenado com `scrypt`, salt e expiração.
- Limite de tentativas e intervalo de reenvio.
- Regras do Firestore e Storage.
- Validação Zod nas APIs.
- Importador com HTTPS obrigatório, bloqueio de IPs privados, limite de resposta e timeout.
- Upload limitado por tamanho e tipo de arquivo.
- Links externos filtrados.
- Segredos apenas no servidor.

## Checklist funcional

- [ ] Firebase configurado.
- [ ] Regras publicadas.
- [ ] Gmail e senha de app configurados.
- [ ] Primeiro administrador criado.
- [ ] Logo substituída.
- [ ] Textos `EX:` substituídos.
- [ ] Produtos cadastrados.
- [ ] Variações e estoque revisados.
- [ ] Produto de encomenda testado.
- [ ] Cupom testado.
- [ ] Contato e políticas preenchidos.
- [ ] Mercado Pago configurado, caso seja utilizado.
- [ ] Domínios do importador restringidos.

## Checklist responsivo

- [ ] 320 px.
- [ ] 375 px.
- [ ] 430 px.
- [ ] 768 px.
- [ ] 1024 px.
- [ ] 1366 px.
- [ ] 1920 px.
- [ ] Ultrawide.
- [ ] Menu mobile.
- [ ] Carrinho lateral.
- [ ] Busca.
- [ ] Formulários com teclado.
- [ ] Editor administrativo em tablet.

## Checklist de desempenho

- [ ] Imagens convertidas para WebP/AVIF.
- [ ] Imagens remotas com dimensões corretas.
- [ ] Vídeos comprimidos e sem autoplay com som.
- [ ] Fontes locais ou com preload controlado.
- [ ] Lighthouse executado após inserir os conteúdos finais.
- [ ] Analytics e pixels carregados somente com consentimento quando necessário.

## Observação de validação

A estrutura de código foi verificada sintaticamente. A instalação completa das dependências não terminou neste ambiente por lentidão do registro de pacotes; execute `npm install`, `npm run typecheck` e `npm run build` no computador ou no GitHub Actions antes da publicação definitiva.
