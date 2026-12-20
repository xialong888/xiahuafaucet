import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import RfqBlock from './components/RfqBlock';
import ProductABSHandles from './pages/ProductABSHandles';
import BlogABSvsBrass from './pages/BlogABSvsBrass';
import NotFound from './pages/NotFound';
import { bindGlobalTracking, initAnalytics, track } from './lib/analytics';
import { BRAND } from './lib/site';
import { 
  Phone, 
  Mail, 
  Globe, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  Award, 
  Zap, 
  Factory, 
  Menu, 
  X, 
  ChevronRight, 
  ChevronLeft,
  MessageSquare, 
  Send, 
  Users,
  Check,
  FileText,
  Play,
  Maximize2,
  GitCompare,
  Sliders,
  SlidersHorizontal,
  ArrowLeft,
  Sparkles
} from 'lucide-react';
import './styles.css';

// Multilingual Dictionary with high-fidelity PDF data & new multimedia sections
const trans = {
  en: {
    navHome: "Home",
    navProducts: "Products",
    navPatents: "Patents & Certifications",
    navAbout: "Factory Showroom",
    navFAQ: "FAQ",
    navContact: "Contact Us",
    cmpCorrosionHigh: "48 h acetic-acid spray",
    cmpCorrosionStd: "24 h salt spray",
    cmpWearSlider: "SGS 100,000 cycles",
    cmpWearHandle: "150,000 anti-bind cycles",
    perHandle: "per handle",
    weightNote: "Weights refer to one handle only. Handle weight varies by model — up to 110 g.",
    heroBadge: "20+ Years of Precision Manufacturing | Pioneer of ABS Faucet Handles",
    heroTitle: "Global OEM/ODM Partner for Faucet Handles & Sanitary Fittings",
    heroLede: "Fujian Xialong Sanitary Ware Co., Ltd. (also known as Fujian Nan'an Luncang Xiahua Sanitary Ware Factory) is the pioneer of high-performance ABS faucet handles, adjustable shower sliders, and brass fittings since 2006. Supplying standard-setting global sanitary corporations.",
    btnRFQ: "Request a Quote",
    btnWhatsApp: "Inquiry on WhatsApp",
    statClients: "Cooperative Brands",
    statOutput: "Monthly Output (Pcs)",
    statExperience: "Years Experience",
    statQC: "Salt Spray Test Check",
    advantageTitle: "Our B2B Technical Advantages",
    advantageLede: "Why leading sanitary brand distributors in Southeast Asia, South America, and Middle East choose Fujian Xialong / Xiahua.",
    adv1Title: "First Inventor of ABS Handles",
    adv1Desc: "As the pioneer of plastic ABS faucet handles, we have defined industry standards for anti-corrosion, light-weight, and rust-free operations.",
    adv2Title: "Authorized Patent Protection",
    adv2Desc: "Our designs are backed by multiple Chinese national patents (e.g., ZL 2016 2 0363475.1), assuring bulletproof intellectual property safety.",
    adv3Title: "100% Quality Assurance",
    adv3Desc: "Advanced injection molders and pressure benches coupled with strict manual testing prevent retail complaints entirely.",
    adv4Title: "24-Hour Drawing & Design Support",
    adv4Desc: "Our in-house engineering team delivers detailed CAD/3D drawings and tooling proposals within 24 hours, so you can validate the design before mold production begins.",
    catalogTitle: "Core Product Catalog",
    catalogLede: "Explore our export-tested products. Click 'View Specifications' for technical spec sheets, patents, and wholesale volume pricing.",
    catAll: "All Accessories",
    catHandles: "ABS Faucet Handles",
    catSliders: "Shower Sliders & Sleeves",
    catSockets: "Quick-Install Shower Sockets",
    catHardware: "Bathroom Hardware",
    specModel: "Model",
    specMaterial: "Material",
    specFinish: "Finish",
    specCert: "Compliance",
    btnDetail: "View Specifications",
    galleryTitle: "Custom Mold & Real Product Gallery",
    galleryLede: "Interactive catalog showing 25+ real custom molds, precision faucet levers, brackets, and raw factory parts. Click any image to examine our flawless mirror-chrome finish and tooling details.",
    factoryTitle: "Our Factory & Quality Control",
    factoryLede: "Established on 2006-02-27 in Nan'an Luncang Plumbing High-Tech Park, Quanzhou, Fujian.",
    factParagraph1: "Fujian Xialong Sanitary Ware Co., Ltd. (also known as Fujian Nan'an Luncang Xiahua Sanitary Ware Factory) was established in 2006 in Luncang, Nan'an, Quanzhou, Fujian, the world-renowned capital of plumbing and sanitary fittings. Our facility features a dedicated 3,000+ sqm production area, housing advanced high-precision injection-molding equipment, automated plating lines, and strict water/air pressure test benches.",
    factParagraph2: "Operating with 80 highly skilled workers and top-tier quality inspectors, we have built stable, long-term partnerships with major sanitary corporations. Over the past 17 years, our insistence on using virgin premium materials and strict ISO9001-compliant production has earned the absolute trust of global importers, wholesales, and engineering procurement managers across Southeast Asia, South America, and the Middle East.",
    videoTitle: "Watch Our Factory & Production Lines",
    video1Name: "1. Corporate Headquarters & Showroom Tour",
    video1Desc: "Explore our state-of-the-art office building, testing labs, and completed sanitary products showroom.",
    video2Name: "2. Precision Molding, Assembly & 100% Pressure-Testing Process",
    video2Desc: "See our heavy injection-molding machines, automated electroplating, and rigorous leak testing on every component.",
    video2Part1: "Video 2.1: Precision Molding & Plating",
    video2Part1Desc: "View automated heavy-duty plastic injection molding machines and high-gloss multi-layer electroplating lines.",
    video2Part2: "Video 2.2: Assembly & Pressure Testing (New)",
    video2Part2Desc: "See our dedicated manual & semi-auto assembly lines, leak tests, and 100% hydraulic pressure testing before packaging.",
    patentTitle: "National Patents & Certifications",
    patentLede: "Fujian Xialong (Xiahua) holds multiple utility model patents registered under the State Intellectual Property Office of China, ensuring elite design authority.",
    pat1Name: "Utility Model Patent: Easy-to-Manufacture Mixing Valve Handle",
    pat1Num: "Patent No: ZL 2016 2 0363475.1",
    pat1Auth: "Authorized: 2016-09-07 | SIPO China",
    pat2Name: "Utility Model Patent: Mixing Valve Handle for Precise Adjustment",
    pat2Num: "Patent No: ZL 2016 2 0363465.8",
    pat2Auth: "Authorized: 2016-09-07 | SIPO China",
    pat3Name: "Utility Model Patent: Shower Bar Slider (Quick-Install Shower Head Socket)",
    pat3Num: "Patent No: ZL 2025 2 0342911.6",
    pat3Auth: "Authorized: 2026-05-12 | CNIPA China",
    faqTitle: "Frequently Asked Questions (FAQ)",
    faqLede: "Helpful answers to guide your procurement and sourcing process.",
    contactTitle: "Submit B2B Bulk RFQ",
    contactLede: "Our export business manager will reply with a detailed quotation and specification document within 12 hours.",
    formName: "Full Name",
    formEmail: "Business Email",
    formWhatsApp: "WhatsApp/Phone Number",
    formCompany: "Company Name",
    formCategory: "Target Category",
    formMsg: "Procurement Requirements & Volume (e.g. Model, Quantity, Packing)",
    formSubmit: "Send Bulk RFQ",
    formSuccessTitle: "Inquiry Submitted Successfully!",
    formSuccessDesc: "Thank you for contacting Fujian Xialong / Xiahua. Our export team will contact you via email or WhatsApp within 12 hours.",
    btnClose: "Close",
    footerCopyright: "© 2026 Fujian Xialong Sanitary Ware Co., Ltd. (Fujian Nan'an Luncang Xiahua Faucet Factory) All rights reserved.",
    footerAddress: "Address: Luncang Plumbing High-Tech Zone, Nan'an, Quanzhou, Fujian, China",
    modalRFQTitle: "Inquire About",
    modalBtnSubmit: "Submit Inquiry for this Model",
    specSheet: "Technical Specifications Sheet",
    xh71TabOverview: "Product Specs & Video",
    xh71TabGallery: "XH-71 Showcase Gallery",
    xh71GalleryTitle: "XH-71 3D Renders & Multi-Scene Installation Showcase",
    xh71GalleryDesc: "Explore realistic bathroom scene renders and 3D studio views of model XH-71 in Mirror Chrome and Matte Gunmetal Grey finishes.",
    xh71CardWarmTitle: "Warm Marble Luxury Scene",
    xh71CardWarmDesc: "Mirror chrome slider mounted on a riser rail against warm travertine marble.",
    xh71CardDarkTitle: "Dark Slate Modern Scene",
    xh71CardDarkDesc: "Class-9 mirror chrome on shower column in contemporary dark stone interior.",
    xh71CardWhiteTitle: "Pure White Marble Scene",
    xh71CardWhiteDesc: "Minimalist white marble bathroom setup showing seamless rail integration.",
    xh71CardGunmetalSceneTitle: "Matte Gunmetal Detail Scene",
    xh71CardGunmetalSceneDesc: "Matte dark gunmetal edition with knurled knob and push-button mechanism.",
    xh71Card3DChromeTitle: "3D Studio Mirror Chrome",
    xh71Card3DChromeDesc: "Studio 3D render highlighting flawless electroplated gloss and 360° swivel socket.",
    xh71Card3DGunmetalTitle: "3D Studio Matte Gunmetal",
    xh71Card3DGunmetalDesc: "Studio 3D render of anti-fingerprint dark grey finish for modern projects.",
    xh71CardPosterTitle: "XH-71 Official Poster",
    xh71CardPosterDesc: "Official marketing poster demonstrating one-touch height sliding on riser rails.",
    xh71CardDetailTitle: "3D Perspective & Button Angle",
    xh71CardDetailDesc: "Close-up perspective on internal anti-slip silicone lining and button tolerances.",
    xh71SwitchToGallery: "Open 《XH-71 Showcase Gallery》 (Page 2)",
    xh71SwitchToOverview: "Back to Product Specs & Video"
  },
  ru: {
    navHome: "Главная",
    navProducts: "Продукция",
    navPatents: "Патенты и Сертификаты",
    navAbout: "О Заводе",
    navFAQ: "Вопросы",
    navContact: "Контакты",
    cmpCorrosionHigh: "48 ч кислотный туман",
    cmpCorrosionStd: "24 ч солевой туман",
    cmpWearSlider: "SGS 100 000 циклов",
    cmpWearHandle: "150 000 циклов",
    perHandle: "за ручку",
    weightNote: "Указан вес одной ручки. Вес зависит от модели — не более 110 г.",
    heroBadge: "20+ Лет высокоточного производства | Пионер ручек смесителя из ABS",
    heroTitle: "Глобальный партнер OEM/ODM для ручек смесителей и фитингов",
    heroLede: "Fujian Xialong Sanitary Ware Co., Ltd. (также известный как завод сантехники Сяхуа) — пионер в производстве высококачественных пластиковых ручек для смесителей из ABS, регулируемых держателей для душа и сантехнической арматуры с 2006 года.",
    btnRFQ: "Запросить цену",
    btnWhatsApp: "Запрос в WhatsApp",
    statClients: "Партнерских брендов",
    statOutput: "Месячный объем (шт.)",
    statExperience: "Лет опыта",
    statQC: "Проверка солевым туманом",
    advantageTitle: "Наши стратегические преимущества B2B",
    advantageLede: "Почему ведущие дистрибьюторы сантехнических брендов в Юго-Восточной Азии, Южной Америке и на Ближнем Востоке выбирают нас.",
    adv1Title: "Первый изобретатель ручек из ABS",
    adv1Desc: "Как пионер в области ручек смесителей из ABS пластика, мы определили отраслевые стандарты защиты от коррозии, легкости и долговечности.",
    adv2Title: "Официальная патентная защита",
    adv2Desc: "Наши проекты защищены многочисленными национальными патентами Китая (например, ZL 2016 2 0363475.1), обеспечивая безопасность вашей интеллектуальной собственности.",
    adv3Title: "100% гарантия качества",
    adv3Desc: "Современные термопластавтоматы, испытательные стенды высокого давления и ручной контроль качества полностью исключают протечки.",
    adv4Title: "Чертежи и дизайн за 24 часа",
    adv4Desc: "Наша инженерная команда подготовит подробные CAD/3D-чертежи и предложение по оснастке в течение 24 часов — вы утверждаете дизайн до начала производства пресс-формы.",
    catalogTitle: "Основной каталог продукции",
    catalogLede: "Изучите нашу продукцию, проверенную экспортом. Нажмите 'Посмотреть спецификации' для получения оптовых цен и патентов.",
    catAll: "Все аксессуары",
    catHandles: "Ручки смесителя из ABS",
    catSliders: "Держатели душа на штангу",
    catSockets: "Быстросъемные держатели душа",
    catHardware: "Сантехническая фурнитура",
    specModel: "Модель",
    specMaterial: "Материал",
    specFinish: "Отделка",
    specCert: "Стандарты",
    btnDetail: "Посмотреть спецификации",
    galleryTitle: "Галерея пресс-форм и реальной продукции",
    galleryLede: "Интерактивный каталог, демонстрирующий 25+ реальных индивидуальных пресс-форм, рычагов смесителей, держателей и заводских деталей. Нажмите на изображение для детального осмотра.",
    factoryTitle: "Наше производство и контроль качества",
    factoryLede: "Основано 2006-02-27 в индустриальном парке сантехники Луньцань, Наньань, Цюаньчжоу, Фуцзянь.",
    factParagraph1: "Компания Fujian Xialong Sanitary Ware Co., Ltd. (также известная как завод сантехники Сяхуа) была основана в 2006 году в городе Луньцань — всемирно известной столице сантехнического литья. Наша фабрика площадью более 3000 кв.м оснащена автоматизированными инжекционными линиями, цехом гальваники и передовыми испытательными стендами.",
    factParagraph2: "На заводе работают 80 высококвалифицированных рабочих и первоклассных инспекторов качества. За последние 17 лет наше стремление использовать только первичное сырье и соответствие стандартам ISO9001 принесли нам абсолютное доверие импортеров и дистрибьюторов в Юго-Восточной Азии, Южной Америке и на Ближнем Востоке.",
    videoTitle: "Видеоэкскурсия по нашему заводу и линиям",
    video1Name: "1. Экскурсия по штаб-квартире и шоуруму",
    video1Desc: "Посетите наше современное офисное здание, испытательные лаборатории и шоурум готовой сантехники.",
    video2Name: "2. Высокоточное литье, сборка и 100% проверка давлением",
    video2Desc: "Посмотрите на тяжелые термопластавтоматы, автоматическую гальванику и строгие испытания на утечку каждого компонента.",
    video2Part1: "Видео 2.1: Литье и гальваника",
    video2Part1Desc: "Ознакомьтесь с автоматическими термопластавтоматами и линиями многослойной гальваники.",
    video2Part2: "Видео 2.2: Сборка и опрессовка (Новое)",
    video2Part2Desc: "Посмотрите на сборочные линии, строгий контроль герметичности и 100% гидравлические испытания.",
    patentTitle: "Национальные патенты и сертификаты",
    patentLede: "Fujian Xialong (Xiahua) владеет многочисленными патентами на полезные модели, зарегистрированными Государственным управлением интеллектуальной собственности Китая.",
    pat1Name: "Патент на полезную модель: Простая в производстве ручка смесителя",
    pat1Num: "Номер патента: ZL 2016 2 0363475.1",
    pat1Auth: "Авторизован: 2016-09-07 | SIPO Китай",
    pat2Name: "Патент на полезную модель: Ручка смесителя для точной регулировки",
    pat2Num: "Номер патента: ZL 2016 2 0363465.8",
    pat2Auth: "Авторизован: 2016-09-07 | SIPO Китай",
    pat3Name: "Патент на полезную модель: Держатель-слайдер для душевой штанги",
    pat3Num: "Номер патента: ZL 2025 2 0342911.6",
    pat3Auth: "Авторизован: 2026-05-12 | CNIPA Китай",
    faqTitle: "Часто задаваемые вопросы (FAQ)",
    faqLede: "Полезные ответы, которые помогут вам сориентироваться в процессе закупок.",
    contactTitle: "Отправить запрос B2B",
    contactLede: "Наш менеджер по экспорту ответит вам подробным коммерческим предложением в течение 12 часов.",
    formName: "Ваше имя",
    formEmail: "Электронная почта",
    formWhatsApp: "WhatsApp / Телефон",
    formCompany: "Название компании",
    formCategory: "Категория товара",
    formMsg: "Требования к закупкам и объем (модель, количество, упаковка и т.д.)",
    formSubmit: "Отправить запрос",
    formSuccessTitle: "Запрос успешно отправлен!",
    formSuccessDesc: "Спасибо за обращение в Fujian Xialong. Наша команда свяжется с вами по электронной почте или WhatsApp в течение 12 часов.",
    btnClose: "Закрыть",
    footerCopyright: "© 2026 Fujian Xialong Sanitary Ware Co., Ltd. Все права защищены. B2B Сайт.",
    footerAddress: "Адрес: Промышленная зона Луньцань, Наньань, Цюаньчжоу, Фуцзянь, Китай",
    modalRFQTitle: "Запрос по продукту",
    modalBtnSubmit: "Отправить запрос по этой модели",
    specSheet: "Лист технических характеристик",
    xh71TabOverview: "Спецификации и видео",
    xh71TabGallery: "XH-71 Эффекты и рендеры",
    xh71GalleryTitle: "XH-71 3D-рендеры и примеры установки на штанге",
    xh71GalleryDesc: "Рендеры высокого разрешения XH-71 в зеркальном хроме и матовом оружейном сером цвете с примерами установки.",
    xh71CardWarmTitle: "Теплый мрамор",
    xh71CardWarmDesc: "Зеркальный хромированный держатель на стойке в теплой бежевой ванной комнате.",
    xh71CardDarkTitle: "Темный сланец — Модерн",
    xh71CardDarkDesc: "Хромированный держатель 9 класса на фоне современного темного сланца.",
    xh71CardWhiteTitle: "Белоснежный мрамор",
    xh71CardWhiteDesc: "Лаконичная ванная комната с идеальной фиксацией лейки на штанге.",
    xh71CardGunmetalSceneTitle: "Оружейный серый макро-ракурс",
    xh71CardGunmetalSceneDesc: "Матовая версия с кнопкой и эргономичной рифленой рукояткой.",
    xh71Card3DChromeTitle: "3D-рендер — Зеркальный хром",
    xh71Card3DChromeDesc: "Студийный 3D-рендер с безупречным блеском и поворотным механизмом 360°.",
    xh71Card3DGunmetalTitle: "3D-рендер — Матовый оружейный",
    xh71Card3DGunmetalDesc: "Студийный 3D-рендер матового покрытия с защитой от отпечатков пальцев.",
    xh71CardPosterTitle: "Официальный постер XH-71",
    xh71CardPosterDesc: "Постер с демонстрацией плавной регулировки высоты одной рукой.",
    xh71CardDetailTitle: "3D-ракурс и механизм кнопки",
    xh71CardDetailDesc: "Макро-ракурс силиконовых антискользящих вставок и кнопки.",
    xh71SwitchToGallery: "Открыть 《XH-71 Эффекты и рендеры》 (Стр. 2)",
    xh71SwitchToOverview: "Назад к характеристикам и видео"
  },
  pt: {
    navHome: "Início",
    navProducts: "Produtos",
    navPatents: "Patentes & Certificações",
    navAbout: "Nossa Fábrica",
    navFAQ: "FAQ",
    navContact: "Contato",
    cmpCorrosionHigh: "48 h névoa ácida",
    cmpCorrosionStd: "24 h névoa salina",
    cmpWearSlider: "SGS 100.000 ciclos",
    cmpWearHandle: "150.000 ciclos",
    perHandle: "por alavanca",
    weightNote: "Peso referente a uma única alavanca. Varia por modelo — até 110 g.",
    heroBadge: "20+ Anos de Manufatura de Precisão | Pioneiro de Volantes de ABS",
    heroTitle: "Parceiro Global OEM/ODM para Volantes de Torneira e Metais Sanitários",
    heroLede: "A Fujian Xialong Sanitary Ware Co., Ltd. (também conhecida como Fábrica de Metais Sanitários Xiahua) é pioneira na produção de volantes de torneira em ABS, deslizadores de chuveiro e conexões de latão de alta performance desde 2006. Fornecedora de grandes corporações globais.",
    btnRFQ: "Solicitar Orçamento",
    btnWhatsApp: "Consultar no WhatsApp",
    statClients: "Marcas Parceiras",
    statOutput: "Produção Mensal (Pçs)",
    statExperience: "Anos de Experiência",
    statQC: "Teste de Névoa Salina",
    advantageTitle: "Nossas Vantagens Técnicas B2B",
    advantageLede: "Por que os principais distribuidores no Sudeste Asiático, América do Sul e Oriente Médio escolhem a Fujian Xialong / Xiahua.",
    adv1Title: "Primeiro Inventor de Volantes de ABS",
    adv1Desc: "Como pioneiros no volante de torneira em plástico ABS, definimos os padrões do setor contra corrosão, leveza e durabilidade.",
    adv2Title: "Proteção de Patente Autorizada",
    adv2Desc: "Nossos designs são respaldados por múltiplas patentes nacionais chinesas (ex: ZL 2016 2 0363475.1), garantindo segurança jurídica intelectual absoluta.",
    adv3Title: "Controle de Qualidade 100% Rigoroso",
    adv3Desc: "Máquinas injetoras de precisão e testes hidráulicos avançados eliminam 100% de quaisquer reclamações de vazamento por parte dos consumidores.",
    adv4Title: "Desenhos Técnicos em 24 Horas",
    adv4Desc: "Nossa equipe de engenharia entrega desenhos CAD/3D detalhados e propostas de ferramentaria em até 24 horas, permitindo validar o projeto antes da produção do molde.",
    catalogTitle: "Catálogo de Produtos",
    catalogLede: "Explore nossos produtos certificados para exportação. Clique em 'Ver Especificações' para ver dados técnicos e patentes.",
    catAll: "Todos os Acessórios",
    catHandles: "Volantes de ABS",
    catSliders: "Deslizadores de Chuveiro",
    catSockets: "Suportes de Instalação Rápida",
    catHardware: "Ferragens para Banheiro",
    specModel: "Modelo",
    specMaterial: "Material",
    specFinish: "Acabamento",
    specCert: "Conformidade",
    btnDetail: "Ver Especificações",
    galleryTitle: "Galeria de Moldes Personalizados e Produtos Reais",
    galleryLede: "Catálogo interativo com mais de 25 moldes personalizados reais, alavancas de torneira de precisão e componentes. Clique em qualquer imagem para ampliar os detalhes.",
    factoryTitle: "Nossa Fábrica e Controle de Qualidade",
    factoryLede: "Fundada em 27/02/2006 na Zona de Alta Tecnologia de Metais Sanitários de Luncang, Nan'an, Quanzhou, Fujian.",
    factParagraph1: "A Fujian Xialong Sanitary Ware Co., Ltd. (também conhecida como Fábrica de Metais Sanitários Xiahua) foi fundada em 2006 em Luncang, Nan'an, Quanzhou, a renomada capital de metais sanitários da China. Nossa fábrica possui área industrial própria de mais de 3.000m² com injetoras de última geração.",
    factParagraph2: "Operando com uma equipe de 80 operários e inspetores altamente qualificados, fornecemos peças premium em ABS e latão. Nosso foco em conformidade e qualidade rígida ISO9001 garantiu parcerias estáveis de longo prazo com grandes importadores e marcas no Sudeste Asiático, América do Sul e Oriente Médio.",
    videoTitle: "Assista aos Vídeos de Nossa Fábrica e Linhas",
    video1Name: "1. Tour pela Sede e Showroom",
    video1Desc: "Explore nosso moderno edifício administrativo, laboratórios de testes e o showroom de metais sanitários.",
    video2Name: "2. Moldagem de Precisão, Montagem e Processo de Teste 100%",
    video2Desc: "Veja nossas injetoras de alta capacidade, galvânica automatizada e o rigoroso teste de estanqueidade em cada componente.",
    video2Part1: "Vídeo 2.1: Injeção e Galvanoplastia",
    video2Part1Desc: "Veja as máquinas de injeção plástica automatizadas e as linhas de revestimento eletrolítico espelhado.",
    video2Part2: "Vídeo 2.2: Montagem e Teste de Pressão (Novo)",
    video2Part2Desc: "Acompanhe as linhas de montagem dedicadas e o teste hidráulico e pneumático de estanqueidade 100%.",
    patentTitle: "Patentes Nacionais & Certificações",
    patentLede: "A Fujian Xialong (Xiahua) detém várias patentes de modelos de utilidade devidamente registradas no órgão oficial de patentes da China.",
    pat1Name: "Patente de Modelo de Utilidade: Volante de Misturador Fácil de Produzir",
    pat1Num: "Patente nº: ZL 2016 2 0363475.1",
    pat1Auth: "Autorizado: 07/09/2016 | SIPO China",
    pat2Name: "Patente de Modelo de Utilidade: Volante de Ajuste Preciso de Temperatura",
    pat2Num: "Patente nº: ZL 2016 2 0363465.8",
    pat2Auth: "Autorizado: 07/09/2016 | SIPO China",
    pat3Name: "Patente de Modelo de Utilidade: Suporte Deslizante de Barra de Chuveiro",
    pat3Num: "Patente nº: ZL 2025 2 0342911.6",
    pat3Auth: "Autorizado: 12/05/2026 | CNIPA China",
    faqTitle: "Perguntas Frequentes (FAQ)",
    faqLede: "Respostas úteis para orientar o seu processo de compra e importação.",
    contactTitle: "Enviar Solicitação de Orçamento B2B",
    contactLede: "Nosso gerente de negócios internacionais responderá com uma proposta comercial e técnica detalhada em até 12 horas.",
    formName: "Nome Completo",
    formEmail: "E-mail Corporativo",
    formWhatsApp: "WhatsApp / Telefone",
    formCompany: "Nome da Empresa",
    formCategory: "Categoria de Interesse",
    formMsg: "Requisitos de Compra e Volume (Ex: Modelo, Quantidade, Embalagem)",
    formSubmit: "Enviar Cotação B2B",
    formSuccessTitle: "Consulta Enviada com Sucesso!",
    formSuccessDesc: "Obrigado por entrar em contato com a Fujian Xialong. Nossa equipe de exportação entrará em contato por e-mail ou WhatsApp em até 12 horas.",
    btnClose: "Fechar",
    footerCopyright: "© 2026 Fujian Xialong Sanitary Ware Co., Ltd. Todos os direitos reservados. Site B2B de Exportação.",
    footerAddress: "Endereço: Zona de Fabricação de Luncang, Nan'an, Quanzhou, Fujian, China",
    modalRFQTitle: "Consultar Sobre",
    modalBtnSubmit: "Enviar Consulta para este Modelo",
    specSheet: "Ficha de Especificações Técnicas",
    xh71TabOverview: "Especificações e Vídeo",
    xh71TabGallery: "XH-71 Galeria de Efeitos",
    xh71GalleryTitle: "XH-71 Renders 3D e Demonstração de Efeitos em Cenário",
    xh71GalleryDesc: "Renders em alta resolução do XH-71 em Cromo Espelhado e Gunmetal Fosco, mostrando instalação em barras de 19-25mm.",
    xh71CardWarmTitle: "Cenário Mármore Quente",
    xh71CardWarmDesc: "Suporte cromado espelhado instalado em barra sobre mármore travertino aconchegante.",
    xh71CardDarkTitle: "Cenário Ardósia Escura Moderna",
    xh71CardDarkDesc: "Cromagem classe 9 em coluna de banho com fundo contemporâneo de pedra escura.",
    xh71CardWhiteTitle: "Cenário Mármore Branco Puro",
    xh71CardWhiteDesc: "Ambiente clean e minimalista com encaixe firme e antiderrapante na barra.",
    xh71CardGunmetalSceneTitle: "Detalhe de Precisão Gunmetal",
    xh71CardGunmetalSceneDesc: "Versão gunmetal fosca com botão de ajuste mecânico e anel texturizado.",
    xh71Card3DChromeTitle: "Render 3D — Cromo Espelhado",
    xh71Card3DChromeDesc: "Render 3D de estúdio destacando o acabamento espelhado e berço giratório de 360°.",
    xh71Card3DGunmetalTitle: "Render 3D — Cinza Gunmetal",
    xh71Card3DGunmetalDesc: "Render 3D acetinado anti-marcas de dedo para projetos modernos.",
    xh71CardPosterTitle: "Pôster Oficial XH-71",
    xh71CardPosterDesc: "Pôster promocional demonstrando deslizamento suave e operação com um toque.",
    xh71CardDetailTitle: "Perspectiva 3D e Botão de Ajuste",
    xh71CardDetailDesc: "Vista detalhada com guarnição de silicone antiderrapante de alta precisão.",
    xh71SwitchToGallery: "Abrir 《XH-71 Galeria de Efeitos》 (Pág. 2)",
    xh71SwitchToOverview: "Voltar para Especificações e Vídeo"
  },
  hi: {
    navHome: "होम",
    navProducts: "उत्पाद",
    navPatents: "पेटेंट और प्रमाण पत्र",
    navAbout: "फैक्टरी ताकत",
    navFAQ: "अक्सर पूछे जाने वाले प्रश्न",
    navContact: "संपर्क करें",
    cmpCorrosionHigh: "48 घंटे अम्लीय स्प्रे",
    cmpCorrosionStd: "24 घंटे सॉल्ट स्प्रे",
    cmpWearSlider: "SGS 1,00,000 चक्र",
    cmpWearHandle: "1,50,000 एंटी-बाइंड चक्र",
    perHandle: "प्रति हैंडल",
    weightNote: "वजन एक हैंडल का है। मॉडल के अनुसार वजन बदलता है — अधिकतम 110 g।",
    heroBadge: "20+ वर्ष परिशुद्धता विनिर्माण | एबीएस नल हैंडल के अग्रणी",
    heroTitle: "नल हैंडल & सेनेटरी फिटिंग के लिए वैश्विक OEM/ODM भागीदार",
    heroLede: "फ़ुज़ियान शियालॉन्ग सेनेटरी वेयर कंपनी लिमिटेड (शिआहुआ सेनेटरी वेयर फैक्ट्री) 2006 से उच्च-प्रदर्शन वाले एबीएस नल हैंडल, शावर स्लाइडर और पीतल फिटिंग के निर्माण में अग्रणी है।",
    btnRFQ: "कोटेशन के लिए अनुरोध",
    btnWhatsApp: "व्हाट्सएप पर पूछताछ",
    statClients: "सहयोगी ब्रांड",
    statOutput: "मासिक उत्पादन (टुकड़े)",
    statExperience: "वर्षों का अनुभव",
    statQC: "नमक स्प्रे परीक्षण जांच",
    advantageTitle: "हमारे बी2बी तकनीकी लाभ",
    advantageLede: "क्यों अग्रणी सेनेटरी वितरक फ़ुज़ियान शियालॉन्ग / शियाहुआ को चुनते हैं।",
    adv1Title: "एबीएस हैंडल के पहले आविष्कारक",
    adv1Desc: "एबीएस नल हैंडल के अग्रणी के रूप में, हमने संक्षारण प्रतिरोध, हल्के वजन और टिकाऊ संचालन के लिए उद्योग मानकों को परिभाषित किया है।",
    adv2Title: "अधिकृत पेटेंट सुरक्षा",
    adv2Desc: "हमारे डिजाइन कई चीनी राष्ट्रीय पेटेंट (उदा. ZL 2016 2 0363475.1) द्वारा समर्थित हैं, जो आपकी बौद्धिक संपदा की सुरक्षा सुनिश्चित करते हैं।",
    adv3Title: "100% गुणवत्ता आश्वासन",
    adv3Desc: "उन्नत इंजेक्शन मोल्डिंग मशीनें और कड़े परीक्षण दबाव बेंच रिसाव की संभावना को पूरी तरह से समाप्त करते हैं।",
    adv4Title: "24 घंटे में ड्रॉइंग और डिज़ाइन",
    adv4Desc: "हमारी इंजीनियरिंग टीम 24 घंटों के भीतर विस्तृत CAD/3D ड्रॉइंग और टूलिंग प्रस्ताव देती है, ताकि मोल्ड उत्पादन से पहले आप डिज़ाइन मंज़ूर कर सकें।",
    catalogTitle: "मुख्य उत्पाद सूची (Catalog)",
    catalogLede: "हमारे निर्यात-परीक्षणित उत्पादों का अन्वेषण करें। थोक मूल्य निर्धारण और पेटेंट विनिर्देशों के लिए क्लिक करें।",
    catAll: "सभी सहायक उपकरण",
    catHandles: "एबीएस नल हैंडल",
    catSliders: "शावर स्लाइडर्स",
    catSockets: "त्वरित-स्थापना शावर सॉकेट",
    catHardware: "बाथरूम हार्डवेयर",
    specModel: "मॉडल",
    specMaterial: "सामग्री",
    specFinish: "फिनिश",
    specCert: "अनुपालन",
    btnDetail: "विनिर्देश देखें",
    galleryTitle: "कस्टम मोल्ड और वास्तविक उत्पाद गैलरी",
    galleryLede: "25+ वास्तविक मोल्ड्स, नल लीवर और पार्ट्स दिखाने वाली गैलरी। विवरण ज़ूम करने के लिए किसी भी छवि पर क्लिक करें।",
    factoryTitle: "हमारी फैक्टरी और गुणवत्ता नियंत्रण",
    factoryLede: "फ़ुज़ियान, चीन के नान'आन लुनचांग नलसाजी विनिर्माण पार्क में 27-02-2006 को स्थापित।",
    factParagraph1: "फ़ुज़ियान शियालॉन्ग सेनेटरी वेयर कंपनी लिमिटेड की स्थापना 2006 में लुनचांग, नान'आन, फ़ुज़ियान में हुई थी। हमारा 3000+ वर्गमीटर का विनिर्माण संयंत्र उच्च-परिशुद्धता इंजेक्शन-मोल्डिंग लाइनों और परीक्षण बेंचों से लैस है।",
    factParagraph2: "80 कुशल श्रमिकों और समर्पित निरीक्षकों के साथ, हम वैश्विक बाथरूम ब्रांडों को दोषरहित उत्पाद प्रदान करते हैं। पिछले 17 वर्षों में हमारे सख्त विनिर्माण ने दक्षिण पूर्व एशिया, दक्षिण अमेरिका और मध्य पूर्व के खरीदारों का विश्वास जीता है।",
    videoTitle: "हमारे कारखाने और विनिर्माण वीडियो देखें",
    video1Name: "1. कॉर्पोरेट मुख्यालय और शोरूम यात्रा",
    video1Desc: "हमारे कार्यालय, परीक्षण प्रयोगशालाओं और तैयार उत्पादों के शोरूम का अन्वेषण करें।",
    video2Name: "2. इंजेक्शन मोल्डिंग, असेंबली और 100% दबाव परीक्षण",
    video2Desc: "हमारे इंजेक्शन-मोल्डिंग, विद्युत लेपन और रिसाव परीक्षण कार्यप्रवाह देखें।",
    video2Part1: "वीडियो 2.1: इंजेक्शन मोल्डिंग और लेपन",
    video2Part1Desc: "स्वचालित भारी इंजेक्शन मोल्डिंग मशीनें और बहु-परत इलेक्ट्रोप्लेटिंग लाइनें देखें।",
    video2Part2: "वीडियो 2.2: असेंबली और 100% दबाव परीक्षण (नया)",
    video2Part2Desc: "हमारी समर्पित असेंबली लाइनें और पैकेजिंग से पहले 100% हाइड्रोलिक दबाव परीक्षण देखें।",
    patentTitle: "राष्ट्रीय पेटेंट और प्रमाण पत्र",
    patentLede: "फ़ुज़ियान शियालॉन्ग (शियाहुआ) के पास चीन के पेटेंट कार्यालय (SIPO) द्वारा अधिकृत कई पेटेंट अधिकार हैं, जो हमारे डिजाइन की मौलिकता की गारंटी देते हैं।",
    pat1Name: "उपयोगिता मॉडल पेटेंट: निर्माण में आसान नल मिक्सर हैंडल",
    pat1Num: "पेटेंट नंबर: ZL 2016 2 0363475.1",
    pat1Auth: "अधिकृत तिथि: 2016-09-07 | SIPO चीन",
    pat2Name: "उपयोगिता मॉडल पेटेंट: सटीक तापमान और पानी के समायोजन के लिए नल हैंडल",
    pat2Num: "पेटेंट नंबर: ZL 2016 2 0363465.8",
    pat2Auth: "अधिकृत तिथि: 2016-09-07 | SIPO चीन",
    pat3Name: "उपयोगिता मॉडल पेटेंट: शاور बार स्लाइडर (होल्डर)",
    pat3Num: "पेटेंट नंबर: ZL 2025 2 0342911.6",
    pat3Auth: "अधिकृत तिथि: 2026-05-12 | CNIPA चीन",
    faqTitle: "अक्सर पूछे जाने वाले प्रश्न (FAQ)",
    faqLede: "आपकी खरीद प्रक्रिया में मार्गदर्शन के लिए उपयोगी उत्तर।",
    contactTitle: "आरएफक्यू (RFQ) जमा करें",
    contactLede: "हमारा निर्यात प्रबंधक 12 घंटे के भीतर विस्तृत कोटेशन के साथ उत्तर देगा।",
    formName: "पूरा नाम",
    formEmail: "व्यावसायिक ईमेल",
    formWhatsApp: "व्हाट्सएप / फोन नंबर",
    formCompany: "कंपनी का नाम",
    formCategory: "लक्षित श्रेणी",
    formMsg: "खरीद आवश्यकताएं और मात्रा (मॉडल, मात्रा, पैकिंग आदि)",
    formSubmit: "आरएफक्यू जमा करें",
    formSuccessTitle: "पूछताछ सफलतापूर्वक सबमिट की गई!",
    formSuccessDesc: "थैंक यू फॉर कॉन्टैक्टिंग फ़ुज़ियान शियालॉन्ग। हमारी निर्यात टीम 12 घंटे के भीतर आपसे संपर्क करेगी।",
    btnClose: "बंद करें",
    footerCopyright: "© 2026 फ़ुज़ियान शियालॉन्ग सेनेटरी वेयर कंपनी लिमिटेड। सर्वाधिकार सुरक्षित।",
    footerAddress: "पता: लुनचांग विनिर्माण क्षेत्र, नान'आन, क्वानझोउ, फ़ुज़ियान, चीन",
    modalRFQTitle: "के बारे में पूछताछ",
    modalBtnSubmit: "इस मॉडल के लिए पूछताछ भेजें",
    specSheet: "तकनीकी विनिर्देश शीट",
    xh71TabOverview: "उत्पाद विनिर्देश और वीडियो",
    xh71TabGallery: "XH-71 प्रभाव और रेंडर",
    xh71GalleryTitle: "XH-71 3D रेंडर और स्थापना प्रभाव गैलरी",
    xh71GalleryDesc: "मिरर क्रोम और मैट गनमेटल ग्रे में XH-71 के उच्च-रिज़ॉल्यूशन प्रभाव रेंडर और शावर रॉड इंस्टॉलेशन।",
    xh71CardWarmTitle: "वार्म मार्बल सीन",
    xh71CardWarmDesc: "वार्म बेज मार्बल बाथरूम में शॉवर रॉड पर लगा मिरर क्रोम स्लाइडर।",
    xh71CardDarkTitle: "डार्क स्लेट मॉडर्न सीन",
    xh71CardDarkDesc: "आधुनिक डार्क स्टोन इंटीरियर में क्लास-9 मिरर क्रोम शॉवर कॉलम।",
    xh71CardWhiteTitle: "प्योर व्हाइट मार्बल सीन",
    xh71CardWhiteDesc: "सफेद संगमरमर बाथरूम सेटअप जो रॉड के साथ सहज जुड़ाव दिखाता है।",
    xh71CardGunmetalSceneTitle: "गनमेटल प्रिसिजन डिटेल सीन",
    xh71CardGunmetalSceneDesc: "नर्ल नॉब और पुश-बटन तंत्र के साथ मैट डार्क गनमेटल संस्करण।",
    xh71Card3DChromeTitle: "3D स्टूडियो मिरर क्रोम",
    xh71Card3DChromeDesc: "त्रुटिरहित चमक और 360° कुंडा सॉकेट को उजागर करने वाला 3D रेंडर।",
    xh71Card3DGunmetalTitle: "3D स्टूडियो मैट गनमेटल",
    xh71Card3DGunmetalDesc: "आधुनिक परियोजनाओं के लिए एंटी-फिंगरप्रिंट डार्क ग्रे फिनिश 3D रेंडर।",
    xh71CardPosterTitle: "XH-71 आधिकारिक पोस्टर",
    xh71CardPosterDesc: "राइज़र रेल पर एक-स्पर्श ऊंचाई स्लाइडिंग प्रदर्शित करने वाला पोस्टर।",
    xh71CardDetailTitle: "3D परिप्रेक्ष्य और पुश-बटन विवरण",
    xh71CardDetailDesc: "एंटी-स्लिप सिलिकॉन लाइनिंग और सटीक सहिष्णुता पर क्लोज़-अप परिप्रेक्ष्य।",
    xh71SwitchToGallery: "《XH-71 प्रभाव और रेंडर》 खोलें (पृष्ठ 2)",
    xh71SwitchToOverview: "विनिर्देश और वीडियो पर वापस जाएं"
  },
  zh: {
    navHome: "独立站首页",
    navProducts: "核心产品",
    navPatents: "国家专利与资质",
    navAbout: "企业厂区 Showroom",
    navFAQ: "大宗采销答疑",
    navContact: "提交询盘",
    cmpCorrosionHigh: "48 小时酸性盐雾",
    cmpCorrosionStd: "24 小时中性盐雾",
    cmpWearSlider: "SGS 10 万次无损",
    cmpWearHandle: "15 万次抗咬合",
    perHandle: "单只手柄",
    weightNote: "重量为单只手柄重量。不同型号手柄克重不同，最高不超过 110 g。",
    heroBadge: "始于 2006 年 | 首创塑料 ABS 材质水龙头手柄先驱 | 20 年精工制造",
    heroTitle: "全球大型卫浴品牌可信赖的龙头手柄及五金配件 OEM/ODM 合作伙伴",
    heroLede: "福建夏龙卫浴有限公司（又名福建南安仑苍厦华卫浴洁具制造厂），坐落于中国水暖之都南安仑苍。自 2006 年创立以来，首创 ABS 材质龙头手柄，彻底解决传统手柄易腐蚀、高成本痛点。20年精工代工，已成为多家国际知名卫浴集团的长期战略供应商。",
    btnRFQ: "大宗采购询盘 (RFQ)",
    btnWhatsApp: "WhatsApp 业务直联",
    statClients: "大型合作卫浴品牌",
    statOutput: "月注塑精密件产能 (套)",
    statExperience: "精工制造沉淀 (年)",
    statQC: "乙酸盐雾耐腐蚀通过率",
    advantageTitle: "夏龙（厦华）三大核心制造壁垒",
    advantageLede: "依托中国顶尖的卫浴产业集群和高精制造设备，为全球批发商提供完美的供应链防线。",
    adv1Title: "塑料 ABS 手柄首创发明者",
    adv1Desc: "作为全球塑料 ABS 龙头手柄制造先驱，我们拥有深厚的多层高附着力电镀核心技术，耐酸蚀、永不生锈、手感润滑。",
    adv2Title: "中国国家专利授权保障",
    adv2Desc: "自主研发成果均已获得中华人民共和国国家知识产权局实用新型专利授权（如 ZL 2016 2 0363475.1 等），采购出海无侵权风险。",
    adv3Title: "100% 气密与水压双重测试",
    adv3Desc: "拥有全自动高频注塑机组、气密测试台，严格执行 ISO9001 质量体系，从源头确保产品零瑕疵出厂，免除终端索赔风险。",
    adv4Title: "24 小时快速出图与模具设计",
    adv4Desc: "自有模具设计团队与精密数控车间。最快 24 小时内即可交付专业 CAD/3D 模具设计图纸与开模可行性方案；图纸确认后再进入模具制造与打样，大幅缩短工程开发周期。",
    catalogTitle: "核心卫浴配件产品大类",
    catalogLede: "已通过国际工程与零售市场严格验证的核心零配件。点击“查看技术规格”获取专属规格书与专利批文说明。",
    catAll: "全部卫浴零配件",
    catHandles: "ABS 龙头手柄系列",
    catSliders: "花洒滑套与升降洁具系列",
    catSockets: "快捷安装淋浴花洒插座",
    catHardware: "精工铜/不锈钢阀芯及五金",
    specModel: "产品型号",
    specMaterial: "核心主材",
    specFinish: "表面镀层工艺",
    specCert: "权威合规/专利",
    btnDetail: "查看技术规格",
    galleryTitle: "大宗定制开模与实拍案例展区",
    galleryLede: "本区域汇总了工厂 25 套真实的卫浴手柄、五金配件实拍与高精图纸。点击任意图片可弹窗灯箱放大，看清卓越的镜面电镀表面和精细开模螺纹齿轮。",
    factoryTitle: "现代化厂房与质量控制体系",
    factoryLede: "工厂于 2006-02-27 创立于福建南安仑苍镇水暖高新技术园区。",
    factParagraph1: "福建夏龙卫浴有限公司（又名福建南安仑苍厦华卫浴洁具制造厂）座落于举世闻名的中国水暖卫浴制造中心——福建省泉州南安市仑苍镇水暖高新技术园区。我们拥有一座面积逾3000平方米的现代化工业厂房，引进了国内外先进的自动化精密注塑机、模具精密数控雕刻机、电镀表面处理流水线以及全套气密性/液压测试设备。",
    factParagraph2: "工厂现有在职资深技工 80 余人，由经验丰富的检验人员层层把关，严格遵循 ISO9001 质量管理体系运行。作为首创塑料 ABS 材质水龙头手柄的先驱，过去20年间我们与多家知名中大型卫浴企业建立了长期、稳固的开模与贴牌代工战略合作关系。诚实、守信、积极、创新是我们始终坚守的核心信条，我们全力跟随客户需求，提供最可靠的产品供应链服务。",
    videoTitle: "大厂车间实拍与装配工艺流程视频",
    video1Name: "1. 夏龙/厦华官方研发大楼与生产基地实地探厂",
    video1Desc: "点击播放视频，实地考察我们的高新技术园区大楼、模具测试车间和全品类高端卫浴展厅，彰显大厂硬核底气。",
    video2Name: "2. ABS 龙头手柄与花洒配件注塑、装配及 100% 水压测试流程",
    video2Desc: "点击播放视频，全景还原全自动精密注塑成型机组运行、高光无暇电镀以及出厂前 100% 气密性/液压全检装配流程。",
    video2Part1: "视频 2.1：注塑成型与电镀质检",
    video2Part1Desc: "全景还原全自动精密注塑成型机组运行与高光无暇电镀表面处理工艺。",
    video2Part2: "视频 2.2：流水线装配与水压全检 (新添)",
    video2Part2Desc: "实拍配件标准化流水线组装、100% 气密性防漏检测与高压水压全检出厂流程。",
    patentTitle: "国家实用新型专利证书展示",
    patentLede: "夏龙卫浴（厦华手柄）系列研发产品已获得国家知识产权局多项实用新型专利授权，确保您的采购合规无忧、技术卓越。",
    pat1Name: "国家实用新型专利：便于生产的混水阀手柄",
    pat1Num: "专利号: ZL 2016 2 0363475.1",
    pat1Auth: "授权公告日: 2016年09月07日 | 中华人民共和国国家知识产权局",
    pat2Name: "国家实用新型专利：便于准确调节的混水阀手柄",
    pat2Num: "专利号: ZL 2016 2 0363465.8",
    pat2Auth: "授权公告日: 2016年09月07日 | 中华人民共和国国家知识产权局",
    pat3Name: "国家实用新型专利：一种淋浴杆滑座",
    pat3Num: "专利号: ZL 2025 2 0342911.6",
    pat3Auth: "授权公告日: 2026年05月12日 | 中华人民共和国国家知识产权局",
    faqTitle: "国际大宗采销问答 (FAQ)",
    faqLede: "为您解答起订量、定制流程、样板寄送及国际物流等最关切的问题。",
    contactTitle: "提交大宗采购询盘意向 (RFQ)",
    contactLede: "我们的资深大客户经理和外贸专员将在 12 小时内为您提供最精准的阶梯批发报价与全套技术规格文件。",
    formName: "采购负责人姓名",
    formEmail: "企业邮箱",
    formWhatsApp: "WhatsApp / 手机号码",
    formCompany: "采购企业名称",
    formCategory: "意向采购类目",
    formMsg: "详细采购规格及采购量描述（如型号、所需定制、包装及目的港要求）",
    formSubmit: "向工厂提交大宗采购询盘",
    formSuccessTitle: "询盘提交成功！",
    formSuccessDesc: "非常感谢您对夏龙（厦华）卫浴精密配件厂的信任。我们的外贸经理将立刻跟进并提供报价单。",
    btnClose: "关闭页面",
    footerCopyright: "© 2026 福建夏龙卫浴有限公司 (福建南安仑苍厦华卫浴洁具制造厂) 保留所有权利。出口专属信通道。",
    footerAddress: "地址: 中国·福建·泉州市南安市仑苍镇水暖高新技术园区",
    modalRFQTitle: "针对此专利型号发起采购询盘",
    modalBtnSubmit: "提交该型号采购申请",
    specSheet: "技术数据规格表",
    xh71TabOverview: "产品规格与视频实拍",
    xh71TabGallery: "XH-71展示效果图",
    xh71GalleryTitle: "XH-71 经典按键滑座 · 实景渲染与3D展示效果图",
    xh71GalleryDesc: "汇总 XH-71 在暖色大理石、深色岩板、纯白卫浴及哑光枪灰等多种真实卫浴淋浴杆实装渲染效果，点击可放大看清细节。",
    xh71CardWarmTitle: "暖色意式轻奢实装效果",
    xh71CardWarmDesc: "镜面高光电镀铬在暖调微水泥/米色大理石淋浴房中的实装效果展示。",
    xh71CardDarkTitle: "深色现代岩板实装效果",
    xh71CardDarkDesc: "9级加厚镜面铬在深灰岩板极简浴室中的高亮对比与支架滑升表现。",
    xh71CardWhiteTitle: "雅白大理石明朗实装效果",
    xh71CardWhiteDesc: "极简纯白卫浴空间搭配，贴合紧密外套防刮，透视通透高级感。",
    xh71CardGunmetalSceneTitle: "哑光枪灰多功能效果",
    xh71CardGunmetalSceneDesc: "哑光深枪灰色旋钮与按键阻尼机构实装特色，专供轻奢高端工程项目。",
    xh71Card3DChromeTitle: "3D渲染图 · 镜面电镀铬",
    xh71Card3DChromeDesc: "影棚级3D产品正面渲染，展现如镜面般平整的电镀表面与旋转插座。",
    xh71Card3DGunmetalTitle: "3D渲染图 · 哑光枪灰",
    xh71Card3DGunmetalDesc: "深枪灰色防指纹耐磨表面处理，现代极简高端卫浴首选。",
    xh71CardPosterTitle: "XH-71 官方实装宣传海报",
    xh71CardPosterDesc: "整套淋浴杆实装效果海报，单手一键顺滑升降与严密防滑表现。",
    xh71CardDetailTitle: "3D立体视角与阻尼细节",
    xh71CardDetailDesc: "360°自由旋转插座与一键式机械阻尼按压升降机构特写展示。",
    xh71SwitchToGallery: "点击打开《XH-71展示效果图》第二页",
    xh71SwitchToOverview: "返回产品规格与视频实拍"
  },
  vi: {
    navHome: "Trang chủ",
    navProducts: "Sản phẩm",
    navPatents: "Bằng sáng chế & Chứng nhận",
    navAbout: "Nhà máy",
    navFAQ: "Câu hỏi thường gặp",
    navContact: "Liên hệ",
    cmpCorrosionHigh: "48 giờ phun sương axit",
    cmpCorrosionStd: "24 giờ phun muối",
    cmpWearSlider: "SGS 100.000 chu kỳ",
    cmpWearHandle: "150.000 chu kỳ chống kẹt",
    perHandle: "mỗi tay xả",
    weightNote: "Trọng lượng tính cho một tay xả. Trọng lượng thay đổi theo mã hàng — tối đa 110 g.",
    heroBadge: "Hơn 20 năm sản xuất chính xác | Tiên phong tay xả vòi bằng ABS",
    heroTitle: "Đối tác OEM/ODM toàn cầu về tay xả vòi và phụ kiện thiết bị vệ sinh",
    heroLede: "Công ty TNHH Thiết bị Vệ sinh Xialong Phúc Kiến (còn gọi là Nhà máy Xiahua Luncang Nam An) là đơn vị tiên phong về tay xả vòi ABS hiệu suất cao, thanh trượt sen điều chỉnh và phụ kiện đồng từ năm 2006. Cung cấp cho các tập đoàn thiết bị vệ sinh đặt chuẩn toàn cầu.",
    btnRFQ: "Yêu cầu báo giá",
    btnWhatsApp: "Tư vấn qua WhatsApp",
    statClients: "Thương hiệu hợp tác",
    statOutput: "Sản lượng/tháng (chiếc)",
    statExperience: "Năm kinh nghiệm",
    statQC: "Kiểm tra phun muối",
    advantageTitle: "Lợi thế kỹ thuật B2B",
    advantageLede: "Vì sao các nhà phân phối thiết bị vệ sinh tại Đông Nam Á, Nam Mỹ và Trung Đông chọn Xialong / Xiahua.",
    adv1Title: "Người đầu tiên phát minh tay xả ABS",
    adv1Desc: "Là đơn vị tiên phong về tay xả vòi nhựa ABS, chúng tôi đặt ra tiêu chuẩn ngành về chống ăn mòn, trọng lượng nhẹ và không gỉ.",
    adv2Title: "Bảo hộ bằng sáng chế",
    adv2Desc: "Thiết kế được bảo hộ bởi nhiều bằng sáng chế quốc gia Trung Quốc (ví dụ ZL 2016 2 0363475.1), đảm bảo an toàn sở hữu trí tuệ cho người mua.",
    adv3Title: "Đảm bảo chất lượng 100%",
    adv3Desc: "Máy ép phun và bàn thử áp hiện đại kết hợp kiểm tra thủ công nghiêm ngặt, loại bỏ khiếu nại từ kênh bán lẻ.",
    adv4Title: "Hỗ trợ bản vẽ trong 24 giờ",
    adv4Desc: "Đội kỹ thuật nội bộ gửi bản vẽ CAD/3D và đề xuất khuôn trong 24 giờ để bạn phê duyệt trước khi sản xuất khuôn.",
    catalogTitle: "Danh mục sản phẩm chính",
    catalogLede: "Khám phá các sản phẩm đã kiểm định xuất khẩu. Nhấn 'Xem thông số' để xem bảng kỹ thuật, bằng sáng chế và giá bán buôn.",
    catAll: "Tất cả phụ kiện",
    catHandles: "Tay xả vòi ABS",
    catSliders: "Thanh trượt & ống sen",
    catSockets: "Giá đỡ sen lắp nhanh",
    catHardware: "Phụ kiện phòng tắm",
    specModel: "Mã sản phẩm",
    specMaterial: "Vật liệu",
    specFinish: "Bề mặt",
    specCert: "Chứng nhận",
    btnDetail: "Xem thông số",
    galleryTitle: "Thư viện khuôn & sản phẩm thực tế",
    galleryLede: "Danh mục tương tác với hơn 25 khuôn thực tế, tay xả chính xác, giá đỡ và linh kiện nhà máy. Nhấn vào ảnh để xem bề mặt mạ gương và chi tiết gia công.",
    factoryTitle: "Nhà máy & kiểm soát chất lượng",
    factoryLede: "Thành lập ngày 27/02/2006 tại Khu công nghệ cao Luncang, Nam An, Tuyền Châu, Phúc Kiến.",
    factParagraph1: "Công ty TNHH Thiết bị Vệ sinh Xialong Phúc Kiến (còn gọi là Nhà máy Xiahua Luncang) được thành lập năm 2006 tại Luncang, Nam An, Tuyền Châu, Phúc Kiến - thủ phủ ngành thiết bị vệ sinh. Nhà máy có diện tích sản xuất hơn 3.000 m², trang bị máy ép phun chính xác cao, dây chuyền mạ tự động và bàn thử áp lực nước/khí nghiêm ngặt.",
    factParagraph2: "Với 80 công nhân tay nghề cao và đội kiểm tra chất lượng hàng đầu, chúng tôi xây dựng quan hệ hợp tác lâu dài với các tập đoàn thiết bị vệ sinh lớn. Trong hơn 20 năm, việc dùng nguyên liệu nguyên sinh cao cấp và quy trình đạt ISO9001 đã giành được niềm tin của nhà nhập khẩu, bán buôn và quản lý mua hàng kỹ thuật tại Đông Nam Á, Nam Mỹ và Trung Đông.",
    videoTitle: "Xem nhà máy & dây chuyền sản xuất",
    video1Name: "1. Tham quan trụ sở & showroom",
    video1Desc: "Khám phá tòa nhà văn phòng, phòng thí nghiệm và showroom sản phẩm.",
    video2Name: "2. Ép phun chính xác, lắp ráp & thử áp 100%",
    video2Desc: "Xem máy ép phun công suất lớn, dây chuyền mạ tự động và kiểm tra rò rỉ trên từng linh kiện.",
    video2Part1: "Video 2.1: Ép phun & mạ",
    video2Part1Desc: "Máy ép phun nhựa công suất lớn và dây chuyền mạ nhiều lớp độ bóng cao.",
    video2Part2: "Video 2.2: Lắp ráp & thử áp (mới)",
    video2Part2Desc: "Dây chuyền lắp ráp thủ công và bán tự động, kiểm tra rò rỉ và thử áp thủy lực 100% trước khi đóng gói.",
    patentTitle: "Bằng sáng chế & chứng nhận quốc gia",
    patentLede: "Xialong (Xiahua) sở hữu nhiều bằng sáng chế giải pháp hữu ích đăng ký tại Cục Sở hữu trí tuệ Trung Quốc.",
    pat1Name: "Bằng sáng chế: Tay van trộn dễ chế tạo",
    pat1Num: "Số bằng: ZL 2016 2 0363475.1",
    pat1Auth: "Cấp ngày: 07/09/2016 | SIPO Trung Quốc",
    pat2Name: "Bằng sáng chế: Tay van trộn điều chỉnh chính xác",
    pat2Num: "Số bằng: ZL 2016 2 0363465.8",
    pat2Auth: "Cấp ngày: 07/09/2016 | SIPO Trung Quốc",
    pat3Name: "Bằng sáng chế: Thanh trượt sen (giá đỡ sen lắp nhanh)",
    pat3Num: "Số bằng: ZL 2025 2 0342911.6",
    pat3Auth: "Cấp ngày: 12/05/2026 | CNIPA Trung Quốc",
    faqTitle: "Câu hỏi thường gặp",
    faqLede: "Giải đáp giúp quá trình mua hàng và tìm nguồn cung của bạn thuận lợi.",
    contactTitle: "Gửi yêu cầu báo giá (RFQ)",
    contactLede: "Quản lý xuất khẩu sẽ phản hồi báo giá chi tiết và tài liệu kỹ thuật trong vòng 12 giờ.",
    formName: "Họ và tên",
    formEmail: "Email doanh nghiệp",
    formWhatsApp: "WhatsApp/Điện thoại",
    formCompany: "Tên công ty",
    formCategory: "Nhóm sản phẩm quan tâm",
    formMsg: "Yêu cầu & sản lượng (ví dụ: mã hàng, số lượng, đóng gói)",
    formSubmit: "Gửi RFQ",
    formSuccessTitle: "Đã gửi yêu cầu thành công!",
    formSuccessDesc: "Cảm ơn bạn đã liên hệ Xialong / Xiahua. Đội xuất khẩu sẽ liên hệ qua email hoặc WhatsApp trong vòng 12 giờ.",
    btnClose: "Đóng",
    footerCopyright: "© 2026 Công ty TNHH Thiết bị Vệ sinh Xialong Phúc Kiến. Bảo lưu mọi quyền.",
    footerAddress: "Địa chỉ: Khu công nghệ cao Luncang, Nam An, Tuyền Châu, Phúc Kiến, Trung Quốc",
    modalRFQTitle: "Yêu cầu báo giá cho",
    modalBtnSubmit: "Gửi yêu cầu cho mã này",
    specSheet: "Bảng thông số kỹ thuật",
    xh71TabOverview: "Thông số & video",
    xh71TabGallery: "Thư viện XH-71",
    xh71GalleryTitle: "Hình ảnh 3D & lắp đặt đa bối cảnh XH-71",
    xh71GalleryDesc: "Khám phá hình ảnh phòng tắm thực tế và góc studio 3D của XH-71 với bề mặt mạ gương và xám gunmetal mờ.",
    xh71CardWarmTitle: "Bối cảnh đá marble ấm",
    xh71CardWarmDesc: "Thanh trượt mạ gương gắn trên thanh treo, nền đá travertine ấm.",
    xh71CardDarkTitle: "Bối cảnh đá tối hiện đại",
    xh71CardDarkDesc: "Mạ gương cấp 9 trên cột sen trong không gian đá tối hiện đại.",
    xh71CardWhiteTitle: "Bối cảnh marble trắng",
    xh71CardWhiteDesc: "Phòng tắm marble trắng tối giản, thanh trượt tích hợp liền mạch.",
    xh71CardGunmetalSceneTitle: "Chi tiết gunmetal mờ",
    xh71CardGunmetalSceneDesc: "Phiên bản gunmetal mờ với núm xoay khía và cơ cấu nhấn.",
    xh71Card3DChromeTitle: "Studio 3D mạ gương",
    xh71Card3DChromeDesc: "Render 3D làm nổi bật độ bóng mạ và ổ xoay 360°.",
    xh71Card3DGunmetalTitle: "Studio 3D gunmetal mờ",
    xh71Card3DGunmetalDesc: "Render 3D bề mặt xám đậm chống vân tay cho công trình hiện đại.",
    xh71CardPosterTitle: "Poster chính thức XH-71",
    xh71CardPosterDesc: "Poster marketing thể hiện thao tác trượt nâng hạ bằng một nút nhấn.",
    xh71CardDetailTitle: "Góc nhìn 3D & góc nút nhấn",
    xh71CardDetailDesc: "Cận cảnh lớp silicon chống trượt bên trong và dung sai nút nhấn.",
    xh71SwitchToGallery: "Mở thư viện XH-71 (Trang 2)",
    xh71SwitchToOverview: "Quay lại thông số & video",
  }
};

