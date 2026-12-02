/**
 * Localisation for the platform UI.
 *
 * English is the source language and the fallback for every key. Article bodies
 * and service descriptions are authored content and stay in their source
 * language; everything around them (navigation, headings, labels, forms) is
 * translated through this dictionary.
 */

export type Locale = "en" | "zh" | "fr";

export const LOCALES: { code: Locale; short: string; label: string; htmlLang: string }[] = [
  { code: "en", short: "EN", label: "English", htmlLang: "en" },
  { code: "zh", short: "中文", label: "中文（简体）", htmlLang: "zh-CN" },
  { code: "fr", short: "FR", label: "Français", htmlLang: "fr" },
];

export const DEFAULT_LOCALE: Locale = "en";

const en = {
  // ── Navigation ────────────────────────────────────────────
  "nav.articles": "ARTICLES",
  "nav.services": "SERVICES",
  "nav.about": "ABOUT",
  "nav.team": "TEAM",
  "nav.contact": "CONTACT",
  "nav.getQuote": "GET A QUOTE",
  "nav.openMenu": "Open menu",
  "nav.closeMenu": "Close menu",

  // ── Controls ──────────────────────────────────────────────
  "controls.language": "Language",
  "controls.theme": "Switch colour theme",
  "controls.themeLight": "Light mode",
  "controls.themeDark": "Dark mode",

  // ── Hero ──────────────────────────────────────────────────
  "hero.label": "// WRITING ON SOFTWARE, AI & SYSTEMS",
  "hero.title1": "THOUGHTS ON",
  "hero.accent": "BUILDING",
  "hero.title2": " THINGS",
  "hero.subtitle":
    "DEEP DIVES INTO AI ENGINEERING, SOFTWARE ARCHITECTURE, CYBERSECURITY, AND THE PRACTICAL LESSONS FROM BUILDING SYSTEMS THAT ACTUALLY WORK.",
  "hero.status": "WRITING REGULARLY",
  "hero.role": "FULL-STACK DEVELOPER",
  "hero.selfTaught": "SELF-TAUGHT",

  // ── Articles ──────────────────────────────────────────────
  "articles.label": "// ARTICLES",
  "articles.prefix": "EXPORT",
  "articles.word": "LATEST",
  "articles.allCta": "ALL_ARTICLES( )",
  "articles.search": "SEARCH_ARTICLES( )",
  "articles.all": "ALL",
  "articles.loading": "LOADING_ARTICLES( )...",
  "articles.empty": "NO_ARTICLES_FOUND( )",
  "articles.featured": "FEATURED",
  "articles.premium": "PREMIUM",
  "articles.read": "READ( )",

  // ── About ─────────────────────────────────────────────────
  "about.label": "// ABOUT",
  "about.code1": "FULL-STACK DEVELOPER.",
  "about.code2": "WRITING ABOUT WHAT I BUILD AND LEARN.",
  "about.code3": "SELF-TAUGHT. CURIOUS. PRACTICAL.",
  "about.p1":
    "I'm Ezra — a self-taught developer who believes the best way to understand something is to build it, break it, and write about it. This publication is where I share deep dives into the technical problems I encounter and the solutions I discover along the way.",
  "about.p2":
    "Every article here is written from real experience — production systems, debugging sessions, architecture decisions, and the kind of hard-won knowledge that doesn't come from tutorials.",
  "about.topicsLabel": "TOPICS.MAP((T) =>",
  "about.topic1": "AI Engineering",
  "about.topic2": "Software Architecture",
  "about.topic3": "Cybersecurity",
  "about.topic4": "Web Development",
  "about.topic5": "System Design",
  "about.topic6": "Databases",
  "about.topic7": "Programming",
  "about.author": "AUTHOR: EZRA ODYN",
  "about.building": "BUILDING IN PUBLIC",

  // ── Footer ────────────────────────────────────────────────
  "footer.publication": ".PUBLICATION",
  "footer.servicesTitle": ".SERVICES",
  "footer.company": ".COMPANY",
  "footer.connect": ".CONNECT",
  "footer.articles": "Articles",
  "footer.categories": "Categories",
  "footer.about": "About",
  "footer.webDev": "Web Development",
  "footer.marketing": "Marketing",
  "footer.design": "Graphics & Design",
  "footer.video": "Video & Media",
  "footer.ai": "AI & Software",
  "footer.services": "Services",
  "footer.team": "Team",
  "footer.quote": "Get a Quote",
  "footer.contact": "Contact",
  "footer.github": "GitHub",
  "footer.instagram": "Instagram",
  "footer.rss": "RSS Feed",
  "footer.rssShort": "RSS",
  "footer.terms": "TERMS.MD",
  "footer.privacy": "PRIVACY.MD",
  "footer.rights": "// © 2025 <EZRA.ODYN /> ALL RIGHTS RESERVED",
  "footer.built": "// BUILT_FOR_BUILDERS",
  "footer.whatsapp": "WHATSAPP",

  // ── Services landing page ─────────────────────────────────
  "services.label": "// TECH & CREATIVE SERVICES",
  "services.b1": "BUILD.",
  "services.b2": "GROW.",
  "services.b3": "CREATE.",
  "services.subtitle":
    "From websites to AI, marketing to motion graphics — we handle the technology and creative work so you can focus on your business. Based in Kenya, serving clients everywhere.",
  "services.quoteCta": "GET_A_QUOTE( )",
  "services.exploreCta": "EXPLORE_SERVICES( )",
  "services.sectionLabel": "// SERVICES",
  "services.word": "SERVICES",
  "services.exploreLink": "EXPLORE( )",
  "services.pricingLabel": "// PRICING",
  "services.pricingPrefix": "CONST",
  "services.pricingWord": "WEB_DEV",
  "services.pricingNote":
    "Pricing depends on project complexity. Select your level and request a custom quote.",
  "services.pricingFootnote":
    "} // Pricing is project-based. Request a quote for exact pricing.",
  "services.quoteLink": "GET_QUOTE( )",

  "services.quoteLabel": "// INTERACTIVE_QUOTE",
  "services.quoteStep": "STEP {n} OF 5",
  "services.qService": "What do you need?",
  "services.qComplexity": "What level of complexity?",
  "services.qFeatures": "What features do you need?",
  "services.qDesc": "Tell us about your project",
  "services.qContact": "How can we reach you?",
  "services.selectAll": "SELECT ALL THAT APPLY",
  "services.next": "NEXT( )",
  "services.back": "< BACK( )",
  "services.submit": "SUBMIT_QUOTE( )",
  "services.received": "Quote Request Received",
  "services.receivedBody":
    "We'll review your project details and get back to you within 24 hours.",
  "services.quoteWhatsApp": "WHATSAPP_US( )",
  "services.newQuote": "NEW_QUOTE( )",
  "services.descPlaceholder":
    "Describe your project, goals, timeline, budget range...",
  "services.name": "Your name",
  "services.email": "Email",
  "services.phone": "Phone",
  "services.whatsappField": "WhatsApp number (optional)",
  "services.preferred": "PREFERRED CONTACT:",
  "services.teamLabel": "// TEAM",
  "services.teamPrefix": "WHO",
  "services.teamWord": " WE ARE",
  "services.contactLabel": "// CONTACT",
  "services.contactPrefix": "START",
  "services.contactWord": " A PROJECT",
  "services.contactSub":
    "Tell us what you're building. We'll get back to you within 24 hours.",
  "services.quickContact": "QUICK_CONTACT:",
  "services.howItWorks": "HOW_IT_WORKS:",
  "services.works1": "Reach out via WhatsApp or the form",
  "services.works2": "We discuss your project and requirements",
  "services.works3": "You receive a detailed quote",
  "services.works4": "We start building upon approval",
  "services.sendMessage": "SEND_MESSAGE:",
  "services.sendMessageCta": "SEND_MESSAGE( )",
  "services.budget": "Budget range (optional)",
  "services.serviceNeeded": "Service needed",
  "services.projectPlaceholder": "Tell us about your project...",
  "services.thanksTitle": "Message Sent",
  "services.thanksBody": "We'll get back to you within 24 hours.",
  "services.sendAnother": "SEND_ANOTHER( )",
  "services.whatsappEzra": "WhatsApp — Ezra Odyn",
  "services.whatsappMwenda": "WhatsApp — Mwenda",
  "services.callEzra": "Call — Ezra Odyn",

  // ── Article detail page ───────────────────────────────────
  "article.back": "BACK( )",
  "article.loading": "LOADING( )...",
  "article.notFound": "ARTICLE_NOT_FOUND( )",
  "article.backToArticles": "BACK_TO_ARTICLES( )",
  "article.allArticles": "ALL_ARTICLES( )",
  "article.premium": "PREMIUM",
  "article.premiumContent": "PREMIUM_CONTENT",
  "article.paywallTitle":
    "Continue reading to access the full technical breakdown",
  "article.paywallBody":
    "This premium section includes the complete implementation, detailed explanations, production-ready code, and advanced techniques.",
  "article.oneTime": "ONE_TIME_ACCESS",
  "article.unlock": "UNLOCK_PREMIUM( )",
  "article.openFigure": "// OPEN_FIGURE",
  "article.share": "// SHARE_THIS_ARTICLE",
  "article.p1": "Full implementation",
  "article.p2": "Detailed explanation",
  "article.p3": "Complete code",
  "article.p4": "Advanced techniques",
  "article.p5": "Additional examples",
  "article.p6": "Production patterns",

  // ── Service detail page ───────────────────────────────────
  "detail.notFound": "SERVICE_NOT_FOUND( )",
  "detail.backToServices": "BACK_TO_SERVICES( )",
  "detail.allServices": "ALL_SERVICES( )",
  "detail.forWhom": "WHO_ITS_FOR:",
  "detail.offer": "WHAT_WE_OFFER:",
  "detail.deliverables": "WHAT_YOU_GET:",
  "detail.complexity": "COMPLEXITY_LEVELS:",
  "detail.process": "HOW_WE_WORK:",
  "detail.ctaTitle": "Ready to get started?",
  "detail.ctaBody":
    "Tell us about your project and we'll get back to you with a detailed quote.",
  "detail.quote": "GET_A_QUOTE( )",
  "detail.whatsapp": "WHATSAPP_US( )",
  "detail.related": "RELATED_SERVICES:",
} as const;

