import heroCampaignImg from '../assets/images/nor_hero_campaign_1796823378666.jpg';
import femininoDressImg from '../assets/images/nor_cat_feminino_dress_1796823379975.jpg';
import masculinoShirtImg from '../assets/images/nor_cat_masculino_shirt_1796823379077.jpg';
import jacketHoodieImg from '../assets/images/nor_prod_jacket_hoodie_1796823380057.jpg';
import widelegTeeImg from '../assets/images/nor_prod_wideleg_tee_1796823379222.jpg';
import acessoriosSetImg from '../assets/images/nor_cat_acessorios_1796823380549.jpg';
import type { CategoryHighlight, NavItem, PolicyDocument, ProductCategory } from '../types/store';

export const STORE_ASSETS = {
  heroCampaign: heroCampaignImg,
  femininoDress: femininoDressImg,
  masculinoShirt: masculinoShirtImg,
  jacketHoodie: jacketHoodieImg,
  widelegTee: widelegTeeImg,
  acessoriosSet: acessoriosSetImg,
} as const;

export const STORE_CONFIG = {
  brand: {
    name: 'NØR Studio',
    wordmark: 'NØR STUDIO',
    logoImageUrl: '',
    storageKeyPrefix: 'nor_studio',
    orderCodePrefix: 'NOR-DEMO',
    tagline: 'Moda contemporânea, minimalismo, sofisticação e elegância.',
    agencyName: '00Brother',
    agencyLabel: 'Template comercial desenvolvido pela 00Brother',
    copyright: '© 2026 NØR Studio. Todos os direitos reservados.',
    footerDescription:
      'Peças essenciais de alfaiataria contemporânea e linhas atemporais desenhadas para durar além das estações.',
  },

  theme: {
    colors: {
      white: '#FFFFFF',
      black: '#171717',
      beige: '#E9E3DA',
      lightGray: '#F5F5F3',
      secondaryText: '#777777',
    },
    fonts: {
      display: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
      body: "'Manrope', -apple-system, BlinkMacSystemFont, sans-serif",
    },
  },

  contact: {
    email: 'atendimento@norstudio.exemplo',
    phone: '(11) 90000-0000',
    whatsappNumber: '5511900000000',
    whatsappDefaultMessage: 'Olá, gostaria de saber mais sobre a coleção NØR Studio.',
    location: 'São Paulo — Showroom Demonstrativo',
    hours: 'Segunda a sexta, das 9h às 18h',
  },

  social: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Pinterest', href: 'https://pinterest.com' },
    { label: 'TikTok', href: 'https://tiktok.com' },
  ],

  navigation: [
    { label: 'Novidades', to: '/produtos?colecao=novidades' },
    { label: 'Feminino', to: '/produtos?categoria=feminino' },
    { label: 'Masculino', to: '/produtos?categoria=masculino' },
    { label: 'Acessórios', to: '/produtos?categoria=acessorios' },
    { label: 'Coleções', to: '/produtos?colecao=colecoes' },
  ] satisfies NavItem[],

  catalog: {
    eyebrow: 'NØR STUDIO · ACERVO',
    aboutNavLabel: 'Conheça a marca',
    categoryFilters: [
      { value: 'all', label: 'Todos' },
      { value: 'feminino', label: 'Feminino' },
      { value: 'masculino', label: 'Masculino' },
      { value: 'acessorios', label: 'Acessórios' },
    ] satisfies { value: 'all' | ProductCategory; label: string }[],
    sizeFilters: ['all', 'PP', 'P', 'M', 'G', 'GG', 'Único'] as const,
    priceRanges: [
      { value: 'all', label: 'Todas as faixas' },
      { value: 'under-250', label: 'Até R$ 250' },
      { value: '250-500', label: 'De R$ 250,01 a R$ 500' },
      { value: 'over-500', label: 'Acima de R$ 500' },
    ] as const,
  },

  hero: {
    eyebrow: 'NOVA COLEÇÃO',
    titleLines: ['MENOS EXCESSO.', 'MAIS IDENTIDADE.'],
    subtitle: 'Descubra peças que traduzem personalidade, autenticidade e estilo.',
    primaryCta: { label: 'EXPLORAR COLEÇÃO', to: '/produtos' },
    secondaryCta: { label: 'CONHEÇA A NØR', to: '/sobre' },
    image: {
      src: STORE_ASSETS.heroCampaign,
      alt: 'Campanha editorial apresentando casacos minimalistas em espaço arquitetônico',
    },
  },

  categorySection: {
    eyebrow: 'CURADORIA',
    title: 'EXPLORE POR CATEGORIA',
    items: [
      {
        id: 'feminino',
        title: 'FEMININO',
        subtitle: 'Alfaiataria fluida e formas essenciais',
        ctaLabel: 'Ver feminino',
        to: '/produtos?categoria=feminino',
        image: {
          src: STORE_ASSETS.femininoDress,
          alt: 'Categoria Feminino com vestido midi preto e blazer de linho bege',
        },
      },
      {
        id: 'masculino',
        title: 'MASCULINO',
        subtitle: 'Proporções amplas e tecidos encorpados',
        ctaLabel: 'Ver masculino',
        to: '/produtos?categoria=masculino',
        image: {
          src: STORE_ASSETS.masculinoShirt,
          alt: 'Categoria Masculino com camisa oversized off-white e calça de alfaiataria',
        },
      },
      {
        id: 'acessorios',
        title: 'ACESSÓRIOS',
        subtitle: 'Objetos cotidianos em couro e algodão',
        ctaLabel: 'Ver acessórios',
        to: '/produtos?categoria=acessorios',
        image: {
          src: STORE_ASSETS.acessoriosSet,
          alt: 'Categoria Acessórios com bolsa estruturada preta e boné bege',
        },
      },
    ] satisfies CategoryHighlight[],
  },

  featuredSection: {
    eyebrow: 'CURADORIA ESSENCIAL',
    title: 'SELEÇÃO DA TEMPORADA',
    ctaLabel: 'VER TODO O CATÁLOGO',
    ctaTo: '/produtos',
  },

  editorial: {
    eyebrow: 'MANIFESTO NØR',
    caption: 'Editorial Outono · Essência da marca',
    title: 'VISTA-SE DE VOCÊ.',
    body: 'Acreditamos que estilo não é sobre seguir tendências. É sobre encontrar aquilo que representa quem você é.',
    supportingBody:
      'Cada corte, costura e gramatura nasce da busca pela permanência: roupas silenciosas na forma, expressivas na presença.',
    ctaLabel: 'DESCUBRA NOSSA ESSÊNCIA',
    ctaTo: '/sobre',
    primaryImage: {
      src: STORE_ASSETS.femininoDress,
      alt: 'Editorial Vista-se de Você com silhueta minimalista em tons neutros',
    },
    secondaryImage: {
      src: STORE_ASSETS.masculinoShirt,
      alt: 'Detalhe editorial de camisaria contemporânea em algodão orgânico',
    },
  },

  benefits: [
    {
      id: 'shipping',
      title: 'ENTREGA PARA TODO O BRASIL.',
      description: 'Envio rastreado com cálculo estimado na sacola e checkout.',
    },
    {
      id: 'payment',
      title: 'PAGAMENTO SEGURO.',
      description: 'Estrutura preparada para integração com gateway certificado.',
    },
    {
      id: 'exchange',
      title: 'TROCA SIMPLIFICADA.',
      description: 'Primeira solicitação facilitada dentro do prazo da política da loja.',
    },
    {
      id: 'support',
      title: 'ATENDIMENTO PERSONALIZADO.',
      description: 'Suporte direto por e-mail ou WhatsApp para medidas e dúvidas.',
    },
  ],

  newsletter: {
    title: 'FIQUE POR DENTRO.',
    description: 'Receba novidades, lançamentos e conteúdos exclusivos da NØR Studio.',
    placeholder: 'Seu melhor e-mail',
    ctaLabel: 'CADASTRAR',
    demoNotice: 'Demonstração local: o endereço é salvo apenas no navegador, sem envio externo.',
  },

  shipping: {
    freeShippingThreshold: 590,
    standardPrice: 24.9,
    expressPrice: 44.9,
    deliverySummary:
      'Entregas em todo o território nacional com despacho em até 2 dias úteis após confirmação.',
    exchangeSummary:
      'Solicitações de troca ou devolução em até 7 dias corridos após o recebimento, conforme política demonstrativa.',
  },

  checkout: {
    eyebrow: 'AMBIENTE DEMONSTRATIVO DE PRÉ-INTEGRAÇÃO',
    title: 'REVISÃO DO PEDIDO',
    disclaimer:
      'Esta tela é uma pré-visualização demonstrativa preparada para futura conexão com gateway de pagamento e backend. Nenhum pedido é finalizado, nenhuma cobrança é efetuada e nenhum dado financeiro é solicitado.',
    paymentPlaceholder:
      'Espaço reservado para conexão com provedor de pagamentos (Pix, cartão ou checkout hospedado) na implantação comercial do cliente.',
  },

  about: {
    eyebrow: 'SOBRE A MARCA',
    title: 'Menos excesso. Mais identidade.',
    lead: 'A NØR Studio nasce do encontro entre o desenho escandinavo depurado e o cotidiano urbano contemporâneo.',
    paragraphs: [
      'Nossas coleções são pensadas em tiragens enxutas, priorizando fibras naturais, modelagens confortáveis e uma paleta silenciosa que transita com naturalidade entre ocasiões.',
      'Este storefront foi arquitetado pela agência digital 00Brother como um template comercial modular, permitindo que marcas de vestuário personalizem identidade visual, catálogo, canais de atendimento e textos institucionais a partir de um único ponto de configuração.',
    ],
    pillars: [
      {
        title: '01. Modelagem atemporal',
        text: 'Cortes retos e volumes equilibrados que permanecem relevantes por múltiplas temporadas.',
      },
      {
        title: '02. Matéria-prima selecionada',
        text: 'Algodão encorpado, linho lavado, lã fria e couro estruturado escolhidos pelo toque e caimento.',
      },
      {
        title: '03. Arquitetura reutilizável',
        text: 'Dados de produtos, cores, tipografia e textos institucionais centralizados para adaptação ágil.',
      },
    ],
  },

  policies: {
    privacidade: {
      slug: 'privacidade',
      title: 'Política de Privacidade',
      updatedAt: 'Documento demonstrativo — Template 00Brother',
      summary:
        'Texto demonstrativo editável sobre tratamento de dados pessoais em conformidade com boas práticas de comércio eletrônico.',
      sections: [
        {
          heading: '1. Coleta de informações',
          body: 'Nesta versão demonstrativa, preferências de sacola, favoritos e cadastros de newsletter permanecem armazenados exclusivamente no navegador do usuário via localStorage. Nenhuma informação é transmitida a servidores externos.',
        },
        {
          heading: '2. Uso e personalização',
          body: 'Ao adaptar este template para uma operação comercial real, substitua este conteúdo pelos termos jurídicos específicos da marca contratante, detalhando finalidades de cadastro, entrega e comunicações.',
        },
        {
          heading: '3. Direitos do titular',
          body: 'O usuário pode limpar seus dados locais a qualquer momento removendo itens da sacola, da lista de favoritos ou limpando os dados do navegador.',
        },
      ],
    },
    trocas: {
      slug: 'trocas',
      title: 'Política de Trocas e Devoluções',
      updatedAt: 'Documento demonstrativo — Template 00Brother',
      summary:
        'Diretrizes editáveis para solicitações de troca de tamanho, substituição e devolução de peças.',
      sections: [
        {
          heading: '1. Prazo de solicitação',
          body: 'As peças podem ter troca ou devolução solicitada em até 7 dias corridos após o recebimento, mantendo etiquetas originais fixadas e sem sinais de uso ou lavagem.',
        },
        {
          heading: '2. Processo simplificado',
          body: 'Para iniciar uma solicitação em ambiente produtivo, o cliente entra em contato informando o número do pedido e o motivo pelo canal de atendimento configurado na loja.',
        },
        {
          heading: '3. Reembolso e crédito',
          body: 'Após conferência da peça devolvida, o estorno ou vale-troca é processado conforme o meio de pagamento integrado pelo lojista.',
        },
      ],
    },
    termos: {
      slug: 'termos',
      title: 'Termos de Uso',
      updatedAt: 'Documento demonstrativo — Template 00Brother',
      summary:
        'Condições gerais de navegação e simulação de pedidos no ambiente demonstrativo da loja.',
      sections: [
        {
          heading: '1. Caráter demonstrativo',
          body: 'Os produtos, valores em reais e fluxos de checkout exibidos nesta instalação têm caráter demonstrativo, servindo como base comercial desenvolvível pela agência 00Brother.',
        },
        {
          heading: '2. Propriedade e customização',
          body: 'Textos, imagens, catálogo e configurações visuais podem ser integralmente substituídos pelo cliente final através da camada de configuração centralizada.',
        },
        {
          heading: '3. Disponibilidade e preços',
          body: 'Em operação comercial, preços e estoques estão sujeitos à confirmação no momento da integração com ERP e gateway de pagamento.',
        },
      ],
    },
  } satisfies Record<string, PolicyDocument>,

  footer: {
    institutionalLinks: [
      { label: 'Sobre nós', to: '/sobre' },
      { label: 'Contato', to: '/contato' },
      { label: 'Política de privacidade', to: '/institucional/privacidade' },
      { label: 'Política de trocas', to: '/institucional/trocas' },
      { label: 'Termos de uso', to: '/institucional/termos' },
    ],
  },
} as const;
