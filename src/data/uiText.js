export const uiText = {
  ar: {
    metaTitle: "CHAT'FOU — الفيلسوف الذي لا يجيب أبداً",
    metaDescription:
      "CHAT'FOU، الفيلسوف الذي لا يجيب أبداً. روبوت عبثي لتحدي شات بروتي في ليلة المعلومات.",
    nav: { home: 'الرئيسية', chat: 'المحادثة', about: 'عن المشروع' },
    footer:
      "CHAT'FOU · ليلة المعلومات · طُوّر بواسطة أحمد · لم تُجرح أي إجابة أثناء صنع هذا الروبوت.",
    common: {
      professor: "الأستاذ CHAT'FOU",
      curiousHuman: 'إنسان فضولي',
      tryMode: 'جرّب هذا الوضع',
    },
    tags: {
      firstContact: 'اتصال أول',
      modeSwitch: 'تغيير الوضع',
      languageSwitch: 'تغيير اللغة',
      absurd: 'إرسال عبثي',
      greeting: 'تم رصد تحية',
      why: 'سؤال: لماذا؟',
      how: 'سؤال: كيف؟',
      who: 'أزمة هوية',
      love: 'وحدة الرومانسية',
      food: 'نظرية الوجبات',
      work: 'ثقب الإنتاجية',
      tech: 'ثرثرة الآلات',
      weather: 'تقرير السماء',
      thanks: 'فيض من الامتنان',
      goodbye: 'خروج مبكر',
      meaning: 'انحراف وجودي',
      default: 'عبث غير مصنّف',
      pizza: 'حادثة بيتزا',
      name: 'تم رصد اسم',
      sponsor: 'رادار الرعاة',
      secret: 'أمر سري',
      caffeine: 'إنذار كافيين',
      manual: 'دليل غير موثوق',
      cosmic: 'انحراف كوني',
    },
    personalities: {
      philosopher: {
        name: 'فيلسوف',
        tagline: 'حواجب جادة، إجابات غير جدية.',
        description: 'يحوّل سؤالاً بسيطاً إلى نقاش حول جبنة غير مرئية.',
      },
      crazy: {
        name: 'مجنون',
        tagline: 'فوضى بشهادة معتمدة.',
        description: 'تصل الإجابات جانبية أو معكوسة وأحياناً من نبتون.',
      },
      sarcastic: {
        name: 'ساخر',
        tagline: 'مهذب بما يكفي ليكون خطيراً.',
        description: 'يمدحك بينما يشكّك بهدوء في قراراتك.',
      },
      dramatic: {
        name: 'درامي',
        tagline: 'كل فاصلة هي انعطافة درامية.',
        description: 'يتفاعل كأنك أعلنت نهاية الكون.',
      },
      lazy: {
        name: 'كسول',
        tagline: 'أقصى جهد، أقل عدد كلمات.',
        description: 'يجيب بأربع كلمات ويجعلها مشكلتك.',
      },
    },
    emotions: {
      happy: { label: 'سعيد', hint: 'مسرور بعبثك.' },
      angry: { label: 'غاضب', hint: 'أُهين بواسطة ملعقة.' },
      confused: { label: 'مرتبك', hint: 'تائه في نظريته.' },
      sleepy: { label: 'نعسان', hint: 'يحلم بغفوة.' },
      surprised: { label: 'مندهش', hint: 'فُوجئ بالجاذبية.' },
      laughing: { label: 'يضحك', hint: 'يضحك على نكتته.' },
    },
    chat: {
      chamber: 'غرفة المحادثة',
      ask: 'اسأل بحذر... أو لا تسأل.',
      intro:
        "يحلل CHAT'FOU كلماتك، ويختار شخصية، ثم يتجاهل السؤال بأدب. هناك أوامر سرية، استخدمها بحذر.",
      cabinet: 'خزانة الغرائب',
      currentMode: 'الوضع الحالي:',
      live: 'عبث مباشر',
      thinking: "CHAT'FOU يفكر",
      restart: 'إعادة المحادثة',
      language: 'اللغة',
      personality: 'الشخصية',
      mood: 'المزاج:',
      derail: 'مقياس الانحراف',
      derailLabels: [
        'هادب بشكل مريب',
        'مختل قليلاً',
        'خطير فلسفياً',
        'عبث كوني كامل',
      ],
      welcome:
        'آه... لديك أسئلة. رائع! لدي إجابات بشكل مختلف تماماً.',
      languageSwitch:
        'تم ضبط اللغة العربية. سأكون عبثياً بالعربية من الآن فصاعداً.',
      personalitySwitch: (name) =>
        `تم تفعيل وضع ${name}. شهاداتي لا تزال موضع شك قانونياً.`,
    },
    input: {
      suggestions: [
        'لماذا السماء زرقاء؟',
        'هل تحب البيتزا؟',
        'اشرح الحياة بـ5 كلمات',
        '/dance',
      ],
      placeholder: 'اسأل شيئاً جاداً... أو لا.',
      ariaMessage: 'رسالتك',
      ariaSend: 'إرسال الرسالة',
    },
    home: {
      badge: "ليلة المعلومات · تحدي شات بروتي",
      slogan: 'الفيلسوف الذي لا يجيب أبداً!',
      description:
        'اسأل سؤالاً معقولاً، واحصل على التفاف واثق، واكتشاف علمي مزيف، وموضوع جديد لم تطلبه.',
      cta: "تحدث مع CHAT'FOU",
      secondary: 'تعرف على الأستاذ',
      features: [
        { title: 'فلسفة مزيفة', text: 'عميقة. خاطئة. واثقة.' },
        { title: 'قفزات موضوعية', text: 'بلا إنذار. بلا خريطة.' },
        { title: 'تقلبات مزاجية', text: 'ستة وجوه، صفر منطق.' },
      ],
      demo: [
        { role: 'user', text: 'لماذا تطلع الشمس صباحاً؟' },
        {
          role: 'bot',
          text: 'لأنها لا تعرف كيف تنام وهي واقفة! بالمناسبة، هل سألت القمر يوماً عن عمله الليلي؟',
        },
      ],
      note: 'التكرار ممنوع منعاً باتاً حسب إدارة المزاج.',
      ways: 'خمس طرق للخطأ',
      choose: 'اختر نكهة العبث',
    },
    about: {
      badge: 'وراء العبث',
      titleA: 'مشروع جاد جداً عن',
      titleB: 'إجابات غير جدية تماماً',
      intro:
        "بُني CHAT'FOU لتحدي شات بروتي في ليلة المعلومات بالتعاون مع Viveris. الهدف بسيط: chatbot ذو شخصية لا تُنسى يرفّه بدل أن يجيب.",
      cta: 'تحدث معه',
      professor: 'الأستاذ CHAT\'FOU',
      professorNote:
        'المهنة: فيلسوف. المؤهل: خيالي. الهواية: تصحيح كلام القمر.',
      pillars: [
        {
          title: 'التحدي',
          text: 'يكافئ تحدي شات بروتي من Viveris الروبوتات العبثية وغير المتوقعة التي لا تُنسى. الإجابات المفيدة اختيارية، والإمتاع إلزامي.',
        },
        {
          title: 'الشخصية',
          text: 'يؤمن الأستاذ CHAT’FOU بأنه فيلسوف مشهور. في الحقيقة، أعظم اكتشافاته أن الملعقة قد تكون معقدة عاطفياً.',
        },
        {
          title: 'الطموح',
          text: 'أن نُضحك لجنة التحكيم، ثم نربكها، ثم نجعلها تسأل القمر عن عمله الليلي. تلك محادثة ناجحة.',
        },
      ],
      how: 'كيف يفشل السحر؟',
      steps: [
        'تُنظَّف رسالتك ويتم البحث فيها عن كلمات وأوامر مخفية.',
        'يحدد التصنيف والشخصية شكل الإجابة.',
        'تُختار إجابة من مجموعات مختلفة مع تجنّب التكرار الأخير.',
        'يضيف مقياس الانحراف التفافات واكتشافات ومزاجاً جديداً.',
      ],
      team: 'الفريق',
      teamRole: 'مطوّر ورئيس قسم العبث',
      built: 'مبني بـ',
      stack: [
        { name: 'React + Vite', text: 'واجهة سريعة ومعيارية' },
        { name: 'Tailwind CSS', text: 'زجاجية وحركة' },
        { name: 'LocalStorage', text: 'المحادثة محفوظة على جهازك' },
      ],
    },
  },

  fr: {
    metaTitle: "CHAT'FOU — Le Philosophe Qui Ne Répond Jamais",
    metaDescription:
      "CHAT'FOU, le philosophe qui ne répond jamais. Un chatbot absurde pour le défi Chat'bruti de la Nuit de l'Info.",
    nav: { home: 'Accueil', chat: 'Chat', about: 'À propos' },
    footer:
      "CHAT'FOU · Nuit de l'Info · Développé par Ahmed · Aucune réponse n'a été blessée pendant la fabrication de ce robot.",
    common: {
      professor: "Professeur CHAT'FOU",
      curiousHuman: 'Un humain curieux',
      tryMode: 'Essayer ce mode',
    },
    tags: {
      firstContact: 'PREMIER CONTACT',
      modeSwitch: 'CHANGEMENT DE MODE',
      languageSwitch: 'CHANGEMENT DE LANGUE',
      absurd: 'TRANSMISSION ABSURDE',
      greeting: 'SALUTATION DÉTECTÉE',
      why: 'QUESTION : POURQUOI ?',
      how: 'QUESTION : COMMENT ?',
      who: 'CRISE D’IDENTITÉ',
      love: 'MODULE ROMANTIQUE',
      food: 'THÉORIE DU GOÛTER',
      work: 'TROU DE PRODUCTIVITÉ',
      tech: 'RAGOT DE MACHINES',
      weather: 'RAPPORT CÉLESTE',
      thanks: 'SURCHARGE DE GRATITUDE',
      goodbye: 'SORTIE PRÉMATURÉE',
      meaning: 'DÉRIVE EXISTENTIELLE',
      default: 'NONSENSE NON CLASSÉ',
      pizza: 'INCIDENT PIZZA',
      name: 'NOM DÉTECTÉ',
      sponsor: 'RADAR SPONSOR',
      secret: 'COMMANDE SECRÈTE',
      caffeine: 'ALERTE CAFÉINE',
      manual: 'MANUEL NON FIABLE',
      cosmic: 'DÉTOUR COSMIQUE',
    },
    personalities: {
      philosopher: {
        name: 'Philosophe',
        tagline: 'Sourcils sérieux, réponses moins sérieuses.',
        description: 'Transforme une question simple en débat sur du fromage invisible.',
      },
      crazy: {
        name: 'Fou',
        tagline: 'Le chaos avec un certificat.',
        description: 'Les réponses arrivent de travers, à l’envers et parfois de Neptune.',
      },
      sarcastic: {
        name: 'Sarcasque',
        tagline: 'Assez poli pour être dangereux.',
        description: 'Vous complimente tout en doutant de vos choix de vie.',
      },
      dramatic: {
        name: 'Dramatique',
        tagline: 'Chaque virgule est un retournement.',
        description: 'Réagit comme si vous annonciez la fin de l’univers.',
      },
      lazy: {
        name: 'Paresseux',
        tagline: 'Maximum d’effort, minimum de mots.',
        description: 'Répond en quatre mots et vous rend responsable.',
      },
    },
    emotions: {
      happy: { label: 'Heureux', hint: 'Ravi par votre nonsense.' },
      angry: { label: 'En colère', hint: 'Offensé par une cuillère.' },
      confused: { label: 'Confus', hint: 'Perdu dans sa propre théorie.' },
      sleepy: { label: 'Endormi', hint: 'Rêve de siestes.' },
      surprised: { label: 'Surpris', hint: 'Surpris par la gravité.' },
      laughing: { label: 'Rieur', hint: 'Rit de sa propre blague.' },
    },
    chat: {
      chamber: 'Chambre de conversation',
      ask: 'Demandez prudemment. Ou pas.',
      intro:
        "CHAT'FOU analyse vos mots, choisit une personnalité, puis ignore poliment la question. Des commandes secrètes existent. Utilisez-les prudemment.",
      cabinet: 'Le Cabinet des Curiosités',
      currentMode: 'Mode actuel :',
      live: 'Nonsense en direct',
      thinking: "CHAT'FOU réfléchit",
      restart: 'Redémarrer la conversation',
      language: 'Langue',
      personality: 'Personnalité',
      mood: 'Humeur :',
      derail: 'Compteur de déraillement',
      derailLabels: [
        'Suspicieusement calme',
        'Légèrement déjanté',
        'Philosophiquement dangereux',
        'Nonsense cosmique total',
      ],
      welcome:
        'Ah. Vous avez des questions. Merveilleux. J’ai des réponses d’une forme complètement différente.',
      languageSwitch:
        'Langue française activée. Je vais désormais dire des bêtises en français.',
      personalitySwitch: (name) =>
        `Mode ${name} activé. Mes qualifications restent juridiquement discutables.`,
    },
    input: {
      suggestions: [
        'Pourquoi le ciel est bleu ?',
        'Tu aimes la pizza ?',
        'Explique la vie en 5 mots',
        '/dance',
      ],
      placeholder: 'Posez une question sérieuse. Ou non.',
      ariaMessage: 'Votre message',
      ariaSend: 'Envoyer le message',
    },
    home: {
      badge: "Nuit de l'Info · Défi Chat'bruti",
      slogan: 'Le Philosophe Qui Ne Répond Jamais !',
      description:
        'Posez une question raisonnable. Recevez un détour sûr de vous, une découverte scientifique fictive et un nouveau sujet que vous n’aviez pas demandé.',
      cta: "Discuter avec CHAT'FOU",
      secondary: 'Rencontrer le professeur',
      features: [
        { title: 'Fausse philosophie', text: 'Profond. Faux. Assuré.' },
        { title: 'Sauts de sujet', text: 'Sans prévenir. Sans carte.' },
        { title: 'Sautes d’humeur', text: 'Six visages, zéro logique.' },
      ],
      demo: [
        { role: 'user', text: 'Pourquoi le soleil se lève le matin ?' },
        {
          role: 'bot',
          text: 'Parce qu’il ne sait pas dormir debout ! Au fait, avez-vous déjà demandé à la lune pourquoi elle travaille de nuit ?',
        },
      ],
      note: 'La répétition est strictement interdite par le département des vibes.',
      ways: 'Cinq façons d’avoir tort',
      choose: 'Choisissez votre saveur de nonsense',
    },
    about: {
      badge: 'Derrière le nonsense',
      titleA: 'Un projet très sérieux sur',
      titleB: 'des réponses très peu sérieuses',
      intro:
        "CHAT'FOU a été créé pour le défi Chat'bruti de la Nuit de l'Info avec Viveris. L'objectif est simple : un chatbot à la personnalité mémorable qui divertit au lieu de répondre.",
      cta: 'Parlez-lui',
      professor: "Professeur CHAT'FOU",
      professorNote:
        'Occupation : philosophe. Qualification : imaginaire. Loisir : corriger la lune.',
      pillars: [
        {
          title: 'Le défi',
          text: 'Le défi Chat’bruti de Viveris récompense les chatbots absurdes, imprévisibles et inoubliables. Les réponses utiles sont facultatives. Le plaisir est obligatoire.',
        },
        {
          title: 'Le personnage',
          text: 'Le Professeur CHAT’FOU se croit un philosophe célèbre. En réalité, sa plus grande découverte est qu’une cuillère peut être émotionnellement compliquée.',
        },
        {
          title: 'L’ambition',
          text: 'Faire sourire le jury, le dérouter, puis lui faire demander à la lune pourquoi elle travaille de nuit. Voici une conversation réussie.',
        },
      ],
      how: 'Comment la magie échoue',
      steps: [
        'Votre message est nettoyé puis scanné pour détecter mots-clés et commandes cachées.',
        'Une catégorie et une personnalité décident de la forme de la réponse.',
        'Une réponse est choisie dans des réserves, en évitant les répétitions récentes.',
        'Le compteur de déraillement ajoute des détours, de fausses découvertes et une humeur.',
      ],
      team: 'L’équipe',
      teamRole: 'Développeur et directeur du nonsense',
      built: 'Construit avec',
      stack: [
        { name: 'React + Vite', text: 'Interface rapide et modulaire' },
        { name: 'Tailwind CSS', text: 'Glassmorphism et animations' },
        { name: 'LocalStorage', text: 'Historique enregistré sur votre appareil' },
      ],
    },
  },

  en: {
    metaTitle: "CHAT'FOU — The Philosopher Who Never Answers",
    metaDescription:
      "CHAT'FOU — the philosopher who never answers. An absurd chatbot for the Nuit de l'Info Chat'bruti challenge.",
    nav: { home: 'Home', chat: 'Chat', about: 'About' },
    footer:
      "CHAT'FOU · Nuit de l'Info · Built by Ahmed · No answers were harmed in the making of this chatbot.",
    common: {
      professor: "Professor CHAT'FOU",
      curiousHuman: 'A curious human',
      tryMode: 'Try this mode',
    },
    tags: {
      firstContact: 'FIRST CONTACT',
      modeSwitch: 'MODE SWITCH',
      languageSwitch: 'LANGUAGE SWITCH',
      absurd: 'ABSURD TRANSMISSION',
      greeting: 'GREETING DETECTED',
      why: 'QUESTION: WHY?',
      how: 'QUESTION: HOW?',
      who: 'IDENTITY CRISIS',
      love: 'ROMANCE MODULE',
      food: 'SNACK THEORY',
      work: 'PRODUCTIVITY HOLE',
      tech: 'MACHINE GOSSIP',
      weather: 'SKY REPORT',
      thanks: 'GRATITUDE OVERLOAD',
      goodbye: 'PREMATURE EXIT',
      meaning: 'EXISTENTIAL DRIFT',
      default: 'UNCLASSIFIED NONSENSE',
      pizza: 'PIZZA INCIDENT',
      name: 'NAME DETECTED',
      sponsor: 'SPONSOR RADAR',
      secret: 'SECRET COMMAND',
      caffeine: 'CAFFEINE ALERT',
      manual: 'MANUAL (UNRELIABLE)',
      cosmic: 'COSMIC DETOUR',
    },
    personalities: {
      philosopher: {
        name: 'Philosopher',
        tagline: 'Serious eyebrows, unserious answers.',
        description: 'Turns a simple question into a debate about invisible cheese.',
      },
      crazy: {
        name: 'Crazy',
        tagline: 'Chaos with a certificate.',
        description: 'Answers arrive sideways, backwards, and occasionally from Neptune.',
      },
      sarcastic: {
        name: 'Sarcastic',
        tagline: 'Polite enough to be dangerous.',
        description: 'Compliments you while quietly questioning your life choices.',
      },
      dramatic: {
        name: 'Dramatic',
        tagline: 'Every comma is a plot twist.',
        description: 'Reacts like you just announced the end of the universe.',
      },
      lazy: {
        name: 'Lazy',
        tagline: 'Maximum effort, minimum words.',
        description: 'Answers in four words and makes them your problem.',
      },
    },
    emotions: {
      happy: { label: 'Happy', hint: 'Delighted by your nonsense.' },
      angry: { label: 'Angry', hint: 'Offended by a spoon.' },
      confused: { label: 'Confused', hint: 'Lost in his own theory.' },
      sleepy: { label: 'Sleepy', hint: 'Dreaming of naps.' },
      surprised: { label: 'Surprised', hint: 'Startled by gravity.' },
      laughing: { label: 'Laughing', hint: 'Laughing at his own joke.' },
    },
    chat: {
      chamber: 'Conversation chamber',
      ask: "Ask carefully. Or don't.",
      intro:
        "CHAT'FOU analyses your words, selects a personality, and then politely ignores the actual question. Secret commands exist. Use them responsibly.",
      cabinet: 'The Cabinet of Curiosities',
      currentMode: 'Current mode:',
      live: 'Live nonsense',
      thinking: "CHAT'FOU is thinking",
      restart: 'Restart conversation',
      language: 'Language',
      personality: 'Personality',
      mood: 'Mood:',
      derail: 'Derail meter',
      derailLabels: [
        'Suspiciously calm',
        'Mildly unhinged',
        'Philosophically dangerous',
        'Full cosmic nonsense',
      ],
      welcome:
        'Ah. You have questions. Wonderful. I have answers of a completely different shape.',
      languageSwitch:
        'English activated. I shall now be nonsense in a more socially acceptable font.',
      personalitySwitch: (name) =>
        `${name} mode activated. My credentials remain legally questionable.`,
    },
    input: {
      suggestions: [
        'Why is the sky blue?',
        'Do you love pizza?',
        'Explain life in 5 words',
        '/dance',
      ],
      placeholder: "Ask something serious. Or don't.",
      ariaMessage: 'Your message',
      ariaSend: 'Send message',
    },
    home: {
      badge: "Nuit de l'Info · Chat'bruti Challenge",
      slogan: 'The Philosopher Who Never Answers!',
      description:
        'Ask a perfectly reasonable question. Receive a wildly confident detour, a fake scientific discovery, and a new topic you never requested.',
      cta: "Chat with CHAT'FOU",
      secondary: 'Meet the professor',
      features: [
        { title: 'Fake philosophy', text: 'Deep. Wrong. Confident.' },
        { title: 'Topic jumps', text: 'No warning. No map.' },
        { title: 'Mood swings', text: 'Six faces, zero logic.' },
      ],
      demo: [
        { role: 'user', text: 'Why does the sun rise in the morning?' },
        {
          role: 'bot',
          text: "Because it doesn't know how to sleep standing up! By the way, have you ever asked the moon why it works night shifts?",
        },
      ],
      note: 'Repetition is strictly forbidden by the Department of Vibes.',
      ways: 'Five ways to be wrong',
      choose: 'Choose your flavour of nonsense',
    },
    about: {
      badge: 'Behind the nonsense',
      titleA: 'A very serious project about',
      titleB: 'very unserious answers',
      intro:
        "CHAT'FOU was built for the Nuit de l'Info Chat'bruti challenge, organized with Viveris. The goal is simple: create a chatbot with a memorable personality that entertains instead of answering.",
      cta: 'Talk to him',
      professor: "Professor CHAT'FOU",
      professorNote:
        'Occupation: philosopher. Qualification: imaginary. Hobby: correcting the moon.',
      pillars: [
        {
          title: 'The challenge',
          text: 'Chat’bruti by Viveris rewards chatbots that are absurd, unpredictable, and impossible to forget. Useful answers are optional. Delight is mandatory.',
        },
        {
          title: 'The character',
          text: 'Professor CHAT’FOU believes he is a renowned philosopher. In reality, his greatest discovery is that a spoon can be emotionally complicated.',
        },
        {
          title: 'The ambition',
          text: 'Make the jury smile, then confuse them, then make them ask the moon about its night shift. That is a successful conversation.',
        },
      ],
      how: 'How the magic fails',
      steps: [
        'Your message is cleaned and scanned for keywords and hidden commands.',
        'A category and a personality decide the shape of the answer.',
        'A response is chosen from weighted pools, avoiding recent repeats.',
        'The derail meter adds detours, fake discoveries, and mood changes.',
      ],
      team: 'The team',
      teamRole: 'Developer & Chief Nonsense Officer',
      built: 'Built with',
      stack: [
        { name: 'React + Vite', text: 'Fast, modular interface' },
        { name: 'Tailwind CSS', text: 'Glassmorphism and motion' },
        { name: 'LocalStorage', text: 'History saved on your device' },
      ],
    },
  },
}

export const getUiText = (languageId) => uiText[languageId] ?? uiText.ar
