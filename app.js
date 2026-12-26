/* ==========================================================================
   SAEED. / SSK.LAB — Restored Original Portfolio Logic + Transferred Content
   ========================================================================== */

const SITE_DATA = {
  links: {
    github: "https://github.com/ssksaeedsalem-lab",
    portfolio: "https://ssksaeedsalem-lab.github.io/my-web-/",
    mizan: "https://ssksaeedsalem-lab.github.io/mizan-fitness/",
  },

  projects: [
    {
      id: "uae-ai-agent",
      num: "01",
      categoryKey: "tools",
      image: "assets/project-uae-ai-agent.svg",
      year: "2026",
      publicUrl: null,
      realPhoto: {
        src: "assets/hardware/uae-robot.png",
        theme: "dark",
        labelEn: "REAL BUILD / 3D-PRINTED EMIRATI ROBOT",
        labelAr: "بناء حقيقي / روبوت إماراتي مطبوع ثلاثي الأبعاد",
        captionEn:
          "Actual 3D-printed hardware enclosure with an Emirati kandura tassel, top webcam, front speaker grille, and an expressive pixel-face screen.",
        captionAr:
          "نموذج مادي حقيقي مطبوع ثلاثي الأبعاد بتصميم إماراتي (طربوشة الكندورة)، مزود بكاميرا أمامية وسماعة وشاشة بوجه رقمي متفاعل.",
        tags: ["3D-PRINTED", "FRONT WEBCAM", "FACE DISPLAY"],
      },
      en: {
        title: "UAE AI AGENT",
        titleLines: ["UAE AI", "AGENT"],
        category: "Learning Tools & AI",
        status: "Hardware Prototype & Concept",
        role: "Creator & System Designer",
        scope: "AI Agents, Desktop Automation, Tool Integration",
        shortDesc:
          "An AI assistant concept designed to support daily tasks, email workflows, study planning, and computer automation.",
        idea:
          "UAE AI Agent explores how a personal autonomous assistant can bridge everyday productivity—from organizing emails and study schedules to safely controlling desktop tools—through modular tool integrations.",
        highlights: [
          { num: "01", title: "Daily Productivity", body: "Structured workflows for email triage, study notes, scheduling, and practical daily task execution." },
          { num: "02", title: "Computer Control", body: "Exploring reliable ways for an AI agent to interact with applications and local system utilities." },
          { num: "03", title: "Modular Tools", body: "Designed around open integrations so new capabilities can plug in cleanly as the prototype evolves." },
        ],
      },
      ar: {
        title: "وكيل الذكاء الاصطناعي الإماراتي",
        titleLines: ["UAE AI", "AGENT"],
        category: "أدوات تعلّم وذكاء اصطناعي",
        status: "نموذج أولي وفكرة",
        role: "مبتكر ومصمم النظام",
        scope: "وكلاء الذكاء الاصطناعي، أتمتة الكمبيوتر، تكامل الأدوات",
        shortDesc:
          "فكرة مساعد ذكاء اصطناعي يساعد في المهام اليومية والبريد الإلكتروني والدراسة وتنظيم الأعمال مع التحكم بالكمبيوتر.",
        idea:
          "يستكشف مشروع UAE AI Agent كيف يمكن لمساعد ذكي شخصي أن يدعم الإنتاجية اليومية — من تنظيم البريد والدراسة إلى التحكم الآمن بأدوات الكمبيوتر عبر تكامل مرن مع أدوات مختلفة.",
        highlights: [
          { num: "01", title: "إنتاجية يومية", body: "مسارات منظمة لإدارة البريد الإلكتروني وتلخيص الملاحظات الدراسية وتنظيم المهام اليومية." },
          { num: "02", title: "التحكم بالكمبيوتر", body: "استكشاف طرق عملية وموثوقة لتفاعل الوكيل الذكي مع التطبيقات وأدوات النظام المحلية." },
          { num: "03", title: "تكامل مرن", body: "بنية قابلة للتوسع تسمح بربط أدوات وخدمات جديدة بسهولة مع تطور النموذج التجريبي." },
        ],
      },
    },
    {
      id: "from-speech-to-signs",
      num: "02",
      categoryKey: "tools",
      image: "assets/project-speech-to-signs.jpg",
      year: "2026",
      publicUrl: null,
      realPhoto: {
        src: "assets/hardware/esp32-listening.png",
        theme: "light",
        labelEn: "REAL BUILD / ESP32 + OLED LISTENING MODULE",
        labelAr: "بناء حقيقي / وحدة ESP32 وشاشة OLED للاستماع",
        captionEn:
          'Actual hardware test setup: an ESP32 microcontroller wired to an I2C OLED display actively reading "LISTENING — say a word...".',
        captionAr:
          'لقطة حقيقية للتجربة الفعلية: متحكم ESP32 متصل بشاشة OLED تعرض حالة الاستماع: "LISTENING — say a word...".',
        tags: ["ESP32", "I2C OLED", "VOICE INPUT"],
      },
      en: {
        title: "FROM SPEECH TO SIGNS",
        titleLines: ["FROM SPEECH", "TO SIGNS"],
        category: "Learning Tools & Robotics",
        status: "Prototype · Team of 5",
        role: "Team Member · Robotics School Project",
        scope: "Speech Processing, Sign Language Output, Robotic Hand",
        shortDesc:
          "A school robotics prototype built with a five-person team that converts spoken language into robotic sign-language gestures.",
        idea:
          "Built collaboratively by a team of five students, From Speech to Signs focuses on accessibility and assistive engineering—capturing spoken Arabic and English and translating it into physical hand gestures using an articulated robotic hand. Hindi language support is planned next.",
        highlights: [
          { num: "01", title: "Multilingual Input", body: "Supports Arabic and English speech conversion today, with Hindi planned in future iterations." },
          { num: "02", title: "Robotic Articulation", body: "Translates spoken concepts into coordinated mechanical gestures using a physical robotic hand prototype." },
          { num: "03", title: "Team Engineering", body: "Developed inside a five-person school team uniting software logic, speech mapping, and hardware assembly." },
        ],
      },
      ar: {
        title: "من الكلام إلى لغة الإشارة",
        titleLines: ["من الكلام إلى", "لغة الإشارة"],
        category: "أدوات تعلّم وروبوتات",
        status: "نموذج أولي · فريق من 5",
        role: "عضو فريق · مشروع روبوتي مدرسي",
        scope: "معالجة الكلام، لغة الإشارة، اليد الروبوتية",
        shortDesc:
          "مشروع روبوتي مدرسي ضمن فريق من خمسة أشخاص يحول الكلام المنطوق إلى حركات لغة إشارة عبر يد روبوتية.",
        idea:
          "مشروع تعاوني ضمن فريق من خمسة طلاب يهدف إلى تعزيز التواصل والتقنيات المساعدة عبر تحويل الكلام المنطوق بالعربية والإنجليزية إلى مخرجات حركية بلغة الإشارة باستخدام يد روبوتية، مع التخطيط لإضافة اللغة الهندية مستقبلاً.",
        highlights: [
          { num: "01", title: "دعم متعدد اللغات", body: "يدعم النموذج الحالي اللغتين العربية والإنجليزية، مع خطة لإضافة اللغة الهندية لاحقاً." },
          { num: "02", title: "يد روبوتية تفاعلية", body: "يحول الكلمات المنطوقة إلى إيماءات ميكانيكية متناسقة باستخدام نموذج أولي ليد روبوتية." },
          { num: "03", title: "عمل جماعي", body: "تطوير مشترك ضمن فريق مدرسي من خمسة أشخاص يجمع بين البرمجة وتحليل الصوت والهندسة الميكانيكية." },
        ],
      },
    },
    {
      id: "mizan",
      num: "03",
      categoryKey: "apps",
      image: "assets/project-mizan.jpg",
      year: "2026",
      publicUrl: "https://ssksaeedsalem-lab.github.io/mizan-fitness/",
      en: {
        title: "MIZAN — ميزان",
        titleLines: ["MIZAN —", "ميزان"],
        category: "Web & Apps",
        status: "In Development · Live",
        role: "Product Concept & Web Developer",
        scope: "Personalized Workouts, Home & Gym Freestyle, Web UI",
        shortDesc:
          "A fitness website and web app focused on personalized workout programs plus a dedicated freestyle mode for home or gym training.",
        idea:
          "Mizan (Arabic for balance) is built to remove friction from consistent training. It combines structured personalized workout programs with a flexible freestyle training section tailored for both home workouts and full gym sessions.",
        highlights: [
          { num: "01", title: "Custom Programs", body: "Structured training routines designed around individual fitness goals and consistency." },
          { num: "02", title: "Home or Gym", body: "Dedicated freestyle section that adapts cleanly whether training with minimal equipment or in a gym." },
          { num: "03", title: "Calm Usability", body: "Clean, balanced interface built so athletes can focus directly on their next set instead of clutter." },
        ],
      },
      ar: {
        title: "ميزان — Mizan",
        titleLines: ["ميزان —", "MIZAN"],
        category: "مواقع وتطبيقات",
        status: "قيد التطوير · منشور",
        role: "مطور الويب ومصمم الفكرة",
        scope: "برامج تمارين مخصصة، تدريب حر، واجهة ويب",
        shortDesc:
          "موقع وتطبيق لياقة بدنية يقدم برامج تمارين مخصصة مع قسم للتدريب الحر في المنزل أو في الجيم.",
        idea:
          "يركز مشروع ميزان على تقديم تجربة تدريب متوازنة وسلسة تجمع بين البرامج المخصصة الواضحة وقسم مرن للتدريب الحر يناسب التمرين المنزلي أو داخل الجيم.",
        highlights: [
          { num: "01", title: "برامج مخصصة", body: "خطط تمارين منظمة تساعد على الاستمرارية والتركيز على الهدف الرياضي." },
          { num: "02", title: "المنزل أو الجيم", body: "قسم خاص للتدريب الحر يعمل بمرونة سواء بمعدات بسيطة في البيت أو داخل صالة رياضية." },
          { num: "03", title: "تجربة هادئة وواضحة", body: "تصميم متوازن يبتعد عن التشتيت ليركز المستخدم على التمرين مباشرة." },
        ],
      },
    },
    {
      id: "personal-portfolio",
      num: "04",
      categoryKey: "apps",
      image: "assets/project-portfolio.jpg",
      year: "2026",
      publicUrl: "https://ssksaeedsalem-lab.github.io/my-web-/",
      en: {
        title: "PERSONAL PORTFOLIO",
        titleLines: ["PERSONAL", "PORTFOLIO"],
        category: "Web & Apps",
        status: "In Development · Live",
        role: "Designer & Front-End Developer",
        scope: "Bilingual Editorial UI, Projects Archive, GitHub Pages",
        shortDesc:
          "My personal website (SSK.LAB / my-web-) showcasing my identity, skills, achievements, projects, and learning journey.",
        idea:
          "Designed as a living archive on GitHub Pages, this personal portfolio documents every experiment and project from first principles—pairing disciplined typography with bilingual English and Arabic accessibility.",
        highlights: [
          { num: "01", title: "Bilingual Identity", body: "Full English (LTR) and Arabic (RTL) switching for clean readability in both languages." },
          { num: "02", title: "Editorial System", body: "Structured grid, crisp registration rules, and sharp 0px print-inspired visual tokens." },
          { num: "03", title: "Publicly Deployed", body: "Published live on GitHub Pages with clean static architecture and zero heavy build overhead." },
        ],
      },
      ar: {
        title: "الموقع الشخصي (my-web-)",
        titleLines: ["الموقع", "الشخصي"],
        category: "مواقع وتطبيقات",
        status: "قيد التطوير · منشور",
        role: "مصمم ومطور واجهات",
        scope: "واجهة ثنائية اللغة، أرشيف مشاريع، GitHub Pages",
        shortDesc:
          "موقعي الشخصي لعرض هويتي ومهاراتي وإنجازاتي ومشاريعي ورحلتي المستمرة في التعلم.",
        idea:
          "أرشيف رقمي حي منشور على GitHub Pages يوثق مشاريعي وتجاربي بأسلوب تحريري نظيف وتجربة قراءة ثنائية باللغتين العربية والإنجليزية.",
        highlights: [
          { num: "01", title: "هوية ثنائية اللغة", body: "تبديل سلس بين الإنجليزية (LTR) والعربية (RTL) بتجربة طباعية متوازنة." },
          { num: "02", title: "نظام تحريري منظم", body: "شبكة دقيقة وخطوط واضحة وزوايا حادة مستوحاة من أسلوب المطبوعات الحديثة." },
          { num: "03", title: "متاح للعامة", body: "منشور مباشرة على GitHub Pages ببنية ثابتة سريعة وخفيفة." },
        ],
      },
    },
    {
      id: "linux-kde-lab",
      num: "05",
      categoryKey: "refs",
      image: "assets/project-linux.svg",
      year: "2026",
      publicUrl: null,
      en: {
        title: "LINUX & DESKTOP LAB",
        titleLines: ["LINUX &", "KDE LAB"],
        category: "References & Systems",
        status: "Ongoing Experiments",
        role: "Systems Explorer",
        scope: "Linux, KDE Plasma, Performance Tuning, Dev Environment",
        shortDesc:
          "Ongoing experiments and references customizing Linux and KDE Plasma, improving system speed, and crafting a focused workspace for coding and AI.",
        idea:
          "Rather than treating the operating system as a black box, this ongoing lab explores Linux internals, KDE Plasma customization, and open-source tools to build a fast, distraction-free development workstation tailored for programming and AI experimentation.",
        highlights: [
          { num: "01", title: "KDE Plasma Craft", body: "Refining layouts, shortcuts, and minimalist visual aesthetics for calm everyday focus." },
          { num: "02", title: "Speed & Tuning", body: "Testing lightweight configurations and startup optimizations for responsive system performance." },
          { num: "03", title: "AI & Dev Ready", body: "Organizing open-source tooling so coding, Git workflows, and AI experiments run cleanly." },
        ],
      },
      ar: {
        title: "مختبر Linux وKDE",
        titleLines: ["LINUX &", "KDE LAB"],
        category: "مراجع وأنظمة",
        status: "تجارب مستمرة",
        role: "مستكشف أنظمة",
        scope: "Linux، KDE Plasma، تحسين الأداء، بيئة التطوير",
        shortDesc:
          "تجارب ومراجع مستمرة في تخصيص Linux وKDE Plasma وتحسين سرعة النظام وتطوير بيئة عمل مناسبة للبرمجة والذكاء الاصطناعي.",
        idea:
          "بدلاً من التعامل مع نظام التشغيل كصندوق مغلق، يركز هذا المختبر المستمر على استكشاف Linux وتخصيص KDE Plasma والأدوات مفتوحة المصدر لبناء بيئة عمل سريعة ومناسبة للبرمجة وتجارب الذكاء الاصطناعي.",
        highlights: [
          { num: "01", title: "تخصيص KDE Plasma", body: "ضبط التخطيط والاختصارات والمظهر البسيط للحصول على تركيز عالٍ أثناء العمل." },
          { num: "02", title: "السرعة والأداء", body: "تجربة إعدادات خفيفة وتحسينات عملية لرفع استجابة النظام وسرعته." },
          { num: "03", title: "بيئة جاهزة للبرمجة والذكاء الاصطناعي", body: "تنظيم الأدوات مفتوحة المصدر لتشغيل مشاريع الويب وتجارب الذكاء الاصطناعي بكفاءة." },
        ],
      },
    },
  ],

  margins: {
    systems: {
      en: {
        tag: "STUDY 01 / FIVE INTERESTS",
        title: "SYSTEMS & FOCUS.",
        body: "Live focus at SSK.LAB: AI • Linux • Web Development. Exploring Python • JavaScript • Linux while building new web projects.",
        points: [
          "01 — Artificial Intelligence & practical everyday tools",
          "02 — Web Development & Design",
          "03 — Linux, KDE Plasma & open-source freedom",
          "04 — Autonomous AI agents & computer automation",
          "05 — Robotics prototypes like From Speech to Signs",
        ],
      },
      ar: {
        tag: "دراسة 01 / خمسة اهتمامات",
        title: "الأنظمة والتركيز.",
        body: "التركيز الحالي في SSK.LAB: الذكاء الاصطناعي • لينكس • تطوير الويب. أستكشف Python • JavaScript • لينكس وأبني مشاريع ويب جديدة.",
        points: [
          "01 — الذكاء الاصطناعي وتطبيقاته العملية اليومية",
          "02 — تطوير الويب والتصميم",
          "03 — Linux وKDE Plasma وحرية المصادر المفتوحة",
          "04 — وكلاء الذكاء الاصطناعي وأتمتة الكمبيوتر",
          "05 — الروبوتات مثل نموذج من الكلام إلى لغة الإشارة",
        ],
      },
    },
    hardware: {
      photo: "assets/hardware/uae-robot.png",
      en: {
        tag: "STUDY 03 / REAL HARDWARE BUILD",
        title: "EMIRATI AI ROBOT.",
        body: "A real 3D-printed desktop robot prototype blending Emirati cultural identity (kandura tassel) with practical hardware: a top webcam, front speaker grille, side cooling vents, and a pixel-face display.",
        points: [
          "01 — Custom 3D-printed white enclosure with kandura tassel",
          "02 — Top-mounted webcam and expressive front pixel display",
          "03 — Front speaker grille and ventilated body housing",
        ],
      },
      ar: {
        tag: "دراسة 03 / بناء حقيقي",
        title: "الروبوت الإماراتي.",
        body: "نموذج حقيقي لروبوت مكتبي مطبوع ثلاثي الأبعاد يجمع بين الهوية الإماراتية (طربوشة الكندورة) والتقنية العملية: كاميرا أمامية، سماعة، فتحات تهوية، وشاشة تعرض وجهاً رقمياً متفاعلاً.",
        points: [
          "01 — هيكل أبيض مطبوع ثلاثي الأبعاد بتفاصيل إماراتية",
          "02 — كاميرا علوية وشاشة أمامية بوجه تفاعلي",
          "03 — سماعة أمامية مع فتحات تهوية جانبية",
        ],
      },
    },
  },

  ui: {
    en: {
      navWork: "Work",
      navAbout: "About",
      navContact: "Contact",
      navMenu: "Menu",
      heroRole: "SSK.LAB / OPEN TO IDEAS & PROJECTS",
      heroLoc: "UAE",
      heroTitle: "SAEED",
      heroNameAr: "سعيد الكعبي — Saeed Alkaabi",
      heroSubhead: "STUDENT • DEVELOPER • TECH ENTHUSIAST.",
      heroBio: "Building projects, trying new things, and learning every day. Grade 12 student from the UAE exploring AI, Linux, and web development.",
      heroCta: "View Work",
      heroSecondary: "GitHub Profile",
      sec01: "[ 01 ]  /  SELECTED WORK",
      sec01Meta: "7 REPOS · 6 LIVE",
      sec02: "[ 02 ]  /  MORE PROJECTS",
      sec02Heading: "MORE PROJECTS",
      sec02Lead: "Things I built from start to deployment — 7 public repositories and 6 live versions built from what I actually learned.",
      viewProject: "View Project",
      viewAllWork: "View All Work",
      sec03: "[ 03 ]  /  IN THE MARGINS",
      sec03Heading: "IN THE MARGINS",
      sec03Lead: "Live focus, bilingual identity, and real hardware builds beyond a single project brief.",
      margin01Cap: "01 / FIVE INTERESTS — AI & SYSTEMS",
      margin02Cap: "02 / BILINGUAL — EN / AR",
      margin02Label: "SWITCH\nLANGUAGE",
      margin03Cap: "03 / UAE ROBOT — REAL BUILD",
      sec04: "[ 04 ]  /  ABOUT",
      aboutHeading: "MY DIGITAL JOURNEY",
      aboutBody: "I am Saeed Alkaabi, a Grade 12 student focused on science, math, and self-taught technical skills. Strength: I don't leave a problem or a project until I solve it.",
      moreAbout: "Full Profile & Journey",
      uaeLinkShort: "UAE National Identity",
      uaeKicker: "UNITED ARAB EMIRATES · AL AIN",
      uaeHeading: "MY NATIONAL IDENTITY",
      uaeMainQuote: "“The UAE is more than my homeland. It is my identity, my pride, my roots, and the place whose future I hope to help build.”",
      uaeIntro: "My name is Saeed Salem Al Kaabi, a young Emirati student from Al Ain, United Arab Emirates. Being Emirati is not simply a detail on a passport—it shapes my values, my ambitions, and the responsibility I feel toward the generations that came before me and the ones yet to come.",
      statGradeLabel: "Grade",
      statGradeNote: "High School — Grade 12",
      statReposLabel: "Public Repos",
      statReposNote: "GitHub",
      statLiveLabel: "Live Projects",
      statLiveNote: "Try directly",
      statFieldsLabel: "Focus Areas",
      statFieldsNote: "Continuous learning",
      footerTag: "GET IN TOUCH",
      footerHeadline: "LET'S BUILD SOMETHING",
      footerPitch: "Ideas, curiosity, and time to collaborate or share thoughts.",
      footerCta: "Message Me",
      siteIndex: "SITE INDEX / \u206601—03\u2069",
      liveSite: "Live Site",
      workPageTag: "[ 01 ]  /  WORK ARCHIVE",
      workPageTitle: "ALL WORK",
      workPageLead: "Things I built — from start to deployment (7 public repositories, 6 live versions ready to try directly, built on what I actually learned).",
      filterAll: "All",
      filterApps: "Web & Apps",
      filterTools: "Learning Tools",
      filterRefs: "References",
      aboutPageTag: "[ 02 ]  /  PROFILE",
      aboutPageTitle: "SAEED ALKAABI",
      aboutPageLead: "Student • Developer • Tech Enthusiast — building projects, trying new things, and learning every day.",
      aboutStoryTag: "[ 01 ]  /  MY DIGITAL JOURNEY",
      aboutStoryTitle: "WHAT I'M DOING NOW",
      aboutStoryP1: "I am Saeed Alkaabi, a Grade 12 student. Domains: Tech • Web • AI. Learning now: Python • Linux. Interested in: Web Development • Design.",
      strengthLine: "Strength: I don't leave a problem or a project until I solve it.",
      aboutPortraitsTag: "[ 02 ]  /  IDENTITY & UAE HERITAGE",
      capOriginal1: "ORIGINAL / CALLIGRAPHY MARK",
      eduTag: "[ 03 ]  /  EDUCATION",
      skillsTag: "[ 04 ]  /  SKILLS & TECH",
      nowAchTag: "[ 05 ]  /  BUILDING NOW & ACHIEVEMENTS",
      journeyTag: "[ 06 ]  /  THE JOURNEY",
      aboutInterestsTag: "[ 07 ]  /  INTERESTS & GOALS",
      contactPageTag: "[ 03 ]  /  CONTACT & LINKS",
      contactPageTitle: "LET'S BUILD SOMETHING",
      contactPageLead: "Ideas, curiosity, and time to collaborate or share thoughts.",
      publicLinksTag: "[ 01 ]  /  LINKS",
      linkNoteTag: "[ 02 ]  /  MESSAGE ME",
      linkNoteTitle: "COPY PORTFOLIO URL",
      linkNoteBody: "Share the live GitHub Pages link for SSK.LAB / Saeed Alkaabi or check public repositories on GitHub.",
      pinterestPending: "Link to be added",
      soonChip: "Soon",
      copyBtn: "Copy",
      copiedBtn: "Copied",
      statusHonesty: "Status: GitHub, my-web-, and Mizan Fitness are confirmed public links. Pinterest and direct email will be added once confirmed.",
      backToWork: "← Back to Work",
      detailProjectTag: "[ 01 ]  /  PROJECT",
      detailOverviewTag: "[ 02 ]  /  OVERVIEW",
      detailIdeaHeading: "THE IDEA",
      detailCloserTag: "[ 03 ]  /  A CLOSER LOOK",
      detailHighlightsHeading: "KEY PILLARS",
      detailNextTag: "[ 04 ]  /  MORE WORK",
      nextProjectLabel: "NEXT PROJECT",
      specStatus: "STATUS",
      specRole: "ROLE",
      specScope: "FOCUS",
      specLink: "PUBLIC LINK",
      linkPending: "No confirmed public link yet",
      visitLive: "Visit Live Site",
      closeModal: "Close",
    },
    ar: {
      navWork: "المشاريع",
      navAbout: "عني",
      navContact: "تواصل",
      navMenu: "القائمة",
      heroRole: "SSK.LAB / متاح للأفكار والمشاريع",
      heroLoc: "الإمارات",
      heroTitle: "سعيد",
      heroNameAr: "سعيد الكعبي — Saeed Alkaabi",
      heroSubhead: "طالب • مطوّر • مهووس بالتقنية.",
      heroBio: "أبني مشاريع، أجرّب أشياء جديدة، وأتعلّم كل يوم. طالب في الصف الثاني عشر من الإمارات مهتم بالذكاء الاصطناعي ولينكس وتطوير الويب.",
      heroCta: "تصفح المشاريع",
      heroSecondary: "حساب GitHub",
      sec01: "[ 01 ]  /  مشاريع مختارة",
      sec01Meta: "7 مستودعات · 6 حية",
      sec02: "[ 02 ]  /  مشاريع أخرى",
      sec02Heading: "مشاريع أخرى",
      sec02Lead: "أشياء بنيتها — من البداية إلى النشر (7 مستودعات عامة، 6 نسخ حية قابلة للتجربة مباشرة، مبنية على ما تم تعلّمه فعليًا).",
      viewProject: "عرض المشروع",
      viewAllWork: "عرض جميع المشاريع",
      sec03: "[ 03 ]  /  في الهامش",
      sec03Heading: "في الهامش",
      sec03Lead: "التركيز الحالي، الهوية الثنائية اللغة، ونماذج عتاد حقيقية خارج إطار مشروع واحد.",
      margin01Cap: "01 / خمسة اهتمامات — الذكاء والأنظمة",
      margin02Cap: "02 / ثنائي اللغة — AR / EN",
      margin02Label: "تبديل\nاللغة",
      margin03Cap: "03 / الروبوت الإماراتي — بناء حقيقي",
      sec04: "[ 04 ]  /  عني",
      aboutHeading: "رحلتي الرقمية",
      aboutBody: "أنا سعيد الكعبي، طالب في الصف الثاني عشر. أركّز على مواد العلوم والرياضيات والمهارات التقنية ذاتية التعلّم. نقاط القوة: لا أترك مشكلة أو مشروعًا حتى أصل إلى حلّه.",
      moreAbout: "الملف الكامل والرحلة",
      uaeLinkShort: "هويتي الوطنية الإماراتية",
      uaeKicker: "الإمارات العربية المتحدة · العين",
      uaeHeading: "هويتي الوطنية",
      uaeMainQuote: "«الإمارات أكثر من مجرد وطن. إنها هويتي، وفخري، وجذوري، والمكان الذي آمل أن أُسهم في بناء مستقبله.»",
      uaeIntro: "أنا سعيد سالم الكعبي، طالب إماراتي من مدينة العين في دولة الإمارات العربية المتحدة. انتمائي للإمارات ليس تفصيلاً عابراً، بل هو قيمة راسخة تشكّل هويتي وطموحاتي وشعوري بالمسؤولية تجاه ماضينا ومستقبلنا.",
      statGradeLabel: "الصف الدراسي",
      statGradeNote: "ثانوي — صف 12",
      statReposLabel: "مستودعات منشورة",
      statReposNote: "GitHub",
      statLiveLabel: "مشاريع حية",
      statLiveNote: "قابلة للتجربة مباشرة",
      statFieldsLabel: "مجالات اهتمام",
      statFieldsNote: "تعلّم مستمر",
      footerTag: "تواصل معي",
      footerHeadline: "لنبنِ شيئًا ما",
      footerPitch: "أفكار، فضول، ووقت للتعاون أو مشاركة الأفكار.",
      footerCta: "راسلني",
      siteIndex: "فهرس الموقع / \u206601—03\u2069",
      liveSite: "الموقع المباشر",
      workPageTag: "[ 01 ]  /  أرشيف المشاريع",
      workPageTitle: "كل المشاريع",
      workPageLead: "أشياء بنيتها — من البداية إلى النشر (7 مستودعات عامة، 6 نسخ حية قابلة للتجربة مباشرة، مبنية على ما تم تعلّمه فعليًا).",
      filterAll: "الكل",
      filterApps: "مواقع وتطبيقات",
      filterTools: "أدوات تعلّم",
      filterRefs: "مراجع",
      aboutPageTag: "[ 02 ]  /  الملف الشخصي",
      aboutPageTitle: "سعيد الكعبي",
      aboutPageLead: "طالب • مطوّر • مهووس بالتقنية — أبني مشاريع، أجرّب أشياء جديدة، وأتعلّم كل يوم.",
      aboutStoryTag: "[ 01 ]  /  رحلتي الرقمية",
      aboutStoryTitle: "ماذا أفعل الآن (LIVE)",
      aboutStoryP1: "أنا سعيد الكعبي، طالب في الصف الثاني عشر. المجالات: تقنية • ويب • AI. أتعلم الآن: Python • لينكس. أهتم بـ: تطوير الويب • التصميم.",
      strengthLine: "نقاط القوة: لا أترك مشكلة أو مشروعًا حتى أصل إلى حلّه.",
      aboutPortraitsTag: "[ 02 ]  /  الهوية والانتماء الوطني",
      capOriginal1: "أصلي / رسم وشعار الخط العربي",
      eduTag: "[ 03 ]  /  التعليم",
      skillsTag: "[ 04 ]  /  المهارات والتقنيات",
      nowAchTag: "[ 05 ]  /  أبني الآن والإنجازات",
      journeyTag: "[ 06 ]  /  الرحلة (8 محطات)",
      aboutInterestsTag: "[ 07 ]  /  اهتماماتي وأهدافي",
      contactPageTag: "[ 03 ]  /  الروابط والتواصل",
      contactPageTitle: "لنبنِ شيئًا ما",
      contactPageLead: "أفكار، فضول، ووقت للتعاون أو مشاركة الأفكار.",
      publicLinksTag: "[ 01 ]  /  الروابط",
      linkNoteTag: "[ 02 ]  /  راسلني",
      linkNoteTitle: "نسخ رابط الموقع الشخصي",
      linkNoteBody: "شارك رابط موقع SSK.LAB / سعيد الكعبي أو تصفح المستودعات العامة عبر GitHub.",
      pinterestPending: "الرابط قيد الإضافة",
      soonChip: "قريبًا",
      copyBtn: "نسخ",
      copiedBtn: "تم النسخ",
      statusHonesty: "الحالة: GitHub وmy-web- وميزان هي الروابط العامة المؤكدة حالياً. سيتم إضافة Pinterest والبريد الإلكتروني عند تأكيدهما.",
      backToWork: "← العودة للمشاريع",
      detailProjectTag: "[ 01 ]  /  المشروع",
      detailOverviewTag: "[ 02 ]  /  نظرة عامة",
      detailIdeaHeading: "الفكرة",
      detailCloserTag: "[ 03 ]  /  نظرة أقرب",
      detailHighlightsHeading: "أبرز المحاور",
      detailNextTag: "[ 04 ]  /  المزيد",
      nextProjectLabel: "المشروع التالي",
      specStatus: "الحالة",
      specRole: "الدور",
      specScope: "المجال",
      specLink: "الرابط العام",
      linkPending: "لا يوجد رابط عام مؤكد حتى الآن",
      visitLive: "زيارة الموقع المباشر",
      closeModal: "إغلاق",
    },
  },
};