export type MessageKey = keyof typeof en;

const zh: Record<MessageKey, string> = {
  "nav.articles": "文章",
  "nav.services": "服务",
  "nav.about": "关于",
  "nav.team": "团队",
  "nav.contact": "联系",
  "nav.getQuote": "获取报价",
  "nav.openMenu": "打开菜单",
  "nav.closeMenu": "关闭菜单",

  "controls.language": "语言",
  "controls.theme": "切换配色主题",
  "controls.themeLight": "浅色模式",
  "controls.themeDark": "深色模式",

  "hero.label": "// 关于软件、AI 与系统的写作",
  "hero.title1": "关于",
  "hero.accent": "构建",
  "hero.title2": "的思考",
  "hero.subtitle":
    "深入探讨 AI 工程、软件架构、网络安全，以及构建真正可用系统的实践经验。",
  "hero.status": "持续写作",
  "hero.role": "全栈开发者",
  "hero.selfTaught": "自学成才",

  "articles.label": "// 文章",
  "articles.prefix": "EXPORT",
  "articles.word": "最新",
  "articles.allCta": "全部文章( )",
  "articles.search": "搜索文章( )",
  "articles.all": "全部",
  "articles.loading": "正在加载文章( )...",
  "articles.empty": "未找到文章( )",
  "articles.featured": "精选",
  "articles.premium": "会员",
  "articles.read": "阅读( )",

  "about.label": "// 关于",
  "about.code1": "全栈开发者。",
  "about.code2": "记录我构建与学习的一切。",
  "about.code3": "自学。好奇。务实。",
  "about.p1":
    "我是 Ezra——一个自学开发者，相信理解一件事最好的方式就是构建它、弄坏它，然后写下它。这个专栏记录我在技术难题中遇到的挑战，以及一路找到的答案。",
  "about.p2":
    "这里的每篇文章都来自真实经验——生产系统、调试过程、架构决策，以及那些教程里学不到的硬知识。",
  "about.topicsLabel": "主题映射((T) =>",
  "about.topic1": "AI 工程",
  "about.topic2": "软件架构",
  "about.topic3": "网络安全",
  "about.topic4": "Web 开发",
  "about.topic5": "系统设计",
  "about.topic6": "数据库",
  "about.topic7": "编程",
  "about.author": "作者：EZRA ODYN",
  "about.building": "公开构建",

  "footer.publication": ".专栏",
  "footer.servicesTitle": ".服务",
  "footer.company": ".公司",
  "footer.connect": ".联系",
  "footer.articles": "文章",
  "footer.categories": "分类",
  "footer.about": "关于",
  "footer.webDev": "Web 开发",
  "footer.marketing": "营销",
  "footer.design": "平面与设计",
  "footer.video": "视频与媒体",
  "footer.ai": "AI 与软件",
  "footer.services": "服务",
  "footer.team": "团队",
  "footer.quote": "获取报价",
  "footer.contact": "联系我们",
  "footer.github": "GitHub",
  "footer.instagram": "Instagram",
  "footer.rss": "RSS 订阅",
  "footer.rssShort": "RSS",
  "footer.terms": "TERMS.MD",
  "footer.privacy": "PRIVACY.MD",
  "footer.rights": "// © 2025 <EZRA.ODYN /> 保留所有权利",
  "footer.built": "// BUILT_FOR_BUILDERS",
  "footer.whatsapp": "WHATSAPP",

  "services.label": "// 技术与创意服务",
  "services.b1": "构建。",
  "services.b2": "成长。",
  "services.b3": "创造。",
  "services.subtitle":
    "从网站到 AI，从营销到动态影像——我们负责技术与创意，让你专注于业务。扎根肯尼亚，服务全球客户。",
  "services.quoteCta": "获取报价( )",
  "services.exploreCta": "浏览服务( )",
  "services.sectionLabel": "// 服务",
  "services.word": "服务",
  "services.exploreLink": "探索( )",
  "services.pricingLabel": "// 价格",
  "services.pricingPrefix": "CONST",
  "services.pricingWord": "WEB_DEV",
  "services.pricingNote": "价格取决于项目复杂度。选择你的级别并申请定制报价。",
  "services.pricingFootnote": "} // 价格按项目计算，索取报价以获取准确价格。",
  "services.quoteLink": "获取报价( )",

  "services.quoteLabel": "// 交互式报价",
  "services.quoteStep": "第 {n} 步，共 5 步",
  "services.qService": "你需要什么？",
  "services.qComplexity": "复杂程度如何？",
  "services.qFeatures": "你需要哪些功能？",
  "services.qDesc": "介绍一下你的项目",
  "services.qContact": "如何联系你？",
  "services.selectAll": "可选择多项",
  "services.next": "下一步( )",
  "services.back": "< 返回( )",
  "services.submit": "提交报价( )",
  "services.received": "报价请求已收到",
  "services.receivedBody": "我们会审阅你的项目细节，并在 24 小时内回复。",
  "services.quoteWhatsApp": "通过 WhatsApp 联系我们( )",
  "services.newQuote": "重新报价( )",
  "services.descPlaceholder": "描述你的项目、目标、时间安排与预算范围……",
  "services.name": "你的姓名",
  "services.email": "邮箱",
  "services.phone": "电话",
  "services.whatsappField": "WhatsApp 号码（可选）",
  "services.preferred": "首选联系方式：",
  "services.teamLabel": "// 团队",
  "services.teamPrefix": "我们",
  "services.teamWord": "是谁",
  "services.contactLabel": "// 联系",
  "services.contactPrefix": "开始",
  "services.contactWord": "一个项目",
  "services.contactSub": "告诉我们你在做什么，我们会在 24 小时内回复。",
  "services.quickContact": "快速联系：",
  "services.howItWorks": "流程：",
  "services.works1": "通过 WhatsApp 或表单联系我们",
  "services.works2": "一起讨论你的项目与需求",
  "services.works3": "你收到详细报价",
  "services.works4": "确认后我们开始开发",
  "services.sendMessage": "发送消息：",
  "services.sendMessageCta": "发送消息( )",
  "services.budget": "预算范围（可选）",
  "services.serviceNeeded": "所需服务",
  "services.projectPlaceholder": "告诉我们你的项目……",
  "services.thanksTitle": "消息已发送",
  "services.thanksBody": "我们会在 24 小时内回复。",
  "services.sendAnother": "再发一条( )",
  "services.whatsappEzra": "WhatsApp — Ezra Odyn",
  "services.whatsappMwenda": "WhatsApp — Mwenda",
  "services.callEzra": "电话 — Ezra Odyn",

  "article.back": "返回( )",
  "article.loading": "加载中( )...",
  "article.notFound": "文章未找到( )",
  "article.backToArticles": "返回文章列表( )",
  "article.allArticles": "全部文章( )",
  "article.premium": "会员",
  "article.premiumContent": "会员内容",
  "article.paywallTitle": "继续阅读，获取完整的技术解析",
  "article.paywallBody":
    "会员部分包含完整实现、详细讲解、可直接上线的代码以及进阶技巧。",
  "article.oneTime": "一次性购买",
  "article.unlock": "解锁会员内容( )",
  "article.openFigure": "// 打开图形",
  "article.share": "// 分享这篇文章",
  "article.p1": "完整实现",
  "article.p2": "详细讲解",
  "article.p3": "完整代码",
  "article.p4": "进阶技巧",
  "article.p5": "更多示例",
  "article.p6": "生产模式",

  "detail.notFound": "服务未找到( )",
  "detail.backToServices": "返回服务列表( )",
  "detail.allServices": "全部服务( )",
  "detail.forWhom": "适合谁：",
  "detail.offer": "我们提供：",
  "detail.deliverables": "你将获得：",
  "detail.complexity": "复杂度级别：",
  "detail.process": "我们的流程：",
  "detail.ctaTitle": "准备好开始了吗？",
  "detail.ctaBody": "告诉我们你的项目，我们会给出详细报价。",
  "detail.quote": "获取报价( )",
  "detail.whatsapp": "通过 WhatsApp 联系我们( )",
  "detail.related": "相关服务：",
};