// High-Fidelity Product Database linked directly to real photos
// Distribute 25 product images across 4 main product categories
const products = [
  {
    id: 1,
    category: "handles",
    nameMap: {
      en: "Patented Premium Chrome ABS Lever Handle",
      ru: "Запатентованная хромированная ручка из ABS",
      pt: "Volante Alavanca de ABS Cromado Patenteado",
      hi: "पेटेंट प्रीमियम क्रोम एबीएस लीवर हैंडल",
      zh: "夏龙专利型加厚多层电镀高光 ABS 龙头杠杆式单手柄",
      vi: "Tay xả vòi ABS mạ crôm cao cấp có bằng sáng chế",
},
    model: "XH-ABS-101",
    materialMap: { en: "Virgin Heavy ABS (Patent Grade)", ru: "Первичный прочный ABS", pt: "ABS Virgem de Alto Impacto", hi: "उच्च ग्रेड वर्जिन एबीएस", zh: "进口高纯度全新绝缘级 ABS 原料",       vi: "ABS nguyên sinh cao cấp (cấp bằng sáng chế)",
},
    finishMap: { en: "9-Class Multi-layer Electroplated Chrome", ru: "Многослойный глянцевый хром 9 класса", pt: "Cromagem Multicamada Classe 9", hi: "इलेक्ट्रोप्लेटेड क्रोम", zh: "9级加厚酸铜镍铬联合电镀 (如镜面般平整)",       vi: "Mạ crôm nhiều lớp cấp 9",
},
    certMap: { en: "ZL 2016 2 0363475.1 | BS EN 200", ru: "Патент ZL 2016 2 0363475.1", pt: "Patente ZL 2016 2 0363475.1 / AS200", hi: "पेटेंट ZL 2016 2 0363475.1", zh: "中国实用新型专利 ZL 2016 2 0363475.1 | 符合 BS EN 200",       vi: "ZL 2016 2 0363475.1 | BS EN 200",
},
    descMap: {
      en: "Built exactly according to our Chinese national patent. Multilayered chrome passes 48h acetic acid salt spray testing. Excellent ergonomics, perfect for professional sanitary brand integration.",
      ru: "Создан строго в соответствии с китайским национальным патентом. Многослойный хром выдерживает 48-часовой солевой туман. Идеально для брендов.",
      pt: "Desenvolvido em total conformidade com nossa patente nacional. Cromagem premium aprovada em teste de névoa salina de 48h.",
      hi: "हमारे चीनी राष्ट्रीय पेटेंट के अनुसार निर्मित। जंग प्रतिरोधी और चमकदार सतह।",
      zh: "严格按照国家实用新型专利 ZL 2016 2 0363475.1 制造。注塑壁厚提升30%，防滑阻尼平衡优异，能通过48小时严苛乙酸雾测试，历久不剥落。",
      vi: "Sản xuất đúng theo bằng sáng chế quốc gia. Lớp mạ nhiều lớp vượt thử nghiệm phun sương axit axetic 48 giờ. Thiết kế công thái học, phù hợp tích hợp thương hiệu vệ sinh chuyên nghiệp.",
},
    images: ["/assets/products/xh-product-101-7.webp", "/assets/products/xh-product-101-8.webp", "/assets/products/xh-product-101-9.webp", "/assets/products/xh-product-101-10.webp", "/assets/products/xh-product-7.webp", "/assets/products/xh-product-8.webp", "/assets/products/xh-product-9.webp", "/assets/products/xh-product-2.webp", "/assets/products/xh-product-4.webp", "/assets/products/xh-product-5.webp"],
    img: "/assets/products/xh-product-101-7.webp"
  },
  {
    id: 2,
    category: "handles",
    nameMap: {
      en: "Xialong Patented High-Grade ABS Electroplated Single-Lever Handle & Accessories",
      ru: "Запатентованная гальваническая ручка смесителя из ABS Xialong и аксессуары",
      pt: "Volante Monocomando de ABS Cromado Patenteado Xialong e Acessórios",
      hi: "शियालॉन्ग पेटेंट उच्च-ग्रेड एबीएस इलेक्ट्रोप्लेटेड सिंगल-लीवर हैंडल और सहायक उपकरण",
      zh: "夏龙专利型高标ABS电镀单把手柄及配件",
      vi: "Tay xả vòi ABS mạ crôm cao cấp có bằng sáng chế",
},
    model: "XH-SHSL-202",
    materialMap: { en: "High-Impact Virgin Engineering ABS + Precision Brass Spline Bushing", ru: "Ударопрочный первичный ABS + латунная втулка", pt: "ABS Virgem de Alto Impacto + Bucha Interna de Latão", hi: "उच्च प्रभाव वर्जिन एबीएस + पीतल बुशिंग", zh: "全新高抗冲环保工程 ABS 原生料 + 高精度内齿铜衬套",       vi: "ABS nguyên sinh cao cấp",
},
    finishMap: { en: "Class-9 Multi-Layer Mirror Electroplated Chrome", ru: "Многослойный глянцевый хром 9 класса", pt: "Cromagem Multicamada Espelhada Classe 9", hi: "मल्टी-लेयर मिरर क्रोम", zh: "9级加厚多层镜面电镀铬（耐酸蚀耐磨损，历久如新）",       vi: "Mạ crôm gương cấp 9",
},
    certMap: { en: "ZL 2016 2 0363465.8 | 48h Acid Salt Spray Tested", ru: "Патент ZL 2016 2 0363465.8 / 48ч тест тумана", pt: "Patente ZL 2016 2 0363465.8 / Teste 48h", hi: "पेटेंट ZL 2016 2 0363465.8", zh: "中国国家实用新型专利 ZL 2016 2 0363465.8 | 48h 乙酸盐雾测试达标",       vi: "Bằng sáng chế ZL 2016 2 0363465.8",
},
    descMap: {
      en: "Engineered with Xialong's patented precision mixing control structure, molded from premium virgin ABS for solid weight and feel. Features Class-9 multi-layer mirror chrome plating for superior corrosion resistance and wear durability, with precision internal brass splines for silky-smooth handle operation.",
      ru: "Изготовлена из высококачественного первичного ABS с многослойным зеркальным хромированием 9 класса. Плавный ход и устойчивость к коррозии.",
      pt: "Fabricado em ABS virgem de alta densidade com cromagem espelhada de classe 9. Encaixes internos de latão para controle suave e preciso.",
      hi: "प्रीमियम वर्जिन एबीएस से निर्मित, क्लास-9 मल्टी-लेयर मिरर क्रोम प्लेटिंग के साथ।",
      zh: "采用夏龙自主研发专利精密控温与装配结构，精选高标原生 ABS 注塑成型，比重加厚、手感沉稳。表面覆盖 9 级多层加厚电镀铬，具备优异的耐酸碱腐蚀、耐磨防指纹性能；内衬高精度铜芯齿轮，旋转调节手感顺滑阻尼均衡，是全球各大主流卫浴水龙头品牌 OEM/ODM 的优质配套手柄。",
      vi: "Kết cấu điều khiển được cấp bằng sáng chế, thân ABS nguyên sinh dày, lớp mạ cấp 9 chống ăn mòn.",
},
    images: ["/assets/products/xh-product-10.webp", "/assets/products/xh-product-11.webp", "/assets/products/xh-product-12.webp", "/assets/products/xh-product-1.webp", "/assets/products/xh-product-3.webp", "/assets/products/xh-product-6.webp"],
    img: "/assets/products/xh-product-10.webp"
  },
  {
    id: 3,
    category: "sockets",
    nameMap: {
      en: "Patented Quick-Install Shower Bracket Socket",
      ru: "Запатентованный быстросъемный настенный держатель для душа",
      pt: "Suporte de Chuveiro de Instalação Rápida Patenteado",
      hi: "पेटेंट त्वरित-स्थापना शावर ब्रैकेट सॉकेट",
      zh: "国家专利快捷安装淋浴花洒插座 / 方形快装免拆固定座",
      vi: "Tay xả một cần ABS mạ điện cao cấp Xialong & phụ kiện",
},
    model: "XH-BRFC-303",
    materialMap: { en: "High-Strength Virgin Engineering Polymer + Silicone Socket", ru: "Высокопрочный первичный полимер + силиконовая вставка", pt: "Polímero de Engenharia Virgem + Encaixe de Silicone", hi: "उच्च शक्ति वर्जिन पॉलीमर + सिलिकॉन", zh: "高韧性全新环保工程原料 + 内部阻尼防滑硅胶插口",       vi: "ABS nguyên sinh cao cấp",
},
    finishMap: { en: "Dual-Tone Minimalist Design (Pure White / Slate Grey)", ru: "Двухцветный минималистичный дизайн (Белый / Серый)", pt: "Design Minimalista Bicolor (Branco Puro / Cinza)", hi: "डुअल-टोन डिज़ाइन (सफ़ेद / ग्रे)", zh: "双色极简设计（优雅纯白 / 雅致灰）+ 耐磨抗污防刮工艺",       vi: "Mạ crôm gương cấp 9 / hai tông màu",
},
    certMap: { en: "ZL 2016 2 0363475.1 | SIPO Authorized", ru: "Патент ZL 2016 2 0363475.1 / SIPO", pt: "Patente ZL 2016 2 0363475.1 / SIPO", hi: "पेटेंट ZL 2016 2 0363475.1", zh: "中国国家实用新型专利 ZL 2016 2 0363475.1 | 质检全检出厂",       vi: "Bằng sáng chế ZL 2025 2 0342911.6",
},
    descMap: {
      en: "Engineered with Chinese National Patent ZL 2016 2 0363475.1 quick-mount mechanism. Modular quick-install design fits standard handheld shower heads firmly without wobbling, offering effortless installation and clean modern aesthetics.",
      ru: "Оснащен запатентованным механизмом быстрой установки ZL 2016 2 0363475.1. Надежно фиксирует ручной душ, прост в монтаже и очистке.",
      pt: "Projetado com mecanismo de encaixe rápido sob a patente ZL 2016 2 0363475.1. Instalação rápida e suporte firme para chuveiros de mão.",
      hi: "राष्ट्रीय पेटेंट ZL 2016 2 0363475.1 त्वरित-माउंट तंत्र के साथ डिज़ाइन किया गया। हैंडहेल्ड शावर हेड को मजबूती से रखता है।",
      zh: "采用国家实用新型专利 ZL 2016 2 0363475.1 快捷卡入安装结构。模块化快装免拆/快速卡固设计，适配标准手持花洒，牢固承重不晃动，拆装清理极度便捷，是现代简约卫浴与出口工程的理想配套配件。",
      vi: "Kết cấu lắp nhanh có bằng sáng chế, không cần tháo ống, thao tác một chạm, giữ sen chắc chắn.",
},
    images: ["/assets/products/xh-product-socket-303.webp", "/assets/products/xh-product-socket-303-2.webp", "/assets/products/xh-product-socket-303-3.webp"],
    img: "/assets/products/xh-product-socket-303.webp"
  },
  {
    id: 4,
    category: "handles",
    nameMap: {
      en: "Xialong Patented High-Grade ABS Electroplated Single-Lever Handle",
      ru: "Запатентованная гальваническая ручка смесителя из ABS Xialong",
      pt: "Volante Monocomando de ABS Cromado Patenteado Xialong",
      hi: "शियालॉन्ग पेटेंट उच्च-ग्रेड एबीएस इलेक्ट्रोप्लेटेड सिंगल-लीवर हैंडल",
      zh: "夏龙专利型高标ABS电镀单把手柄",
      vi: "Giá đỡ sen lắp nhanh có bằng sáng chế",
},
    model: "XH-ABS-102",
    materialMap: { en: "High-Impact Virgin Engineering ABS + Precision Brass Splines", ru: "Высокопрочный первичный полимер ABS + латунные шлицы", pt: "ABS Virgem de Alto Impacto + Encaixe de Bronze", hi: "उच्च प्रभाव वर्जिन एबीएस + पीतल स्प्लिन", zh: "全新高韧性抗冲击工程 ABS 原生料 + 高精度内衬铜齿",       vi: "ABS nguyên sinh cao cấp",
},
    finishMap: { en: "Class-9 Multi-Layer Mirror Electroplated Chrome", ru: "Зеркальный многослойный хром 9 класса", pt: "Cromagem Multicamada Espelhada Classe 9", hi: "मल्टी-लेयर मिरर क्रोम", zh: "9级加厚多层镜面电镀铬（耐酸蚀抗盐雾腐蚀，历久弥新）",       vi: "Mạ crôm gương cấp 9",
},
    certMap: { en: "ZL 2016 2 0363475.1 | BS EN 200 Compliant", ru: "Патент ZL 2016 2 0363475.1 / BS EN 200", pt: "Patente Nacional ZL 2016 2 0363475.1", hi: "राष्ट्रीय पेटेंट ZL 2016 2 0363475.1", zh: "中国国家实用新型专利 ZL 2016 2 0363475.1 | 符合 BS EN 200 标准",       vi: "Bằng sáng chế ZL 2016 2 0363475.1",
},
    descMap: {
      en: "XH-ABS-102 features Xialong's patented ergonomic single-lever design, injection-molded from premium virgin engineering ABS for solid weight and feel. Treated with Class-9 multi-layer mirror chrome electroplating passing 48h acid salt-spray tests, equipped with precision brass splines for smooth, reliable temperature and flow adjustment.",
      ru: "XH-ABS-102 — эргономичная одинарная ручка из первичного инженерного ABS с зеркальным хромированием 9 класса. Устойчива к коррозии и царапинам.",
      pt: "XH-ABS-102 apresenta volante ergonômico em ABS virgem de alta densidade com cromagem espelhada classe 9 e estrias internas de precisão em latão.",
      hi: "XH-ABS-102 में पेटेंट एर्गोनोमिक सिंगल-लीवर डिज़ाइन है, जो क्लास-9 मल्टी-लेयर मिरर क्रोम इलेक्ट्रोप्लेटिंग के साथ प्रीमियम वर्जिन एबीएस से बना है।",
      zh: "XH-ABS-102 采用夏龙独家专利精工流线型人体工学把手设计，精选优质全新高标 ABS 原生材料注塑成型，比重加厚、手感扎实。表面覆盖 9 级加厚多层镜面电镀铬，经过 48 小时严苛乙酸雾测试，抗酸蚀、防刮擦、耐指纹；内嵌高精度铜齿接口，旋转调温阻尼均匀顺畅，是高端卫浴水暖代工的经典选型。",
      vi: "Thiết kế tối giản, ren 22-25mm tương thích, bề mặt mạ bền màu.",
},
    images: ["/assets/products/xh-product-102-1.webp", "/assets/products/xh-product-102-2.webp", "/assets/products/xh-product-102-3.webp", "/assets/products/xh-product-102-4.webp", "/assets/products/xh-product-102-5.webp", "/assets/products/xh-product-102-6.webp", "/assets/products/xh-product-102-7.webp", "/assets/products/xh-product-102-8.webp", "/assets/products/xh-product-102-9.webp", "/assets/products/xh-product-102-10.webp", "/assets/products/xh-product-102-11.webp", "/assets/products/xh-product-102-12.webp"],
    img: "/assets/products/xh-product-102-1.webp"
  },
  {
    id: 5,
    category: "sliders",
    nameMap: {
      en: "Push-Button Adjustable Shower Bar Slider Bracket",
      ru: "Регулируемый кнопочный держатель для душа на штангу",
      pt: "Suporte Deslizante de Chuveiro Ajustável com Botão",
      hi: "पुश-बटन समायोज्य शावर बार स्लाइडर ब्रैकेट",
      zh: "经典按键升降花洒座 / 淋浴杆滑座",
      vi: "Tay xả một cần ABS mạ điện cao cấp Xialong",
},
    model: "XH-71",
    materialMap: { en: "Virgin Heavy ABS + Internal Anti-Slip Pads", ru: "Ударопрочный первичный ABS с антискользящими вставками", pt: "ABS Virgem de Alto Impacto + Almofada Antiderrapante", hi: "उच्च प्रभाव वर्जिन एबीएस + एंटी-स्लिप कुशन", zh: "高韧性全新工程 ABS 原料 + 内置防滑耐磨硅胶衬垫",       vi: "ABS nguyên sinh + lõi đồng",
},
    finishMap: { en: "9-Class Multi-layer Electroplated Chrome", ru: "Многослойный глянцевый хром 9 класса", pt: "Cromagem Multicamada Classe 9", hi: "इलेक्ट्रोप्लेटेड क्रोम", zh: "9级加厚多层镜面电镀铬（耐酸抗盐雾耐磨损）",       vi: "Mạ gương / gunmetal mờ",
},
    certMap: { en: "ZL 2025 2 0342911.6 | SGS 100,000 Wear Cycles", ru: "Патент ZL 2025 2 0342911.6 / SGS 100 000 циклов", pt: "Patente ZL 2025 2 0342911.6 / SGS 100 mil ciclos", hi: "पेटेंट ZL 2025 2 0342911.6 / एसजीएस प्रमाणित", zh: "中国实用新型专利 ZL 2025 2 0342911.6 | SGS 10万次耐磨认证",       vi: "Bằng sáng chế ZL 2025 2 0342911.6",
},
    descMap: {
      en: "XH-71 premium push-button shower bar slider bracket, engineered for 19-25mm standard shower rails. Features effortless one-touch button height adjustment, 360° rotatable shower head cradle, and heavy-duty internal silicone grip preventing slippage.",
      ru: "Премиальный держатель для душа XH-71 с кнопочной регулировкой высоты на штангу 19-25 мм. Плавное перемещение и надежная фиксация лейки.",
      pt: "Suporte deslizante premium XH-71 com botão de liberação rápida para barras de 19-25mm. Ajuste de altura com um toque e berço giratório de 360°.",
      hi: "मानक 19-25 मिमी शावर रॉड के लिए पुश-बटन शावर हेड स्लाइडर ब्रैकेट XH-71। एक स्पर्श ऊंचाई समायोजन और 360° घूर्णन।",
      zh: "XH-71 经典按键式升降花洒座，专为 19-25mm 标准升降淋浴杆研发。顶部配备一触式按钮，按压即可顺滑调节高度；内置高阻尼防滑硅胶内衬，紧锁不晃动、不滑落；插槽支持 360° 灵活旋转调节喷淋角度，通用适配各类国际标准手持花洒。",
      vi: "Nút nhấn một chạm, đệm silicon chống trượt, ổ xoay 360°, phù hợp thanh sen 19-25mm.",
},
    images: ["/assets/products/xh-product-71.webp", "/assets/products/xh-product-71-3.webp", "/assets/products/xh-product-71-2.webp"],
    img: "/assets/products/xh-product-71.webp",
    video: "/assets/videos/xh-71-intro.mp4"
  },
  {
    id: 6,
    category: "hardware",
    nameMap: {
      en: "Xialong High-Grade ABS Shower Body Piano Key Button Model",
      ru: "Клавишный переключатель для душа из высококачественного ABS Xialong",
      pt: "Botão Estilo Tecla de Piano em ABS para Corpo de Chuveiro Xialong",
      hi: "शियालॉन्ग हाई-ग्रेड एबीएस शावर बॉडी पियानो की बटन मॉडल",
      zh: "夏龙高标ABS花洒主体钢琴按键款",
      vi: "Thanh trượt sen điều chỉnh bằng nút nhấn",
},
    model: "XH-ABSGQ-101",
    materialMap: { en: "High-Strength Virgin Engineering ABS + Precision Key Mechanism", ru: "Высокопрочный первичный полимер ABS с прецизионным механизмом", pt: "ABS Virgem de Engenharia de Alta Resistência + Mecanismo de Precisão", hi: "उच्च शक्ति वर्जिन एबीएस + सटीक कुंजी तंत्र", zh: "高韧性原生抗冲击工程 ABS 原料 + 精密内部按键传动机构",       vi: "ABS nguyên sinh chống va đập cao",
},
    finishMap: { en: "Anti-Scratch Gunmetal Grey / Electroplated Mirror Chrome", ru: "Оружейный серый цвет с защитой от царапин / Зеркальный хром", pt: "Cinza Gunmetal Anti-Risco / Cromagem Espelhada", hi: "गनमेटल ग्रे / इलेक्ट्रोप्लेटेड क्रोम", zh: "防刮防指纹高雅喷镀枪灰 / 9级加厚多层镜面电镀铬",       vi: "Mạ crôm cấp 9",
},
    certMap: { en: "SGS 100,000 Key-Press Tested | Factory 100% Inspection", ru: "Тест нажатия SGS 100 000 циклов / 100% заводской контроль", pt: "SGS 100 Mil Ciclos de Pressionamento / Inspeção 100%", hi: "एसजीएस 100,000 प्रेस टेस्ट प्रमाणित", zh: "SGS 10万次按压耐久寿命测试 | 出厂气密水压全检",       vi: "ISO 9001:2015",
},
    descMap: {
      en: "XH-ABSGQ-101 premium piano-key style shower valve button, precision injection molded from high-impact virgin ABS. Features ergonomic mechanical key actuation, multi-color anti-scratch finishes, and seamless integration for modern multi-function shower main bodies.",
      ru: "Клавишный переключатель XH-ABSGQ-101 для душевых систем из первичного ABS. Четкий тактильный отклик и износостойкое покрытие.",
      pt: "Botão estilo tecla de piano XH-ABSGQ-101 em ABS virgem para corpos de chuveiro. Acionamento mecânico preciso e acabamento de alta durabilidade.",
      hi: "मल्टी-फंक्शन शावर बॉडी के लिए XH-ABSGQ-101 पियानो-की स्टाइल शावर वॉल्व बटन।",
      zh: "XH-ABSGQ-101 夏龙高标 ABS 花洒主体钢琴按键款，精选高抗冲原生工程 ABS 注塑精制。采用人体工学琴键式机械式按压结构，触感反馈清晰干脆、顺畅不卡滞；提供高雅防刮枪灰与镜面电镀等多色表面工艺，完美适配现代多功能暗装/明装淋浴主体大宗 OEM/ODM 采购定制。",
      vi: "Cơ cấu chuyển phím độc lập, cảm giác bấm dứt khoát, không kẹt.",
},
    images: [
      "/assets/products/xh-product-pianokey-1.webp",
      "/assets/products/xh-product-pianokey-2.webp",
      "/assets/products/xh-product-pianokey-3.webp",
      "/assets/products/xh-product-pianokey-4.webp",
      "/assets/products/xh-product-pianokey-5.webp",
      "/assets/products/xh-product-pianokey-6.webp"
    ],
    img: "/assets/products/xh-product-pianokey-1.webp"
  }
];