function getLang() {
  const saved = localStorage.getItem("saeed_folio_lang");
  return saved === "ar" ? "ar" : "en";
}

function setLang(lang) {
  const safe = lang === "ar" ? "ar" : "en";
  localStorage.setItem("saeed_folio_lang", safe);
  document.documentElement.lang = safe;
  document.documentElement.dir = safe === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.langBtn === safe);
  });

  const dict = SITE_DATA.ui[safe];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) {
      if (el.dataset.i18nHtml === "true") el.innerHTML = dict[key].replace(/\n/g, "<br>");
      else el.textContent = dict[key];
    }
  });

  if (document.body.dataset.page === "home") renderHomeProjects(safe);
  if (document.body.dataset.page === "work") renderWorkArchive(safe);
  if (document.body.dataset.page === "project") renderProjectDetail(safe);
  if (document.body.dataset.page === "about") renderAboutSections(safe);
}

function arrowSwapHTML() {
  return `<span class="arrow-swap" aria-hidden="true"><span class="arr-out">↗</span><span class="arr-in">↗</span></span>`;
}

function renderHomeProjects(lang) {
  const dict = SITE_DATA.ui[lang];
  const featuredWrap = document.getElementById("featured-project-slot");
  const spreadWrap = document.getElementById("spread-projects-slot");
  const moreWrap = document.getElementById("more-projects-slot");

  if (featuredWrap) {
    const p = SITE_DATA.projects[0];
    const t = p[lang];
    featuredWrap.innerHTML = `
      <a href="project.html?id=${p.id}" class="media-frame featured-media crop-marks">
        <span class="crop-mark crop-mark--tl"></span><span class="crop-mark crop-mark--tr"></span>
        <span class="crop-mark crop-mark--bl"></span><span class="crop-mark crop-mark--br"></span>
        <img src="${p.image}" alt="${t.title}">
        <div class="poster-overlay">
          <div class="poster-overlay-top"><span>AI AGENT · PROTOTYPE</span><span>[ 01 ]</span></div>
          <div class="poster-overlay-bottom">
            <div class="poster-title-stamp">UAE AI<br>AGENT</div>
            <div class="poster-badge">VOL. 01<br>${t.status}</div>
          </div>
        </div>
      </a>
      <div>
        <div class="project-meta"><span class="project-num">${p.num}</span><span class="project-cat">${t.category} ${p.year}</span></div>
        <h3 class="display project-title">${t.titleLines.join("<br>")}</h3>
        <hr class="project-divider">
        <p class="project-desc">${t.shortDesc}</p>
        <a href="project.html?id=${p.id}" class="register-link"><span>${dict.viewProject}</span>${arrowSwapHTML()}</a>
      </div>`;
  }

  if (spreadWrap) {
    const p2 = SITE_DATA.projects[1], t2 = p2[lang];
    const p3 = SITE_DATA.projects[2], t3 = p3[lang];
    spreadWrap.innerHTML = `
      <article class="project-trigger spread-card-left">
        <a href="project.html?id=${p2.id}" class="media-frame spread-media"><img src="${p2.image}" alt="${t2.title}"></a>
        <div class="project-meta"><span class="project-num">${p2.num}</span><span class="project-cat">${t2.category} ${p2.year}</span></div>
        <h3 class="display project-title">${t2.titleLines.join("<br>")}</h3>
        <hr class="project-divider">
        <p class="project-desc">${t2.shortDesc}</p>
        <a href="project.html?id=${p2.id}" class="register-link"><span>${dict.viewProject}</span>${arrowSwapHTML()}</a>
      </article>
      <article class="project-trigger spread-card-right">
        <div class="project-meta"><span class="project-num">${p3.num}</span><span class="project-cat">${t3.category} ${p3.year}</span></div>
        <h3 class="display project-title">${t3.titleLines.join("<br>")}</h3>
        <a href="project.html?id=${p3.id}" class="media-frame spread-media"><img src="${p3.image}" alt="${t3.title}"></a>
        <hr class="project-divider">
        <p class="project-desc">${t3.shortDesc}</p>
        <div style="display:flex; gap:20px; align-items:center; flex-wrap:wrap;">
          <a href="project.html?id=${p3.id}" class="register-link"><span>${dict.viewProject}</span>${arrowSwapHTML()}</a>
          ${p3.publicUrl ? `<a href="${p3.publicUrl}" target="_blank" rel="noopener noreferrer" class="register-link"><span>${dict.visitLive}</span>${arrowSwapHTML()}</a>` : ""}
        </div>
      </article>`;
  }

  if (moreWrap) {
    moreWrap.innerHTML = SITE_DATA.projects.slice(3).map((p) => {
      const t = p[lang];
      return `
        <a href="project.html?id=${p.id}" class="index-row project-trigger">
          <span class="mono mono-red">${p.num}</span>
          <span class="media-frame index-thumb"><img src="${p.image}" alt="${t.title}"></span>
          <div>
            <div class="index-title">${t.title}</div>
            <div class="index-sub">${t.category} · <span class="nowrap">${p.year}</span>${p.publicUrl ? ` <span class="nowrap" style="color:var(--red);">· Live</span>` : ""}</div>
          </div>
          <span class="index-arrow" aria-hidden="true">↗</span>
        </a>`;
    }).join("");
  }
}

