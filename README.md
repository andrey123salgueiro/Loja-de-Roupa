# NØR Studio — Template Comercial de Moda (00Brother)

Storefront editorial minimalista desenvolvido como template comercial reutilizável pela agência digital **00Brother**, pronto para versionamento no GitHub e deploy na Vercel.

---

## Tecnologias

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS v4**
- **React Router DOM v7**
- **Lucide React** (ícones)

---

## Estrutura do Projeto

```text
src/
├── assets/images/        # Imagens editoriais e de catálogo
├── components/           # Header, Footer, CartDrawer, SearchOverlay, ProductCard, SafeImage
│   └── home/             # Seções modulares da página inicial
├── config/
│   └── store.ts          # Configuração central da marca (cores, textos, contatos, links)
├── context/
│   └── StoreContext.tsx  # Estado global da sacola, favoritos e painéis
├── data/
│   └── products.ts       # Base de dados dos produtos (separada da UI)
├── hooks/                # Hooks reutilizáveis (título SEO, Escape, scroll lock)
├── pages/                # Páginas (Home, Catálogo, Produto, Favoritos, Checkout, Sobre, Contato, Políticas)
├── services/             # Persistência validada em localStorage e consultas de catálogo
├── types/                # Tipagens TypeScript da loja
└── utils/                # Formatação monetária e validações de entrada/URL
```

---

## Como Personalizar para um Novo Cliente (00Brother)

1. **Identidade, paleta, textos e contatos (`src/config/store.ts`)**:
   - Altere `STORE_CONFIG.brand` (`name`, `wordmark`, `logoImageUrl`, `storageKeyPrefix`, `orderCodePrefix`, `copyright`).
   - Ajuste `STORE_CONFIG.theme.colors` e `STORE_CONFIG.theme.fonts` (as variáveis CSS `--color-*` e `--font-*` são sincronizadas automaticamente na inicialização).
   - Edite `STORE_CONFIG.contact`, `STORE_CONFIG.social`, `STORE_CONFIG.navigation`, `STORE_CONFIG.hero`, `STORE_CONFIG.editorial`, `STORE_CONFIG.benefits` e `STORE_CONFIG.policies`.
2. **Catálogo de produtos (`src/data/products.ts`)**:
   - Adicione, remova ou edite itens mantendo os campos tipados em `src/types/store.ts`.
   - Defina `hasSizeVariations: true` para peças que exigem seleção obrigatória de tamanho.
3. **Metadados e Favicon (`index.html` e `public/favicon.svg`)**:
   - Atualize o `<title>` inicial, `<meta name="description">`, Open Graph e o SVG do favicon.

---

## Instalação e Execução Local

```bash
npm install
npm run dev
```

O servidor local será iniciado em `http://localhost:3000`.

### Verificação e Build de Produção

```bash
npm run lint
npm run build
```

A saída otimizada será gerada em `dist/`.

---

## Publicação na Vercel

O projeto já inclui `vercel.json` com regra de rewrite para suportar rotas de Single Page Application (`/produtos`, `/produto/:slug`, `/favoritos`, `/checkout`, `/sobre`, `/contato`, `/institucional/:slug`).

Configuração recomendada na Vercel:
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

---

## Observações de Segurança e Próximas Integrações

- **Versão atual (frontend estático)**: sacola, favoritos e inscrição demonstrativa de newsletter são persistidos apenas no navegador (`localStorage`), validados contra o catálogo de produtos para evitar inconsistências ou manipulação de preços.
- **Checkout demonstrativo**: não coleta dados de cartão nem processa pagamentos reais.
- **Integrações futuras que exigem backend**:
  - Gateway de pagamento (Stripe, Pagar.me, Mercado Pago) com webhooks assinados no servidor.
  - Autenticação real de usuários, histórico de pedidos e controle de estoque em banco de dados.
  - Envio real de e-mails transacionais, newsletter e formulário de contato via API server-side.
- **Variáveis de ambiente**: o arquivo `.env.example` documenta variáveis reservadas do ambiente de execução; nenhuma chave privada deve ser prefixada com `VITE_` ou exposta no bundle frontend.