// Generates 25 sequentially named custom mold photos
const customGalleryImages = Array.from({ length: 25 }, (_, i) => `/assets/products/xh-product-${i + 1}.jpg`);

// High-Fidelity FAQs
const faqs = [
  {
    qMap: {
      en: "Does Fujian Xialong / Xiahua hold genuine patents for these designs?",
      ru: "Имеет ли Fujian Xialong / Xiahua подлинные патенты на эти конструкции?",
      pt: "A Fujian Xialong / Xiahua possui patentes autênticas para estes produtos?",
      hi: "क्या फ़ुज़ियान शियालॉन्ग / शियाहुआ के पास इन डिज़ाइनों के लिए वास्तविक पेटेंट हैं?",
      zh: "夏龙卫浴（厦华手柄厂）的这些专利是真的吗？",
      vi: "Bằng sáng chế của Xialong / Xiahua có thật không?",
},
    aMap: {
      en: "Yes, absolutely. We hold valid national utility model patents issued by the State Intellectual Property Office (SIPO) of China (e.g. ZL 2016 2 0363475.1 and ZL 2016 2 0363465.8). This protects our buyers from patent disputes when exporting globally.",
      ru: "Да, безусловно. Мы владеем действующими национальными патентами на полезные модели, выданными Государственным ведомством по интеллектуальной собственности (SIPO) Китая. Это защищает наших покупателей.",
      pt: "Sim, absolutamente. Detemos patentes válidas emitidas pelo órgão oficial de marcas e patentes da China (SIPO), garantindo proteção jurídica total a todos os nossos distribuidores.",
      hi: "हाँ, बिल्कुल। हमारे पास चीनी राष्ट्रीय पेटेंट अधिकार हैं, जो हमारे खरीदारों को पेटेंट विवादों से सुरक्षित रखते हैं।",
      zh: "是的，完全属实。我们所有的专利产品均已获得中华人民共和国国家知识产权局审核并授权，并在网站上公示了实物证书及专利编号。这能百分之百保障大宗出口采购商在海外市场免受专利诉讼侵权风险。",
      vi: "Có. Chúng tôi sở hữu bằng sáng chế giải pháp hữu ích hợp lệ do Cục Sở hữu trí tuệ Trung Quốc (SIPO) cấp, ví dụ ZL 2016 2 0363475.1 và ZL 2016 2 0363465.8. Điều này bảo vệ người mua khỏi tranh chấp bằng sáng chế khi xuất khẩu.",
}
  },
  {
    qMap: {
      en: "What is your factory's production history and capacity?",
      ru: "Какова история производства и мощность вашего завода?",
      pt: "Qual é o histórico de produção e capacidade de sua fábrica?",
      hi: "आपकी फैक्टरी का उत्पादन इतिहास और क्षमता क्या है?",
      zh: "工厂的生产历史与生产线产能如何？",
      vi: "Lịch sử sản xuất và công suất của nhà máy?",
},
    aMap: {
      en: "Our factory was founded on 2006-02-27 in the Nan'an Plumbing High-Tech Park in Fujian. We operate over 3,000 sqm of modern workshop with 80 highly skilled workers, yielding over 800,000 sets of precision injection and hardware faucet accessories monthly.",
      ru: "Наш завод был основан 2006-02-27 в индустриальном парке сантехники в провинции Фуцзянь. Мы управляем заводом площадью более 3000 кв.м с 80 высококлассными рабочими, выпуская более 800 000 комплектов в месяц.",
      pt: "Nossa fábrica foi fundada em 27/02/2006 em Fujian, China. Operamos com uma área produtiva de mais de 3.000m² e 80 trabalhadores experientes, com capacidade produtiva de mais de 800.000 volantes mensais.",
      hi: "हमारी फैक्टरी की स्थापना 27-02-2006 को हुई थी। 80 कुशल कर्मचारियों के साथ, हम मासिक 800,000 टुकड़ों का उत्पादन करते हैं।",
      zh: "本厂始建于 2006-02-27，深耕水龙头手柄及五金制造已有20年。厂房占地面积超3000平方米，现稳定运行多台伺服注塑及模具CNC机组，月精密五金注塑配件产能超过80万件。",
      vi: "Nhà máy thành lập ngày 27/02/2006 tại Khu công nghệ cao Luncang, Phúc Kiến. Diện tích xưởng hơn 3.000 m² với 80 công nhân tay nghề cao, sản lượng hơn 800.000 bộ linh kiện ép phun và phụ kiện vòi mỗi tháng.",
}
  },
  {
    qMap: {
      en: "Do you support custom molding (OEM/ODM)?",
      ru: "Поддерживаете ли вы индивидуальные пресс-формы (OEM/ODM)?",
      pt: "Vocês suportam moldagem personalizada (OEM/ODM)?",
      hi: "क्या आप कस्टम मोल्डिंग (OEM/ODM) का समर्थन करते हैं?",
      zh: "工厂支持 OEM/ODM 定制开模服务吗？",
      vi: "Quý công ty có nhận đặt khuôn riêng (OEM/ODM)?",
},
    aMap: {
      en: "Yes. Custom B2B tooling is our core specialty. Our in-house engineering team will deliver detailed CAD/3D design drawings and a tooling feasibility proposal within 24 hours of receiving your requirements. Actual mold making and sampling start right after drawing confirmation, following a transparent production schedule.",
      ru: "Да. Изготовление пресс-форм под заказ — наша главная специализация. В течение 24 часов после получения ваших требований инженерный отдел подготовит подробные CAD/3D-чертежи и предложение по оснастке. Производство пресс-формы и образцов начинается после утверждения чертежей по согласованному графику.",
      pt: "Sim. O desenvolvimento de ferramentaria própria é a nossa especialidade. Nossa equipe de engenharia entrega desenhos CAD/3D detalhados e uma proposta de ferramentaria em até 24 horas. A fabricação do molde e as amostras começam após a aprovação dos desenhos, dentro de um cronograma transparente.",
      hi: "हाँ। कस्टम मोल्डिंग हमारी मुख्य विशेषता है। हमारी इंजीनियरिंग टीम 24 घंटों के भीतर विस्तृत CAD/3D ड्रॉइंग और टूलिंग प्रस्ताव देगी। ड्रॉइंग की मंज़ूरी के बाद ही मोल्ड निर्माण और सैंपलिंग शुरू होती है।",
      zh: "支持。大宗定制开模是我们的核心业务。工厂建有独立的模具开发与精密数控 CNC 车间。收到您的需求后，最快 24 小时内即可交付专业的 CAD/3D 模具设计图纸与开模可行性方案；图纸确认后，再按透明排期进入模具制造与打样环节。",
      vi: "Có. Đây là thế mạnh cốt lõi của chúng tôi. Đội kỹ thuật gửi bản vẽ CAD/3D và đề xuất khả thi khuôn trong 24 giờ sau khi nhận yêu cầu. Việc làm khuôn và mẫu bắt đầu ngay sau khi chốt bản vẽ, theo lịch sản xuất minh bạch.",
}
  }
];

