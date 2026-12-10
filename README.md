# NØR Studio — Template Comercial de Moda (00Brother)

Storefront editorial minimalista desenvolvido como template comercial reutilizável pela agência digital **00Brother**, pronto para versionamento no GitHub e deploy na Vercel.

---

## Tecnologias

- **React 19** + **TypeScript** (`strict: true`)
- **Vite 8**
- **Tailwind CSS v4**
- **React Router DOM v7**
- **Lucide React** (ícones)

---

## Estrutura do Projeto

```text
public/
└── favicon.svg           # Favicon SVG minimalista
src/
├── assets/images/        # Imagens editoriais e de catálogo empacotadas via ES imports
├── components/           # Header, Footer, CartDrawer, SearchOverlay, ProductCard, SafeImage
│   └── home/             # Seções modulares da página inicial
├── config/
│   └── store.ts          # Configuração central da marca (cores, textos, contatos, filtros, políticas)
├── context/
│   └── StoreContext.tsx  # Estado global da sacola, favoritos e painéis
├── data/
│   └── products.ts       # Base de dados dos produtos (separada da UI)
├── hooks/                # Hooks reutilizáveis (título SEO, Escape, scroll lock, foco em diálogos)
├── pages/                # Páginas (Home, Catálogo, Produto, Favoritos, Checkout, Sobre, Contato, Políticas)
├── services/             # Persistência validada, catálogo e contratos de checkout
├── types/                # Tipagens TypeScript da loja
└── utils/                # Formatação monetária e validações de entrada/URL
```

---

## Estratégia de Assets

- As imagens em `src/assets/images/` são importadas via **ES module imports** em `src/config/store.ts`, permitindo que o Vite gere nomes com hash (`dist/assets/*-[hash].jpg`) para cache imutável na Vercel.
- O plugin auxiliar `copy-unbundled-src-assets` permanece em `vite.config.ts` apenas para preservar compatibilidade caso novos assets sejam referenciados por caminho direto durante o desenvolvimento.

---

## Como Personalizar para um Novo Cliente (00Brother)

1. **Identidade, paleta, textos, filtros e políticas (`src/config/store.ts`)**:
   - Altere `STORE_CONFIG.brand` (`name`, `wordmark`, `logoImageUrl`, `storageKeyPrefix`, `orderCodePrefix`, `copyright`).
   - Ajuste `STORE_CONFIG.theme.colors` e `STORE_CONFIG.theme.fonts` (sincronizados automaticamente para `--color-*` e `--font-*`).
   - Edite `STORE_CONFIG.contact`, `STORE_CONFIG.social`, `STORE_CONFIG.navigation`, `STORE_CONFIG.catalog`, `STORE_CONFIG.hero`, `STORE_CONFIG.editorial`, `STORE_CONFIG.benefits` e `STORE_CONFIG.policies`.
2. **Catálogo de produtos (`src/data/products.ts`)**:
   - Adicione, remova ou edite peças mantendo a tipagem em `src/types/store.ts`.
   - Defina `hasSizeVariations: true` para itens que exigem escolha obrigatória de tamanho.
3. **Metadados e Favicon (`index.html` e `public/favicon.svg`)**:
   - Atualize `<title>`, `<meta name="description">`, Open Graph e o ícone em `public/favicon.svg`.

---

## Instalação, Testes e Build

```bash
# Instalar dependências
npm install

# Rodar servidor de desenvolvimento (porta 3000)
npm run dev

# Verificar tipagem TypeScript (strict)
npm run lint

# Executar testes unitários dos serviços e validações
bun test

# Gerar build de produção (pasta dist/)
npm run build
```

---

## Publicação na Vercel

O repositório inclui `vercel.json` com rewrite para suportar rotas SPA (`/produtos`, `/produto/:slug`, `/favoritos`, `/checkout`, `/sobre`, `/contato`, `/institucional/:slug`).

1. Envie o repositório para o GitHub.
2. Importe o projeto na Vercel com:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Não são necessárias variáveis de ambiente secretas para publicar esta versão frontend.

---

## Segurança e Próximas Integrações

- **Persistência local segura**: sacola e favoritos em `localStorage` passam por validação de schema e reidratação contra `PRODUCTS` (`src/services/storage.ts`), descartando itens inválidos e mantendo preços sempre vinculados ao catálogo oficial.
- **Checkout pré-integração**: o módulo `src/services/checkout.ts` define o contrato `PaymentGatewayAdapter` para futura conexão server-side (`/api/checkout`) com Stripe, Pagar.me ou Mercado Pago; esta versão não coleta dados financeiros nem conclui pagamentos reais.
- **Integrações futuras que exigem backend**: processamento de pagamentos com webhooks assinados, autenticação de clientes, estoque em banco de dados e disparo real de e-mails.
