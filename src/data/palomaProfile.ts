export interface LanguageOption {
  code: string;
  label: string;
  nativeName: string;
  greetingPrompt: string;
  starters: string[];
  uiLabels: {
    startCta: string;
    stopCta: string;
    connecting: string;
    listening: string;
    speaking: string;
    muted: string;
    mute: string;
    unmute: string;
    inputPlaceholder: string;
    send: string;
    emptyTranscript: string;
  };
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  {
    code: "fr",
    label: "Français",
    nativeName: "Français",
    greetingPrompt: "Bonjour Pami, présente-moi brièvement Paloma Fonkou et son parcours chez TD SYNNEX.",
    starters: [
      "Présente le parcours de Paloma chez TD SYNNEX",
      "Quelles sont ses compétences en vente B2B ?",
      "Quand est-elle disponible pour un CDI ?",
    ],
    uiLabels: {
      startCta: "Parler avec Pami",
      stopCta: "Terminer l'échange",
      connecting: "Connexion à Pami…",
      listening: "Pami vous écoute",
      speaking: "Pami vous répond",
      muted: "Microphone en pause",
      mute: "Couper le micro",
      unmute: "Activer le micro",
      inputPlaceholder: "Ou écrivez votre question à Pami…",
      send: "Envoyer",
      emptyTranscript: "Appuyez sur « Parler avec Pami » pour démarrer une conversation vocale en temps réel, ou choisissez une question ci-dessous.",
    },
  },
  {
    code: "en",
    label: "English",
    nativeName: "English",
    greetingPrompt: "Hello Pami, please introduce Paloma Fonkou and her B2B sales experience.",
    starters: [
      "Introduce Paloma's role at TD SYNNEX",
      "Tell me about her Master's at ESCE",
      "What software tools does she use?",
    ],
    uiLabels: {
      startCta: "Speak with Pami",
      stopCta: "End conversation",
      connecting: "Connecting to Pami…",
      listening: "Pami is listening",
      speaking: "Pami is speaking",
      muted: "Microphone muted",
      mute: "Mute mic",
      unmute: "Unmute mic",
      inputPlaceholder: "Or type a question for Pami…",
      send: "Send",
      emptyTranscript: "Select “Speak with Pami” for a real-time voice conversation, or try one of the prompts below.",
    },
  },
  {
    code: "pt",
    label: "Português",
    nativeName: "Português",
    greetingPrompt: "Olá Pami, apresente a Paloma Fonkou e a sua experiência comercial B2B.",
    starters: [
      "Apresente o perfil da Paloma Fonkou",
      "Qual é a experiência dela na TD SYNNEX?",
      "Quando estará disponível para contratação?",
    ],
    uiLabels: {
      startCta: "Falar com a Pami",
      stopCta: "Encerrar conversa",
      connecting: "Conectando à Pami…",
      listening: "Pami está ouvindo",
      speaking: "Pami está respondendo",
      muted: "Microfone silenciado",
      mute: "Silenciar",
      unmute: "Ativar microfone",
      inputPlaceholder: "Ou escreva sua pergunta para a Pami…",
      send: "Enviar",
      emptyTranscript: "Clique em “Falar com a Pami” para conversar por voz em tempo real ou escolha uma pergunta abaixo.",
    },
  },
  {
    code: "ko",
    label: "한국어",
    nativeName: "한국어",
    greetingPrompt: "안녕하세요 파미, 팔로마 폰쿠의 B2B 영업 경력을 소개해 주세요.",
    starters: [
      "팔로마의 TD SYNNEX 경력을 소개해 주세요",
      "그녀의 학력과 주요 역량은 무엇인가요?",
      "정규직 입사 가능 시기가 언제인가요?",
    ],
    uiLabels: {
      startCta: "파미와 대화하기",
      stopCta: "대화 종료",
      connecting: "파미에 연결 중…",
      listening: "파미가 듣고 있습니다",
      speaking: "파미가 답변 중입니다",
      muted: "마이크 음소거",
      mute: "음소거",
      unmute: "마이크 켜기",
      inputPlaceholder: "또는 파미에게 질문을 입력하세요…",
      send: "보내기",
      emptyTranscript: "실시간 음성 대화를 시작하려면 “파미와 대화하기”를 누르거나 아래 질문을 선택하세요.",
    },
  },
  {
    code: "es",
    label: "Español",
    nativeName: "Español",
    greetingPrompt: "Hola Pami, preséntame brevemente a Paloma Fonkou y su trayectoria B2B.",
    starters: [
      "Presenta la experiencia de Paloma en TD SYNNEX",
      "¿Cuál es su formación académica?",
      "¿Qué herramientas comerciales domina?",
    ],
    uiLabels: {
      startCta: "Hablar con Pami",
      stopCta: "Finalizar diálogo",
      connecting: "Conectando con Pami…",
      listening: "Pami te escucha",
      speaking: "Pami está respondiendo",
      muted: "Micrófono silenciado",
      mute: "Silenciar",
      unmute: "Activar micrófono",
      inputPlaceholder: "O escribe tu pregunta para Pami…",
      send: "Enviar",
      emptyTranscript: "Pulsa «Hablar con Pami» para iniciar una conversación de voz en tiempo real o elige una sugerencia.",
    },
  },
  {
    code: "de",
    label: "Deutsch",
    nativeName: "Deutsch",
    greetingPrompt: "Hallo Pami, bitte stelle mir Paloma Fonkou und ihre B2B-Vertriebserfahrung vor.",
    starters: [
      "Stelle Palomas Rolle bei TD SYNNEX vor",
      "Welche Abschlüsse hat sie absolviert?",
      "Ab wann ist sie für eine Festanstellung verfügbar?",
    ],
    uiLabels: {
      startCta: "Mit Pami sprechen",
      stopCta: "Gespräch beenden",
      connecting: "Verbinde mit Pami…",
      listening: "Pami hört zu",
      speaking: "Pami spricht",
      muted: "Mikrofon stumm",
      mute: "Stummschalten",
      unmute: "Mikrofon aktivieren",
      inputPlaceholder: "Oder schreiben Sie Ihre Frage an Pami…",
      send: "Senden",
      emptyTranscript: "Klicken Sie auf „Mit Pami sprechen“ für ein Echtzeit-Sprachgespräch oder wählen Sie eine Frage unten.",
    },
  },
  {
    code: "zh",
    label: "中文",
    nativeName: "中文（普通话）",
    greetingPrompt: "你好 Pami，请用中文介绍一下 Paloma Fonkou 的 B2B 销售背景。",
    starters: [
      "介绍一下 Paloma 在 TD SYNNEX 的工作",
      "她的教育背景和商业技能有哪些？",
      "她什么时候可以开始全职工作？",
    ],
    uiLabels: {
      startCta: "与 Pami 语音对话",
      stopCta: "结束对话",
      connecting: "正在连接 Pami…",
      listening: "Pami 正在聆听",
      speaking: "Pami 正在回答",
      muted: "麦克风已静音",
      mute: "静音",
      unmute: "开启麦克风",
      inputPlaceholder: "或直接输入您想问 Pami 的问题…",
      send: "发送",
      emptyTranscript: "点击“与 Pami 语音对话”开启实时通话，或选择下方的常用提问。",
    },
  },
];