// Multilingual translations for the Interactive B2B Customization Lab
const configTrans = {
  en: {
    labTitle: "3D-Style Customization Lab",
    labSub: "Configure structural materials, surface coatings, spline teeth, and export packaging in real-time. Instantly apply custom specs to RFQ.",
    selectProduct: "Select Base Faucet Fitting Model",
    customizeMaterial: "1. Core Structural Material",
    customizeFinish: "2. Surface Electroplating & Finish",
    customizeSpec: "3. Connection Spline / Size Specifications",
    customizePkg: "4. B2B Export Packaging Solution",
    customizeWeight: "5. Unit Weight (incl. accessories & packaging)",
    customizeVolume: "Estimated Volume",
    customizeCarton: "6. Carton Packing",
    cartonSpec: "120 handles/carton (class-10 plated) · 14 kg",
    moq: "Factory MOQ",
    leadTime: "Custom Sampling Lead Time",
    capacity: "Monthly Production Capacity",
    patentStatus: "IP & Compliance Backing",
    btnGenRfq: "Apply Specifications to RFQ Form",
    btnGenRfqSuccess: "Specifications Applied! Scrolled to submit business details.",
    matAbs: "Premium Virgin ABS Plastic",
    finChrome: "9-Class Mirror electroplated Chrome",
    finBlack: "Anti-scratch Electrophoretic Matte Black",
    finGold: "Anti-Scratch Stain-Resistant Elegant Gunmetal Grey",
    specSlider: "Quick-Install Shower Head Socket (Ø 22-25mm)",
    specCustom: "Custom Drawing / Non-standard Spec",
    pkgBulk: "Neutral Bubble Polybag Industrial Pack",
    pkgCarton: "Reinforced 5-layer Double-Wall Export Carton"
  },
  ru: {
    labTitle: "Интерактивная B2B-лаборатория",
    labSub: "Настраивайте материалы, отделку и характеристики деталей в реальном времени. Мгновенно формируйте спецификации в RFQ.",
    selectProduct: "Выберите базовую модель фитинга",
    customizeMaterial: "1. Материал корпуса / основы",
    customizeFinish: "2. Гальваническое покрытие и отделка",
    customizeSpec: "3. Шлицы клапана / характеристики резьбы",
    customizePkg: "4. Решение для экспортной упаковки B2B",
    customizeWeight: "5. Вес единицы (с аксессуарами и упаковкой)",
    customizeVolume: "Ориентировочный объём",
    customizeCarton: "6. Экспортная упаковка",
    cartonSpec: "120 ручек/короб (класс 10) · 14 кг",
    moq: "MOQ завода",
    leadTime: "Срок создания прототипа",
    capacity: "Месячная производственная мощность",
    patentStatus: "Защита интеллектуальной собственности",
    btnGenRfq: "Применить спецификации к форме RFQ",
    btnGenRfqSuccess: "Спецификации применены! Заполните контактные данные.",
    matAbs: "Первичный высокопрочный ABS-пластик",
    finChrome: "Зеркальный хром 9-го класса",
    finBlack: "Устойчивый к царапинам матовый черный",
    finGold: "Элегантный оружейный серый цвет с защитой от царапин",
    specSlider: "Быстросъемный держатель лейки (Ø 22-25 мм)",
    specCustom: "Чертеж / Нестандартная спецификация",
    pkgBulk: "Промышленная воздушно-пузырьковая пленка",
    pkgCarton: "Усиленный 5-слойный экспортный гофрокороб"
  },
  pt: {
    labTitle: "Laboratório Interativo B2B",
    labSub: "Configure materiais estruturais, acabamentos e estrias de acoplamento em tempo real. Importe especificações ao RFQ.",
    selectProduct: "Selecione o Modelo Base de Metal Sanitário",
    customizeMaterial: "1. Material Estrutural Principal",
    customizeFinish: "2. Processo de Acabamento e Cromagem",
    customizeSpec: "3. Estria de Encaixe / Tamanho do Acoplamento",
    customizePkg: "4. Solução de Embalagem de Exportação B2B",
    customizeWeight: "5. Peso unitário (com acessórios e embalagem)",
    customizeVolume: "Volume estimado",
    customizeCarton: "6. Embalagem de exportação",
    cartonSpec: "120 alavancas/caixa (classe 10) · 14 kg",
    moq: "MOQ da fábrica",
    leadTime: "Prazo de Prototipagem / Amostra",
    capacity: "Capacidade de Produção Mensal",
    patentStatus: "Proteção de Patente e Conformidade",
    btnGenRfq: "Aplicar Especificações ao Formulário RFQ",
    btnGenRfqSuccess: "Especificações Aplicadas! Preencha os dados abaixo.",
    matAbs: "Plástico ABS Virgem de Alta Resistência",
    finChrome: "Cromagem Espelhada Multicamada Classe 9",
    finBlack: "Preto Fosco Eletroforético Anti-risco",
    finGold: "Cinza Gunmetal Elegante Anti-Risco e Anti-Manchas",
    specSlider: "Soquete de Chuveiro de Instalação Rápida (Ø 22-25mm)",
    specCustom: "Desenho Técnico / Especificação Não-padrão",
    pkgBulk: "Embalagem Plástico Bolha Industrial Neutro",
    pkgCarton: "Caixa de Papelão Duplo Reforçado para Exportação"
  },
  hi: {
    labTitle: "इंटरएक्टिव बी2बी अनुकूलन प्रयोगशाला",
    labSub: "वास्तविक समय में सामग्री, फिनिश और विनिर्देशों को कॉन्फ़िगर करें। तुरंत RFQ उत्पन्न करें।",
    selectProduct: "आधार मॉडल चुनें",
    customizeMaterial: "1. मुख्य सामग्री",
    customizeFinish: "2. सतह फिनिश",
    customizeSpec: "3. कनेक्शन विनिर्देश",
    customizePkg: "4. बी2बी निर्यात पैकेजिंग",
    customizeWeight: "5. इकाई वजन (सहायक उपकरण व पैकेजिंग सहित)",
    customizeVolume: "अनुमानित मात्रा",
    customizeCarton: "6. निर्यात कार्टन पैकिंग",
    cartonSpec: "प्रति कार्टन 120 हैंडल (क्लास 10) · 14 किग्रा",
    moq: "फैक्ट्री MOQ",
    leadTime: "प्रोटोटाइप लीड समय",
    capacity: "मासिक क्षमता",
    patentStatus: "आईपी संरक्षण",
    btnGenRfq: "विनिर्देशों को आरएफक्यू फॉर्म में लागू करें",
    btnGenRfqSuccess: "विनिर्देश लागू! जमा करने के लिए नीचे स्क्रॉल करें।",
    matAbs: "प्रीमियम वर्जिन एबीएस",
    finChrome: "9-श्रेणी दर्पण क्रोम",
    finBlack: "मैट ब्लैक",
    finGold: "एंटी-स्क्रैच सुरुचिपूर्ण गनमेटल ग्रे",
    specSlider: "क्विक-इंस्टॉल शاور हेड सॉकेट (22-25 मिमी)",
    specCustom: "कस्टम विनिर्देश",
    pkgBulk: "तटस्थ बुलबुला पॉलीबैग",
    pkgCarton: "मजबूत निर्यात कार्टन"
  },
  zh: {
    labTitle: "夏龙精密卫浴 · B2B 智能选配定制实验室",
    labSub: "实时在线调配核心主材、表面电镀工艺、花键齿轴规格及环保包装方案，点击生成最精准的出口技术参数询盘包。",
    selectProduct: "选择基准卫浴产品型号",
    customizeMaterial: "1. 核心承载主材 (Core Material)",
    customizeFinish: "2. 表面电镀/涂层工艺 (Surface Finish)",
    customizeSpec: "3. 连接规格 / 适配类型 (Connection Spec)",
    customizePkg: "4. 大宗出口环保包装方案 (Export Packaging)",
    customizeWeight: "5. 单件重量（含配件与包装）",
    customizeVolume: "预估采购量",
    customizeCarton: "6. 高标单箱包装",
    cartonSpec: "120 个手柄/箱（10 级电镀）· 14 kg",
    moq: "工厂起订量",
    leadTime: "模具微调与极速打样",
    capacity: "注塑与精密浇铸月产能",
    patentStatus: "知识产权与质量背书",
    btnGenRfq: "将定制规格一键导入询盘表 (RFQ)",
    btnGenRfqSuccess: "定制参数成功导入！页面已自动滑动到下方，请填写联系人提交询盘。",
    matAbs: "进口原生高坚韧级 ABS 原料",
    finChrome: "9级高光镜面酸铜镍铬联合电镀 (盐雾测试超48小时)",
    finBlack: "防滑防指纹耐刮擦电泳哑光黑",
    finGold: "防刮防脏高雅喷镀枪灰色",
    specSlider: "快捷安装淋浴花洒插座 (适配 Ø 22-25mm 淋浴管)",
    specCustom: "非标开模定制 (提供图纸/实物样件)",
    pkgBulk: "大宗工业中性厚气泡袋双层减震安全袋装",
    pkgCarton: "出口级重型双瓦楞高强度牛皮纸箱"
  },
  vi: {
    labTitle: "Phòng tùy chỉnh 3D",
    labSub: "Cấu hình vật liệu, lớp mạ, ren kết nối và bao bì xuất khẩu theo thời gian thực. Áp dụng ngay vào RFQ.",
    selectProduct: "Chọn mã sản phẩm gốc",
    customizeMaterial: "1. Vật liệu kết cấu",
    customizeFinish: "2. Mạ bề mặt",
    customizeSpec: "3. Ren kết nối / kích thước",
    customizePkg: "4. Giải pháp bao bì xuất khẩu B2B",
    customizeWeight: "5. Trọng lượng đơn vị (gồm phụ kiện & bao bì)",
    customizeVolume: "Sản lượng dự kiến",
    customizeCarton: "6. Đóng thùng xuất khẩu",
    cartonSpec: "120 tay xả/thùng (mạ cấp 10) · 14 kg",
    moq: "MOQ nhà máy",
    leadTime: "Thời gian làm mẫu",
    capacity: "Công suất hàng tháng",
    patentStatus: "Sở hữu trí tuệ & chứng nhận",
    btnGenRfq: "Áp dụng thông số vào RFQ",
    btnGenRfqSuccess: "Đã áp dụng thông số! Đã cuộn xuống phần thông tin liên hệ.",
    matAbs: "Nhựa ABS nguyên sinh cao cấp",
    finChrome: "Mạ crôm gương cấp 9",
    finBlack: "Đen mờ mạ điện chống xước",
    finGold: "Xám gunmetal chống xước, chống ố",
    specSlider: "Giá đỡ sen lắp nhanh (Ø 22-25mm)",
    specCustom: "Bản vẽ riêng / quy cách phi tiêu chuẩn",
    pkgBulk: "Túi PE bọc bong bóng công nghiệp",
    pkgCarton: "Thùng carton 5 lớp gia cố",
     weightTbd: "Xác nhận theo bản vẽ",
   }
};

// Net weight per piece (verified for XH-ABS-101 / XH-ABS-102; others confirmed per drawing)
const PRODUCT_WEIGHTS = {
  'XH-ABS-101': '110 g',
  'XH-ABS-102': '110 g'
};

// Shown for models whose net weight is confirmed per drawing rather than published
const WEIGHT_TBD = {
  en: 'Confirmed per drawing',
  ru: 'Уточняется по чертежу',
  pt: 'Confirmado no desenho',
  hi: 'ड्राइंग के अनुसार पुष्टि',
  zh: '以图纸确认为准',
  vi: 'Xác nhận theo bản vẽ'
};

// Languages the UI ships translations for; anything else falls back to English.
const SUPPORTED_LANGS = ['en', 'vi', 'hi', 'ru', 'pt', 'zh'];

// MOQ note suffixes: [brass, plastic]
const MOQ_NOTE = {
  en: ['Low Lead Brass Core', 'ABS Injection'],
  zh: ['低铅铜芯', 'ABS 注塑'],
  vi: ['lõi đồng ít chì', 'ABS đúc phun'],
  hi: ['कम-लेड ब्रास कोर', 'ABS इंजेक्शन'],
  ru: ['латунное ядро', 'ABS литьё'],
  pt: ['latão baixo chumbo', 'injeção ABS']
};

