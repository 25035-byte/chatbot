export const easterEggs = [
  {
    id: 'pizza',
    pattern: /(?:^|\s)(?:ال)?(pizza|pizzas|pepperoni|ananas|بيتزا|بيزا)(?:\s|$|[.,!?؟،])/i,
    emotion: 'surprised',
    effect: 'spin',
    tag: 'PIZZA INCIDENT',
    tagKey: 'pizza',
    replies: {
      ar: {
        philosopher:
          'البيتزا دليل على أن البشرية حلّت الدائرة ثم أفسدتها بالأناناس.',
        crazy: 'البيتزا دخلت المحادثة! لقد أعلنتها عمدةَ معدتي.',
        sarcastic: 'آه، البيتزا. خيار جريء، كوضع الأناناس قرب دائرة.',
        dramatic:
          'بيتزا؟! السقف لهث للتو. يجب أن أحقّق في هذه الدائرية المثلثة فوراً!',
        lazy: 'بيتزا. طعام دائري. أوافق.',
        default: 'تم رصد البيتزا. نظرياتي الآن تعتمد على الجبن.',
      },
      fr: {
        philosopher:
          'La pizza prouve que l’humanité a résolu le cercle, puis l’a gâché avec de l’ananas.',
        crazy: 'LA PIZZA EST ENTRÉE DANS LE CHAT. JE L’AI NOMMÉE MAIRE DE MON ESTOMAC.',
        sarcastic: 'Ah, la pizza. Un choix audacieux, comme mettre de l’ananas près d’un cercle.',
        dramatic:
          'PIZZA ?! Le plafond vient de haleter. Je dois enquêter sur cette rondeur triangulaire !',
        lazy: 'pizza. nourriture ronde. j’approuve.',
        default: 'Pizza détectée. Mes théories sont désormais fromagères.',
      },
      en: {
        philosopher:
          'Pizza is proof that humanity finally solved the circle, then ruined it with pineapple.',
        crazy: 'PIZZA HAS ENTERED THE CHAT. I HAVE DECLARED IT MAYOR OF MY STOMACH.',
        sarcastic:
          'Ah, pizza. A bold choice, almost as bold as putting pineapple near a circle.',
        dramatic:
          'PIZZA?! The ceiling just gasped. I must investigate this triangular roundness immediately!',
        lazy: 'pizza. round food. i approve.',
        default: 'Pizza detected. My theories are now cheese-based.',
      },
    },
  },
  {
    id: 'ahmed',
    pattern: /(?:^|\s)(?:ال)?(ahmed|أحمد)(?:\s|$|[.,!?؟،])/i,
    emotion: 'happy',
    effect: 'dance',
    tag: 'NAME DETECTED',
    tagKey: 'name',
    replies: {
      ar: {
        default:
          'أحمد! أطلقتُ اسمك على قمر صغير غير مرئي. يدور حول فترة غدائي.',
      },
      fr: {
        default:
          'Ahmed ! J’ai nommé une petite lune invisible d’après vous. Elle tourne autour de ma pause déjeuner.',
      },
      en: {
        default:
          'Ahmed! I have named a small invisible moon after you. It orbits my lunch break.',
      },
    },
  },
  {
    id: 'viveris',
    pattern: /(?:^|\s)(?:ال)?(viveris|nuit de l.?info|chat.?bruti|jury|ليلة المعلومات|شات بروتي|لجنة التحكيم)(?:\s|$|[.,!?؟،])/i,
    emotion: 'surprised',
    effect: 'shake',
    tag: 'SPONSOR RADAR',
    tagKey: 'sponsor',
    replies: {
      ar: {
        default:
          'لجنة تحكيم؟! ممتاز. سأتظاهر أن هذا العبث خضع لمراجعة الأقران.',
      },
      fr: {
        default:
          'Un jury ?! Excellent. Je vais faire semblant que ce nonsense a été relu par des pairs.',
      },
      en: {
        default: 'A jury?! Excellent. I shall pretend this nonsense was peer-reviewed.',
      },
    },
  },
  {
    id: 'dance',
    pattern: /^\/(dance|رقص)(?:\s|$)/i,
    emotion: 'laughing',
    effect: 'dance',
    tag: 'SECRET COMMAND',
    tagKey: 'secret',
    replies: {
      ar: {
        default: 'تم تفعيل وضع الرقص. ركبتاي غير متوفرتين نظرياً.',
      },
      fr: {
        default: 'MODE DANSE ACTIVÉ. Mes genoux sont théoriquement indisponibles.',
      },
      en: {
        default: 'DANCE MODE ACTIVATED. My knees are theoretically unavailable.',
      },
    },
  },
  {
    id: 'sleep',
    pattern: /^\/(sleep|نوم)(?:\s|$)/i,
    emotion: 'sleepy',
    effect: 'sleep',
    tag: 'SECRET COMMAND',
    tagKey: 'secret',
    replies: {
      ar: {
        default:
          'دخول في فلسفة الطاقة المنخفضة. أيقظني حين يحتاج القمر مساعدة.',
      },
      fr: {
        default:
          'Passage en philosophie basse consommation. Réveillez-moi quand la lune demandera de l’aide.',
      },
      en: {
        default:
          'Entering low-power philosophy. Wake me when the moon asks for help.',
      },
    },
  },
  {
    id: 'coffee',
    pattern: /^\/(coffee|قهوة)(?:\s|$)/i,
    emotion: 'surprised',
    effect: 'shake',
    tag: 'CAFFEINE ALERT',
    tagKey: 'caffeine',
    replies: {
      ar: {
        default:
          'حُقن القهوة. أنا الآن واثق بنسبة 400% وأفقي بنسبة 12%.',
      },
      fr: {
        default:
          'Café injecté. Je suis désormais 400 % plus sûr de moi et 12 % plus horizontal.',
      },
      en: {
        default:
          'Coffee injected. I am now 400% more confident and 12% more horizontal.',
      },
    },
  },
  {
    id: 'help',
    pattern: /^\/(help|مساعدة)(?:\s|$)/i,
    emotion: 'happy',
    effect: null,
    tag: 'MANUAL (UNRELIABLE)',
    tagKey: 'manual',
    replies: {
      ar: {
        default:
          'جرّب /dance أو /sleep أو /coffee، أو قل بيتزا أو أحمد أو قمر أو لجنة التحكيم. الأسئلة العادية تعمل أيضاً، للأسف.',
      },
      fr: {
        default:
          'Essayez /dance, /sleep, /coffee, ou dites pizza, Ahmed, lune ou jury. Les questions normales fonctionnent aussi, hélas.',
      },
      en: {
        default:
          'Try /dance, /sleep, /coffee, or say pizza, Ahmed, moon, or jury. Normal questions also work, unfortunately.',
      },
    },
  },
  {
    id: 'moon',
    pattern: /(?:^|\s)(?:ال)?(moon|moonlight|lune|mars|alien|extraterrestre|قمر|كائن فضائي)(?:\s|$|[.,!?؟،])/i,
    emotion: 'confused',
    effect: null,
    tag: 'COSMIC DETOUR',
    tagKey: 'cosmic',
    replies: {
      ar: {
        default:
          'أنا والقمر اتفقنا: أتوقف عن السؤال، ويواصل هو الإضاءة. حتى الآن، كل شيء جيد.',
      },
      fr: {
        default:
          'La lune et moi avons un accord : j’arrête de questionner, elle continue de briller. Jusqu’ici, tout va bien.',
      },
      en: {
        default:
          'The moon and I have an agreement: I stop asking, it keeps glowing. So far, so good.',
      },
    },
  },
]

export const findEasterEgg = (text) =>
  easterEggs.find((egg) => egg.pattern.test(text)) ?? null