let currentFilter = "all";

function renderWorkArchive(lang) {
  const dict = SITE_DATA.ui[lang];
  const grid = document.getElementById("archive-grid");
  if (!grid) return;

  const filtered = currentFilter === "all"
    ? SITE_DATA.projects
    : SITE_DATA.projects.filter((p) => p.categoryKey === currentFilter);

  grid.innerHTML = filtered.map((p) => {
    const t = p[lang];
    return `
      <article class="archive-card project-trigger">
        <a href="project.html?id=${p.id}" class="media-frame"><img src="${p.image}" alt="${t.title}"></a>
        <div class="project-meta" style="justify-content: space-between; width: 100%;">
          <div style="display:flex; gap:10px; align-items:center;"><span class="project-num">${p.num}</span><span class="project-cat">${t.category}</span></div>
          <span class="status-chip">${t.status}</span>
        </div>
        <h2 class="display" style="font-size: clamp(1.9rem, 2.8vw, 2.6rem); margin-bottom: 12px;">${t.title}</h2>
        <p class="project-desc" style="margin-bottom: 18px;">${t.shortDesc}</p>
        <div style="display:flex; gap:20px; align-items:center; flex-wrap:wrap; margin-top:auto;">
          <a href="project.html?id=${p.id}" class="register-link"><span>${dict.viewProject}</span>${arrowSwapHTML()}</a>
          ${p.publicUrl ? `<a href="${p.publicUrl}" target="_blank" rel="noopener noreferrer" class="register-link"><span>${dict.visitLive}</span>${arrowSwapHTML()}</a>` : ""}
        </div>
      </article>`;
  }).join("");
}