// Per-locale home page metadata. Used by the client (document.title / meta on
// language switch) and mirrored by scripts/postbuild.mjs, which writes the
// same values into the static HTML of /ru/, /vi/, /hi/, /pt/, /zh/ so search
// engines and social crawlers see the right language without running JS.
const HOME_SEO = {
  en: {
    ogLocale: 'en_US',
    title: 'Fujian Xiahua Sanitary Ware Co., Ltd. | Faucet Handle & Sanitary Accessories OEM/ODM Manufacturer',
    desc: "Fujian Xiahua Sanitary Ware Co., Ltd. is a leading factory manufacturing ABS faucet handles, shower sliders, and bathroom hardware accessories in Nan'an, China. Professional OEM/ODM exporter serving Southeast Asia, South America, and Middle East."
  },
  ru: {
    ogLocale: 'ru_RU',
    title: 'Fujian Xiahua Sanitary Ware Co., Ltd. | Производитель ABS-ручек для смесителей и душевых аксессуаров OEM/ODM',
    desc: 'Fujian Xiahua Sanitary Ware Co., Ltd. — завод в Наньань, Фуцзянь, Китай. ABS-ручки для смесителей, держатели для душа и быстросъёмные гнёзда для душа. OEM/ODM производство более 20 лет, экспорт в Юго-Восточную Азию, Южную Америку и на Ближний Восток.'
  },
  pt: {
    ogLocale: 'pt_BR',
    title: 'Fujian Xiahua Sanitary Ware Co., Ltd. | Fabricante OEM/ODM de alças ABS para torneiras e acessórios de chuveiro',
    desc: "Fabricante em Nan'an, Fujian, China. Alças ABS para torneiras, suportes deslizantes de chuveiro e encaixes de instalação rápida. Produção OEM/ODM há mais de 20 anos, exportação para Sudeste Asiático, América do Sul e Oriente Médio."
  },
  hi: {
    ogLocale: 'hi_IN',
    title: 'Fujian Xiahua Sanitary Ware Co., Ltd. | ABS फ़ॉसेट हैंडल और शॉवर एक्सेसरीज़ OEM/ODM निर्माता',
    desc: "चीन के नान'आन, फ़ूजियान में स्थित फ़ैक्टरी। ABS फ़ॉसेट हैंडल, शॉवर स्लाइडर ब्रैकेट और क्विक-इंस्टॉल शॉवर सॉकेट। 20+ वर्षों का OEM/ODM निर्माण अनुभव; दक्षिण-पूर्व एशिया, दक्षिण अमेरिका और मध्य पूर्व को निर्यात।"
  },
  vi: {
    ogLocale: 'vi_VN',
    title: 'Fujian Xiahua Sanitary Ware Co., Ltd. | Nhà sản xuất tay gạt sen ABS và phụ kiện phòng tắm OEM/ODM',
    desc: 'Nhà máy tại Nam An, Phúc Kiến, Trung Quốc. Tay gạt vòi nước ABS, giá đỡ sen trượt và ổ cắm sen lắp nhanh. Gia công OEM/ODM hơn 20 năm, xuất khẩu sang Đông Nam Á, Nam Mỹ và Trung Đông.'
  },
  zh: {
    ogLocale: 'zh_CN',
    title: '福建厦华卫浴有限公司 | ABS 水龙头手柄与花洒配件 OEM/ODM 制造商',
    desc: '位于中国福建南安的工厂，生产 ABS 水龙头手柄、花洒滑座、快装花洒插座，20+ 年 OEM/ODM 经验，产品出口东南亚、南美与中东。'
  }
};

const homeUrlFor = (lang) =>
  lang && lang !== 'en' ? `${BRAND.siteUrl}/${lang}/` : `${BRAND.siteUrl}/`;

// Applies the locale home metadata in the browser (after a language switch or
// on a locale URL). Mirrors the static head written by postbuild.
function applyHomeSeo(lang) {
  const s = HOME_SEO[lang] || HOME_SEO.en;
  const url = homeUrlFor(lang);
  document.title = s.title;
  const setMeta = (sel, val) => {
    const el = document.head.querySelector(sel);
    if (el) el.setAttribute('content', val);
  };
  setMeta('meta[name="description"]', s.desc);
  setMeta('meta[property="og:title"]', s.title);
  setMeta('meta[property="og:description"]', s.desc);
  setMeta('meta[property="og:url"]', url);
  setMeta('meta[property="og:locale"]', s.ogLocale);
  setMeta('meta[name="twitter:title"]', s.title);
  setMeta('meta[name="twitter:description"]', s.desc);
  setMeta('meta[name="twitter:url"]', url);
  const canon = document.head.querySelector('link[rel="canonical"]');
  if (canon) canon.setAttribute('href', url);
}

// In-page links from the homepage to the standalone detail pages. Search
// engines discover the product/blog URLs mainly through these internal links.
const INNER_LINKS = {
  en: {
    product: 'ABS Faucet Handles — full specifications',
    blog: 'Buyer guide: ABS vs Zinc Alloy Faucet Handles',
  },
  ru: {
    product: 'ABS-ручки для смесителей — полные характеристики',
    blog: 'Руководство: ABS или цинковый сплав',
  },
  pt: {
    product: 'Alças ABS para torneiras — especificações completas',
    blog: 'Guia: alças ABS vs liga de zinco',
  },
  hi: {
    product: 'ABS फ़ॉसेट हैंडल — पूर्ण विनिर्देश',
    blog: 'गाइड: ABS बनाम जस्ता-मिश्र हैंडल',
  },
  vi: {
    product: 'Tay gạt vòi ABS — thông số đầy đủ',
    blog: 'Hướng dẫn: tay gạt ABS và hợp kim kẽm',
  },
  zh: {
    product: 'ABS 水龙头手柄 — 完整规格',
    blog: '采购指南：ABS 与锌合金手柄',
  },
};

