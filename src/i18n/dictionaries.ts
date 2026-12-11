export type LocaleCode =
  | "en"
  | "hi"
  | "fr"
  | "es"
  | "de"
  | "ja"
  | "ko"
  | "zh"
  | "ar"
  | "pt";

export interface LocaleMeta {
  code: LocaleCode;
  label: string;
  nativeName: string;
  dir: "ltr" | "rtl";
}

export const SUPPORTED_LOCALES: LocaleMeta[] = [
  { code: "en", label: "EN", nativeName: "English", dir: "ltr" },
  { code: "hi", label: "HI", nativeName: "हिन्दी", dir: "ltr" },
  { code: "fr", label: "FR", nativeName: "Français", dir: "ltr" },
  { code: "es", label: "ES", nativeName: "Español", dir: "ltr" },
  { code: "de", label: "DE", nativeName: "Deutsch", dir: "ltr" },
  { code: "ja", label: "JA", nativeName: "日本語", dir: "ltr" },
  { code: "ko", label: "KO", nativeName: "한국어", dir: "ltr" },
  { code: "zh", label: "ZH", nativeName: "简体中文", dir: "ltr" },
  { code: "ar", label: "AR", nativeName: "العربية", dir: "rtl" },
  { code: "pt", label: "PT", nativeName: "Português", dir: "ltr" },
];