function renderProjectDetail(lang) {
  const dict = SITE_DATA.ui[lang];
  const id = new URLSearchParams(window.location.search).get("id") || "uae-ai-agent";
  const index = SITE_DATA.projects.findIndex((p) => p.id === id);
  const idx = index >= 0 ? index : 0;
  const project = SITE_DATA.projects[idx];
  const nextProject = SITE_DATA.projects[(idx + 1) % SITE_DATA.projects.length];
  const t = project[lang], nt = nextProject[lang];
  document.title = `${t.title} — SAEED.`;

  const header = document.getElementById("detail-header");
  const hero = document.getElementById("detail-hero");
  const overview = document.getElementById("detail-overview");
  const prototypeSlot = document.getElementById("detail-prototype");
  const highlights = document.getElementById("detail-highlights");
  const nextSlot = document.getElementById("detail-next");

  if (header) {
    header.innerHTML = `
      <div>
        <div class="project-meta"><span class="project-num">${project.num}</span><span class="project-cat">${t.category} · ${project.year}</span></div>
        <h1 class="display page-title" style="margin-bottom:0;">${t.titleLines.join("<br>")}</h1>
      </div>
      <div>
        <p class="project-desc" style="font-size:1.05rem; margin-bottom:${project.publicUrl ? "20px" : "0"};">${t.shortDesc}</p>
        ${project.publicUrl ? `<a href="${project.publicUrl}" target="_blank" rel="noopener noreferrer" class="split-cta"><span class="split-cta-label">${dict.visitLive}</span><span class="split-cta-arrow">${arrowSwapHTML()}</span></a>` : ""}
      </div>`;
  }
  if (hero) hero.innerHTML = `<img src="${project.image}" alt="${t.title}">`;
  if (overview) {
    overview.innerHTML = `
      <div>
        <h2 class="display section-heading">${dict.detailIdeaHeading}<span class="accent-dot">.</span></h2>
        <p class="about-body" style="max-width:56ch; margin-top:12px;">${t.idea}</p>
      </div>
      <div class="detail-specs">
        <div class="spec-row"><div class="spec-label">${dict.specStatus}</div><div class="spec-value">${t.status}</div></div>
        <div class="spec-row"><div class="spec-label">${dict.specRole}</div><div class="spec-value">${t.role}</div></div>
        <div class="spec-row"><div class="spec-label">${dict.specScope}</div><div class="spec-value">${t.scope}</div></div>
        <div class="spec-row"><div class="spec-label">${dict.specLink}</div><div class="spec-value">${
          project.publicUrl
            ? `<a href="${project.publicUrl}" target="_blank" rel="noopener noreferrer" class="register-link"><span>${project.publicUrl.replace("https://", "")}</span>${arrowSwapHTML()}</a>`
            : `<span class="mono mono-muted">${dict.linkPending}</span>`
        }</div></div>
      </div>`;
  }
  if (prototypeSlot) {
    if (project.realPhoto) {
      const rp = project.realPhoto, isLight = rp.theme === "light";
      const label = lang === "ar" ? rp.labelAr : rp.labelEn;
      const cap = lang === "ar" ? rp.captionAr : rp.captionEn;
      prototypeSlot.style.display = "block";
      prototypeSlot.innerHTML = `
        <div class="container">
          <div class="section-header">
            <span class="section-tag">${lang === "ar" ? "[ 02.5 ]  /  النموذج الحقيقي" : "[ 02.5 ]  /  REAL PROTOTYPE"}</span>
            <span class="section-meta-right">${label}</span>
          </div>
          <h2 class="display section-heading">${lang === "ar" ? "الصورة الحقيقية" : "BUILT HARDWARE"}<span class="accent-dot">.</span></h2>
          <div class="prototype-board">
            <div class="prototype-stage ${isLight ? "prototype-stage--light crop-marks crop-marks--dark" : "prototype-stage--dark crop-marks"}">
              <span class="crop-mark crop-mark--tl"></span><span class="crop-mark crop-mark--tr"></span>
              <span class="crop-mark crop-mark--bl"></span><span class="crop-mark crop-mark--br"></span>
              <img src="${rp.src}" alt="${label}">
            </div>
            <div class="prototype-meta-bar">
              <div><div class="mono mono-red">${label}</div><p class="prototype-caption">${cap}</p></div>
              <div class="prototype-tags">${rp.tags.map((tg) => `<span class="interest-tag">${tg}</span>`).join("")}</div>
            </div>
          </div>
        </div>`;
    } else {
      prototypeSlot.style.display = "none";
      prototypeSlot.innerHTML = "";
    }
  }
  if (highlights) {
    highlights.innerHTML = t.highlights.map((h) => `<div class="highlight-card"><span class="mono mono-red">${h.num}</span><h3>${h.title}</h3><p>${h.body}</p></div>`).join("");
  }
  if (nextSlot) {
    nextSlot.href = `project.html?id=${nextProject.id}`;
    nextSlot.innerHTML = `
      <span class="media-frame next-thumb"><img src="${nextProject.image}" alt="${nt.title}"></span>
      <div><div class="mono mono-red" style="margin-bottom:6px;">${dict.nextProjectLabel}</div><div class="display" style="font-size: clamp(1.8rem, 3.2vw, 2.8rem); line-height:0.95;">${nt.title}</div></div>
      <span class="next-arrow" aria-hidden="true">↗</span>`;
  }
}