function App({ initialLang } = {}) {
  // English is the site default. A locale URL (/ru/, /vi/, ...) wins; otherwise a
  // visitor's explicit choice is remembered under xiahua_lang_v2. The legacy key
  // is intentionally ignored so that everyone starts on English.
  const [lang, setLang] = useState(() => {
    if (initialLang && SUPPORTED_LANGS.includes(initialLang)) return initialLang;
    try {
      const saved = localStorage.getItem('xiahua_lang_v2');
      if (saved && SUPPORTED_LANGS.includes(saved)) return saved;
    } catch (e) { /* storage blocked */ }
    return 'en';
  });

  // Switch language AND move the URL to the matching locale path so each
  // language has its own shareable, indexable address.
  const changeLang = (next) => {
    if (!SUPPORTED_LANGS.includes(next)) return;
    setLang(next);
    try {
      const base =
        window.location.pathname.replace(/^\/(ru|vi|hi|pt|zh)(\/|$)/, '/') || '/';
      const path = next === 'en' ? base : `/${next}${base === '/' ? '/' : base}`;
      window.history.replaceState(
        null,
        '',
        path + window.location.search + window.location.hash
      );
    } catch (e) { /* history blocked */ }
    applyHomeSeo(next);
  };
  const [activeCatalogView, setActiveCatalogView] = useState('lab'); // 'lab' = Interactive configurator, 'catalog' = Standard Grid
  const [selectedLabProduct, setSelectedLabProduct] = useState(products[0]);
  const [labMaterial, setLabMaterial] = useState('abs');
  const [labFinish, setLabFinish] = useState('chrome');
  const [labSpec, setLabSpec] = useState('slider');
  const [labPkg, setLabPkg] = useState('carton');
  const [rfqApplied, setRfqApplied] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [compareList, setCompareList] = useState([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [procureVolume, setProcureVolume] = useState(10000);
  const [isHoverRotating, setIsHoverRotating] = useState({});
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedGalleryImg, setSelectedGalleryImg] = useState(null);
  const [rfqName, setRfqName] = useState('');
  const [rfqEmail, setRfqEmail] = useState('');
  const [rfqWhatsApp, setRfqWhatsApp] = useState('');
  const [rfqCompany, setRfqCompany] = useState('');
  const [rfqCategory, setRfqCategory] = useState('ABS Handles');
  const [rfqMsg, setRfqMsg] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState({});
  const [xh71ActiveImage, setXh71ActiveImage] = useState('/assets/products/xh-product-71.webp');
  const [xh71Tab, setXh71Tab] = useState('overview'); // 'overview' = specs & video, 'gallery' = XH-71展示效果图
  const [xh71EffectImg, setXh71EffectImg] = useState('/assets/products/xh-71-scene-warm.webp'); // 图二作为封面图
  const [heroPosterPage, setHeroPosterPage] = useState(0);
  const [video2Tab, setVideo2Tab] = useState(0);

  const t = trans[lang] || trans.en;

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem('xiahua_lang_v2', lang); } catch (e) {}
    // Keep head metadata aligned with the URL locale (static HTML already has it
    // for /ru/, /vi/, ...; this covers client-side switches and SPA navigation).
    const urlLocale =
      (window.location.pathname.match(/^\/(ru|vi|hi|pt|zh)(\/|$)/) || [])[1] || 'en';
    if (urlLocale === lang) applyHomeSeo(lang);
  }, [lang]);

  useEffect(() => {
    initAnalytics();
    track('page_view', {
      page_location: window.location.href,
      page_path: window.location.pathname,
      page_title: document.title,
    });
    return bindGlobalTracking();
  }, []);

  // Filter products
  const filteredProducts = categoryFilter === 'all' 
    ? products 
    : products.filter(p => p.category === categoryFilter);

  // RFQ entry point shared by every "inquire about this model" trigger.
  // Scrolls to the real form (#contact) and pre-fills the request so the
  // enquiry is POSTed to the form endpoint instead of opening a mail client.
  const handleModalRfqSubmit = (productModel) => {
    const modelLabel = productModel || '';

    const prefill =
      lang === 'zh'
        ? `您好，我需要 ${modelLabel} 的报价与阶梯批发价格，请提供技术规格表、起订量与交期。`
        : lang === 'ru'
        ? `Здравствуйте! Прошу предложение по модели ${modelLabel}: цену, MOQ, сроки поставки и техническую спецификацию.`
        : lang === 'pt'
        ? `Olá, gostaria de cotação do modelo ${modelLabel}: preço, MOQ, prazo de entrega e ficha técnica.`
        : lang === 'hi'
        ? `नमस्ते, मुझे ${modelLabel} का कोटेशन चाहिए — कीमत, MOQ, लीड टाइम और तकनीकी विवरण।`
        : lang === 'vi'
        ? `Xin chào, tôi cần báo giá cho mã ${modelLabel}: đơn giá, MOQ, thời gian giao hàng và tài liệu kỹ thuật.`
        : `Hello, I would like a quotation for ${modelLabel}: unit price, MOQ, lead time and the technical spec sheet.`;

    track('rfq_intent', { model: modelLabel, language: lang, source: 'product_modal' });
    setRfqMsg(prefill);
    setSelectedProduct(null);

    setTimeout(() => {
      const target =
        document.getElementById('contact') || document.getElementById('rfq');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

   // Carousel handlers
   const getCarouselIndex = (productId) => carouselIndex[productId] || 0;
   
   const setProductCarouselIndex = (productId, index) => {
     setCarouselIndex(prev => ({ ...prev, [productId]: index }));
   };

   const handlePrevImage = (productId, totalImages) => {
     const current = getCarouselIndex(productId);
     const newIndex = current === 0 ? totalImages - 1 : current - 1;
     setProductCarouselIndex(productId, newIndex);
   };

    const handleNextImage = (productId, totalImages) => {
      const current = getCarouselIndex(productId);
      const newIndex = (current + 1) % totalImages;
      setProductCarouselIndex(productId, newIndex);
    };

    const handle3DSpinMouseMove = (e, productId, totalImages) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const width = rect.width;
      const percentage = Math.max(0, Math.min(1, x / width));
      const imageIndex = Math.floor(percentage * totalImages);
      setProductCarouselIndex(productId, Math.min(imageIndex, totalImages - 1));
      setIsHoverRotating(prev => ({ ...prev, [productId]: true }));
    };

    const handle3DSpinMouseLeave = (productId) => {
      setIsHoverRotating(prev => ({ ...prev, [productId]: false }));
    };

    const handleToggleCompare = (product) => {
      setCompareList(prev => {
        const exists = prev.find(p => p.id === product.id);
        if (exists) {
          return prev.filter(p => p.id !== product.id);
        } else {
          if (prev.length >= 4) {
            alert(lang === 'zh' ? '大宗技术对比一次最多支持 4 款产品' : 'Up to 4 products can be compared at once.');
            return prev;
          }
          return [...prev, product];
        }
      });
    };

    const calculateLivePrice = () => {
      let baseUnitCost = 0.85; // Base abs handle
      if (selectedLabProduct.model === 'XH-SHSL-202' || selectedLabProduct.model === 'XH-71') baseUnitCost = 1.20;
      else if (selectedLabProduct.model === 'XH-BRFC-303') baseUnitCost = 0.95;
      else if (selectedLabProduct.model === 'XH-ABS-102') baseUnitCost = 0.88;
      else if (selectedLabProduct.model === 'XH-ABSGQ-101') baseUnitCost = 1.15;

      // Material Surcharges
      let materialAdd = 0;
      if (labMaterial === 'brass') materialAdd = 1.60;

      // Finish Surcharges
      let finishAdd = 0;
      if (labFinish === 'black') finishAdd = 0.35;
      else if (labFinish === 'gold') finishAdd = 0.75;

      // Packaging Surcharges
      let pkgAdd = 0;

      let unitPrice = baseUnitCost + materialAdd + finishAdd + pkgAdd;

      // Tier Discounts
      let discount = 0;
      if (procureVolume >= 5000 && procureVolume < 10000) discount = 0.10;
      else if (procureVolume >= 10000 && procureVolume < 20000) discount = 0.18;
      else if (procureVolume >= 20000 && procureVolume < 40000) discount = 0.25;
      else if (procureVolume >= 40000) discount = 0.35;

      const finalUnit = unitPrice * (1 - discount);
      const totalCost = finalUnit * procureVolume;

      return {
        unitPrice: finalUnit.toFixed(2),
        totalCost: Math.round(totalCost).toLocaleString(),
        discountPercent: (discount * 100).toFixed(0)
      };
    };

    const handleApplySpecsToRfq = () => {
      const currentConfigTrans = configTrans[lang] || configTrans.en;
      
      let materialName = currentConfigTrans.matAbs;

      let finishName = "";
      if (labFinish === 'chrome') finishName = currentConfigTrans.finChrome;
      else if (labFinish === 'black') finishName = currentConfigTrans.finBlack;
      else finishName = currentConfigTrans.finGold;

      let specName = "";
      if (labSpec === 'slider') specName = currentConfigTrans.specSlider;
      else specName = currentConfigTrans.specCustom;

      let pkgName = "";
      if (labPkg === 'bulk') pkgName = currentConfigTrans.pkgBulk;
      else pkgName = currentConfigTrans.pkgCarton;

      const baseModel = selectedLabProduct.model;
      const productName = selectedLabProduct.nameMap[lang];

      const weightLine = PRODUCT_WEIGHTS[baseModel] || WEIGHT_TBD[lang] || WEIGHT_TBD.en;
      let rfqText = "";
      if (lang === 'zh') {
        rfqText = `您好，我需要采购 【${productName}】(型号: ${baseModel}) 的大宗定制版本。\n\n我的 B2B 规格选配清单如下：\n- 结构主材 (Material)：${materialName}\n- 表面工艺 (Finish)：${finishName}\n- 阀芯花键/尺寸 (Spec)：${specName}\n- 出口包装方案 (Packaging)：${pkgName}\n- 单件重量（含配件与包装）：${weightLine}\n\n请在 12 小时内安排大客户外贸经理与我对接，并发送专属的阶梯批发报价单 (Wholesale Price Sheet) 与 CAD 出口开模规格书。`;
      } else if (lang === 'ru') {
        rfqText = `Здравствуйте, меня интересует оптовая закупка кастомизированной версии 【${productName}】 (Модель: ${baseModel}).\n\nМои спецификации:\n- Материал (Material): ${materialName}\n- Отделка поверхности (Finish): ${finishName}\n- Спецификация соединения (Spec): ${specName}\n- Экспортная упаковка (Packaging): ${pkgName}\n- Вес единицы (с упаковкой): ${weightLine}\n\nПожалуйста, отправьте оптовые цены и спецификации в течение 12 часов.`;
      } else if (lang === 'pt') {
        rfqText = `Olá, estou interessado na compra em lote da versão personalizada de 【${productName}】 (Modelo: ${baseModel}).\n\nMinhas especificações customizadas:\n- Material Estrutural (Material): ${materialName}\n- Acabamento de Superfície (Finish): ${finishName}\n- Estria de Conexão/Tamanho (Spec): ${specName}\n- Solução de Embalagem (Packaging): ${pkgName}\n- Peso unitário (com embalagem): ${weightLine}\n\nPor favor, envie a tabela de preços de atacado e especificações dentro de 12 horas.`;
      } else if (lang === 'hi') {
        rfqText = `नमस्ते, मैं 【${productName}】 (मॉडल: ${baseModel}) के कस्टमाइज्ड संस्करण की थोक खरीद में रुचि रखता हूँ।\n\nमेरे विनिर्देश:\n- मुख्य सामग्री (Material): ${materialName}\n- सतह फिनिश (Finish): ${finishName}\n- कनेक्शन विनिर्देश (Spec): ${specName}\n- निर्यात पैकेजिंग (Packaging): ${pkgName}\n- इकाई वजन (पैकेजिंग सहित): ${weightLine}\n\nकृपया 12 घंटे के भीतर थोक मूल्य सूची और विनिर्देश पत्रक भेजें।`;
      } else {
        rfqText = `Hello, I am interested in bulk procurement of a customized version of 【${productName}】 (Model: ${baseModel}).\n\nMy custom B2B specifications:\n- Core Material (Material): ${materialName}\n- Surface Finish (Finish): ${finishName}\n- Connection Spline/Size (Spec): ${specName}\n- Export Packaging (Packaging): ${pkgName}\n- Unit weight (incl. packaging): ${weightLine}\n\nPlease have an export manager contact me within 12 hours with a volume-based tier quotation and technical specifications.`;
      }

      setRfqMsg(rfqText);
      
      if (selectedLabProduct.category === 'handles') {
        setRfqCategory('ABS Handles');
      } else if (selectedLabProduct.category === 'sliders') {
        setRfqCategory('Shower Sliders');
      } else {
        setRfqCategory('Bathroom Hardware');
      }

      setRfqApplied(true);
      setToastMessage(currentConfigTrans.btnGenRfqSuccess);
      
      setTimeout(() => {
        const contactSec = document.getElementById('contact');
        if (contactSec) {
          contactSec.scrollIntoView({ behavior: 'smooth' });
        }
      }, 200);

      setTimeout(() => {
        setRfqApplied(false);
        setToastMessage('');
      }, 5000);
    };

    const getWhatsAppLink = (text) => {
    const defaultText = text || "Hello, I am interested in Fujian Xialong / Xiahua patented bathroom accessories.";
    return `https://wa.me/8618965758892?text=${encodeURIComponent(defaultText)}`;
  };

  const flags = {
    en: "🇬🇧",
    vi: "🇻🇳",
    ru: "🇷🇺",
    pt: "🇧🇷",
    hi: "🇮🇳",
    zh: "🇨🇳"
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans selection:bg-blue-200">
      {/* HEADER NAVBAR */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm" data-component="navigation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo with Real Corporate Logo Image fallback to factory icon */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <img loading="lazy" decoding="async" 
                src="https://sc02.alicdn.com/kf/H43f3be7076d6431080a2f10db571f6d1a.jpg" 
                alt="Xiahua Logo" 
                className="h-11 w-auto object-contain rounded-lg border border-slate-100 shadow-sm"
                onError={(e) => {
                  e.target.style.display = 'none'; // If real logo fails, hide it and default icon takes over
                }}
              />
              <div className="bg-blue-800 text-white p-2 rounded-lg flex items-center justify-center">
                <Factory size={20} className="stroke-[2.5]" />
              </div>
            </div>
            <div className="text-left">
              <span className="font-extrabold text-lg text-slate-900 tracking-tight block leading-none">XIALONG SANITARY</span>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1 block">Xiahua Faucet Handles</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            <a href="#home" className="text-sm font-semibold text-slate-700 hover:text-blue-800 transition-colors">{t.navHome}</a>
            <a href="#products" className="text-sm font-semibold text-slate-700 hover:text-blue-800 transition-colors">{t.navProducts}</a>
            <a href="#patents" className="text-sm font-semibold text-slate-700 hover:text-blue-800 transition-colors">{t.navPatents}</a>
            <a href="#factory" className="text-sm font-semibold text-slate-700 hover:text-blue-800 transition-colors">{t.navAbout}</a>
            <a href="#faq" className="text-sm font-semibold text-slate-700 hover:text-blue-800 transition-colors">{t.navFAQ}</a>
            <a href="#contact" className="text-sm font-semibold text-slate-700 hover:text-blue-800 transition-colors">{t.navContact}</a>
          </nav>

          {/* Language Selector & CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Lang Dropdown */}
            <div className="relative flex items-center gap-1.5 bg-slate-100 p-2 rounded-lg border border-slate-200">
              <Globe size={16} className="text-slate-500" />
              <select 
                value={lang} 
                onChange={(e) => changeLang(e.target.value)}
                className="bg-transparent text-sm font-bold text-slate-700 cursor-pointer focus:outline-none pr-1.5"
              >
                <option value="en">English {flags.en}</option>
                <option value="vi">Tiếng Việt {flags.vi}</option>
                <option value="hi">हिन्दी {flags.hi}</option>
                <option value="ru">Русский {flags.ru}</option>
                <option value="pt">Português {flags.pt}</option>
                <option value="zh">中文 {flags.zh}</option>
              </select>
            </div>

            {/* WhatsApp Direct */}
            <a 
              href={getWhatsAppLink()} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-700 text-white px-4.5 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 shadow-sm transition-all"
            >
              <Phone size={16} className="fill-current" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Hamburguer */}
          <div className="flex lg:hidden items-center gap-3">
            {/* Lang Selector on Mobile */}
            <div className="flex items-center bg-slate-100 p-1.5 rounded-lg border border-slate-200">
              <select 
                value={lang} 
                onChange={(e) => changeLang(e.target.value)}
                className="bg-transparent text-sm font-bold text-slate-700 cursor-pointer focus:outline-none"
              >
                <option value="en">EN</option>
                <option value="vi">VI</option>
                <option value="hi">HI</option>
                <option value="ru">RU</option>
                <option value="pt">PT</option>
                <option value="zh">ZH</option>
              </select>
            </div>
            
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
              className="text-slate-700 p-2 rounded-lg hover:bg-slate-100 transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>

        {/* Mobile Flyout Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white py-4 px-6 space-y-4 shadow-inner text-left">
            <nav className="flex flex-col gap-3">
              <a href="#home" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-bold text-slate-700">{t.navHome}</a>
              <a href="#products" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-bold text-slate-700">{t.navProducts}</a>
              <a href="#patents" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-bold text-slate-700">{t.navPatents}</a>
              <a href="#factory" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-bold text-slate-700">{t.navAbout}</a>
              <a href="#faq" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-bold text-slate-700">{t.navFAQ}</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-bold text-slate-700">{t.navContact}</a>
            </nav>
            <div className="pt-2">
              <a 
                href={getWhatsAppLink()} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full bg-green-600 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 shadow-sm"
              >
                <Phone size={18} />
                <span>WhatsApp Inquiry</span>
              </a>
            </div>
          </div>
        )}
      </header>
      {/* HERO SECTION */}
      <section id="home" className="relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white py-20 lg:py-28 overflow-hidden" data-component="hero-section">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
        <div className="absolute top-12 left-12 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-12 right-12 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 bg-blue-500/15 border border-blue-400/30 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide text-blue-300">
                <ShieldCheck size={14} className="stroke-[2.5]" />
                <span>{t.heroBadge}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-[48px] font-extrabold tracking-tight leading-[1.1] text-white">
                {t.heroTitle}
              </h1>
              <p className="text-slate-300 text-base sm:text-lg font-medium leading-relaxed max-w-2xl">
                {t.heroLede}
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <a 
                  href="#contact" 
                  className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-4 rounded-xl font-extrabold text-base flex items-center gap-2 shadow-lg shadow-blue-900/30 transition-all transform hover:-translate-y-0.5"
                >
                  <span>{t.btnRFQ}</span>
                  <ArrowRight size={18} />
                </a>
                <a 
                  href={getWhatsAppLink()} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-7 py-4 rounded-xl font-extrabold text-base flex items-center gap-2 transition-all transform hover:-translate-y-0.5"
                >
                  <MessageSquare size={18} className="text-green-400 fill-green-400/20" />
                  <span>{t.btnWhatsApp}</span>
                </a>
              </div>

              {/* B2B Technical Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-slate-800">
                <div>
                  <span className="block text-2xl sm:text-3xl font-extrabold text-white">100+</span>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t.statClients}</span>
                </div>
                <div>
                  <span className="block text-2xl sm:text-3xl font-extrabold text-white">800K+</span>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t.statOutput}</span>
                </div>
                <div>
                  <span className="block text-2xl sm:text-3xl font-extrabold text-white">20+</span>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t.statExperience}</span>
                </div>
                <div>
                  <span className="block text-2xl sm:text-3xl font-extrabold text-white">100%</span>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t.statQC}</span>
                </div>
              </div>

            </div>

            {/* Right Hero Image Frame (Multi-page marketing showcase: Page 1 = Shower Socket, Page 2 = Socket Video, Page 3 = Faucet Handle) */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-[420px] lg:max-w-none rounded-3xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-900 p-3 group">
                
                {/* Poster Image / Video Container */}
                <div className="relative overflow-hidden rounded-2xl aspect-[3/4] bg-slate-950 flex items-center justify-center">
                  {heroPosterPage === 0 && (
                    <img fetchPriority="high" 
                      src="/assets/images/hero-poster-2.webp" 
                      alt="Quick-install shower head bracket socket poster" 
                      className="w-full h-full object-cover transition-all duration-500 transform group-hover:scale-[1.02]"
                    />
                  )}

                  {heroPosterPage === 1 && (
                    <video 
                      controls 
                      playsInline 
                      muted
                      loop
                      preload="none"
                      poster="/assets/images/hero-poster-2.webp"
                      className="w-full h-full object-cover"
                    >
                      <source src="/assets/videos/xh-shower-socket-video.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  )}

                  {heroPosterPage === 2 && (
                    <img fetchPriority="high" 
                      src="/assets/images/hero-poster-1.webp" 
                      alt="ABS single-lever faucet handle marketing poster" 
                      className="w-full h-full object-cover transition-all duration-500 transform group-hover:scale-[1.02]"
                    />
                  )}
                  
                  {/* Page Badge Indicator */}
                  <div className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full border border-white/20 shadow-lg flex items-center gap-1.5 z-10 pointer-events-none">
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                    <span>{heroPosterPage + 1} / 3</span>
                  </div>

                  {/* Left / Right Navigation Arrows */}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      setHeroPosterPage((prev) => (prev === 0 ? 2 : prev - 1));
                    }}
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 bg-slate-900/80 hover:bg-blue-600 text-white p-2 rounded-full backdrop-blur-sm border border-white/10 opacity-80 hover:opacity-100 transition-all shadow-lg cursor-pointer z-10"
                    aria-label="Previous Page"
                  >
                    <ChevronLeft size={18} />
                  </button>

                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      setHeroPosterPage((prev) => (prev === 2 ? 0 : prev + 1));
                    }}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 bg-slate-900/80 hover:bg-blue-600 text-white p-2 rounded-full backdrop-blur-sm border border-white/10 opacity-80 hover:opacity-100 transition-all shadow-lg cursor-pointer z-10"
                    aria-label="Next Page"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>

                {/* Bottom Pagination Switcher Tabs */}
                <div className="flex items-center justify-between gap-1.5 sm:gap-2 mt-3 px-1">
                  <button
                    onClick={() => setHeroPosterPage(0)}
                    className={`flex-1 py-2 px-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer border ${
                      heroPosterPage === 0 
                        ? 'bg-blue-600 text-white border-blue-400 shadow-md' 
                        : 'bg-slate-800 text-slate-400 hover:text-white border-white/5 hover:bg-slate-700'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current shrink-0" />
                    <span className="truncate">{lang === 'zh' ? '第 1 页 · 淋浴花洒插座' : 'Page 1 · Shower Socket'}</span>
                  </button>

                  <button
                    onClick={() => setHeroPosterPage(1)}
                    className={`flex-1 py-2 px-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer border ${
                      heroPosterPage === 1 
                        ? 'bg-blue-600 text-white border-blue-400 shadow-md' 
                        : 'bg-slate-800 text-slate-400 hover:text-white border-white/5 hover:bg-slate-700'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current shrink-0" />
                    <span className="truncate">{lang === 'zh' ? '第 2 页 · 花洒插座视频' : 'Page 2 · Socket Video'}</span>
                  </button>

                  <button
                    onClick={() => setHeroPosterPage(2)}
                    className={`flex-1 py-2 px-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer border ${
                      heroPosterPage === 2 
                        ? 'bg-blue-600 text-white border-blue-400 shadow-md' 
                        : 'bg-slate-800 text-slate-400 hover:text-white border-white/5 hover:bg-slate-700'
                    }`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-current shrink-0" />
                    <span className="truncate">{lang === 'zh' ? '第 3 页 · 水龙头单把手柄' : 'Page 3 · Faucet Handle'}</span>
                  </button>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>
      {/* CORE ADVANTAGES */}
      <section
        className="py-20 bg-white"
        data-component="features"
        style={{
          backgroundColor: "rgb(249, 245, 220)"
        }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          
          <div className="max-w-3xl mx-auto space-y-4">
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
              style={{
                textDecoration: "none",
                fontSize: "32px",
                borderColor: "rgb(255, 255, 255)",
                borderRadius: "0px",
                display: "block"
              }}>
              {t.advantageTitle}
            </h2>
            <p
              className="text-slate-500 text-lg leading-relaxed hover:text-[rgb(0,0,0)] hover:bg-[rgb(255,255,255)] transition-colors"
              style={{
                fontFamily: "-apple-system",
                textAlign: "center",
                textDecoration: "none",
                letterSpacing: "1px",
                fontSize: "20px"
              }}>
              {t.advantageLede}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Advantage 1 */}
            <div className="bg-slate-50 border border-slate-100 p-8 rounded-2xl text-left space-y-4 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center">
                <Award size={24} className="stroke-[2]" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">{t.adv1Title}</h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">{t.adv1Desc}</p>
            </div>

            {/* Advantage 2 */}
            <div className="bg-slate-50 border border-slate-100 p-8 rounded-2xl text-left space-y-4 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center">
                <FileText size={24} className="stroke-[2]" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">{t.adv2Title}</h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">{t.adv2Desc}</p>
            </div>

            {/* Advantage 3 */}
            <div className="bg-slate-50 border border-slate-100 p-8 rounded-2xl text-left space-y-4 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center">
                <ShieldCheck size={24} className="stroke-[2]" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">{t.adv3Title}</h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">{t.adv3Desc}</p>
            </div>

            {/* Advantage 4 */}
            <div className="bg-slate-50 border border-slate-100 p-8 rounded-2xl text-left space-y-4 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center">
                <Zap size={24} className="stroke-[2]" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">{t.adv4Title}</h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">{t.adv4Desc}</p>
            </div>
          </div>

        </div>
      </section>
      {/* PRODUCT CATALOG SECTION */}
      <section
        id="products"
        className="py-20 bg-slate-50 border-t border-slate-200 hover:text-[rgb(191,59,85)] transition-colors"
        data-component="product-catalog"
        style={{
          backgroundColor: "rgb(255, 255, 255)"
        }}>
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12"
          style={{
            backgroundColor: "rgb(255, 255, 255)"
          }}>
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t.catalogTitle}
            </h2>
            <p
              className="text-slate-500 text-lg leading-relaxed"
              style={{
                fontFamily: "-apple-system",
                textDecoration: "none"
              }}>
              {t.catalogLede}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={`${lang === 'en' ? '' : `/${lang}`}/products/abs-faucet-handles/`}
                className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-bold text-blue-900 transition-colors hover:bg-blue-100"
              >
                <span>{(INNER_LINKS[lang] || INNER_LINKS.en).product}</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
              <a
                href={`${lang === 'en' ? '' : `/${lang}`}/blog/abs-vs-brass-faucet-handles/`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-100"
              >
                <span>{(INNER_LINKS[lang] || INNER_LINKS.en).blog}</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>

          {/* Dual-Mode View Switcher Tabs (Highly interactive layout switcher) */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 border-b border-slate-200 pb-8 max-w-2xl mx-auto">
            <button
              onClick={() => setActiveCatalogView('lab')}
              className={`w-full sm:w-auto px-6 py-3.5 rounded-xl text-sm font-extrabold flex items-center justify-center gap-2.5 border transition-all duration-300 ${
                activeCatalogView === 'lab'
                  ? 'bg-blue-800 border-blue-800 text-white shadow-lg shadow-blue-800/10'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100 shadow-sm'
              }`}
            >
              <Zap size={16} className={activeCatalogView === 'lab' ? "animate-pulse text-yellow-400 fill-yellow-400" : "text-slate-400"} />
              <span>{configTrans[lang]?.labTitle || configTrans.en.labTitle}</span>
            </button>
            <button
              onClick={() => setActiveCatalogView('catalog')}
              className={`w-full sm:w-auto px-6 py-3.5 rounded-xl text-sm font-extrabold flex items-center justify-center gap-2.5 border transition-all duration-300 ${
                activeCatalogView === 'catalog'
                  ? 'bg-blue-800 border-blue-800 text-white shadow-lg shadow-blue-800/10'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100 shadow-sm'
              }`}
              style={{
                backgroundColor: "rgb(243, 253, 191)"
              }}>
              <FileText size={16} className={activeCatalogView === 'catalog' ? "text-blue-200" : "text-slate-400"} />
              <span>{lang === 'zh' ? '查看标准型录 (Standard Grid)' : 'Standard Grid Specifications'}</span>
            </button>
          </div>

          {/* SECTION A: B2B INTERACTIVE CUSTOMIZATION SHOWROOM (Default, Highly Interactive!) */}
          {activeCatalogView === 'lab' && (
            <div className="space-y-8 animate-fade-in" data-component="b2b-configurator-showroom">
              
              {/* Product Base Model Select Cards */}
              <div
                className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm text-left"
                style={{
                  backgroundColor: "rgb(252, 252, 252)"
                }}>
                <span className="block text-xs font-black tracking-widest text-slate-400 uppercase mb-4">
                  {configTrans[lang]?.selectProduct || configTrans.en.selectProduct}
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  {products.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        setSelectedLabProduct(p);
                        setLabMaterial('abs');
                        if (p.category === 'sliders' || p.category === 'sockets') {
                          setLabSpec('slider');
                        } else {
                          setLabSpec('custom');
                        }
                      }}
                      className={`p-4 rounded-2xl border text-left transition-all duration-300 ${
                        selectedLabProduct.id === p.id
                          ? 'border-blue-800 bg-blue-50/40 ring-4 ring-blue-500/10 shadow-sm'
                          : 'border-slate-200 bg-slate-50/50 hover:bg-slate-100 hover:border-slate-300'
                      }`}
                      style={{
                        backgroundColor: "rgba(250, 251, 252, 0.4)"
                      }}>
                      <span className="inline-block text-[10px] font-black text-blue-800 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded leading-none uppercase tracking-wider">{p.model}</span>
                      <span className="block font-black text-slate-800 text-sm mt-2 truncate">{p.nameMap[lang]}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Split Configurator Interface */}
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Column: Variant Showroom Gallery (All 25 images distributed beautifully here!) */}
                <div className="lg:col-span-6 space-y-6">
                  
                  {/* Big Active Image display with smooth hover & 360° Interactive Rotate */}
                  <div className="relative bg-white border border-slate-200 rounded-3xl p-3 shadow-sm group overflow-hidden">
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100">
                      <img loading="lazy" decoding="async"
                        src={selectedLabProduct.images[getCarouselIndex(selectedLabProduct.id)] || selectedLabProduct.img}
                        alt={selectedLabProduct.nameMap[lang]}
                        className="w-full h-full object-cover transition-all duration-300 transform group-hover:scale-105 cursor-ew-resize"
                        onMouseMove={(e) => handle3DSpinMouseMove(e, selectedLabProduct.id, selectedLabProduct.images.length)}
                        onMouseLeave={() => handle3DSpinMouseLeave(selectedLabProduct.id)}
                      />
                      
                      {/* Interactive 3D Guideline overlay */}
                      <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                        <div className="bg-slate-900/85 backdrop-blur px-4 py-2 rounded-xl border border-white/10 flex items-center gap-2 text-white text-xs font-black shadow-xl">
                          <span className="animate-spin text-blue-400">🔄</span>
                          <span>{lang === 'zh' ? '左右滑动鼠标 360° 旋转细节' : 'Move mouse left/right to spin 360°'}</span>
                        </div>
                      </div>
                      
                      {/* Technical Backing overlay badges */}
                      <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none">
                        <span className="bg-slate-950/80 backdrop-blur text-white py-1.5 px-3 rounded-lg text-[10px] font-black tracking-widest uppercase shadow-md inline-block text-left w-fit leading-none">
                          {selectedLabProduct.model}
                        </span>
                        <span className="bg-blue-800/90 backdrop-blur text-white py-1 px-2 rounded-md text-[9px] font-black tracking-wider uppercase shadow-sm inline-block text-left w-fit leading-none">
                          {selectedLabProduct.category === 'handles' || selectedLabProduct.id === 3 ? "ZL 2016 2 0363475.1 Patent" : "SGS Wear-Tested"}
                        </span>
                      </div>

                      {/* Previous Variant button */}
                      <button
                        onClick={() => handlePrevImage(selectedLabProduct.id, selectedLabProduct.images.length)}
                        className="absolute left-3 top-1/2 -translate-y-1/2 bg-slate-900/80 hover:bg-slate-900 text-white p-2.5 rounded-full transition-all opacity-0 group-hover:opacity-100 duration-300 z-10 shadow-lg"
                        aria-label="Previous variant image"
                      >
                        <ChevronLeft size={20} className="stroke-[2.5]" />
                      </button>

                      {/* Next Variant button */}
                      <button
                        onClick={() => handleNextImage(selectedLabProduct.id, selectedLabProduct.images.length)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 bg-slate-900/80 hover:bg-slate-900 text-white p-2.5 rounded-full transition-all opacity-0 group-hover:opacity-100 duration-300 z-10 shadow-lg"
                        aria-label="Next variant image"
                      >
                        <ChevronRight size={20} className="stroke-[2.5]" />
                      </button>

                      {/* Variant Indicator Counter */}
                      <div className="absolute bottom-4 right-4 bg-slate-950/80 backdrop-blur text-white px-3 py-1.5 rounded-lg text-xs font-black tracking-wider">
                        {getCarouselIndex(selectedLabProduct.id) + 1} / {selectedLabProduct.images.length}
                      </div>
                    </div>
                  </div>

                  {/* Horizontal Variant Ribbon - Click to swap active variant image */}
                  <div className="bg-white border border-slate-200 p-5 rounded-3xl shadow-sm text-left space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-black tracking-widest text-slate-400 uppercase">
                        {lang === 'zh' ? '点击查看该型号的不同开模角度与变体' : 'Variant / Custom Mold Details'}
                      </span>
                      <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                        {selectedLabProduct.images.length} Molds Available
                      </span>
                    </div>
                    <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-7 gap-2">
                      {selectedLabProduct.images.map((imgUrl, idx) => (
                        <button
                          key={idx}
                          onClick={() => setProductCarouselIndex(selectedLabProduct.id, idx)}
                          className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                            idx === getCarouselIndex(selectedLabProduct.id)
                              ? 'border-blue-800 scale-95 ring-4 ring-blue-500/10'
                              : 'border-slate-200 hover:border-slate-400 hover:scale-105'
                          }`}
                        >
                          <img loading="lazy" decoding="async"
                            src={imgUrl}
                            alt={`Variant detailing ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Right Column: Custom Interactive B2B Configurator Panel */}
                <div className="lg:col-span-6 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                  
                  <div className="border-b border-slate-100 pb-4 text-left">
                    <h4 className="font-extrabold text-slate-900 text-lg leading-tight">{selectedLabProduct.nameMap[lang]}</h4>
                    <span className="text-xs font-bold text-slate-500 tracking-wider uppercase mt-1 block">Base Model: {selectedLabProduct.model}</span>
                  </div>

                  <div className="space-y-5">
                    {/* Material Section */}
                    <div className="space-y-2 text-left">
                      <label className="block text-xs font-black tracking-widest text-slate-400 uppercase">
                        {configTrans[lang]?.customizeMaterial || configTrans.en.customizeMaterial}
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {[
                          ['abs', configTrans[lang]?.matAbs || configTrans.en.matAbs]
                        ].map(([val, label]) => (
                          <button
                            key={val}
                            onClick={() => setLabMaterial(val)}
                            className={`px-4 py-2.5 rounded-xl text-sm font-bold border transition-all duration-200 ${
                              labMaterial === val
                                ? 'bg-blue-800 border-blue-800 text-white shadow-md'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Finish Section */}
                    <div className="space-y-2 text-left">
                      <label className="block text-xs font-black tracking-widest text-slate-400 uppercase">
                        {configTrans[lang]?.customizeFinish || configTrans.en.customizeFinish}
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {[
                          ['chrome', configTrans[lang]?.finChrome || configTrans.en.finChrome],
                          ['black', configTrans[lang]?.finBlack || configTrans.en.finBlack],
                          ['gold', configTrans[lang]?.finGold || configTrans.en.finGold]
                        ].map(([val, label]) => (
                          <button
                            key={val}
                            onClick={() => setLabFinish(val)}
                            className={`px-4 py-2.5 rounded-xl text-sm font-bold border transition-all duration-200 ${
                              labFinish === val
                                ? 'bg-blue-800 border-blue-800 text-white shadow-md'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Connection Spline Section */}
                    <div className="space-y-2 text-left">
                      <label className="block text-xs font-black tracking-widest text-slate-400 uppercase">
                        {configTrans[lang]?.customizeSpec || configTrans.en.customizeSpec}
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {[
                          ['slider', configTrans[lang]?.specSlider || configTrans.en.specSlider],
                          ['custom', configTrans[lang]?.specCustom || configTrans.en.specCustom]
                        ].map(([val, label]) => (
                          <button
                            key={val}
                            onClick={() => setLabSpec(val)}
                            className={`px-4 py-2.5 rounded-xl text-sm font-bold border transition-all duration-200 ${
                              labSpec === val
                                ? 'bg-blue-800 border-blue-800 text-white shadow-md'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Packaging Section */}
                    <div className="space-y-2 text-left">
                      <label className="block text-xs font-black tracking-widest text-slate-400 uppercase">
                        {configTrans[lang]?.customizePkg || configTrans.en.customizePkg}
                      </label>
                      <div className="flex flex-wrap gap-2">
                         {[
                          ['carton', configTrans[lang]?.pkgCarton || configTrans.en.pkgCarton],
                          ['bulk', configTrans[lang]?.pkgBulk || configTrans.en.pkgBulk]
                        ].map(([val, label]) => (
                          <button
                            key={val}
                            onClick={() => setLabPkg(val)}
                            className={`px-4 py-2.5 rounded-xl text-sm font-bold border transition-all duration-200 ${
                              labPkg === val
                                ? 'bg-blue-800 border-blue-800 text-white shadow-md'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Net Weight Section */}
                    <div className="space-y-2 text-left">
                      <label className="block text-xs font-black tracking-widest text-slate-400 uppercase">
                        {configTrans[lang]?.customizeWeight || configTrans.en.customizeWeight}
                      </label>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-4 py-2.5 rounded-xl text-sm font-bold border border-blue-200 bg-blue-50 text-blue-900">
                          {PRODUCT_WEIGHTS[selectedLabProduct.model] || WEIGHT_TBD[lang] || WEIGHT_TBD.en}
                        </span>
                      </div>
                    </div>

                    {/* Carton Packing Section */}
                    <div className="space-y-2 text-left">
                      <label className="block text-xs font-black tracking-widest text-slate-400 uppercase">
                        {configTrans[lang]?.customizeCarton || configTrans.en.customizeCarton}
                      </label>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-4 py-2.5 rounded-xl text-sm font-bold border border-blue-200 bg-blue-50 text-blue-900">
                          {configTrans[lang]?.cartonSpec || configTrans.en.cartonSpec}
                        </span>
                      </div>
                    </div>

                    {/* B2B Procurement Volume & Price Calculator */}
                    <div className="bg-blue-50/30 border border-blue-100 p-5 rounded-2xl space-y-4 text-left shadow-sm">
                      <div className="flex justify-between items-center">
                        <label className="block text-xs font-black tracking-widest text-blue-800 uppercase flex items-center gap-1">
                          <Sliders size={12} />
                          <span>{configTrans[lang]?.customizeVolume || configTrans.en.customizeVolume}</span>
                        </label>
                        <span className="text-sm font-black text-blue-900 bg-blue-100 border border-blue-200 px-2.5 py-1 rounded-xl">
                          {procureVolume.toLocaleString()} Pcs
                        </span>
                      </div>
                      <div className="space-y-1">
                        <input
                          type="range"
                          min="1000"
                          max="50000"
                          step="1000"
                          value={procureVolume}
                          onChange={(e) => setProcureVolume(parseInt(e.target.value))}
                          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-800"
                        />
                        <div className="flex justify-between text-[10px] font-bold text-slate-400">
                          <span>1,000 Pcs</span>
                          <span>10,000 Pcs</span>
                          <span>25,000 Pcs</span>
                          <span>50,000+ Pcs</span>
                        </div>
                      </div>

                      {/* Interactive computed budget stats */}
                      {(() => {
                        const prices = calculateLivePrice();
                        return (
                          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-blue-100/50 text-xs">
                            <div className="space-y-1">
                              <span className="text-slate-400 font-semibold">{lang === 'zh' ? '阶梯单价 (Unit Price)' : 'Est. Unit Price'}</span>
                              <div className="flex items-baseline gap-1">
                                <span className="text-base font-black text-slate-800">${prices.unitPrice}</span>
                                {parseFloat(prices.discountPercent) > 0 && (
                                  <span className="text-[10px] font-black text-green-700 bg-green-50 border border-green-100 px-1.5 py-0.5 rounded">
                                    -{prices.discountPercent}%
                                  </span>
                                )}
                              </div>
                            </div>
                            <div className="space-y-1">
                              <span className="text-slate-400 font-semibold">{lang === 'zh' ? '预估总预算 (Total Budget)' : 'Total Budget'}</span>
                              <div>
                                <span className="text-base font-black text-blue-900">${prices.totalCost}</span>
                                <span className="text-[9px] font-bold text-slate-400 block mt-0.5">
                                  {procureVolume >= 5000 ? (lang === 'zh' ? '✓ 已享大额批发折扣' : '✓ Bulk discount active') : (lang === 'zh' ? '大宗基础价' : 'Standard B2B price')}
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })()}
                    <p className="text-[10px] leading-4 text-slate-400 border-t border-blue-100/50 pt-2">
                        Indicative price only. Final quotation confirmed by RFQ.
                      </p>
                    </div>

                  </div>

                  {/* B2B Live Technical Specifications Validation Card */}
                  <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-3 text-left text-sm font-semibold">
                    <div className="flex justify-between items-center pb-2.5 border-b border-slate-200/60">
                      <span className="text-slate-400">{configTrans[lang]?.moq || configTrans.en.moq}</span>
                      <span className="text-blue-900 font-extrabold text-base">
                        {labMaterial === 'brass'
                          ? `2,000 Pcs (${(MOQ_NOTE[lang] || MOQ_NOTE.en)[0]})`
                          : `2,000 Pcs (${(MOQ_NOTE[lang] || MOQ_NOTE.en)[1]})`}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pb-2.5 border-b border-slate-200/60">
                      <span className="text-slate-400">{configTrans[lang]?.leadTime || configTrans.en.leadTime}</span>
                      <span className="text-slate-800 font-extrabold flex items-center gap-1.5">
                        <Zap size={14} className="text-yellow-600 fill-yellow-600" />
                        <span>{lang === 'zh' ? '24 小时内交付 3D 设计图纸' : '24h CAD Drawing Delivery'}</span>
                      </span>
                    </div>
                    <div className="flex justify-between items-center pb-2.5 border-b border-slate-200/60">
                      <span className="text-slate-400">{configTrans[lang]?.capacity || configTrans.en.capacity}</span>
                      <span className="text-slate-800 font-extrabold">800,000 Pcs / Month</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">{configTrans[lang]?.patentStatus || configTrans.en.patentStatus}</span>
                      <span className="text-green-700 font-extrabold flex items-center gap-1">
                        <ShieldCheck size={14} className="stroke-[2.5]" />
                        <span>
                          {selectedLabProduct.category === 'handles' || selectedLabProduct.id === 3
                            ? (lang === 'zh' ? '中国国家实用新型专利授权' : 'Patent Protected')
                            : (lang === 'zh' ? 'SGS 10万次摩擦力测试合规' : 'SGS Wear-Tested')}
                        </span>
                      </span>
                    </div>
                  </div>

                  {/* Apply specs to RFQ Dual Buttons (Send RFQ & Add to Compare) */}
                  <div className="flex gap-3">
                    <button
                      onClick={handleApplySpecsToRfq}
                      className={`flex-1 py-4.5 rounded-2xl text-base font-extrabold flex items-center justify-center gap-2 shadow-lg transition-all duration-300 transform active:scale-[0.98] ${
                        rfqApplied
                          ? 'bg-green-600 hover:bg-green-700 text-white shadow-green-900/10'
                          : 'bg-blue-800 hover:bg-blue-950 text-white shadow-blue-900/20'
                      }`}
                    >
                      {rfqApplied ? (
                        <>
                          <CheckCircle2 size={18} className="stroke-[3]" />
                          <span>{configTrans[lang]?.btnGenRfqSuccess || configTrans.en.btnGenRfqSuccess}</span>
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          <span>{configTrans[lang]?.btnGenRfq || configTrans.en.btnGenRfq}</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => handleToggleCompare(selectedLabProduct)}
                      className={`px-5 py-4.5 rounded-2xl border transition-all duration-300 transform active:scale-[0.98] flex items-center justify-center ${
                        compareList.find(item => item.id === selectedLabProduct.id)
                          ? 'bg-slate-800 border-slate-800 text-white shadow-md'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
                      }`}
                      title={lang === 'zh' ? '将该型号加入大宗比对' : 'Add model to comparison'}
                    >
                      <GitCompare size={20} className={compareList.find(item => item.id === selectedLabProduct.id) ? "text-blue-300" : "text-slate-500"} />
                    </button>
                  </div>

                </div>

              </div>

            </div>
          )}

          {/* SECTION B: STANDARD B2B CATALOG GRID */}
          {activeCatalogView === 'catalog' && (
            <div className="space-y-8 animate-fade-in" data-component="standard-catalog-grid">
              
              {/* Category Filter Sub-tabs */}
              <div className="flex flex-wrap justify-center gap-2">
                {[
                  ['all', t.catAll],
                  ['handles', t.catHandles],
                  ['sliders', t.catSliders],
                  ['sockets', t.catSockets],
                  ['hardware', t.catHardware]
                ].map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setCategoryFilter(key)}
                    className={`px-5 py-2 rounded-full text-xs font-black border transition-all duration-300 ${
                      categoryFilter === key 
                        ? 'bg-blue-800 border-blue-800 text-white shadow-md' 
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* Product Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {filteredProducts.map((p) => (
                  <article 
                    key={p.id} 
                    className="bg-white border border-slate-200 rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                    data-component="product-card"
                  >
                    <div>
                      <div className="relative aspect-[4/3] bg-slate-100 border-b border-slate-100 overflow-hidden group/img">
                        {p.images && p.images.length > 0 ? (
                          <>
                            <img loading="lazy" decoding="async" 
                              src={p.images[getCarouselIndex(p.id)]} 
                              alt={p.nameMap[lang]} 
                              className="w-full h-full object-cover transition-all duration-300 transform group-hover/img:scale-105 cursor-ew-resize"
                              onMouseMove={(e) => handle3DSpinMouseMove(e, p.id, p.images.length)}
                              onMouseLeave={() => handle3DSpinMouseLeave(p.id)}
                            />
                            
                            {/* Interactive 3D Guideline overlay */}
                            <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                              <div className="bg-slate-900/85 backdrop-blur px-3 py-1.5 rounded-lg border border-white/10 flex items-center gap-1.5 text-white text-[11px] font-bold shadow-md">
                                <span className="animate-spin text-blue-400 text-xs">🔄</span>
                                <span>{lang === 'zh' ? '左右滑动 360° 旋转' : 'Slide to Spin'}</span>
                              </div>
                            </div>
                            
                            {/* Previous Button */}
                            <button
                              onClick={() => handlePrevImage(p.id, p.images.length)}
                              className="absolute left-2 top-1/2 -translate-y-1/2 bg-slate-900/70 hover:bg-slate-900 text-white p-2 rounded-full transition-all opacity-0 group-hover:opacity-100 duration-300 z-10 shadow-md"
                              aria-label="Previous image"
                            >
                              <ChevronLeft size={18} />
                            </button>

                            {/* Next Button */}
                            <button
                              onClick={() => handleNextImage(p.id, p.images.length)}
                              className="absolute right-2 top-1/2 -translate-y-1/2 bg-slate-900/70 hover:bg-slate-900 text-white p-2 rounded-full transition-all opacity-0 group-hover:opacity-100 duration-300 z-10 shadow-md"
                              aria-label="Next image"
                            >
                              <ChevronRight size={18} />
                            </button>

                            {/* Image Counter */}
                            <div className="absolute bottom-3 right-3 bg-slate-900/85 backdrop-blur text-white px-2.5 py-1 rounded-md text-[10px] font-bold">
                              {getCarouselIndex(p.id) + 1} / {p.images.length}
                            </div>

                            {/* Thumbnail Indicators */}
                            {p.images.length > 1 && (
                              <div className="absolute bottom-3 left-3 flex gap-1 flex-wrap max-w-[140px]">
                                {p.images.map((_, idx) => (
                                  <button
                                    key={idx}
                                    onClick={() => setProductCarouselIndex(p.id, idx)}
                                    className={`w-1.5 h-1.5 rounded-full transition-all ${
                                      idx === getCarouselIndex(p.id) 
                                        ? 'bg-white w-3' 
                                        : 'bg-white/50 hover:bg-white/75'
                                    }`}
                                    aria-label={`Go to image ${idx + 1}`}
                                  />
                                ))}
                              </div>
                            )}
                          </>
                        ) : (
                          <img loading="lazy" decoding="async" 
                            src={p.img} 
                            alt={p.nameMap[lang]} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        )}
                        
                        <div className="absolute top-3 right-3 bg-slate-900/85 backdrop-blur text-white px-2.5 py-1 rounded-md text-[11px] font-black tracking-widest uppercase">
                          {p.model}
                        </div>
                      </div>

                      <div className="p-6 space-y-4 text-left">
                        <h3 className="font-extrabold text-slate-900 text-base leading-snug line-clamp-2 min-h-[44px]">
                          {p.nameMap[lang]}
                        </h3>
                        
                        {/* Tiny Specs */}
                        <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs">
                          <div className="grid grid-cols-12 gap-1">
                            <span className="col-span-4 font-bold text-slate-400">{t.specMaterial}:</span>
                            <span className="col-span-8 font-semibold text-slate-700 truncate">{p.materialMap[lang]}</span>
                          </div>
                          <div className="grid grid-cols-12 gap-1">
                            <span className="col-span-4 font-bold text-slate-400">{t.specFinish}:</span>
                            <span className="col-span-8 font-semibold text-slate-700 truncate">{p.finishMap[lang]}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 pt-0 flex gap-2">
                      <button 
                        onClick={() => {
                          setSelectedProduct(p);
                          setRfqMsg(`RFQ for model: ${p.model}. Please send us quotation and technical specsheet.`);
                        }}
                        className="flex-1 bg-slate-900 hover:bg-blue-800 text-white py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-1 transition-all"
                      >
                        <span>{t.btnDetail}</span>
                        <ChevronRight size={14} />
                      </button>
                      <button
                        onClick={() => handleToggleCompare(p)}
                        className={`px-3 py-3 rounded-xl text-sm font-bold border transition-all flex items-center justify-center gap-1 ${
                          compareList.find(item => item.id === p.id)
                            ? 'bg-blue-800 border-blue-800 text-white shadow-md'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                        title={lang === 'zh' ? '加入规格对比' : 'Add to Compare'}
                      >
                        <GitCompare size={14} className={compareList.find(item => item.id === p.id) ? "text-blue-200 animate-pulse" : "text-slate-500"} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>

            </div>
          )}

          {/* FEATURED SPOTLIGHT: XH-71 SHOWER SLIDER BRACKET (Multi-Page Spotlight) */}
          <div className="mt-14 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 rounded-3xl p-6 sm:p-10 border border-blue-800/40 shadow-2xl text-white relative overflow-hidden" data-component="featured-product-spotlight">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="space-y-8 relative z-10">
              {/* Header banner with Multi-Page Navigation */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
                <div className="space-y-1 text-left">
                  <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-300 text-xs font-bold px-3 py-1 rounded-full border border-blue-400/30">
                    <Sparkles size={13} className="text-blue-300" />
                    <span>{lang === 'zh' ? '核心配件产品大类 · 新品重点推介' : 'Core Accessories · Featured Product Spotlight'}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-snug">
                    {lang === 'zh' ? 'XH-71 经典按键升降花洒座 / 淋浴杆滑座' : 'XH-71 Push-Button Adjustable Shower Bar Slider Bracket'}
                  </h3>
                </div>
                
                {/* Two-Page Tab Navigation Buttons */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center bg-slate-950/80 p-1.5 rounded-2xl border border-white/10 shadow-inner">
                    <button
                      type="button"
                      onClick={() => setXh71Tab('overview')}
                      className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        xh71Tab === 'overview'
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <SlidersHorizontal size={14} />
                      <span>{t.xh71TabOverview}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setXh71Tab('gallery')}
                      className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        xh71Tab === 'gallery'
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <Sparkles size={14} className="text-amber-300" />
                      <span>{t.xh71TabGallery}</span>
                      <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-1.5 py-0.5 rounded-md uppercase">2P</span>
                    </button>
                  </div>

                  <span className="bg-slate-800 text-slate-300 text-xs font-bold px-3 py-2 rounded-xl border border-white/10 hidden sm:inline-block">
                    Model: XH-71
                  </span>
                  <span className="bg-blue-600 text-white text-xs font-black px-3 py-2 rounded-xl uppercase tracking-wider shadow hidden sm:inline-block">
                    {lang === 'zh' ? '双色可选' : '2 Colors Available'}
                  </span>
                </div>
              </div>

              {/* PAGE 1: Product Overview, 3-Angle Switcher, Specs & Live Video */}
              {xh71Tab === 'overview' && (
                <div className="grid lg:grid-cols-12 gap-8 items-start animate-fade-in">
                  
                  {/* Left Column: Product Photos & Color Switcher */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="relative group w-full aspect-[4/3] bg-slate-800/90 rounded-2xl p-4 border border-white/10 flex items-center justify-center overflow-hidden shadow-inner">
                      <img loading="lazy" decoding="async" 
                        src={xh71ActiveImage} 
                        alt="XH-71 Push-Button Shower Bar Slider" 
                        className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-500 filter drop-shadow-2xl"
                      />
                      <div className="absolute top-3 left-3 bg-blue-600/90 backdrop-blur text-white text-[10px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider shadow-md">
                        {xh71ActiveImage.includes('71-2') ? (lang === 'zh' ? '枪灰色 / 哑黑' : 'Gunmetal Grey') : (lang === 'zh' ? '镜面高光电镀铬' : 'Mirror Chrome')}
                      </div>

                      {/* Click to open Lightbox */}
                      <button
                        type="button"
                        onClick={() => setSelectedGalleryImg(xh71ActiveImage)}
                        className="absolute bottom-3 right-3 bg-slate-900/80 hover:bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg border border-white/20 shadow opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 cursor-pointer"
                      >
                        <Maximize2 size={12} />
                        <span>{lang === 'zh' ? '查看高清大图' : 'Zoom'}</span>
                      </button>
                    </div>

                    {/* Color / Variant Selector Thumbnails */}
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        onClick={() => setXh71ActiveImage('/assets/products/xh-product-71.webp')}
                        className={`flex items-center gap-2 p-2 rounded-xl border transition-all text-left cursor-pointer ${
                          xh71ActiveImage === '/assets/products/xh-product-71.webp'
                            ? 'bg-blue-600/30 border-blue-400 text-white shadow-md'
                            : 'bg-slate-800/60 border-white/10 text-slate-400 hover:text-white hover:bg-slate-800'
                        }`}
                      >
                        <div className="w-7 h-7 rounded-lg bg-slate-700 overflow-hidden flex-shrink-0 border border-white/20">
                          <img loading="lazy" decoding="async" src="/assets/products/xh-product-71.webp" alt="Chrome 1" className="w-full h-full object-cover" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[11px] font-bold leading-tight truncate">{lang === 'zh' ? '镜面铬 1' : 'Chrome 1'}</div>
                          <div className="text-[9px] opacity-75 truncate">{lang === 'zh' ? '加厚电镀' : 'Plated'}</div>
                        </div>
                      </button>

                      <button
                        onClick={() => setXh71ActiveImage('/assets/products/xh-product-71-3.webp')}
                        className={`flex items-center gap-2 p-2 rounded-xl border transition-all text-left cursor-pointer ${
                          xh71ActiveImage === '/assets/products/xh-product-71-3.webp'
                            ? 'bg-blue-600/30 border-blue-400 text-white shadow-md'
                            : 'bg-slate-800/60 border-white/10 text-slate-400 hover:text-white hover:bg-slate-800'
                        }`}
                      >
                        <div className="w-7 h-7 rounded-lg bg-slate-700 overflow-hidden flex-shrink-0 border border-white/20">
                          <img loading="lazy" decoding="async" src="/assets/products/xh-product-71-3.webp" alt="Chrome 2" className="w-full h-full object-cover" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[11px] font-bold leading-tight truncate">{lang === 'zh' ? '镜面铬 2' : 'Chrome 2'}</div>
                          <div className="text-[9px] opacity-75 truncate">{lang === 'zh' ? '新款实拍' : 'Studio'}</div>
                        </div>
                      </button>

                      <button
                        onClick={() => setXh71ActiveImage('/assets/products/xh-product-71-2.webp')}
                        className={`flex items-center gap-2 p-2 rounded-xl border transition-all text-left cursor-pointer ${
                          xh71ActiveImage === '/assets/products/xh-product-71-2.webp'
                            ? 'bg-blue-600/30 border-blue-400 text-white shadow-md'
                            : 'bg-slate-800/60 border-white/10 text-slate-400 hover:text-white hover:bg-slate-800'
                        }`}
                      >
                        <div className="w-7 h-7 rounded-lg bg-slate-700 overflow-hidden flex-shrink-0 border border-white/20">
                          <img loading="lazy" decoding="async" src="/assets/products/xh-product-71-2.webp" alt="Gunmetal Grey" className="w-full h-full object-cover" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[11px] font-bold leading-tight truncate">{lang === 'zh' ? '枪灰色' : 'Gunmetal'}</div>
                          <div className="text-[9px] opacity-75 truncate">{lang === 'zh' ? '哑光防指纹' : 'Matte'}</div>
                        </div>
                      </button>
                    </div>

                    {/* Switch Page Banner Hint */}
                    <button
                      type="button"
                      onClick={() => setXh71Tab('gallery')}
                      className="w-full bg-slate-800/90 hover:bg-blue-900/50 text-blue-300 hover:text-white p-3 rounded-2xl border border-blue-500/30 flex items-center justify-between text-xs font-bold transition-all cursor-pointer group shadow"
                    >
                      <span className="flex items-center gap-2">
                        <Sparkles size={14} className="text-amber-300" />
                        <span>{t.xh71SwitchToGallery}</span>
                      </span>
                      <ChevronRight size={15} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                  {/* Right Column: Specs, Video Player & CTAs */}
                  <div className="lg:col-span-7 space-y-6 text-left">
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {lang === 'zh' 
                        ? '专为 19-25mm 国际标准升降淋浴杆量身研发。顶部配备一键式机械阻尼按压升降机构，单手轻松滑动调节高度；内置高阻尼耐老化防滑硅胶衬垫，紧密贴合防滑防刮；插座支持 360° 旋转调节喷淋角度，全件提供 9 级加厚镜面电镀铬与哑光枪灰双色工艺，耐酸耐磨，专供国际大宗卫浴 OEM/ODM 采购。'
                        : 'Engineered for standard 19-25mm shower riser rails. Features one-touch push-button smooth height adjustment, high-grip anti-slip internal padding to prevent slipping under heavy hand showers, 360° swivel cradle, and durable Class-9 electroplated chrome & matte gunmetal grey finishes.'}
                    </p>

                    {/* Feature Badges */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                      <div className="bg-white/5 border border-white/10 p-3 rounded-xl">
                        <div className="text-blue-400 font-bold">{lang === 'zh' ? '一键按压' : 'One-Touch'}</div>
                        <div className="text-slate-300 text-[11px] mt-0.5">{lang === 'zh' ? '单手顺滑升降' : 'Smooth Sliding'}</div>
                      </div>
                      <div className="bg-white/5 border border-white/10 p-3 rounded-xl">
                        <div className="text-blue-400 font-bold">{lang === 'zh' ? '360° 旋转' : '360° Swivel'}</div>
                        <div className="text-slate-300 text-[11px] mt-0.5">{lang === 'zh' ? '多角度自由调节' : 'Multi-Angle'}</div>
                      </div>
                      <div className="bg-white/5 border border-white/10 p-3 rounded-xl">
                        <div className="text-blue-400 font-bold">{lang === 'zh' ? '19-25mm 通用' : '19-25mm'}</div>
                        <div className="text-slate-300 text-[11px] mt-0.5">{lang === 'zh' ? '适配主流淋浴管' : 'Universal Fit'}</div>
                      </div>
                      <div className="bg-white/5 border border-white/10 p-3 rounded-xl">
                        <div className="text-blue-400 font-bold">{lang === 'zh' ? '9级加厚电镀' : 'Class-9 Chrome'}</div>
                        <div className="text-slate-300 text-[11px] mt-0.5">{lang === 'zh' ? '耐酸抗盐雾腐蚀' : 'Anti-Corrosion'}</div>
                      </div>
                    </div>

                    {/* Product Introduction Video Player */}
                    <div className="bg-slate-800/80 rounded-2xl p-4 border border-white/10 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-300">
                          <Play size={14} className="text-blue-400 fill-blue-400" />
                          <span>{lang === 'zh' ? '产品介绍视频 · 演示与功能实拍' : 'Product Introduction Video · Live Demonstration'}</span>
                        </div>
                        <span className="text-[11px] font-semibold text-slate-400">1080P HD / Factory Footage</span>
                      </div>

                      <div className="relative rounded-xl overflow-hidden bg-black/60 aspect-video border border-white/10 shadow-lg">
                        <video 
                          controls 
                          playsInline 
                          preload="none"
                          poster="/assets/products/xh-product-71.webp"
                          className="w-full h-full object-cover"
                        >
                          <source src="/assets/videos/xh-71-intro.mp4" type="video/mp4" />
                          Your browser does not support the video tag.
                        </video>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <button
                        onClick={() => {
                          const p71 = products.find(item => item.model === 'XH-71') || products[1];
                          setSelectedProduct(p71);
                          setRfqMsg(`RFQ for model: XH-71 Push-Button Shower Slider Bracket. Please provide wholesale volume quotation and technical drawing.`);
                        }}
                        className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg hover:shadow-blue-500/25 transition-all cursor-pointer"
                      >
                        <span>{lang === 'zh' ? '获取 XH-71 规格与阶梯报价' : 'View XH-71 Specs & Volume Pricing'}</span>
                        <ChevronRight size={16} />
                      </button>
                      <a
                        href="https://wa.me/8618965758892?text=Hello%2C%20I%20am%20interested%20in%20XH-71%20Push-Button%20Shower%20Slider%20Bracket."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg transition-all"
                      >
                        <span>WhatsApp Direct Chat</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* PAGE 2: 《XH-71展示效果图》 Showcase Gallery */}
              {xh71Tab === 'gallery' && (
                <div className="space-y-6 animate-fade-in text-left">
                  {/* Main Grid: Left Large Preview & Right 4 Real Bathroom Scene Render Cards */}
                  <div className="grid lg:grid-cols-12 gap-8 items-start">
                    
                    {/* Left Column: Interactive Main HD Preview with Zoom */}
                    <div className="lg:col-span-6 space-y-4">
                      <div className="relative group w-full aspect-[4/3] bg-slate-950/90 rounded-2xl p-4 border border-blue-500/30 flex items-center justify-center overflow-hidden shadow-2xl">
                        <img loading="lazy" decoding="async"
                          src={xh71EffectImg}
                          alt="XH-71 High-Resolution Effect Render"
                          className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-500 filter drop-shadow-2xl"
                        />
                        {/* Current selected label badge */}
                        <div className="absolute top-3 left-3 bg-blue-600/90 backdrop-blur text-white text-[11px] font-black px-3 py-1.5 rounded-lg uppercase tracking-wider shadow-md border border-white/10 flex items-center gap-1.5">
                          <Sparkles size={12} className="text-amber-300" />
                          <span>
                            {xh71EffectImg.includes('scene-warm') ? (lang === 'zh' ? '暖色意式轻奢实装效果' : 'Warm Marble Luxury Scene') :
                             xh71EffectImg.includes('scene-dark') ? (lang === 'zh' ? '深色现代岩板实装效果' : 'Dark Slate Modern Scene') :
                             xh71EffectImg.includes('scene-white') ? (lang === 'zh' ? '雅白大理石明朗实装效果' : 'Pure White Marble Scene') :
                             (lang === 'zh' ? '哑光枪灰多功能实装效果' : 'Matte Gunmetal Detail Scene')}
                          </span>
                        </div>

                        {/* Fullscreen Lightbox Button */}
                        <button
                          type="button"
                          onClick={() => setSelectedGalleryImg(xh71EffectImg)}
                          className="absolute bottom-3 right-3 bg-slate-900/90 hover:bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg border border-white/20 shadow-lg flex items-center gap-1.5 transition-all cursor-pointer"
                        >
                          <Maximize2 size={13} />
                          <span>{lang === 'zh' ? '点击查看 4K 高清大图' : 'View Full-Res Lightbox'}</span>
                        </button>
                      </div>

                      {/* Technical Advantage Tag Bar */}
                      <div className="bg-slate-800/40 border border-white/10 p-3 rounded-xl flex items-center justify-between text-xs text-slate-300">
                        <span className="flex items-center gap-1.5">
                          <CheckCircle2 size={14} className="text-emerald-400" />
                          <span>{lang === 'zh' ? '标准 19-25mm 淋浴杆通用装配' : 'Universal Fit 19-25mm Shower Riser Rails'}</span>
                        </span>
                        <span className="text-blue-400 font-bold">{lang === 'zh' ? '支持大宗外贸定制开模' : 'OEM/ODM Tooling Ready'}</span>
                      </div>
                    </div>

                    {/* Right Column: 4 Real Bathroom Scene Render Cards */}
                    <div className="lg:col-span-6 space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        
                        {/* Card 1: 暖色意式轻奢实装 */}
                        <button
                          type="button"
                          onClick={() => setXh71EffectImg('/assets/products/xh-71-scene-warm.webp')}
                          className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between cursor-pointer ${
                            xh71EffectImg === '/assets/products/xh-71-scene-warm.webp'
                              ? 'bg-blue-600/30 border-blue-400 text-white shadow-lg ring-1 ring-blue-400'
                              : 'bg-slate-800/60 border-white/10 text-slate-300 hover:bg-slate-800 hover:text-white'
                          }`}
                        >
                          <div className="w-full aspect-[4/3] rounded-xl bg-slate-900/80 overflow-hidden mb-2 p-0.5 border border-white/10 flex items-center justify-center">
                            <img loading="lazy" decoding="async" src="/assets/products/xh-71-scene-warm.webp" alt="Warm Scene" className="w-full h-full object-cover rounded-lg" />
                          </div>
                          <div>
                            <div className="text-xs font-black text-white">
                              <span className="truncate">{t.xh71CardWarmTitle}</span>
                            </div>
                            <p className="text-[11px] text-slate-400 line-clamp-2 mt-1">{t.xh71CardWarmDesc}</p>
                          </div>
                        </button>

                        {/* Card 2: 深色现代岩板实装 */}
                        <button
                          type="button"
                          onClick={() => setXh71EffectImg('/assets/products/xh-71-scene-dark.webp')}
                          className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between cursor-pointer ${
                            xh71EffectImg === '/assets/products/xh-71-scene-dark.webp'
                              ? 'bg-blue-600/30 border-blue-400 text-white shadow-lg ring-1 ring-blue-400'
                              : 'bg-slate-800/60 border-white/10 text-slate-300 hover:bg-slate-800 hover:text-white'
                          }`}
                        >
                          <div className="w-full aspect-[4/3] rounded-xl bg-slate-900/80 overflow-hidden mb-2 p-0.5 border border-white/10 flex items-center justify-center">
                            <img loading="lazy" decoding="async" src="/assets/products/xh-71-scene-dark.webp" alt="Dark Slate Scene" className="w-full h-full object-cover rounded-lg" />
                          </div>
                          <div>
                            <div className="text-xs font-black text-white">
                              <span className="truncate">{t.xh71CardDarkTitle}</span>
                            </div>
                            <p className="text-[11px] text-slate-400 line-clamp-2 mt-1">{t.xh71CardDarkDesc}</p>
                          </div>
                        </button>

                        {/* Card 3: 雅白大理石实装 */}
                        <button
                          type="button"
                          onClick={() => setXh71EffectImg('/assets/products/xh-71-scene-white.webp')}
                          className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between cursor-pointer ${
                            xh71EffectImg === '/assets/products/xh-71-scene-white.webp'
                              ? 'bg-blue-600/30 border-blue-400 text-white shadow-lg ring-1 ring-blue-400'
                              : 'bg-slate-800/60 border-white/10 text-slate-300 hover:bg-slate-800 hover:text-white'
                          }`}
                        >
                          <div className="w-full aspect-[4/3] rounded-xl bg-slate-900/80 overflow-hidden mb-2 p-0.5 border border-white/10 flex items-center justify-center">
                            <img loading="lazy" decoding="async" src="/assets/products/xh-71-scene-white.webp" alt="White Marble Scene" className="w-full h-full object-cover rounded-lg" />
                          </div>
                          <div>
                            <div className="text-xs font-black text-white">
                              <span className="truncate">{t.xh71CardWhiteTitle}</span>
                            </div>
                            <p className="text-[11px] text-slate-400 line-clamp-2 mt-1">{t.xh71CardWhiteDesc}</p>
                          </div>
                        </button>

                        {/* Card 4: 哑光枪灰实装 */}
                        <button
                          type="button"
                          onClick={() => setXh71EffectImg('/assets/products/xh-71-scene-gunmetal.webp')}
                          className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between cursor-pointer ${
                            xh71EffectImg === '/assets/products/xh-71-scene-gunmetal.webp'
                              ? 'bg-blue-600/30 border-blue-400 text-white shadow-lg ring-1 ring-blue-400'
                              : 'bg-slate-800/60 border-white/10 text-slate-300 hover:bg-slate-800 hover:text-white'
                          }`}
                        >
                          <div className="w-full aspect-[4/3] rounded-xl bg-slate-900/80 overflow-hidden mb-2 p-0.5 border border-white/10 flex items-center justify-center">
                            <img loading="lazy" decoding="async" src="/assets/products/xh-71-scene-gunmetal.webp" alt="Gunmetal Detail Scene" className="w-full h-full object-cover rounded-lg" />
                          </div>
                          <div>
                            <div className="text-xs font-black text-white">
                              <span className="truncate">{t.xh71CardGunmetalSceneTitle}</span>
                            </div>
                            <p className="text-[11px] text-slate-400 line-clamp-2 mt-1">{t.xh71CardGunmetalSceneDesc}</p>
                          </div>
                        </button>

                      </div>

                      {/* Bottom Action CTAs */}
                      <div className="flex flex-wrap items-center gap-4 pt-2">
                        <button
                          type="button"
                          onClick={() => setXh71Tab('overview')}
                          className="bg-slate-700 hover:bg-slate-600 text-white px-5 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg transition-all cursor-pointer"
                        >
                          <ArrowLeft size={16} />
                          <span>{t.xh71SwitchToOverview}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            const p71 = products.find(item => item.model === 'XH-71') || products[1];
                            setSelectedProduct(p71);
                            setRfqMsg(`RFQ for model: XH-71 Push-Button Shower Slider Bracket with 3D Effect Renderings. Please provide wholesale volume quotation and technical drawing.`);
                          }}
                          className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg hover:shadow-blue-500/25 transition-all cursor-pointer"
                        >
                          <span>{lang === 'zh' ? '获取 XH-71 效果图源文件及大宗报价' : 'Request XH-71 HD Renders & Volume Pricing'}</span>
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Interactive Absolute Success Toast for Configurator */}
          {rfqApplied && (
            <div className="fixed bottom-6 right-6 z-50 bg-green-600 border border-green-500 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-slide-in hover:translate-y-[-2px] transition-transform">
              <CheckCircle2 size={22} className="stroke-[2.5] text-green-100" />
              <div className="text-left">
                <span className="block font-black text-sm">B2B Specifications Loaded</span>
                <span className="block text-xs font-semibold text-green-100 mt-0.5">{toastMessage}</span>
              </div>
            </div>
          )}

        </div>
      </section>
      {/* NATIONAL PATENTS SECTION (High-Fidelity PDF integration) */}
      <section id="patents" className="py-20 bg-white border-t border-slate-200" data-component="patent-showcase">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-400/30 px-3.5 py-1.5 rounded-full text-xs font-black tracking-wide text-yellow-800 uppercase">
              <Award size={14} />
              <span>SIPO China Authorized Patents</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t.patentTitle}
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed">
              {t.patentLede}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Patent 1 */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 flex flex-col justify-between hover:shadow-xl transition-all duration-300">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white p-2">
                  <img loading="lazy" decoding="async" src="/assets/certs/cert-utility-patent.webp" alt="Utility Model Patent Certificate" className="w-full h-72 object-cover object-top rounded-xl" />
                </div>
                <div className="text-left space-y-2">
                  <span className="text-[10px] font-black tracking-widest text-blue-700 uppercase bg-blue-50 border border-blue-100 px-2 py-0.5 rounded">Patent ZL2016</span>
                  <h3 className="font-extrabold text-slate-900 text-base leading-snug">{t.pat1Name}</h3>
                  <p className="text-xs font-bold text-slate-500">{t.pat1Num}</p>
                </div>
              </div>
              <div className="text-left pt-4 border-t border-slate-100 text-[11px] font-semibold text-slate-400">
                {t.pat1Auth}
              </div>
            </div>

            {/* Patent 2 */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 flex flex-col justify-between hover:shadow-xl transition-all duration-300">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white p-2">
                  <img loading="lazy" decoding="async" src="/assets/certs/cert-02.webp" alt="Utility Model Patent Certificate 2" className="w-full h-72 object-cover object-top rounded-xl" />
                </div>
                <div className="text-left space-y-2">
                  <span className="text-[10px] font-black tracking-widest text-blue-700 uppercase bg-blue-50 border border-blue-100 px-2 py-0.5 rounded">Patent ZL2016</span>
                  <h3 className="font-extrabold text-slate-900 text-base leading-snug">{t.pat2Name}</h3>
                  <p className="text-xs font-bold text-slate-500">{t.pat2Num}</p>
                </div>
              </div>
              <div className="text-left pt-4 border-t border-slate-100 text-[11px] font-semibold text-slate-400">
                {t.pat2Auth}
              </div>
            </div>

            {/* Patent 3 */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 flex flex-col justify-between hover:shadow-xl transition-all duration-300">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white p-2">
                  <img loading="lazy" decoding="async" src="/assets/certs/cert-shower-slider.webp" alt="Shower Bar Slider Utility Model Patent Certificate" className="w-full h-72 object-cover object-top rounded-xl" />
                </div>
                <div className="text-left space-y-2">
                  <span className="text-[10px] font-black tracking-widest text-blue-700 uppercase bg-blue-50 border border-blue-100 px-2 py-0.5 rounded">Patent ZL2025</span>
                  <h3 className="font-extrabold text-slate-900 text-base leading-snug">{t.pat3Name}</h3>
                  <p className="text-xs font-bold text-slate-500">{t.pat3Num}</p>
                </div>
              </div>
              <div className="text-left pt-4 border-t border-slate-100 text-[11px] font-semibold text-slate-400">
                {t.pat3Auth}
              </div>
            </div>
          </div>

        </div>
      </section>
      {/* FACTORY AND QC SECTION (with embedded custom MP4 players) */}
      <section id="factory" className="py-20 bg-slate-50 border-t border-slate-200" data-component="factory-showroom">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t.factoryTitle}
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed">
              {t.factoryLede}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Image grid */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200 p-3 bg-white">
              <img loading="lazy" decoding="async" 
                src="https://sc02.alicdn.com/kf/H9ea350f2db8341f5a7deba915284a698b.jpg" 
                onError={(e) => {
                  e.target.src = '/assets/images/factory-head-office-v2.webp';
                }}
                alt="Fujian Xialong Head Office Building and Factory Workshop" 
                className="w-full h-[400px] object-cover rounded-2xl shadow-sm"
              />
            </div>

            {/* Right Text */}
            <div className="space-y-6 text-left">
              <div className="space-y-4">
                <p className="text-slate-700 text-base font-medium leading-relaxed">
                  {t.factParagraph1}
                </p>
                <p className="text-slate-700 text-base font-medium leading-relaxed">
                  {t.factParagraph2}
                </p>
              </div>

              {/* Manufacturing Certs badges */}
              <div className="space-y-3 pt-4 border-t border-slate-200">
                <div className="flex items-center gap-2.5 text-sm font-bold text-slate-800">
                  <CheckCircle2 size={18} className="text-blue-600 shrink-0" />
                  <span>ISO 9001:2015 Manufacturing Quality Certified</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm font-bold text-slate-800">
                  <CheckCircle2 size={18} className="text-blue-600 shrink-0" />
                  <span>SIPO China Authorized Core Technology Backed</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm font-bold text-slate-800">
                  <CheckCircle2 size={18} className="text-blue-600 shrink-0" />
                  <span>100% Hydraulic & Pneumatic Leak Test Certified before Packing</span>
                </div>
              </div>
            </div>

          </div>

          {/* ACTIVE MULTIMEDIA VIDEO PLAYERS SECTION */}
          <div className="pt-16 border-t border-slate-200 space-y-8" data-component="video-showcase">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">{t.videoTitle}</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-8 text-left">
              {/* Video 1 Player */}
              <div className="bg-white border border-slate-200 p-5 rounded-3xl space-y-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-video">
                  <video 
                    controls 
                    className="w-full h-full object-contain"
                    preload="none"
                  >
                    <source src="/assets/videos/633776121.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
                <div className="space-y-1.5 px-1">
                  <h4 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                    <Play size={16} className="text-blue-700 fill-blue-700/10 shrink-0" />
                    <span>{t.video1Name}</span>
                  </h4>
                  <p className="text-slate-500 text-sm font-semibold leading-relaxed">
                    {t.video1Desc}
                  </p>
                </div>
              </div>

              {/* Video 2 Player */}
              <div className="bg-white border border-slate-200 p-5 rounded-3xl space-y-4 shadow-sm hover:shadow-md transition-shadow">
                {/* Sub-video Tab Switcher for Option 2 */}
                <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl">
                  <button
                    type="button"
                    onClick={() => setVideo2Tab(0)}
                    className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                      video2Tab === 0
                        ? "bg-white text-blue-700 shadow-sm font-extrabold"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-blue-600 inline-block"></span>
                    <span>{t.video2Part1}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setVideo2Tab(1)}
                    className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                      video2Tab === 1
                        ? "bg-white text-blue-700 shadow-sm font-extrabold"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-amber-500 inline-block"></span>
                    <span>{t.video2Part2}</span>
                  </button>
                </div>

                <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-video">
                  {video2Tab === 0 ? (
                    <video 
                      key="v2-molding-plating"
                      controls 
                      className="w-full h-full object-contain"
                      preload="none"
                    >
                      <source src="/assets/videos/713225503.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  ) : (
                    <video 
                      key="v2-assembly-testing"
                      controls 
                      className="w-full h-full object-contain"
                      preload="none"
                    >
                      <source src="/assets/videos/xh-assembly-testing.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  )}
                </div>
                <div className="space-y-1.5 px-1">
                  <h4 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
                    <Play size={16} className="text-blue-700 fill-blue-700/10 shrink-0" />
                    <span>{video2Tab === 0 ? t.video2Part1 : t.video2Part2}</span>
                  </h4>
                  <p className="text-slate-500 text-sm font-semibold leading-relaxed">
                    {video2Tab === 0 ? t.video2Part1Desc : t.video2Part2Desc}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
      {/* FAQ SECTION */}
      <section
        id="faq"
        className="py-20 bg-white border-t border-slate-200"
        data-component="faq-section"
        style={{
          backgroundColor: "rgb(249, 245, 220)"
        }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t.faqTitle}
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed">
              {t.faqLede}
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-200 p-6 sm:p-8 rounded-2xl text-left space-y-3">
                <h3 className="font-extrabold text-slate-900 text-base sm:text-lg flex items-start gap-2.5">
                  <span className="text-blue-700 select-none">Q:</span>
                  <span>{faq.qMap[lang]}</span>
                </h3>
                <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed pl-6">
                  {faq.aMap[lang]}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>
      {/* CONTACT / RFQ SECTION - anchored target for every "Request a Quote" CTA */}
      <section
        id="contact"
        className="py-20 bg-slate-50 border-t border-slate-200"
        data-component="contact-section">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-10">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {t.contactTitle}
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed">{t.contactLede}</p>
          </div>
          <RfqBlock intent="home" lang={lang} message={rfqMsg} onMessageChange={setRfqMsg} />
        </div>
      </section>
      {/* FOOTER */}
      <footer className="bg-slate-900 text-white py-12 border-t border-slate-800" data-component="footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="grid md:grid-cols-12 gap-8 items-center pb-8 border-b border-slate-800">
            
            {/* Left side */}
            <div className="md:col-span-8 space-y-3 text-left">
              <h3 className="text-xl font-extrabold tracking-tight">FUJIAN XIALONG SANITARY WARE CO., LTD.</h3>
              <p className="text-slate-400 text-sm font-semibold max-w-2xl">
                {t.footerAddress}
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-sm font-bold text-blue-300">
                <a
                  href={`${lang === 'en' ? '' : `/${lang}`}/products/abs-faucet-handles/`}
                  className="hover:text-white hover:underline"
                >
                  {(INNER_LINKS[lang] || INNER_LINKS.en).product}
                </a>
                <a
                  href={`${lang === 'en' ? '' : `/${lang}`}/blog/abs-vs-brass-faucet-handles/`}
                  className="hover:text-white hover:underline"
                >
                  {(INNER_LINKS[lang] || INNER_LINKS.en).blog}
                </a>
              </div>
            </div>

            {/* Right side contact methods */}
            <div className="md:col-span-4 space-y-2.5 text-left md:text-right">
              <div className="flex items-center md:justify-end gap-2 text-sm text-slate-300 font-bold">
                <Mail size={16} className="text-blue-400 shrink-0" />
                <a href="mailto:xiahuahyr@gmail.com" className="hover:text-blue-400 transition-colors">xiahuahyr@gmail.com</a>
              </div>
              <div className="flex items-center md:justify-end gap-2 text-sm text-slate-300 font-bold">
                <Phone size={16} className="text-green-400 shrink-0" />
                <span>+86 18965758892 (WhatsApp / Mobile)</span>
              </div>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-semibold text-slate-500">
            <span>{t.footerCopyright}</span>
            <div className="flex gap-4">
              <a href="#" className="hover:underline hover:text-slate-400">Privacy Policy</a>
              <a href="#" className="hover:underline hover:text-slate-400">Terms of Service</a>
            </div>
          </div>

        </div>
      </footer>
      {/* PRODUCT SPECIFICATION MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col justify-between max-h-[90vh]">
            
            {/* Header bar */}
            <div className="bg-slate-50 px-6 py-4.5 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-blue-100 text-blue-800 p-1.5 rounded-lg">
                  <ShieldCheck size={18} />
                </div>
                <span className="font-extrabold text-slate-900 text-sm uppercase tracking-wider">{t.specSheet}</span>
              </div>
              <button 
                onClick={() => setSelectedProduct(null)}
                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-left">
              
              <div className="grid sm:grid-cols-2 gap-8 items-start">
                <div className="bg-slate-50 rounded-2xl p-2 border border-slate-200">
                  <img loading="lazy" decoding="async" 
                    src={selectedProduct.img} 
                    alt={selectedProduct.nameMap[lang]} 
                    className="w-full h-56 object-cover rounded-xl"
                  />
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-extrabold text-slate-900 leading-tight">
                    {selectedProduct.nameMap[lang]}
                  </h3>
                  
                  {/* Detailed Spec list */}
                  <div className="divide-y divide-slate-100 text-sm">
                    <div className="py-2.5 grid grid-cols-3 gap-2">
                      <span className="font-bold text-slate-400">{t.specModel}:</span>
                      <span className="col-span-2 font-bold text-slate-800">{selectedProduct.model}</span>
                    </div>
                    <div className="py-2.5 grid grid-cols-3 gap-2">
                      <span className="font-bold text-slate-400">{t.specMaterial}:</span>
                      <span className="col-span-2 font-semibold text-slate-700">{selectedProduct.materialMap[lang]}</span>
                    </div>
                    <div className="py-2.5 grid grid-cols-3 gap-2">
                      <span className="font-bold text-slate-400">{t.specFinish}:</span>
                      <span className="col-span-2 font-semibold text-slate-700">{selectedProduct.finishMap[lang]}</span>
                    </div>
                    <div className="py-2.5 grid grid-cols-3 gap-2">
                      <span className="font-bold text-slate-400">{t.specCert}:</span>
                      <span className="col-span-2 font-semibold text-slate-700">{selectedProduct.certMap[lang]}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Extended Description */}
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Product Description</h4>
                <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed bg-blue-50/50 p-4 border border-blue-100/50 rounded-xl">
                  {selectedProduct.descMap[lang]}
                </p>
              </div>

            </div>

            {/* Footer with RFQ Trigger */}
            <div className="bg-slate-50 px-6 py-5 border-t border-slate-200 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
              <div>
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">{t.modalRFQTitle}</span>
                <span className="font-extrabold text-blue-900 text-base">{selectedProduct.model}</span>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => handleModalRfqSubmit(selectedProduct.model)}
                  className="bg-blue-800 hover:bg-blue-900 text-white px-5 py-3 rounded-xl text-sm font-extrabold flex items-center justify-center gap-1.5 shadow-md"
                >
                  <Send size={15} />
                  <span>{t.modalBtnSubmit}</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
      {/* FULLSCREEN LIGHTBOX FOR REAL PRODUCTS GALLERY */}
      {selectedGalleryImg && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-[85vh] overflow-hidden flex items-center justify-center rounded-2xl border border-slate-800 shadow-2xl">
            <img loading="lazy" decoding="async" 
              src={selectedGalleryImg} 
              alt="High resolution zoom of custom mold item" 
              className="max-w-full max-h-[80vh] object-contain rounded-xl"
            />
            {/* Close button */}
            <button 
              onClick={() => setSelectedGalleryImg(null)}
              className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur text-white p-2.5 rounded-full hover:bg-slate-800 transition-colors shadow-lg"
            >
              <X size={20} />
            </button>
            <div className="absolute bottom-4 inset-x-4 text-center">
              <span className="bg-slate-950/80 backdrop-blur text-white px-4 py-2 rounded-xl text-sm font-bold border border-slate-800 shadow-lg">
                Fujian Xialong / Xiahua Precision Mold Showroom
              </span>
            </div>
          </div>
        </div>
      )}
      {/* FIXED BOTTOM COMPARISON CONTROL BAR */}
      {compareList.length > 0 && (
        <div className="fixed bottom-0 inset-x-0 z-40 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 py-4 px-6 text-white flex flex-col sm:flex-row justify-between items-center gap-4 shadow-2xl animate-slide-in">
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-xs font-black tracking-widest text-slate-400 uppercase">
              {lang === 'zh' ? '大宗技术规格对比栏' : 'SPECIFICATIONS COMPARE BAR'}
            </span>
            <div className="flex flex-wrap gap-2">
              {compareList.map(item => (
                <div key={item.id} className="relative bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-xl flex items-center gap-2">
                  <img loading="lazy" decoding="async" src={item.img} alt={item.model} className="w-5 h-5 object-cover rounded-md" />
                  <span className="text-xs font-extrabold text-white">{item.model}</span>
                  <button 
                    onClick={() => handleToggleCompare(item)}
                    className="text-slate-400 hover:text-white leading-none text-xs font-bold font-mono pl-1"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setCompareList([])}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
            >
              {lang === 'zh' ? '清空' : 'Clear All'}
            </button>
            <button
              onClick={() => setIsCompareOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-xs font-black flex items-center gap-1.5 shadow-md shadow-blue-900/30 transition-all"
            >
              <GitCompare size={14} />
              <span>{lang === 'zh' ? '开始对比规格' : 'Compare Specifications Now'}</span>
            </button>
          </div>
        </div>
      )}
      {/* MULTI-PRODUCT SPECIFICATION COMPARISON MODAL */}
      {isCompareOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col justify-between max-h-[90vh] animate-slide-in">
            
            {/* Header */}
            <div className="bg-slate-50 px-6 sm:px-8 py-5 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-blue-800 text-white p-2 rounded-xl">
                  <GitCompare size={20} />
                </div>
                <div className="text-left">
                  <h3 className="font-extrabold text-slate-900 text-lg leading-none">{lang === 'zh' ? '夏龙精密卫浴 · 大宗技术规格对比大厅' : 'B2B Technical Specifications Comparison Hall'}</h3>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1 block">Fujian Xialong / Xiahua Faucet Factory</span>
                </div>
              </div>
              <button 
                onClick={() => setIsCompareOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-2 rounded-xl hover:bg-slate-100 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Comparison Matrix Table */}
            <div className="p-6 sm:p-8 overflow-x-auto overflow-y-auto max-h-[70vh]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="py-4 px-3 text-xs font-black text-slate-400 uppercase tracking-widest min-w-[160px]">{lang === 'zh' ? '技术指标 / 维度' : 'Technical Metric'}</th>
                    {compareList.map(item => (
                      <th key={item.id} className="py-4 px-4 text-center min-w-[200px] border-l border-slate-100 bg-slate-50/30">
                        <img loading="lazy" decoding="async" src={item.img} alt={item.model} className="w-16 h-12 object-cover rounded-lg mx-auto shadow-sm border border-slate-200" />
                        <span className="block text-xs font-black text-blue-800 uppercase tracking-wider mt-2 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded w-fit mx-auto">{item.model}</span>
                        <h4 className="font-black text-slate-900 text-sm mt-1 line-clamp-1">{item.nameMap[lang]}</h4>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {/* Category */}
                  <tr>
                    <td className="py-3.5 px-3 font-bold text-slate-500">{lang === 'zh' ? '零配件大类' : 'Product Category'}</td>
                    {compareList.map(item => (
                      <td key={item.id} className="py-3.5 px-4 text-center border-l border-slate-100 font-semibold text-slate-800">
                        {item.category === 'handles' ? (lang === 'zh' ? '水龙头精密手柄' : 'ABS Faucet Handle') :
                         item.category === 'sliders' ? (lang === 'zh' ? '淋浴花洒插座' : 'Shower Head Socket') :
                         (lang === 'zh' ? '铜阀芯/五金配件' : 'Bathroom Hardware')}
                      </td>
                    ))}
                  </tr>

                  {/* Material */}
                  <tr>
                    <td className="py-3.5 px-3 font-bold text-slate-500">{lang === 'zh' ? '核心主材材质' : 'Core Material'}</td>
                    {compareList.map(item => (
                      <td key={item.id} className="py-3.5 px-4 text-center border-l border-slate-100 font-semibold text-slate-700">
                        {item.materialMap[lang]}
                      </td>
                    ))}
                  </tr>

                  {/* Finish */}
                  <tr>
                    <td className="py-3.5 px-3 font-bold text-slate-500">{lang === 'zh' ? '表面镀层工艺' : 'Plating & Finish'}</td>
                    {compareList.map(item => (
                      <td key={item.id} className="py-3.5 px-4 text-center border-l border-slate-100 text-slate-600 font-medium leading-relaxed">
                        {item.finishMap[lang]}
                      </td>
                    ))}
                  </tr>

                  {/* Weight Level */}
                  <tr>
                    <td className="py-3.5 px-3 font-bold text-slate-500">{lang === 'zh' ? '扎实质感与克重' : 'Weight Profile'}</td>
                    {compareList.map(item => {
                      const WEIGHT_G = { 'XH-ABS-101': 85, 'XH-ABS-102': 85, 'XH-ABSGQ-101': 48, 'XH-BRFC-303': 45, 'XH-71': 42 };
                      const maxWeight = WEIGHT_G[item.model] || 35;
                      return (
                        <td key={item.id} className="py-3.5 px-4 text-center border-l border-slate-100 space-y-1.5">
                          <span className="font-extrabold text-slate-800 text-xs">{maxWeight} g</span>
                          <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden mx-auto">
                            <div className="h-full rounded-full bg-blue-600" style={{ width: `${Math.round((maxWeight / 110) * 100)}%` }} />
                          </div>
                          <div className="text-[10px] font-semibold text-slate-400 leading-tight">{t.perHandle}</div>
                        </td>
                      );
                    })}
                  </tr>

                  {/* Anti-Corrosion (Salt spray performance) */}
                  <tr>
                    <td className="py-3.5 px-3 font-bold text-slate-500">{lang === 'zh' ? '耐酸雾腐蚀指数' : 'Corrosion Resistance'}</td>
                    {compareList.map(item => {
                      const isAcid = item.model === 'XH-ABS-102' || item.model === 'XH-ABS-101';
                      const rating = (isAcid ? '⭐⭐★★★ ' : '⭐⭐⭐⭐★ ') + `(${isAcid ? t.cmpCorrosionHigh : t.cmpCorrosionStd})`;
                      return (
                        <td key={item.id} className="py-3.5 px-4 text-center border-l border-slate-100 font-bold text-xs text-slate-700">
                          {rating}
                        </td>
                      );
                    })}
                  </tr>

                  {/* Durability Rating */}
                  <tr>
                    <td className="py-3.5 px-3 font-bold text-slate-500">{lang === 'zh' ? '开合摩擦耐用寿命' : 'Wear Durability'}</td>
                    {compareList.map(item => {
                      const cycle = item.category === 'sliders' ? t.cmpWearSlider : t.cmpWearHandle;
                      const color = item.category === 'sliders' ? 'text-green-700 bg-green-50 border-green-100' : 'text-blue-700 bg-blue-50 border-blue-100';
                      return (
                        <td key={item.id} className="py-3.5 px-4 text-center border-l border-slate-100">
                          <span className={`inline-block px-2.5 py-1 rounded-md text-[11px] font-black border ${color}`}>{cycle}</span>
                        </td>
                      );
                    })}
                  </tr>

                  {/* Intellectual Property */}
                  <tr>
                    <td className="py-3.5 px-3 font-bold text-slate-500">{lang === 'zh' ? '国家合规与专利保护' : 'Patent & Compliance'}</td>
                    {compareList.map(item => (
                      <td key={item.id} className="py-3.5 px-4 text-center border-l border-slate-100 text-xs font-semibold text-slate-600 leading-snug">
                        {item.certMap[lang]}
                      </td>
                    ))}
                  </tr>

                  {/* Lead Time */}
                  <tr>
                    <td className="py-3.5 px-3 font-bold text-slate-500">{lang === 'zh' ? '开模制样周期' : 'Lead Time'}</td>
                    {compareList.map(item => (
                      <td key={item.id} className="py-3.5 px-4 text-center border-l border-slate-100 font-bold text-xs text-slate-700">
                        {item.category === 'hardware' ? (lang === 'zh' ? 'CNC 快速打样 48 小时' : 'CNC Prototyping 48h') : (item.category === 'sliders' || item.category === 'sockets' ? (lang === 'zh' ? '快捷免工具安装，24 小时出图' : 'Tool-Free Quick Install, Drawing in 24h') : (lang === 'zh' ? '注塑开模 24 小时出图' : 'Injection Mold Drawing 24h'))}
                      </td>
                    ))}
                  </tr>

                  {/* Best selling points */}
                  <tr>
                    <td className="py-3.5 px-3 font-bold text-slate-500">{lang === 'zh' ? '大宗代工核心卖点' : 'B2B Core Advantage'}</td>
                    {compareList.map(item => {
                      const bullet = 
                        item.model === 'XH-ABS-101' ? (lang === 'zh' ? '首创国家实用新型专利，比重加厚30%，耐酸电镀镜面光滑' : 'National patent-grade thick wall, class-9 flawless chrome finish') :
                        item.model === 'XH-SHSL-202' ? (lang === 'zh' ? '夏龙国家专利控温结构，原生ABS加厚注塑，9级镜面电镀耐酸抗蚀' : 'Xialong patented control structure, thick-wall virgin ABS, class-9 chrome') :
                        item.model === 'XH-71' ? (lang === 'zh' ? '一键按压轻便升降，内置高阻尼防滑硅胶垫，360°旋转插座' : 'One-touch push button smooth adjustment, anti-slip silicone pads, 360° swivel holder') :
                        item.model === 'XH-BRFC-303' ? (lang === 'zh' ? '国家实用新型专利快装结构，双色极简防刮，手持花洒插拔顺畅稳固' : 'National patent quick-mount socket, dual-tone sleek finish, wobble-free grip') :
                        item.model === 'XH-ABSGQ-101' ? (lang === 'zh' ? '独立琴键式机械切换，原生抗冲高标ABS，触感清脆顺畅不卡滞' : 'Piano-key independent actuation, virgin high-impact ABS, crisp tactile response') :
                        (lang === 'zh' ? '夏龙专利流线型设计，原生高标ABS注塑，48h耐酸电镀' : 'Xialong patented ergonomic design, virgin ABS injection, 48h acid-tested chrome');
                      return (
                        <td key={item.id} className="py-4 px-4 text-left border-l border-slate-100 text-xs font-semibold text-slate-500 leading-relaxed max-w-[240px]">
                          • {bullet}
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
              <p className="mt-3 text-[11px] leading-relaxed text-slate-400">{t.weightNote}</p>
            </div>

            {/* Footer with RFQ Trigger */}
            <div className="bg-slate-50 px-6 sm:px-8 py-5 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
              <span className="text-xs font-bold text-slate-400 text-left sm:max-w-md">
                {lang === 'zh' ? '*以上数据由福建夏龙实验室依照 ISO9001:2015 生产测试体系核准，实物带有官方防伪出厂标签。' : '* All specifications verified under Xiahuafaucet ISO9001:2015 QC flow.'}
              </span>
              <button
                onClick={() => {
                  setIsCompareOpen(false);
                  // Generate complex comparing RFQ
                  const modelsStr = compareList.map(item => item.model).join(', ');
                  let comparingMsg = "";
                  if (lang === 'zh') {
                    comparingMsg = `您好，我需要采购对比的几款卫浴配件：【${modelsStr}】。\n请外贸经理尽快将这几款配件的技术规格表 (Spec Sheet) 和相应的阶梯批发价格单发送到我的邮箱，并提供样品样件（Sample Kits）以便我们在实验室进行首样验证。谢谢！`;
                  } else {
                    comparingMsg = `Hello, I am interested in comparing the following models for our bulk procurement: 【${modelsStr}】.\nPlease have an export manager email us the technical drawings, detailed tier wholesale price list, and coordinate sending a Sample Kit for our incoming quality check. Thank you!`;
                  }
                  setRfqMsg(comparingMsg);
                  setRfqCategory('Bathroom Hardware');
                  
                  setTimeout(() => {
                    const contactSec = document.getElementById('contact');
                    if (contactSec) {
                      contactSec.scrollIntoView({ behavior: 'smooth' });
                    }
                  }, 200);
                }}
                className="bg-blue-800 hover:bg-blue-900 text-white px-6 py-3.5 rounded-xl text-sm font-extrabold flex items-center justify-center gap-2 shadow-md"
              >
                <Send size={15} />
                <span>{lang === 'zh' ? '针对对比型号提交联合采购申请' : 'Inquire About Compared Models'}</span>
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

const rawPath =
  window.location.pathname.replace(/index\.html$/, '').replace(/\/+$/, '') || '/';

// Locale prefixes: /ru, /vi, /hi, /pt, /zh — /ru/ is the Russian home,
// /ru/products/... the Russian inner page. Every locale URL has its own static
// HTML entry written by scripts/postbuild.mjs with translated head metadata +
// hreflang, so search engines see one indexable URL per language.
const LOCALE_CODES = ['ru', 'vi', 'hi', 'pt', 'zh'];
const _segments = rawPath.split('/').filter(Boolean);
let routeLocale = 'en';
let routePath = rawPath;
if (_segments.length && LOCALE_CODES.includes(_segments[0].toLowerCase())) {
  routeLocale = _segments[0].toLowerCase();
  routePath = `/${_segments.slice(1).join('/')}`;
}

// Short / legacy URLs that should land on the enquiry block instead of a 404.
// The host has no redirect configuration, so dist/contact/index.html is
// generated by scripts/postbuild.mjs and the URL is rewritten here before the
// page is painted. Add more aliases to CONTACT_ALIASES (and postbuild) if needed.
const CONTACT_ALIASES = ['/contact', '/contact-us', '/inquiry', '/rfq'];
const contactAlias = CONTACT_ALIASES.includes(routePath.toLowerCase());

const ROUTES = {
  '/': <App initialLang={routeLocale} />,
  '/products/abs-faucet-handles': <ProductABSHandles lang={routeLocale} />,
  '/blog/abs-vs-brass-faucet-handles': <BlogABSvsBrass lang={routeLocale} />,
};

const CurrentPage = contactAlias
  ? <App initialLang="en" />
  : ROUTES[routePath] || <NotFound path={routePath} />;

createRoot(document.getElementById('root')).render(CurrentPage);

if (contactAlias) {
  window.history.replaceState(null, '', '/#contact');
}

if (contactAlias || window.location.hash === '#contact') {
  setTimeout(() => {
    const target = document.getElementById('contact');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  }, 400);
}