export const PALOMA_PROFILE = {
  fullName: "Paloma Fonkou",
  title: "Commerciale B2B — Ingénierie d'Affaires",
  availability: "Disponible à partir d'Août 2027 · CDI",
  location: "Châtenay-Malabry (92290), France",
  phone: "+33 7 63 38 77 24",
  email: "fonkoupaloma@gmail.com",
  linkedin: "https://www.linkedin.com/in/paloma-fonkou",
  linkedinLabel: "linkedin.com/in/paloma-fonkou",
  cvPdfPath: "/assets/aistudio/CV_Paloma_FONKOU_0b93d9dc.pdf",
  summary:
    "Professionnelle de la vente B2B et du développement commercial, titulaire d'un Master en Management et Administration des Entreprises et en cours de Master en Ingénierie d'Affaires (Programme Grande École, ESCE Paris La Défense). Elle apporte une expérience concrète en support commercial, prospection et relation client pour contribuer durablement au développement du chiffre d'affaires.",
  experiences: [
    {
      role: "Commerciale Sédentaire IBM",
      company: "TD SYNNEX FRANCE",
      period: "09/2024 – Aujourd'hui",
      highlights: [
        "Support commercial et développement des ventes IBM Software auprès d'un portefeuille de clients professionnels.",
        "Élaboration et suivi des devis, de la demande client jusqu'à la validation.",
        "Gestion commerciale des souscriptions et des renouvellements logiciels.",
        "Accompagnement des clients dans le cycle commercial : prise de commande, suivi et relance.",
        "Entretien de la relation client et traitement des demandes entrantes.",
      ],
    },
    {
      role: "Assistante Commerciale",
      company: "Kangourou Kids Paris Sud Ouest et Val-de-Marne Ouest",
      period: "07/2024 – 09/2024",
      highlights: [
        "Gestion commerciale, relation client et recrutement.",
        "Création de contenus de marketing digital.",
      ],
    },
    {
      role: "Apporteur d'Affaires",
      company: "JOBAAS (Job as a Service) · Cabinet de recrutement",
      period: "08/2021 – 02/2023",
      highlights: [
        "Prospection sur le terrain et en ligne.",
        "Gestion de la relation avec les leads.",
      ],
    },
    {
      role: "Stagiaire Commerciale",
      company: "Cotonnière Industrielle CICAM",
      period: "05/2020 – 09/2020",
      highlights: [
        "Analyse de la stratégie commerciale.",
        "Prospection commerciale à froid et à chaud.",
      ],
    },
    {
      role: "Stagiaire Animatrice Radio",
      company: "Poste National de la Cameroon Radio Television (CRTV)",
      period: "05/2018 – 08/2018",
      highlights: [
        "Rédaction d'articles de presse et présentation.",
        "Réalisation de reportages dans les rubriques TIC et Echo Vacances.",
      ],
    },
  ],
  education: [
    {
      degree: "Master Ingénierie d'Affaires / PGE",
      school: "ESCE · Paris La Défense, France",
      period: "09/2025 – 08/2027",
    },
    {
      degree: "Master Management et Administration des Entreprises",
      school: "Université du Mans – MBS Education · Paris, France",
      period: "10/2023 – 09/2025",
    },
    {
      degree: "Baccalauréat A4 Espagnol",
      school: "Collège Jean Tabi · Yaoundé, Cameroun",
      period: "09/2017 – 08/2018",
    },
  ],
  skills: [
    "Prospection et développement commercial",
    "Négociation et élaboration de devis",
    "Gestion de la relation client",
    "Suivi des commandes et renouvellements",
    "Organisation et respect des délais",
    "Communication écrite et orale",
    "Travail en autonomie et en équipe",
  ],
  tools: [
    "Quote Management Tool",
    "Power BI",
    "SAP",
    "Compass",
    "Microsoft 365 (Word, Excel, PowerPoint, Teams)",
    "Box, Slack, Trello, Outlook, Gmail",
  ],
  palomaLanguages: "Français (Langue maternelle) · Anglais (Intermédiaire)",
  interests: "Écriture de romans · Photographie",
  recommendation: {
    name: "Luce Vidal",
    role: "Manager des Inside Sales IBM & RedHat — TD SYNNEX",
    email: "Luce.Vidal@tdsynnex.com",
  },
};