function renderAboutSections(lang) {
  const isAr = lang === "ar";
  const uaeSlot = document.getElementById("uae-pillars-slot");
  if (uaeSlot) {
    const pillars = isAr
      ? [
          {
            num: "01 · الانتماء",
            title: "حبي لدولة الإمارات",
            body: "أشعر بامتنان وفخر عميق تجاه دولة الإمارات العربية المتحدة — لا فقط لما حققته من إنجازات ونهضة عالمية، بل لأنها منحت جيلنا الأمان، والعلم، والفرص التي تجعلنا نحلم بجرأة ونعمل بجد. كلما رأيت ما وصل إليه وطني خلال عقود قليلة، ازددت يقينًا بأن الإخلاص والعمل الصادق يصنعان المستحيل.",
            full: false,
            chips: [],
          },
          {
            num: "02 · الهوية",
            title: "معنى أن أكون إماراتيًا",
            body: "الهوية الإماراتية عندي تعني التمسّك بقيمنا الإسلامية السمحة، واحترام تقاليدنا وأصالة تراثنا، والاعتزاز باللغة العربية بوصفها وعاء ثقافتنا وفكرنا. وهي أيضًا ولاءٌ وانتماء صادق للوطن، وحرصٌ على أن نحافظ على هذه القيم وننقلها إلى الأجيال القادمة دون أن نفقدها في خضم التطور السريع.",
            full: false,
            chips: [],
          },
          {
            num: "03 · القيادة",
            title: "الوفاء لقيادة الإمارات",
            body: "أكنّ كل الاحترام والتقدير للمغفور له الشيخ زايد بن سلطان آل نهيان، الوالد المؤسس، الذي أرسى بحكمته وكرمه ورؤيته البعيدة الأسس المتينة التي نقف عليها اليوم. ويمتد هذا التقدير لقيادتنا الرشيدة الحالية التي تواصل السير على النهج ذاته: الاستثمار في الإنسان، وصون الهوية، وقيادة المستقبل بثقة واتزان.",
            full: false,
            chips: [],
          },
          {
            num: "04 · الجذور",
            title: "ارتباطي بمدينة العين",
            body: "العين هي مدينتي وموطن جذوري، وأراها من أجمل مدن الإمارات بهدوئها وأصالتها وتاريخها العريق. يرتبط شعوري بالانتماء بمعالمها التي تمثل ذاكرة المكان وجماله: شموخ جبل حفيت، وسكينة واحة العين، وطبيعة المبزرة الخضراء، وما تحتضنه المدينة من إرث ثقافي وتاريخي حي.",
            full: false,
            chips: ["جبل حفيت", "واحة العين", "المبزرة الخضراء", "التراث الثقافي والتاريخي"],
          },
          {
            num: "05 · المستقبل",
            title: "رؤيتي للمستقبل",
            body: "أطمح أن يكون لحبي لوطني أثرٌ ملموس يتجاوز الكلمات. هدفي أن أسهم في مستقبل الإمارات من خلال التعليم والتكنولوجيا والذكاء الاصطناعي والابتكار والعمل الجاد. كل مشروع أبنيه وكل مهارة أتعلمها اليوم هي خطوة صغيرة نحو أن أكون إماراتيًا يفيد وطنه ويرفع اسمه عاليًا.",
            full: true,
            chips: [],
          },
        ]
      : [
          {
            num: "01 · BELONGING",
            title: "My Love for the UAE",
            body: "I carry a deep sense of gratitude and pride for the United Arab Emirates—not only for the remarkable progress the world sees, but for the safety, education, and opportunity it has given my generation. Watching how far my country has come in just a few decades reminds me that sincerity, vision, and hard work can turn ambitious hopes into reality.",
            full: false,
            chips: [],
          },
          {
            num: "02 · IDENTITY",
            title: "What Being Emirati Means to Me",
            body: "To me, being Emirati means honoring our heritage, staying grounded in Islamic values and Emirati traditions, and cherishing the Arabic language that carries our history and thought. It means loyalty and genuine belonging to my homeland, and a quiet duty to preserve our culture and pass it intact to the generations after us even as the world moves fast.",
            full: false,
            chips: [],
          },
          {
            num: "03 · LEADERSHIP",
            title: "Respect for Our Leadership",
            body: "I hold deep respect and gratitude for the late Sheikh Zayed bin Sultan Al Nahyan, the Founding Father of the UAE. His wisdom, generosity, and foresight built the foundation that allows my generation to learn and dream freely. I hold that same appreciation for our current leadership, who continue carrying that legacy forward with steady care for our people and our future.",
            full: false,
            chips: [],
          },
          {
            num: "04 · ROOTS",
            title: "My Connection to Al Ain",
            body: "Al Ain is my hometown, and to me one of the most beautiful places in the UAE. Its calm pace, history, and landscape are part of who I am. Whenever I think of home, I think of Jebel Hafeet standing quietly over the city, the shaded paths of Al Ain Oasis, the open beauty of Green Mubazzarah, and the cultural and historical heritage woven through every corner of the city.",
            full: false,
            chips: ["Jebel Hafeet", "Al Ain Oasis", "Green Mubazzarah", "Cultural Heritage"],
          },
          {
            num: "05 · VISION",
            title: "My Vision for the Future",
            body: "Love for my country should mean more than words. My hope is to contribute positively to the UAE’s future through education, technology, artificial intelligence, innovation, and consistent hard work. Every skill I practice and every project I build today is a step toward becoming someone who gives back and makes my country proud.",
            full: true,
            chips: [],
          },
        ];

    uaeSlot.innerHTML = pillars
      .map(
        (p) => `
      <article class="uae-pillar${p.full ? " uae-pillar--full" : ""}">
        <span class="uae-pillar-num">${p.num}</span>
        <h3 class="uae-pillar-title">${p.title}</h3>
        <p class="uae-pillar-body">${p.body}</p>
        ${
          p.chips.length
            ? `<div class="uae-places">${p.chips.map((c) => `<span class="uae-place-chip">${c}</span>`).join("")}</div>`
            : ""
        }
      </article>`
      )
      .join("");
  }

  const live = document.getElementById("live-specs-slot");
  if (live) {
    const rows = isAr
      ? [["Field", "الذكاء الاصطناعي • لينكس • تطوير الويب"], ["Stage", "الصف الثاني عشر"], ["Now", "أتعلم وأبني"], ["Exploring", "Python • JavaScript • لينكس"], ["Building", "مشاريع ويب جديدة"]]
      : [["Field", "AI • Linux • Web Development"], ["Stage", "Grade 12"], ["Now", "Learning & Building"], ["Exploring", "Python • JavaScript • Linux"], ["Building", "New web projects"]];
    live.innerHTML = rows.map(([k, v]) => `<div class="spec-row"><div class="spec-label">${k}</div><div class="spec-value">${v}</div></div>`).join("");
  }

  const edu = document.getElementById("education-slot");
  if (edu) {
    const items = isAr
      ? [
          { num: "01 · حاليًا", title: "الثانوية العامة", desc: "الصف الثاني عشر — تركيز على مواد العلوم والرياضيات مع اهتمام كبير بالمهارات التقنية ذاتية التعلم." },
          { num: "02 · 2025 — الآن", title: "التعليم الذاتي", desc: "البرمجة • لينكس • AI — تعلّم ذاتي من الإنترنت: بناء مواقع، تجربة لينكس، واستخدام أدوات الذكاء الاصطناعي في المشاريع." },
        ]
      : [
          { num: "01 · Current", title: "High School", desc: "Grade 12 — focused on science and mathematics with strong attention to self-taught technical skills." },
          { num: "02 · 2025 — Now", title: "Self-Education", desc: "Programming • Linux • AI — self-learning online: building websites, trying Linux, and using AI tools in projects." },
        ];
    edu.innerHTML = items.map((x) => `<div class="matrix-cell"><span class="mono mono-red">${x.num}</span><h3>${x.title}</h3><p class="project-desc" style="margin-bottom:0;">${x.desc}</p></div>`).join("");
  }

  const skills = document.getElementById("skills-slot");
  if (skills) {
    const tiers = isAr
      ? [
          { num: "01", title: "ما تم تعلّمه واستخدامه", body: "HTML & CSS (مشاريع ومواقع حية) • Git & GitHub Pages (نشر مستودعات) • AI Tools (استخدام يومي للمشاريع) • ESP32 & OLED / 3D Print (نماذج أولية)." },
          { num: "02", title: "ما يُتعلّم حاليًا", body: "Python (تعلّم وتطبيق تدريجي) • JavaScript (بناء التفاعل) • Linux / KDE Plasma (تخصيص مستمر) • AI Agents (تجارب وأفكار أولية)." },
          { num: "03", title: "لم يُبدأ بعد", body: "Backend & Databases (هدف مستقبلي) • Mobile Native Apps (مرحلة لاحقة) • Cloud & DevOps (لم يُبدأ بعد)." },
        ]
      : [
          { num: "01", title: "Learned & Used", body: "HTML & CSS (used in live websites) • Git & GitHub Pages (deploying repos) • AI Tools (daily project building) • ESP32 & OLED / 3D Print (prototypes)." },
          { num: "02", title: "Currently Learning", body: "Python (step-by-step practice) • JavaScript (interactive web) • Linux / KDE Plasma (daily customization) • AI Agents (early concepts)." },
          { num: "03", title: "Not Started Yet", body: "Backend & Databases (future goal) • Mobile Native Apps (later stage) • Cloud & DevOps (not started yet)." },
        ];
    skills.innerHTML = tiers.map((x) => `<div class="highlight-card"><span class="mono mono-red">${x.num}</span><h3>${x.title}</h3><p>${x.body}</p></div>`).join("");
  }

  const nowAch = document.getElementById("now-ach-slot");
  if (nowAch) {
    const items = isAr
      ? [
          { num: "LIVE", title: "أبني الآن", body: "مشاريع ويب جديدة، تحسين مشروع ميزان، تجارب UAE AI Agent والروبوت الإماراتي، واستكشاف Python ولينكس." },
          { num: "REAL", title: "إنجازاتي", body: "نشر مواقع حية على GitHub Pages (my-web- وميزان)، بناء هيكل روبوت إماراتي مطبوع ثلاثي الأبعاد، والمشاركة في مشروع «من الكلام إلى لغة الإشارة» وتجربة ESP32 + OLED." },
        ]
      : [
          { num: "LIVE", title: "Building Now", body: "New web projects, iterating on Mizan, advancing UAE AI Agent & the 3D-printed robot, and exploring Python & Linux." },
          { num: "REAL", title: "Achievements", body: "Deployed live sites on GitHub Pages (my-web- & Mizan), built a 3D-printed Emirati robot prototype, and contributed to From Speech to Signs with an ESP32 + OLED test." },
        ];
    nowAch.innerHTML = items.map((x) => `<div class="matrix-cell"><span class="mono mono-red">${x.num}</span><h3>${x.title}</h3><p class="project-desc" style="margin-bottom:0;">${x.body}</p></div>`).join("");
  }

  const journey = document.getElementById("journey-slot");
  if (journey) {
    const steps = isAr
      ? [
          ["01", "بداية الفضول التقني", "استكشاف الحاسوب وفهم كيف تعمل البرامج والأنظمة."],
          ["02", "أول خطوات الويب", "تعلّم أساسيات HTML وCSS وفهم بنية الصفحات."],
          ["03", "التعلّم الذاتي العملي", "التجربة المستمرة وبناء مشاريع بسيطة للتطبيق الفعلي."],
          ["04", "تجربة لينكس", "الدخول إلى عالم Linux وتخصيص بيئة KDE Plasma."],
          ["05", "أدوات الذكاء الاصطناعي", "دمج أدوات AI في التعلّم وبناء أفكار الوكلاء الذكيين."],
          ["06", "النشر الحي عبر GitHub", "نشر مستودعات عامة ومواقع حية مثل my-web- وmizan-fitness."],
          ["07", "التجارب المادية والروبوتات", "العمل على وحدة ESP32 + OLED والروبوت المطبوع ثلاثي الأبعاد."],
          ["08", "الصف الثاني عشر — الآن", "تطوير Python وJavaScript ومواصلة بناء مشاريع أفضل كل يوم."],
        ]
      : [
          ["01", "Sparking Tech Curiosity", "Exploring computers and how software systems work."],
          ["02", "First Web Steps", "Learning HTML & CSS fundamentals and page structure."],
          ["03", "Hands-on Self-Learning", "Experimenting continuously with small practical builds."],
          ["04", "Trying Linux", "Stepping into Linux and customizing KDE Plasma."],
          ["05", "AI Tools & Ideas", "Using AI tools to learn faster and test agent ideas."],
          ["06", "Shipping on GitHub", "Publishing public repos and live sites like my-web- & mizan-fitness."],
          ["07", "Hardware & Robotics", "Testing ESP32 + OLED voice input and the 3D-printed robot."],
          ["08", "Grade 12 — Now", "Advancing Python & JavaScript and building every day."],
        ];
    journey.innerHTML = steps.map(([n, t, d]) => `<div class="highlight-card"><span class="mono mono-red">${n}</span><h3>${t}</h3><p>${d}</p></div>`).join("");
  }

  const wrap = document.getElementById("interest-matrix-slot");
  if (wrap) {
    const items = isAr
      ? [
          { num: "01", title: "اهتماماتي (5)", desc: "الذكاء الاصطناعي (AI) • تطوير الويب • Linux والمصادر المفتوحة • وكلاء الذكاء الاصطناعي • الروبوتات والتصميم." },
          { num: "02", title: "أهدافي المستقبلية", desc: "إتقان Python وJavaScript عبر مشاريع عملية، تطوير مشاريع ويب مفيدة، وتطوير UAE AI Agent و«من الكلام إلى لغة الإشارة»." },
        ]
      : [
          { num: "01", title: "Interests (5)", desc: "Artificial Intelligence • Web Development • Linux & Open Source • AI Agents • Robotics & Design." },
          { num: "02", title: "Future Goals", desc: "Master Python & JavaScript through practical builds, ship useful web tools, and advance UAE AI Agent & From Speech to Signs." },
        ];
    wrap.innerHTML = items.map((item) => `<div class="matrix-cell"><span class="mono mono-red">${item.num}</span><h3>${item.title}</h3><p class="project-desc" style="margin-bottom:0;">${item.desc}</p></div>`).join("");
  }
}