const fr: Record<MessageKey, string> = {
  "nav.articles": "ARTICLES",
  "nav.services": "SERVICES",
  "nav.about": "À PROPOS",
  "nav.team": "ÉQUIPE",
  "nav.contact": "CONTACT",
  "nav.getQuote": "DEMANDER UN DEVIS",
  "nav.openMenu": "Ouvrir le menu",
  "nav.closeMenu": "Fermer le menu",

  "controls.language": "Langue",
  "controls.theme": "Changer de thème",
  "controls.themeLight": "Mode clair",
  "controls.themeDark": "Mode sombre",

  "hero.label": "// ÉCRIRE SUR LE LOGICIEL, L'IA ET LES SYSTÈMES",
  "hero.title1": "PENSÉES SUR",
  "hero.accent": "CONSTRUIRE",
  "hero.title2": " DES CHOSES",
  "hero.subtitle":
    "PLONGÉES DANS L'INGÉNIERIE IA, L'ARCHITECTURE LOGICIELLE, LA CYBERSÉCURITÉ ET LES LEÇONS PRATIQUES DES SYSTÈMES QUI FONCTIONNENT VRAIMENT.",
  "hero.status": "PUBLICATION RÉGULIÈRE",
  "hero.role": "DÉVELOPPEUR FULL-STACK",
  "hero.selfTaught": "AUTODIDACTE",

  "articles.label": "// ARTICLES",
  "articles.prefix": "EXPORT",
  "articles.word": "DERNIERS",
  "articles.allCta": "TOUS_LES_ARTICLES( )",
  "articles.search": "RECHERCHER_ARTICLES( )",
  "articles.all": "TOUT",
  "articles.loading": "CHARGEMENT_ARTICLES( )...",
  "articles.empty": "AUCUN_ARTICLE_TROUVÉ( )",
  "articles.featured": "À LA UNE",
  "articles.premium": "PREMIUM",
  "articles.read": "LIRE( )",

  "about.label": "// À PROPOS",
  "about.code1": "DÉVELOPPEUR FULL-STACK.",
  "about.code2": "J'ÉCRIS SUR CE QUE JE CONSTRUIS ET APPRENDS.",
  "about.code3": "AUTODIDACTE. CURIEUX. PRATIQUE.",
  "about.p1":
    "Je suis Ezra — un développeur autodidacte convaincu que la meilleure façon de comprendre quelque chose est de le construire, de le casser, puis d'en parler. Cette publication est l'endroit où je partage mes analyses des problèmes techniques rencontrés et des solutions trouvées en chemin.",
  "about.p2":
    "Chaque article ici vient d'une expérience réelle — systèmes en production, sessions de débogage, décisions d'architecture et ce savoir durement acquis qui ne s'apprend pas dans les tutoriels.",
  "about.topicsLabel": "SUJETS.MAP((T) =>",
  "about.topic1": "Ingénierie IA",
  "about.topic2": "Architecture logicielle",
  "about.topic3": "Cybersécurité",
  "about.topic4": "Développement web",
  "about.topic5": "Conception de systèmes",
  "about.topic6": "Bases de données",
  "about.topic7": "Programmation",
  "about.author": "AUTEUR : EZRA ODYN",
  "about.building": "CONSTRUCTION EN PUBLIC",

  "footer.publication": ".PUBLICATION",
  "footer.servicesTitle": ".SERVICES",
  "footer.company": ".ENTREPRISE",
  "footer.connect": ".CONTACT",
  "footer.articles": "Articles",
  "footer.categories": "Catégories",
  "footer.about": "À propos",
  "footer.webDev": "Développement web",
  "footer.marketing": "Marketing",
  "footer.design": "Graphisme & design",
  "footer.video": "Vidéo & médias",
  "footer.ai": "IA & logiciel",
  "footer.services": "Services",
  "footer.team": "Équipe",
  "footer.quote": "Demander un devis",
  "footer.contact": "Contact",
  "footer.github": "GitHub",
  "footer.instagram": "Instagram",
  "footer.rss": "Flux RSS",
  "footer.rssShort": "RSS",
  "footer.terms": "TERMS.MD",
  "footer.privacy": "PRIVACY.MD",
  "footer.rights": "// © 2025 <EZRA.ODYN /> TOUS DROITS RÉSERVÉS",
  "footer.built": "// BUILT_FOR_BUILDERS",
  "footer.whatsapp": "WHATSAPP",

  "services.label": "// SERVICES TECHNIQUES & CRÉATIFS",
  "services.b1": "CONSTRUIRE.",
  "services.b2": "GRANDIR.",
  "services.b3": "CRÉER.",
  "services.subtitle":
    "Des sites web à l'IA, du marketing au motion design — nous prenons en charge la technique et la création pour que vous puissiez vous concentrer sur votre activité. Basés au Kenya, nous servons des clients partout dans le monde.",
  "services.quoteCta": "DEMANDER_UN_DEVIS( )",
  "services.exploreCta": "EXPLORER_LES_SERVICES( )",
  "services.sectionLabel": "// SERVICES",
  "services.word": "SERVICES",
  "services.exploreLink": "EXPLORER( )",
  "services.pricingLabel": "// TARIFS",
  "services.pricingPrefix": "CONST",
  "services.pricingWord": "WEB_DEV",
  "services.pricingNote":
    "Le prix dépend de la complexité du projet. Choisissez votre niveau et demandez un devis personnalisé.",
  "services.pricingFootnote":
    "} // Les tarifs sont établis par projet. Demandez un devis pour un prix exact.",
  "services.quoteLink": "DEMANDER_DEVIS( )",

  "services.quoteLabel": "// DEVIS_INTERACTIF",
  "services.quoteStep": "ÉTAPE {n} SUR 5",
  "services.qService": "De quoi avez-vous besoin ?",
  "services.qComplexity": "Quel niveau de complexité ?",
  "services.qFeatures": "De quelles fonctionnalités avez-vous besoin ?",
  "services.qDesc": "Parlez-nous de votre projet",
  "services.qContact": "Comment vous joindre ?",
  "services.selectAll": "SÉLECTIONNEZ TOUT CE QUI S'APPLIQUE",
  "services.next": "SUIVANT( )",
  "services.back": "< RETOUR( )",
  "services.submit": "ENVOYER_LE_DEVIS( )",
  "services.received": "Demande de devis reçue",
  "services.receivedBody":
    "Nous examinerons les détails de votre projet et reviendrons vers vous sous 24 heures.",
  "services.quoteWhatsApp": "NOUS_ÉCRIRE_SUR_WHATSAPP( )",
  "services.newQuote": "NOUVEAU_DEVIS( )",
  "services.descPlaceholder":
    "Décrivez votre projet, vos objectifs, vos délais et votre budget...",
  "services.name": "Votre nom",
  "services.email": "E-mail",
  "services.phone": "Téléphone",
  "services.whatsappField": "Numéro WhatsApp (facultatif)",
  "services.preferred": "CONTACT PRÉFÉRÉ :",
  "services.teamLabel": "// ÉQUIPE",
  "services.teamPrefix": "QUI",
  "services.teamWord": " SOMMES-NOUS",
  "services.contactLabel": "// CONTACT",
  "services.contactPrefix": "DÉMARRER",
  "services.contactWord": " UN PROJET",
  "services.contactSub":
    "Dites-nous ce que vous construisez. Nous répondons sous 24 heures.",
  "services.quickContact": "CONTACT_RAPIDE :",
  "services.howItWorks": "COMMENT_ÇA_MARCHE :",
  "services.works1": "Écrivez-nous sur WhatsApp ou via le formulaire",
  "services.works2": "Nous discutons de votre projet et de vos besoins",
  "services.works3": "Vous recevez un devis détaillé",
  "services.works4": "Nous commençons dès validation",
  "services.sendMessage": "ENVOYER_UN_MESSAGE :",
  "services.sendMessageCta": "ENVOYER( )",
  "services.budget": "Budget (facultatif)",
  "services.serviceNeeded": "Service souhaité",
  "services.projectPlaceholder": "Parlez-nous de votre projet...",
  "services.thanksTitle": "Message envoyé",
  "services.thanksBody": "Nous reviendrons vers vous sous 24 heures.",
  "services.sendAnother": "ENVOYER_UN_AUTRE( )",
  "services.whatsappEzra": "WhatsApp — Ezra Odyn",
  "services.whatsappMwenda": "WhatsApp — Mwenda",
  "services.callEzra": "Appel — Ezra Odyn",

  "article.back": "RETOUR( )",
  "article.loading": "CHARGEMENT( )...",
  "article.notFound": "ARTICLE_INTROUVABLE( )",
  "article.backToArticles": "RETOUR_AUX_ARTICLES( )",
  "article.allArticles": "TOUS_LES_ARTICLES( )",
  "article.premium": "PREMIUM",
  "article.premiumContent": "CONTENU_PREMIUM",
  "article.paywallTitle":
    "Continuez la lecture pour accéder à l'analyse technique complète",
  "article.paywallBody":
    "Cette section premium contient l'implémentation complète, des explications détaillées, du code prêt pour la production et des techniques avancées.",
  "article.oneTime": "ACCÈS_UNIQUE",
  "article.unlock": "DÉBLOQUER_LE_PREMIUM( )",
  "article.openFigure": "// OUVRIR_LA_FIGURE",
  "article.share": "// PARTAGER_CET_ARTICLE",
  "article.p1": "Implémentation complète",
  "article.p2": "Explications détaillées",
  "article.p3": "Code complet",
  "article.p4": "Techniques avancées",
  "article.p5": "Exemples supplémentaires",
  "article.p6": "Patrons de production",

  "detail.notFound": "SERVICE_INTROUVABLE( )",
  "detail.backToServices": "RETOUR_AUX_SERVICES( )",
  "detail.allServices": "TOUS_LES_SERVICES( )",
  "detail.forWhom": "POUR_QUI :",
  "detail.offer": "CE_QUE_NOUS_PROPOSONS :",
  "detail.deliverables": "CE_QUE_VOUS_OBTENEZ :",
  "detail.complexity": "NIVEAUX_DE_COMPLEXITÉ :",
  "detail.process": "NOTRE_MÉTHODE :",
  "detail.ctaTitle": "Prêt à démarrer ?",
  "detail.ctaBody":
    "Parlez-nous de votre projet et nous vous enverrons un devis détaillé.",
  "detail.quote": "DEMANDER_UN_DEVIS( )",
  "detail.whatsapp": "NOUS_ÉCRIRE_SUR_WHATSAPP( )",
  "detail.related": "SERVICES_LIÉS :",
};