export interface TranslationDictionary {
  nav: {
    products: string;
    solutions: string;
    resources: string;
    pricing: string;
    enterprise: string;
    security: string;
    signIn: string;
    startBuilding: string;
    viewDedicated: string;
    getStore: string;
    builderLink: string;
    downloadAll: string;
    whoIsItFor: string;
    useCases: string;
  };
  hero: {
    badge: string;
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    buildBtn: string;
    runtimeWeb: string;
    runtimeWindows: string;
    runtimeWhiteLabel: string;
    engineLabel: string;
    placeholders: string[];
    chips: string[];
  };
  cinema: {
    eyebrow: string;
    heading: string;
    subheading: string;
    exploreVideos: string;
  };
  storeShowcase: {
    eyebrow: string;
    heading: string;
    subheading: string;
    getOnStore: string;
    exploreApp: string;
  };
  mosaic: {
    eyebrow: string;
    heading: string;
    subheading: string;
    viewTemplates: string;
    startBuilding: string;
  };
  stack: {
    eyebrow: string;
    heading: string;
    subheading: string;
    exploreArch: string;
  };
  bento: {
    eyebrow: string;
    heading: string;
    leftTitle: string;
    leftDesc: string;
    rightTitle: string;
    rightDesc: string;
  };
  secondaryCinema: {
    eyebrow: string;
    heading: string;
    subheading: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  preFooter: {
    heading: string;
    subheading: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  footer: {
    cols: {
      product: string;
      solutions: string;
      resources: string;
      community: string;
      company: string;
    };
    links: Record<string, string>;
    privacy: string;
    terms: string;
    cookies: string;
    security: string;
    copyright: string;
  };
}

const EN_DICT: TranslationDictionary = {
  nav: {
    products: "Products",
    solutions: "Solutions",
    resources: "Resources",
    pricing: "Pricing",
    enterprise: "Enterprise",
    security: "Security",
    signIn: "Sign in",
    startBuilding: "Start Building",
    viewDedicated: "View Dedicated Page",
    getStore: "Get on Microsoft Store",
    builderLink: "Deducia AI Builder",
    downloadAll: "Download All Windows Apps",
    whoIsItFor: "Who is it for?",
    useCases: "Use cases",
  },
  hero: {
    badge: "Deducia Platform 2026 — Native Windows AI & Autonomous App Infrastructure",
    titlePrefix: "Build something with ",
    titleAccent: "Deducia.",
    subtitle:
      "Launch native Windows AI software, sovereign desktop tools, or an entire white-label cloud business from a single prompt.",
    buildBtn: "Build",
    runtimeWeb: "Web App",
    runtimeWindows: "Windows .exe + MSIX",
    runtimeWhiteLabel: "Full White-Label Stack",
    engineLabel: "Deducia Core Engine",
    placeholders: [
      "Ask Deducia to build a white-label SaaS with Windows .exe installer...",
      "Ask Deducia to spin up a self-hosted CRM with custom domain...",
      "Ask Deducia to deploy an AI-powered e-commerce platform...",
    ],
    chips: [
      "E-Commerce Stack",
      "White-Label CRM",
      "LMS Portal",
      "Desktop AI Client",
      "SaaS Landing Page",
    ],
  },
  cinema: {
    eyebrow: "Full-Frame Cinema Showcase",
    heading: "Engineered beyond browser limits.",
    subheading:
      "Native GPU inference, lossless screen mastery, and autonomous code execution — moving effortlessly across Windows and the web.",
    exploreVideos: "Explore All Showcase Reels",
  },
  storeShowcase: {
    eyebrow: "Microsoft Store Ecosystem",
    heading: "Three sovereign Windows applications. One publisher.",
    subheading:
      "Verified under Deducia, Inc. on the Microsoft Store and GitHub Releases with zero telemetry and hardware-native execution.",
    getOnStore: "Get on Microsoft Store",
    exploreApp: "Explore Product",
  },
  mosaic: {
    eyebrow: "One Platform. Endless Possibilities.",
    heading: "From local silicon to global edge.",
    subheading:
      "Prompt-driven software blueprints paired directly with Deducia's production Windows apps and containerized deployment targets.",
    viewTemplates: "View Templates",
    startBuilding: "Start Building",
  },
  stack: {
    eyebrow: "The Proof Is in Production",
    heading: "Built on sovereign infrastructure.",
    subheading:
      "Inspect every foundational layer powering Deducia AI, DED Studio, Agent DED, and our upcoming autonomous white-label engine.",
    exploreArch: "Explore Architecture",
  },
  bento: {
    eyebrow: "For Building and Beyond",
    heading: "Designed to deploy, verify, and scale.",
    leftTitle: "Your sovereign stack, unified.",
    leftDesc:
      "Native Windows MSIX binaries, Rust/Tauri shells, Vulkan llama.cpp workers, Docker containers, Caddy Auto-TLS, and regional UPI/Razorpay rails.",
    rightTitle: "Global distribution, verified.",
    rightDesc:
      "Microsoft Store certified listings, reproducible SHA-256 GitHub releases, and 10 live interface languages served from the edge.",
  },
  secondaryCinema: {
    eyebrow: "Autonomous Roadmap",
    heading: "Built for tomorrow's white-label engine.",
    subheading:
      "Seamlessly turn plain-language architecture prompts into custom-domain SaaS workspaces, multi-tenant databases, and signed Windows binaries.",
    ctaPrimary: "Open Deducia Builder",
    ctaSecondary: "Enterprise Architecture",
  },
  preFooter: {
    heading: "Build locally. Deploy globally. Own every layer.",
    subheading:
      "Download Deducia's official Microsoft Store software today or prototype your next white-label architecture inside Deducia Builder.",
    ctaPrimary: "Launch Deducia Builder",
    ctaSecondary: "Browse Microsoft Store Apps",
  },
  footer: {
    cols: {
      product: "Product",
      solutions: "Solutions",
      resources: "Resources",
      community: "Community",
      company: "Company",
    },
    links: {
      deduciaAi: "Deducia AI",
      dedStudio: "DED Studio",
      agentDed: "Agent DED",
      aiBuilder: "AI Builder",
      downloadApps: "Download Apps",
      pricing: "Pricing",
      forDevelopers: "For Developers",
      forCreators: "For Creators",
      forFounders: "For Founders",
      forTeams: "For Teams",
      localAi: "Local AI",
      whiteLabel: "White-Label",
      documentation: "Documentation",
      templates: "Templates",
      architecture: "Architecture",
      connectors: "Connectors",
      showcaseVideos: "Showcase Videos",
      changelog: "Changelog",
      communityHub: "Community Hub",
      becomePartner: "Become a Partner",
      supportCenter: "Support Center",
      systemStatus: "System Status",
      githubOpenSource: "GitHub Open Source",
      aboutDeducia: "About Deducia",
      enterprise: "Enterprise",
      securityTrust: "Security & Trust",
      contact: "Contact",
      privacyPolicy: "Privacy Policy",
      termsOfService: "Terms of Service",
    },
    privacy: "Privacy policy",
    terms: "General terms",
    cookies: "Cookie settings",
    security: "Security",
    copyright: "© 2026 Deducia, Inc.",
  },
};

export const DICTIONARIES: Record<LocaleCode, TranslationDictionary> = {
  en: EN_DICT,
  hi: {
    ...EN_DICT,
    nav: {
      ...EN_DICT.nav,
      products: "उत्पाद",
      solutions: "समाधान",
      resources: "संसाधन",
      pricing: "मूल्य निर्धारण",
      enterprise: "एंटरप्राइज़",
      security: "सुरक्षा",
      signIn: "साइन इन",
      startBuilding: "निर्माण शुरू करें",
      viewDedicated: "उत्पाद पृष्ठ देखें",
      getStore: "Microsoft Store से प्राप्त करें",
      builderLink: "Deducia AI बिल्डर",
      downloadAll: "सभी Windows ऐप्स डाउनलोड करें",
      whoIsItFor: "यह किसके लिए है?",
      useCases: "उपयोग के मामले",
    },
    hero: {
      ...EN_DICT.hero,
      badge: "Deducia प्लेटफ़ॉर्म 2026 — नेटिव Windows AI और स्वायत्त ऐप इन्फ्रास्ट्रक्चर",
      titlePrefix: "अपने विचार को साकार करें ",
      titleAccent: "Deducia के साथ।",
      subtitle:
        "एक ही प्रॉम्प्ट से नेटिव Windows AI सॉफ़्टवेयर, प्राइवेट डेस्कटॉप टूल या संपूर्ण व्हाइट-लेबल क्लाउड व्यवसाय लॉन्च करें।",
      buildBtn: "बनाएं",
      runtimeWeb: "वेब ऐप",
      runtimeWindows: "Windows .exe + MSIX",
      runtimeWhiteLabel: "पूर्ण व्हाइट-लेबल स्टैक",
      engineLabel: "Deducia कोर इंजन",
    },
    cinema: {
      eyebrow: "फुल-फ्रेम सिनेमा शोकेस",
      heading: "ब्राउज़र की सीमाओं से परे निर्मित।",
      subheading:
        "नेटिव GPU इंफरेंस, लॉसलेस स्क्रीन रिकॉर्डिंग और स्वायत्त कोड निष्पादन — Windows और वेब पर सहजता से।",
      exploreVideos: "सभी शोकेस रील देखें",
    },
    storeShowcase: {
      eyebrow: "Microsoft Store इकोसिस्टम",
      heading: "तीन स्वायत्त Windows एप्लिकेशन। एक प्रकाशक।",
      subheading: "Deducia, Inc. द्वारा प्रकाशित, शून्य टेलीमेट्री और हार्डवेयर-नेटिव गति के साथ।",
      getOnStore: "Microsoft Store पर प्राप्त करें",
      exploreApp: "उत्पाद देखें",
    },
    mosaic: {
      ...EN_DICT.mosaic,
      eyebrow: "एक प्लेटफ़ॉर्म। अनंत संभावनाएँ।",
      heading: "लोकल सिलिकॉन से ग्लोबल एज तक।",
      viewTemplates: "टेम्पलेट्स देखें",
      startBuilding: "निर्माण शुरू करें",
    },
    stack: {
      ...EN_DICT.stack,
      eyebrow: "प्रोडक्शन में प्रमाणित",
      heading: "संप्रभु बुनियादी ढाँचे पर निर्मित।",
      exploreArch: "आर्किटेक्चर देखें",
    },
    bento: {
      ...EN_DICT.bento,
      eyebrow: "निर्माण और उससे आगे",
      heading: "तैनाती, सत्यापन और विस्तार के लिए डिज़ाइन किया गया।",
      leftTitle: "आपका संप्रभु स्टैक, एकीकृत।",
      rightTitle: "वैश्विक वितरण, सत्यापित।",
    },
    preFooter: {
      ...EN_DICT.preFooter,
      heading: "लोकल बनाएं। विश्व स्तर पर तैनात करें। हर परत के मालिक बनें।",
      ctaPrimary: "Deducia बिल्डर लॉन्च करें",
      ctaSecondary: "Microsoft Store ऐप्स देखें",
    },
    footer: {
      ...EN_DICT.footer,
      cols: {
        product: "उत्पाद",
        solutions: "समाधान",
        resources: "संसाधन",
        community: "समुदाय",
        company: "कंपनी",
      },
      privacy: "गोपनीयता नीति",
      terms: "सेवा की शर्तें",
      cookies: "कुकी सेटिंग्स",
      security: "सुरक्षा",
    },
  },
  fr: {
    ...EN_DICT,
    nav: {
      ...EN_DICT.nav,
      products: "Produits",
      solutions: "Solutions",
      resources: "Ressources",
      pricing: "Tarifs",
      enterprise: "Entreprise",
      security: "Sécurité",
      signIn: "Connexion",
      startBuilding: "Commencer",
      viewDedicated: "Voir la page dédiée",
      getStore: "Obtenir sur Microsoft Store",
      builderLink: "Deducia AI Builder",
      downloadAll: "Télécharger les apps Windows",
      whoIsItFor: "Pour qui ?",
      useCases: "Cas d'usage",
    },
    hero: {
      ...EN_DICT.hero,
      badge: "Plateforme Deducia 2026 — IA Windows Native & Infrastructure Autonome",
      titlePrefix: "Construisez avec ",
      titleAccent: "Deducia.",
      subtitle:
        "Lancez des logiciels IA Windows natifs, des outils bureau souverains ou toute une infrastructure SaaS marque blanche depuis un seul prompt.",
      buildBtn: "Créer",
      runtimeWeb: "App Web",
      runtimeWindows: "Windows .exe + MSIX",
      runtimeWhiteLabel: "Stack Marque Blanche",
    },
    cinema: {
      eyebrow: "Vitrine Cinéma Plein Cadre",
      heading: "Conçu au-delà des limites du navigateur.",
      subheading:
        "Inférence GPU locale, capture d'écran sans perte et exécution autonome sur Windows et le web.",
      exploreVideos: "Explorer toutes les vidéos",
    },
    storeShowcase: {
      eyebrow: "Écosystème Microsoft Store",
      heading: "Trois applications Windows souveraines. Un éditeur.",
      subheading:
        "Vérifiées sous Deducia, Inc. sur Microsoft Store et GitHub Releases, sans télémétrie.",
      getOnStore: "Microsoft Store",
      exploreApp: "Découvrir le produit",
    },
    stack: {
      ...EN_DICT.stack,
      eyebrow: "La preuve en production",
      heading: "Bâti sur une infrastructure souveraine.",
      exploreArch: "Explorer l'architecture",
    },
    preFooter: {
      ...EN_DICT.preFooter,
      heading: "Construisez localement. Déployez mondialement. Maîtrisez chaque couche.",
      ctaPrimary: "Lancer Deducia Builder",
      ctaSecondary: "Apps Microsoft Store",
    },
    footer: {
      ...EN_DICT.footer,
      cols: {
        product: "Produit",
        solutions: "Solutions",
        resources: "Ressources",
        community: "Communauté",
        company: "Entreprise",
      },
      privacy: "Confidentialité",
      terms: "Conditions",
      cookies: "Cookies",
      security: "Sécurité",
    },
  },
  es: {
    ...EN_DICT,
    nav: {
      ...EN_DICT.nav,
      products: "Productos",
      solutions: "Soluciones",
      resources: "Recursos",
      pricing: "Precios",
      enterprise: "Empresas",
      security: "Seguridad",
      signIn: "Iniciar sesión",
      startBuilding: "Empezar a crear",
      viewDedicated: "Ver página dedicada",
      getStore: "Obtener en Microsoft Store",
      builderLink: "Deducia AI Builder",
      downloadAll: "Descargar apps de Windows",
      whoIsItFor: "¿Para quién es?",
      useCases: "Casos de uso",
    },
    hero: {
      ...EN_DICT.hero,
      badge: "Plataforma Deducia 2026 — IA Nativa para Windows e Infraestructura Autónoma",
      titlePrefix: "Construye algo con ",
      titleAccent: "Deducia.",
      subtitle:
        "Lanza software de IA nativo para Windows, herramientas de escritorio privadas o una plataforma en la nube de marca blanca desde un solo prompt.",
      buildBtn: "Crear",
    },
    cinema: {
      eyebrow: "Exhibición de Cine a Pantalla Completa",
      heading: "Diseñado más allá de los límites del navegador.",
      subheading:
        "Inferencia GPU nativa, captura sin pérdida y ejecución autónoma en Windows y la web.",
      exploreVideos: "Explorar todos los videos",
    },
    storeShowcase: {
      eyebrow: "Ecosistema Microsoft Store",
      heading: "Tres aplicaciones soberanas para Windows. Un editor.",
      subheading:
        "Verificadas bajo Deducia, Inc. en Microsoft Store y GitHub Releases, sin telemetría.",
      getOnStore: "Microsoft Store",
      exploreApp: "Explorar producto",
    },
    stack: {
      ...EN_DICT.stack,
      eyebrow: "La prueba está en producción",
      heading: "Construido sobre infraestructura soberana.",
      exploreArch: "Explorar arquitectura",
    },
    preFooter: {
      ...EN_DICT.preFooter,
      heading: "Construye en local. Despliega en el mundo. Controla cada capa.",
      ctaPrimary: "Abrir Deducia Builder",
      ctaSecondary: "Ver apps en Microsoft Store",
    },
    footer: {
      ...EN_DICT.footer,
      cols: {
        product: "Producto",
        solutions: "Soluciones",
        resources: "Recursos",
        community: "Comunidad",
        company: "Empresa",
      },
      privacy: "Privacidad",
      terms: "Términos",
      cookies: "Cookies",
      security: "Seguridad",
    },
  },
  de: {
    ...EN_DICT,
    nav: {
      ...EN_DICT.nav,
      products: "Produkte",
      solutions: "Lösungen",
      resources: "Ressourcen",
      pricing: "Preise",
      enterprise: "Unternehmen",
      security: "Sicherheit",
      signIn: "Anmelden",
      startBuilding: "Jetzt starten",
      viewDedicated: "Produktseite ansehen",
      getStore: "Im Microsoft Store laden",
      builderLink: "Deducia AI Builder",
      downloadAll: "Alle Windows-Apps laden",
      whoIsItFor: "Für wen?",
      useCases: "Anwendungsfälle",
    },
    hero: {
      ...EN_DICT.hero,
      badge: "Deducia Plattform 2026 — Native Windows-KI & Autonome App-Infrastruktur",
      titlePrefix: "Entwickle mit ",
      titleAccent: "Deducia.",
      subtitle:
        "Starte native Windows-KI-Software, souveräne Desktop-Tools oder eine vollständige White-Label-Cloud-Plattform aus einem einzigen Prompt.",
      buildBtn: "Erstellen",
    },
    cinema: {
      eyebrow: "Vollbild-Kino-Showcase",
      heading: "Entwickelt jenseits von Browser-Grenzen.",
      subheading:
        "Native GPU-Inferenz, verlustfreie Bildschirmproduktion und autonome Code-Ausführung auf Windows.",
      exploreVideos: "Alle Showcases ansehen",
    },
    storeShowcase: {
      eyebrow: "Microsoft Store Ökosystem",
      heading: "Drei souveräne Windows-Apps. Ein Publisher.",
      subheading:
        "Verifiziert unter Deducia, Inc. im Microsoft Store und auf GitHub Releases — ohne Telemetrie.",
      getOnStore: "Microsoft Store",
      exploreApp: "Produkt entdecken",
    },
    stack: {
      ...EN_DICT.stack,
      eyebrow: "Bewährt in der Produktion",
      heading: "Auf souveräner Infrastruktur gebaut.",
      exploreArch: "Architektur ansehen",
    },
    preFooter: {
      ...EN_DICT.preFooter,
      heading: "Lokal entwickeln. Weltweit ausrollen. Jede Ebene besitzen.",
      ctaPrimary: "Deducia Builder öffnen",
      ctaSecondary: "Microsoft Store Apps",
    },
    footer: {
      ...EN_DICT.footer,
      cols: {
        product: "Produkt",
        solutions: "Lösungen",
        resources: "Ressourcen",
        community: "Community",
        company: "Unternehmen",
      },
      privacy: "Datenschutz",
      terms: "Nutzungsbedingungen",
      cookies: "Cookie-Einstellungen",
      security: "Sicherheit",
    },
  },
  ja: {
    ...EN_DICT,
    nav: {
      ...EN_DICT.nav,
      products: "製品",
      solutions: "ソリューション",
      resources: "リソース",
      pricing: "料金",
      enterprise: "エンタープライズ",
      security: "セキュリティ",
      signIn: "サインイン",
      startBuilding: "構築を始める",
      viewDedicated: "専用ページを見る",
      getStore: "Microsoft Storeで入手",
      builderLink: "Deducia AI ビルダー",
      downloadAll: "すべてのWindowsアプリ",
      whoIsItFor: "対象ユーザー",
      useCases: "ユースケース",
    },
    hero: {
      ...EN_DICT.hero,
      badge: "Deducia プラットフォーム 2026 — ネイティブWindows AI & 自律型基盤",
      titlePrefix: "新しい創造を ",
      titleAccent: "Deducia と。",
      subtitle:
        "ひとつのプロンプトから、ネイティブWindows AIアプリ、ローカル専用デスクトップツール、ホワイトラベルSaaS基盤まで即座に構築。",
      buildBtn: "構築",
    },
    cinema: {
      eyebrow: "フルフレーム・シネマショーケース",
      heading: "ブラウザの限界を超える設計。",
      subheading:
        "ローカルGPU推論、ロスレス画面収録、自律型コード実行をWindows上でシームレスに融合。",
      exploreVideos: "すべての映像を見る",
    },
    storeShowcase: {
      eyebrow: "Microsoft Store エコシステム",
      heading: "3つの主権型Windowsアプリ。ひとつのパブリッシャー。",
      subheading:
        "Deducia, Inc. によりMicrosoft StoreおよびGitHub Releasesで検証済み。テレメトリゼロ設計。",
      getOnStore: "Microsoft Storeで入手",
      exploreApp: "製品詳細",
    },
    stack: {
      ...EN_DICT.stack,
      eyebrow: "本番環境での実証",
      heading: "主権型インフラの上に構築。",
      exploreArch: "アーキテクチャを見る",
    },
    preFooter: {
      ...EN_DICT.preFooter,
      heading: "ローカルで構築し、世界へ展開。すべての層を自分の手に。",
      ctaPrimary: "Deducia Builderを起動",
      ctaSecondary: "Microsoft Storeアプリを見る",
    },
    footer: {
      ...EN_DICT.footer,
      cols: {
        product: "製品",
        solutions: "ソリューション",
        resources: "リソース",
        community: "コミュニティ",
        company: "会社情報",
      },
      privacy: "プライバシーポリシー",
      terms: "利用規約",
      cookies: "Cookie設定",
      security: "セキュリティ",
    },
  },
  ko: {
    ...EN_DICT,
    nav: {
      ...EN_DICT.nav,
      products: "제품",
      solutions: "솔루션",
      resources: "리소스",
      pricing: "요금",
      enterprise: "엔터프라이즈",
      security: "보안",
      signIn: "로그인",
      startBuilding: "빌드 시작",
      viewDedicated: "전용 페이지 보기",
      getStore: "Microsoft Store에서 받기",
      builderLink: "Deducia AI 빌더",
      downloadAll: "모든 Windows 앱 다운로드",
      whoIsItFor: "누구를 위한 것인가요?",
      useCases: "사용 사례",
    },
    hero: {
      ...EN_DICT.hero,
      badge: "Deducia 플랫폼 2026 — 네이티브 Windows AI 및 자율 앱 인프라",
      titlePrefix: "상상을 현실로, ",
      titleAccent: "Deducia.",
      subtitle:
        "단 하나의 프롬프트로 네이티브 Windows AI 소프트웨어, 로컬 데스크톱 도구, 화이트라벨 클라우드 비즈니스를 시작하세요.",
      buildBtn: "빌드",
    },
    cinema: {
      eyebrow: "풀프레임 시네마 쇼케이스",
      heading: "브라우저의 한계를 넘어선 설계.",
      subheading:
        "네이티브 GPU 추론, 무손실 화면 캡처 및 자율 코드 실행이 Windows와 웹 전반에서 매끄럽게 작동합니다.",
      exploreVideos: "모든 쇼케이스 보기",
    },
    storeShowcase: {
      eyebrow: "Microsoft Store 생태계",
      heading: "세 가지 소버린 Windows 앱. 하나의 퍼블리셔.",
      subheading:
        "텔레메트리 없는 하드웨어 네이티브 설계로 Microsoft Store와 GitHub Releases에 검증 배포됩니다.",
      getOnStore: "Microsoft Store",
      exploreApp: "제품 살펴보기",
    },
    stack: {
      ...EN_DICT.stack,
      eyebrow: "프로덕션에서의 검증",
      heading: "소버린 인프라 기반 설계.",
      exploreArch: "아키텍처 살펴보기",
    },
    preFooter: {
      ...EN_DICT.preFooter,
      heading: "로컬에서 빌드하고 글로벌로 배포하세요. 모든 계층을 소유하세요.",
      ctaPrimary: "Deducia 빌더 실행",
      ctaSecondary: "Microsoft Store 앱 보기",
    },
    footer: {
      ...EN_DICT.footer,
      cols: {
        product: "제품",
        solutions: "솔루션",
        resources: "리소스",
        community: "커뮤니티",
        company: "회사",
      },
      privacy: "개인정보 처리방침",
      terms: "이용약관",
      cookies: "쿠키 설정",
      security: "보안",
    },
  },
  zh: {
    ...EN_DICT,
    nav: {
      ...EN_DICT.nav,
      products: "产品",
      solutions: "解决方案",
      resources: "资源",
      pricing: "定价",
      enterprise: "企业版",
      security: "安全",
      signIn: "登录",
      startBuilding: "开始构建",
      viewDedicated: "查看专属页面",
      getStore: "从 Microsoft Store 获取",
      builderLink: "Deducia AI 构建器",
      downloadAll: "下载所有 Windows 应用",
      whoIsItFor: "适用人群",
      useCases: "应用场景",
    },
    hero: {
      ...EN_DICT.hero,
      badge: "Deducia 平台 2026 — 原生 Windows AI 与自主应用基础设施",
      titlePrefix: "用一句提示，与 ",
      titleAccent: "Deducia 共创。",
      subtitle:
        "从单一提示词出发，立即启动原生 Windows AI 软件、本地主权桌面工具或完整的白标云端业务平台。",
      buildBtn: "构建",
    },
    cinema: {
      eyebrow: "全画幅影院级展示",
      heading: "突破浏览器边界的工程设计。",
      subheading: "原生 GPU 推理、无损屏幕录制与自主代码执行在 Windows 上流畅协同。",
      exploreVideos: "浏览全部展示视频",
    },
    storeShowcase: {
      eyebrow: "Microsoft Store 生态体系",
      heading: "三款主权级 Windows 应用，统一发布认证。",
      subheading: "由 Deducia, Inc. 发布至 Microsoft Store 与 GitHub Releases，零遥测、原生硬件加速。",
      getOnStore: "Microsoft Store 获取",
      exploreApp: "了解产品",
    },
    stack: {
      ...EN_DICT.stack,
      eyebrow: "生产级验证",
      heading: "构筑于自主可控的基础设施之上。",
      exploreArch: "探索技术架构",
    },
    preFooter: {
      ...EN_DICT.preFooter,
      heading: "本地构建，全球部署，掌控每一层架构。",
      ctaPrimary: "启动 Deducia 构建器",
      ctaSecondary: "浏览 Microsoft Store 应用",
    },
    footer: {
      ...EN_DICT.footer,
      cols: {
        product: "产品",
        solutions: "解决方案",
        resources: "资源",
        community: "社区",
        company: "公司",
      },
      privacy: "隐私政策",
      terms: "服务条款",
      cookies: "Cookie 设置",
      security: "安全中心",
    },
  },
  ar: {
    ...EN_DICT,
    nav: {
      ...EN_DICT.nav,
      products: "المنتجات",
      solutions: "الحلول",
      resources: "الموارد",
      pricing: "الأسعار",
      enterprise: "المؤسسات",
      security: "الأمان",
      signIn: "تسجيل الدخول",
      startBuilding: "ابدأ البناء",
      viewDedicated: "عرض الصفحة المخصصة",
      getStore: "احصل عليه من Microsoft Store",
      builderLink: "منشئ Deducia AI",
      downloadAll: "تنزيل جميع تطبيقات Windows",
      whoIsItFor: "لمن هذا النظام؟",
      useCases: "حالات الاستخدام",
    },
    hero: {
      ...EN_DICT.hero,
      badge: "منصة Deducia 2026 — ذكاء اصطناعي أصلي لنظام Windows وبنية تطبيقات مستقلة",
      titlePrefix: "ابنِ مشروعك مع ",
      titleAccent: "Deducia.",
      subtitle:
        "أطلق برمجيات ذكاء اصطناعي أصلية لنظام Windows، أو أدوات سطح مكتب سيادية، أو منصة سحابية متكاملة بعلامتك الخاصة من أمر نصي واحد.",
      buildBtn: "ابْنِ الآن",
      runtimeWeb: "تطبيق ويب",
      runtimeWindows: "Windows .exe + MSIX",
      runtimeWhiteLabel: "منظومة علامة بيضاء كاملة",
      engineLabel: "محرك Deducia الأساسي",
    },
    cinema: {
      eyebrow: "عرض سينمائي كامل الإطار",
      heading: "هندسة تتجاوز حدود المتصفح.",
      subheading:
        "استدلال محلي عبر GPU، وتسجيل شاشة فائق الدقة، وتنفيذ برمجي مستقل بسلاسة على Windows والويب.",
      exploreVideos: "استكشف جميع العروض المرئية",
    },
    storeShowcase: {
      eyebrow: "منظومة متجر Microsoft Store",
      heading: "ثلاثة تطبيقات Windows سيادية. ناشر واحد.",
      subheading:
        "موثقة باسم Deducia, Inc. على متجر Microsoft وإصدارات GitHub بدون أي تتبع سري.",
      getOnStore: "Microsoft Store",
      exploreApp: "استكشف المنتج",
    },
    mosaic: {
      ...EN_DICT.mosaic,
      eyebrow: "منصة واحدة. إمكانيات لا محدودة.",
      heading: "من العتاد المحلي إلى الحافة العالمية.",
      viewTemplates: "تصفح القوالب",
      startBuilding: "ابدأ البناء",
    },
    stack: {
      ...EN_DICT.stack,
      eyebrow: "موثوق في بيئة الإنتاج",
      heading: "مبني على بنية تحتية سيادية.",
      exploreArch: "استكشف البنية الهندسية",
    },
    bento: {
      ...EN_DICT.bento,
      eyebrow: "للبناء وما بعده",
      heading: "مصمم للنشر والتحقق والتوسع.",
      leftTitle: "بنيتك السيادية موحدة بالكامل.",
      rightTitle: "توزيع عالمي موثق.",
    },
    preFooter: {
      ...EN_DICT.preFooter,
      heading: "ابنِ محلياً. انشر عالمياً. امتلك كل طبقة.",
      ctaPrimary: "تشغيل Deducia Builder",
      ctaSecondary: "تصفح تطبيقات Microsoft Store",
    },
    footer: {
      ...EN_DICT.footer,
      cols: {
        product: "المنتج",
        solutions: "الحلول",
        resources: "الموارد",
        community: "المجتمع",
        company: "الشركة",
      },
      privacy: "سياسة الخصوصية",
      terms: "الشروط العامة",
      cookies: "إعدادات ملفات الارتباط",
      security: "الأمان",
    },
  },
  pt: {
    ...EN_DICT,
    nav: {
      ...EN_DICT.nav,
      products: "Produtos",
      solutions: "Soluções",
      resources: "Recursos",
      pricing: "Preços",
      enterprise: "Empresas",
      security: "Segurança",
      signIn: "Entrar",
      startBuilding: "Começar a construir",
      viewDedicated: "Ver página dedicada",
      getStore: "Obter na Microsoft Store",
      builderLink: "Deducia AI Builder",
      downloadAll: "Baixar apps Windows",
      whoIsItFor: "Para quem é?",
      useCases: "Casos de uso",
    },
    hero: {
      ...EN_DICT.hero,
      badge: "Plataforma Deducia 2026 — IA Nativa para Windows e Infraestrutura Autônoma",
      titlePrefix: "Construa algo com ",
      titleAccent: "Deducia.",
      subtitle:
        "Lance software de IA nativo para Windows, ferramentas desktop soberanas ou uma plataforma white-label completa a partir de um único prompt.",
      buildBtn: "Criar",
    },
    cinema: {
      eyebrow: "Vitrine de Cinema em Tela Cheia",
      heading: "Projetado além dos limites do navegador.",
      subheading:
        "Inferência local em GPU, gravação sem perdas e execução autônoma no Windows e na web.",
      exploreVideos: "Explorar todos os vídeos",
    },
    storeShowcase: {
      eyebrow: "Ecossistema Microsoft Store",
      heading: "Três aplicativos Windows soberanos. Um publicador.",
      subheading:
        "Verificados pela Deducia, Inc. na Microsoft Store e GitHub Releases, com zero telemetria.",
      getOnStore: "Microsoft Store",
      exploreApp: "Explorar produto",
    },
    stack: {
      ...EN_DICT.stack,
      eyebrow: "Comprovado em produção",
      heading: "Construído em infraestrutura soberana.",
      exploreArch: "Explorar arquitetura",
    },
    preFooter: {
      ...EN_DICT.preFooter,
      heading: "Construa localmente. Implante globalmente. Domine cada camada.",
      ctaPrimary: "Abrir Deducia Builder",
      ctaSecondary: "Ver apps na Microsoft Store",
    },
    footer: {
      ...EN_DICT.footer,
      cols: {
        product: "Produto",
        solutions: "Soluções",
        resources: "Recursos",
        community: "Comunidade",
        company: "Empresa",
      },
      privacy: "Privacidade",
      terms: "Termos gerais",
      cookies: "Cookies",
      security: "Segurança",
    },
  },
};