function openMarginModal(key) {
  const modal = document.getElementById("margin-modal");
  if (!modal) return;
  const lang = getLang();
  const data = SITE_DATA.margins[key]?.[lang];
  if (!data) return;

  const modalPhotoWrap = document.getElementById("modal-photo");
  const photoSrc = SITE_DATA.margins[key]?.photo;
  if (modalPhotoWrap) {
    if (photoSrc) {
      modalPhotoWrap.style.display = "flex";
      modalPhotoWrap.innerHTML = `<img src="${photoSrc}" alt="${data.title}">`;
    } else {
      modalPhotoWrap.style.display = "none";
      modalPhotoWrap.innerHTML = "";
    }
  }

  document.getElementById("modal-tag").textContent = data.tag;
  document.getElementById("modal-title").textContent = data.title;
  document.getElementById("modal-body").textContent = data.body;
  document.getElementById("modal-list").innerHTML = data.points
    .map((pt) => `<li class="mono" style="padding:10px 0; border-bottom:1px solid var(--rule); color:var(--ink);">${pt}</li>`)
    .join("");

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
}

function closeMarginModal() {
  const modal = document.getElementById("margin-modal");
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => setLang(btn.dataset.langBtn));
  });

  document.getElementById("bilingual-card-trigger")?.addEventListener("click", () => {
    setLang(getLang() === "en" ? "ar" : "en");
  });

  const menuBtn = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  document.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderWorkArchive(getLang());
    });
  });

  document.querySelectorAll("[data-margin-open]").forEach((btn) => {
    btn.addEventListener("click", () => openMarginModal(btn.dataset.marginOpen));
  });
  document.querySelectorAll("[data-modal-close]").forEach((btn) => {
    btn.addEventListener("click", closeMarginModal);
  });
  const modal = document.getElementById("margin-modal");
  if (modal) {
    modal.addEventListener("click", (e) => { if (e.target === modal) closeMarginModal(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMarginModal(); });
  }

  const copyBtn = document.getElementById("copy-portfolio-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const input = document.getElementById("portfolio-url-input");
      if (!input) return;
      try { await navigator.clipboard.writeText(input.value); } catch { input.select(); document.execCommand("copy"); }
      copyBtn.textContent = SITE_DATA.ui[getLang()].copiedBtn;
      setTimeout(() => { copyBtn.textContent = SITE_DATA.ui[getLang()].copyBtn; }, 1800);
    });
  }

  setLang(getLang());
});