export const messages: Record<Locale, Record<MessageKey, string>> = { en, zh, fr };

const isLocale = (value: string | null): value is Locale =>
  value === "en" || value === "zh" || value === "fr";

/** Map a browser language tag such as `zh-CN` to a supported locale. */
export function localeFromTag(tag: string | undefined | null): Locale {
  if (!tag) return DEFAULT_LOCALE;
  const base = tag.toLowerCase().split("-")[0];
  return isLocale(base) ? base : DEFAULT_LOCALE;
}

export function readStoredLocale(): Locale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  try {
    const stored = window.localStorage.getItem("locale");
    if (isLocale(stored)) return stored;
  } catch {
    // storage can be unavailable (private mode); fall through
  }
  return localeFromTag(window.navigator.language);
}

export function translate(
  locale: Locale,
  key: MessageKey,
  vars?: Record<string, string | number>
): string {
  const template = messages[locale]?.[key] ?? messages.en[key] ?? key;
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match
  );
}

/**
 * Labels that live in data files (quote options, feature chips, contact
 * methods) are authored in English. This table holds their translations.
 */
const labelTranslations: Record<string, { zh: string; fr: string }> = {
  // Quote: service types
  Website: { zh: "网站", fr: "Site web" },
  "Web Application": { zh: "Web 应用", fr: "Application web" },
  "E-Commerce": { zh: "电商", fr: "E-commerce" },
  Marketing: { zh: "营销", fr: "Marketing" },
  "Graphics & Design": { zh: "平面与设计", fr: "Graphisme & design" },
  "Video & Media": { zh: "视频与媒体", fr: "Vidéo & médias" },
  "Software & AI": { zh: "软件与 AI", fr: "Logiciel & IA" },
  Other: { zh: "其他", fr: "Autre" },

  // Quote: complexity levels
  Simple: { zh: "简单", fr: "Simple" },
  Business: { zh: "商业", fr: "Business" },
  Advanced: { zh: "进阶", fr: "Avancé" },
  Custom: { zh: "定制", fr: "Sur mesure" },

  // Contact methods
  whatsapp: { zh: "WhatsApp", fr: "WhatsApp" },
  email: { zh: "邮箱", fr: "E-mail" },
  phone: { zh: "电话", fr: "Téléphone" },

  // Quote feature chips
  "Landing page": { zh: "落地页", fr: "Page d'atterrissage" },
  "Multi-page site": { zh: "多页面网站", fr: "Site multi-pages" },
  "Blog/CMS": { zh: "博客 / CMS", fr: "Blog / CMS" },
  "Contact forms": { zh: "联系表单", fr: "Formulaires de contact" },
  SEO: { zh: "SEO", fr: "SEO" },
  Analytics: { zh: "数据分析", fr: "Analytique" },
  "Mobile responsive": { zh: "移动端适配", fr: "Adapté au mobile" },
  "Custom design": { zh: "定制设计", fr: "Design sur mesure" },
  "User authentication": { zh: "用户认证", fr: "Authentification utilisateur" },
  Database: { zh: "数据库", fr: "Base de données" },
  Dashboard: { zh: "仪表盘", fr: "Tableau de bord" },
  "Real-time features": { zh: "实时功能", fr: "Fonctionnalités temps réel" },
  "API integration": { zh: "API 集成", fr: "Intégration API" },
  "Admin panel": { zh: "管理后台", fr: "Panneau d'administration" },
  "File uploads": { zh: "文件上传", fr: "Téléversement de fichiers" },
  Notifications: { zh: "通知", fr: "Notifications" },
  "Product catalog": { zh: "商品目录", fr: "Catalogue produits" },
  "Shopping cart": { zh: "购物车", fr: "Panier" },
  "Payment processing": { zh: "支付处理", fr: "Traitement des paiements" },
  "Inventory management": { zh: "库存管理", fr: "Gestion des stocks" },
  "Order tracking": { zh: "订单追踪", fr: "Suivi des commandes" },
  "Customer accounts": { zh: "客户账户", fr: "Comptes clients" },
  "Multi-vendor": { zh: "多商户", fr: "Multi-vendeurs" },
  Subscriptions: { zh: "订阅", fr: "Abonnements" },
  "Social media management": {
    zh: "社交媒体管理",
    fr: "Gestion des réseaux sociaux",
  },
  "Google Ads": { zh: "谷歌广告", fr: "Google Ads" },
  "Content creation": { zh: "内容创作", fr: "Création de contenu" },
  "Email marketing": { zh: "邮件营销", fr: "E-mail marketing" },
  "Brand strategy": { zh: "品牌策略", fr: "Stratégie de marque" },
  "Influencer campaigns": { zh: "达人营销", fr: "Campagnes d'influence" },
  "Logo design": { zh: "Logo 设计", fr: "Création de logo" },
  "Brand identity": { zh: "品牌识别", fr: "Identité de marque" },
  "Business cards": { zh: "名片", fr: "Cartes de visite" },
  "Social media graphics": { zh: "社媒视觉", fr: "Visuels réseaux sociaux" },
  "Posters/Flyers": { zh: "海报 / 传单", fr: "Affiches / flyers" },
  "UI/UX design": { zh: "UI/UX 设计", fr: "Design UI/UX" },
  "Marketing materials": { zh: "营销物料", fr: "Supports marketing" },
  Presentations: { zh: "演示文稿", fr: "Présentations" },
  "Video editing": { zh: "视频剪辑", fr: "Montage vidéo" },
  "Motion graphics": { zh: "动态图形", fr: "Motion design" },
  "Social media videos": { zh: "社媒视频", fr: "Vidéos réseaux sociaux" },
  "Promotional videos": { zh: "宣传视频", fr: "Vidéos promotionnelles" },
  "Product videos": { zh: "产品视频", fr: "Vidéos produit" },
  "Subtitles/captions": { zh: "字幕", fr: "Sous-titres" },
  Animation: { zh: "动画", fr: "Animation" },
  "Live action": { zh: "实拍", fr: "Prise de vue réelle" },
  "AI chatbot": { zh: "AI 聊天机器人", fr: "Chatbot IA" },
  Automation: { zh: "自动化", fr: "Automatisation" },
  "API development": { zh: "API 开发", fr: "Développement d'API" },
  "Data analysis": { zh: "数据分析", fr: "Analyse de données" },
  "Custom software": { zh: "定制软件", fr: "Logiciel sur mesure" },
  "System integration": { zh: "系统集成", fr: "Intégration système" },
  "Cloud deployment": { zh: "云部署", fr: "Déploiement cloud" },
  Security: { zh: "安全", fr: "Sécurité" },
  "Custom project": { zh: "定制项目", fr: "Projet sur mesure" },
  Consultation: { zh: "咨询", fr: "Consultation" },
  "Technical audit": { zh: "技术审计", fr: "Audit technique" },
  "Not sure yet": { zh: "还不确定", fr: "Pas encore sûr" },
  "Need guidance": { zh: "需要指导", fr: "Besoin de conseils" },

  // Contact form service picker
  "Web Development": { zh: "Web 开发", fr: "Développement web" },
  "Web Applications": { zh: "Web 应用", fr: "Applications web" },
  "Social Media": { zh: "社交媒体", fr: "Réseaux sociaux" },
  "AI Integration": { zh: "AI 集成", fr: "Intégration IA" },
  Software: { zh: "软件", fr: "Logiciel" },

  // Pricing tiers
  STARTER: { zh: "入门", fr: "DÉBUTANT" },
  "Simple informational website": {
    zh: "简单的信息型网站",
    fr: "Site d'information simple",
  },
  "Personal website": { zh: "个人网站", fr: "Site personnel" },
  "Small business site": { zh: "小型企业站", fr: "Site de petite entreprise" },
  "Basic company site": { zh: "基础企业站点", fr: "Site d'entreprise basique" },
  BUSINESS: { zh: "商业", fr: "BUSINESS" },
  "More pages and functionality": {
    zh: "更多页面与功能",
    fr: "Plus de pages et de fonctionnalités",
  },
  "Business website": { zh: "企业网站", fr: "Site d'entreprise" },
  "Booking functionality": {
    zh: "预约功能",
    fr: "Fonctionnalité de réservation",
  },
  "Forms & CMS": { zh: "表单与 CMS", fr: "Formulaires & CMS" },
  "Advanced design": { zh: "进阶设计", fr: "Design avancé" },
  ADVANCED: { zh: "进阶", fr: "AVANCÉ" },
  "Complex applications": { zh: "复杂应用", fr: "Applications complexes" },
  Dashboards: { zh: "仪表盘", fr: "Tableaux de bord" },
  "Membership systems": { zh: "会员系统", fr: "Espaces membres" },
  "Custom databases": {
    zh: "自定义数据库",
    fr: "Bases de données personnalisées",
  },
  CUSTOM: { zh: "定制", fr: "SUR MESURE" },
  "Individual quotation required": {
    zh: "需单独报价",
    fr: "Devis individuel requis",
  },
  "Custom web apps": { zh: "定制 Web 应用", fr: "Applications web sur mesure" },
  "Enterprise systems": { zh: "企业级系统", fr: "Systèmes d'entreprise" },
  "AI-powered apps": { zh: "AI 应用", fr: "Applications IA" },
  "Complex platforms": { zh: "复杂平台", fr: "Plateformes complexes" },

  // Service category names
  BUILD: { zh: "构建", fr: "CONSTRUIRE" },
  GROW: { zh: "成长", fr: "GRANDIR" },
  CREATE: { zh: "创造", fr: "CRÉER" },
  MEDIA: { zh: "媒体", fr: "MÉDIAS" },
  TECHNOLOGY: { zh: "技术", fr: "TECHNOLOGIE" },

  // Article categories
  AI: { zh: "AI", fr: "IA" },
  "Software Engineering": { zh: "软件工程", fr: "Génie logiciel" },
  Cybersecurity: { zh: "网络安全", fr: "Cybersécurité" },
  "System Design": { zh: "系统设计", fr: "Conception de systèmes" },

  // Team
  "Developer & Technical Lead": {
    zh: "开发者与技术负责人",
    fr: "Développeur & responsable technique",
  },
  "CEO — RedAppleKE": { zh: "首席执行官 — RedAppleKE", fr: "PDG — RedAppleKE" },
  "Full-stack developer specializing in AI, web development, and system architecture. Self-taught, curious, and practical.":
    {
      zh: "专注于 AI、Web 开发与系统架构的全栈开发者。自学、好奇、务实。",
      fr: "Développeur full-stack spécialisé en IA, développement web et architecture système. Autodidacte, curieux et pragmatique.",
    },
  "Business strategy, client relations, and operations. Leading RedAppleKE's vision for digital transformation.":
    {
      zh: "负责业务策略、客户关系与运营。引领 RedAppleKE 的数字化转型愿景。",
      fr: "Stratégie d'entreprise, relations clients et opérations. Porte la vision de transformation digitale de RedAppleKE.",
    },
  "Who am I?": { zh: "我是谁？", fr: "Qui suis-je ?" },
  "Learn more": { zh: "了解更多", fr: "En savoir plus" },

  // Service category copy
  "Websites, applications, software, systems.": {
    zh: "网站、应用、软件、系统。",
    fr: "Sites, applications, logiciels, systèmes.",
  },
  "From simple business websites to complex web applications and custom platforms. We build digital products that work.":
    {
      zh: "从简单的企业网站到复杂的 Web 应用与定制平台。我们构建真正可用的数字产品。",
      fr: "Des sites d'entreprise simples aux applications web complexes et aux plateformes sur mesure. Nous construisons des produits numériques qui fonctionnent.",
    },
  "Marketing, social media, advertising.": {
    zh: "营销、社交媒体、广告。",
    fr: "Marketing, réseaux sociaux, publicité.",
  },
  "Digital marketing strategies and social media management that drive real business growth. Practical, measurable results.":
    {
      zh: "推动真实业务增长的数字化营销策略与社媒管理，务实且可衡量。",
      fr: "Des stratégies de marketing digital et une gestion des réseaux sociaux qui génèrent une vraie croissance. Des résultats concrets et mesurables.",
    },
  "Graphics, branding, UI/UX, design.": {
    zh: "平面、品牌、UI/UX、设计。",
    fr: "Graphisme, image de marque, UI/UX, design.",
  },
  "Visual identity, branding systems, and design work that communicates effectively and looks professional.":
    {
      zh: "视觉识别、品牌体系与设计作品，传达清晰且专业。",
      fr: "Identité visuelle, systèmes de marque et créations qui communiquent efficacement et inspirent le professionnalisme.",
    },
  "Video editing, promotional content, motion.": {
    zh: "视频剪辑、宣传内容、动态影像。",
    fr: "Montage vidéo, contenus promotionnels, motion.",
  },
  "Video production, editing, and motion graphics that capture attention and tell your story.":
    {
      zh: "视频制作、剪辑与动态图形，抓住注意力并讲好你的故事。",
      fr: "Production vidéo, montage et motion design qui captent l'attention et racontent votre histoire.",
    },
  "AI, automation, APIs, cloud, consulting.": {
    zh: "AI、自动化、API、云、咨询。",
    fr: "IA, automatisation, API, cloud, conseil.",
  },
  "Advanced technical services — AI integrations, automation, system architecture, and technical consulting.":
    {
      zh: "进阶技术服务——AI 集成、自动化、系统架构与技术咨询。",
      fr: "Services techniques avancés — intégrations IA, automatisation, architecture système et conseil technique.",
    },
};

/** Translate a label authored in English in the data layer. */
export function translateLabel(locale: Locale, label: string): string {
  if (locale === "en") return label;
  return labelTranslations[label]?.[locale] ?? label;
}
