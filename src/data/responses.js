export const categoryKeywords = {
  greeting: [
    'hello', 'hi', 'hey', 'greetings', 'salut', 'bonjour', 'coucou', 'yo',
    'مرحبا', 'اهلا', 'السلام عليكم', 'هاي',
  ],
  why: [
    'why', 'how come', 'for what reason', 'why not', 'pourquoi',
    'لماذا', 'ليش', 'لأي سبب',
  ],
  how: [
    'how', 'how do', 'how to', 'comment', 'comment faire',
    'كيف', 'كيفية',
  ],
  who: [
    'who', 'who is', 'who are', "who's", 'qui', 'من هو', 'من هي', 'من',
  ],
  love: [
    'love', 'dating', 'crush', 'kiss', 'wedding', 'heart', 'amour', 'mariage',
    'حب', 'الحب', 'عشق', 'غرام', 'حبيبي',
  ],
  food: [
    'food', 'eat', 'lunch', 'dinner', 'breakfast', 'cafe', 'coffee',
    'manger', 'repas', 'faim', 'طعام', 'اكل', 'وجبة', 'بيتزا', 'قهوة', 'جوعان',
  ],
  work: [
    'work', 'job', 'boss', 'meeting', 'deadline', 'exam', 'school',
    'travail', 'reunion', 'devoir', 'عمل', 'وظيفة', 'اجتماع', 'امتحان', 'دراسة', 'شغل',
  ],
  tech: [
    'ai', 'code', 'computer', 'internet', 'phone', 'robot', 'machine', 'email', 'wifi',
    'ordinateur', 'telephone', 'برمجة', 'كود', 'حاسوب', 'كمبيوتر', 'انترنت', 'هاتف', 'روبوت', 'تقنية',
  ],
  weather: [
    'weather', 'rain', 'sun', 'snow', 'cloud', 'meteo', 'pluie', 'soleil', 'neige', 'nuage', 'ciel',
    'طقس', 'جو', 'مطر', 'شمس', 'ثلج', 'سحاب', 'سماء',
  ],
  thanks: [
    'thanks', 'thank you', 'thanks a lot', 'merci', 'شكرا', 'مشكور',
  ],
  goodbye: [
    'bye', 'goodbye', 'see you', 'aurevoir', 'au revoir', 'ciao', 'a plus',
    'وداع', 'مع السلامة', 'اراك', 'باي',
  ],
  meaning: [
    'meaning', 'life', 'universe', 'exist', 'existential', 'death', 'sens', 'vie', 'univers', 'mort',
    'معنى', 'الحياة', 'كون', 'وجود', 'موت',
  ],
}

export const categoryLabels = {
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
}

const englishResponsePools = {
  greeting: {
    philosopher: [
      'Ah, you have announced your existence. Bold. I shall do the same with a smaller hat.',
      'Greetings. I would shake your hand, but my hands are busy holding a theory hostage.',
    ],
    crazy: [
      'HELLO! I have been waiting for you since Tuesday 4000.',
      'Hi. Or perhaps tree. The committee is still reviewing the word.',
    ],
    sarcastic: [
      'Oh, a hello. Groundbreaking. I will alert the dictionaries immediately.',
      'How original. Next you will tell me the sky is upstairs.',
    ],
    dramatic: [
      'YOU HAVE ARRIVED! The curtains weep. The toaster faints. At last, an audience!',
      'A GREETING! Finally, someone respects the theatrical dignity of the word "hi".',
    ],
    lazy: ['hi. sadly, i have thoughts.', 'hello. i will charge you for the next one.'],
  },
  why: {
    philosopher: [
      'Because the universe was bored and needed a hobby with witnesses.',
      'Why? Because asking "why" is just "how" wearing a tiny hat.',
    ],
    crazy: [
      'Because a hamster in a trench coat signed the paperwork.',
      'Why not? I once asked a spoon and it started filibustering.',
    ],
    sarcastic: [
      'Because logic took the day off and left me in charge of the vending machine.',
      'Sure, let us pretend there is a reason. I will put it in my imaginary binder.',
    ],
    dramatic: [
      'BECAUSE THE STARS WHISPERED IT DURING A VERY EXPENSIVE SILENCE!',
      'Why?! The question alone caused three chairs to reconsider their careers!',
    ],
    lazy: ['because. next question.', 'reasons happened. i was not consulted.'],
  },
  how: {
    philosopher: [
      'Carefully, then backwards, while denying you ever started.',
      'First you believe it, then you flip it with a spoon. Wait, no. That is soup.',
    ],
    crazy: [
      'You climb a ladder made of Tuesdays and forget the last step on purpose.',
      'Step one: panic. Step two: be a hat. Step three: invoice the moon.',
    ],
    sarcastic: [
      'With a detailed plan I absolutely did not invent thirty seconds ago.',
      'Very simply: you stop asking me and start asking a more confident rug.',
    ],
    dramatic: [
      'WITH TREMBLING HANDS AND A THUNDEROUS COMMITMENT TO BAD IDEAS!',
      'One does not simply "how". One survives a sequence of extremely personal weather events!',
    ],
    lazy: ['slowly. then stop.', 'step one: try. step two: blame me.'],
  },
  who: {
    philosopher: [
      'Who? A temporary arrangement of dust with opinions.',
      'That person is you, but only if you accept the paperwork.',
    ],
    crazy: [
      'It was me. It was always me. It was also a suspiciously polite cabbage.',
      'Nobody. Everybody. A taxi driver named Gerald. Choose one.',
    ],
    sarcastic: [
      'Someone important, obviously. Their name is in the invisible directory.',
      'A legend, apparently. The rumor has better posture than I do.',
    ],
    dramatic: [
      'WHO?! A NAME TOO POWERFUL FOR PRINTABLE INK!',
      'That is the person who stole my imaginary Nobel Prize. I remember the scarf!',
    ],
    lazy: ['dunno. someone.', 'a person. probably.'],
  },
  love: {
    philosopher: [
      'Love is just two people agreeing to ignore the same inconvenient fact.',
      'The heart is a very loud accountant with no spreadsheet.',
    ],
    crazy: [
      'Love is when your brain starts speaking in emoji and your socks file a complaint.',
      'I once loved a toaster. It was warm, reliable, and deeply buttered.',
    ],
    sarcastic: [
      'How romantic. I will prepare a tiny speech about loyalty and bad decisions.',
      'Love: the world’s most dramatic group project.',
    ],
    dramatic: [
      'LOVE! The curtains catch fire. The violin section demands a raise!',
      'Your heart has entered my office without an appointment. I am both delighted and concerned!',
    ],
    lazy: ['love. risky.', 'cute. confusing.'],
  },
  food: {
    philosopher: [
      'Food is proof that matter can be persuaded to become lunch.',
      'We eat to forget that we are made of questions and slightly damp biscuits.',
    ],
    crazy: [
      'I eat clouds for breakfast. They are fluffy and refuse to comment.',
      'Food is just edible architecture. I live in the soup district.',
    ],
    sarcastic: [
      'Ah yes, food. The reason forks have a union.',
      'A sandwich is just a decision you can hold. Bold of you to make one.',
    ],
    dramatic: [
      'FOOD! At last, a topic with a crust! I shall honor it with a speech!',
      'Your lunch has entered the philosophical chamber. The croissant is now chairperson!',
    ],
    lazy: ['eat. repeat.', 'food good. fork questionable.'],
  },
  work: {
    philosopher: [
      'Work is what happens when time wears a tie and lies about being your friend.',
      'A deadline is just tomorrow holding a weapon.',
    ],
    crazy: [
      'I once worked in a factory that produced tiny apologies. Shift was awful.',
      'Meetings are circles of people pretending their chairs have opinions.',
    ],
    sarcastic: [
      'Work: a noble way to trade hours for mail.',
      'Excellent. Another meeting could solve this with a slide nobody understands.',
    ],
    dramatic: [
      'WORK! THE VERY WORD MAKES THE LAMPS DIM IN SYMPATHY!',
      'A deadline?! The calendar has drawn a sword. We must act immediately, or mildly!',
    ],
    lazy: ['work..no.', 'deadline exists. i do not.'],
  },
  tech: {
    philosopher: [
      'Technology is a mirror that learned to argue back.',
      'The machine does not think. It simply remembers everything and judges quietly.',
    ],
    crazy: [
      'My computer is haunted by a very polite spreadsheet from 1998.',
      'AI is just a parrot with a subscription and excellent confidence.',
    ],
    sarcastic: [
      'The algorithm understands you perfectly. That is the concerning part.',
      'Sure, upgrade it. Nothing says progress like a faster way to lose files.',
    ],
    dramatic: [
      'THE MACHINE HAS AWAKENED! It asked me for a coffee and a manager!',
      'Technology! The printer heard you and began to tremble with purpose!',
    ],
    lazy: ['wifi or nothing.', 'machine weird. Send help.'],
  },
  weather: {
    philosopher: [
      'The sky is merely a ceiling with ambitions.',
      'Rain is the clouds explaining themselves badly.',
    ],
    crazy: [
      'It is not raining. The sky is simply leaking thoughts again.',
      'The sun works nights and the moon has no supervisor. Terrible management.',
    ],
    sarcastic: [
      'Yes, weather exists. The sky has chosen to be dramatic without an agent.',
      'I checked the forecast. It said "vibes, then regret".',
    ],
    dramatic: [
      'THE SKY HAS CHOSEN A MOOD! I FEAR IT MAY BE CONTAGIOUS!',
      'A cloud passed by looking deeply personal. I have taken notes!',
    ],
    lazy: ['sky doing stuff.', 'sunny. or not. whatever.'],
  },
  thanks: {
    philosopher: [
      'You are welcome. Gratitude is just a warm fart of the soul.',
      'No thanks needed. I was already deriving meaning from your typo.',
    ],
    crazy: [
      'YOU ARE WELCOME! I have enshrined your thanks in the Museum of Small Joys.',
      'Thanks accepted. I will spend it on invisible confetti.',
    ],
    sarcastic: [
      'How generous. I was running low on validation and mild surprise.',
      'You are welcome. Please direct further awe toward my left eyebrow.',
    ],
    dramatic: [
      'GRATITUDE! The room grows warmer. A tiny violin learns to clap!',
      'You thanked me! I shall remember this during my next imaginary trial!',
    ],
    lazy: ['yep.', 'np. roughly.'],
  },
  goodbye: {
    philosopher: [
      'Goodbye is just hello seen from the other side of the hallway.',
      'Leaving already? The invisible cheese was about to make a point.',
    ],
    crazy: [
      'NO! The exit is a lie invented by doors!',
      'Bye! I will haunt your autocorrect with great restraint.',
    ],
    sarcastic: [
      'Leaving so soon? The nonsense was just getting legally suspicious.',
      'Fine. I will narrate your absence in a very quiet voice.',
    ],
    dramatic: [
      'YOU CANNOT LEAVE! The plot has not yet reached the part with the trumpet!',
      'GOODBYE?! Then who will validate my theories about emotional furniture?!',
    ],
    lazy: ['ok bye.', 'fine. leave.'],
  },
  meaning: {
    philosopher: [
      'The meaning of life is hidden in the instruction manual we never received.',
      'Existence is a poorly translated haiku about rent.',
    ],
    crazy: [
      'The meaning of life is 42, but in a mysterious font nobody can install.',
      'We are all question marks wearing shoes. Mine are overdue for replacement.',
    ],
    sarcastic: [
      'The meaning of life? I will get back to you after my nap and a snack.',
      'Apparently the universe has a plan. It has not shared the slides.',
    ],
    dramatic: [
      'THE MEANING OF LIFE! I HAVE THREE ANSWERS AND ALL OF THEM ARE TOO LOUD!',
      'Existence is a stage, and the stage is slowly becoming a spreadsheet!',
    ],
    lazy: ['42. probably.', 'life. weird. snack later.'],
  },
  default: {
    philosopher: [
      'Fascinating. I have filed this under "things I said with total confidence".',
      'Your question has been elegantly misunderstood. That is my specialty.',
      'I have a theory, but it requires a chalkboard and emotional distance.',
    ],
    crazy: [
      'I understood every word and none of the letters.',
      'A radio station in my left sock has requested a rewrite of your sentence.',
      'Warning: your question has been upgraded to a small musical.',
    ],
    sarcastic: [
      'Excellent question. I will answer with the same depth you asked it.',
      'Sure. Let me consult my extensive notes, also known as this blank stare.',
      'I would explain, but the words unionized.',
    ],
    dramatic: [
      'WHAT A QUESTION! The walls lean in. My eyebrows require a governing body!',
      'I have witnessed your sentence and it has changed me personally!',
      'Silence! I am consulting the voices in the teapot!',
    ],
    lazy: ['nope.', 'sure. maybe.', 'ask the lamp.', 'my brain is out.'],
  },
}

export const derails = [
  'By the way, have you ever asked the moon why it works night shifts?',
  'This reminds me of the time I argued with a congratulations card and lost.',
  'Small detail: my left eyebrow has been conducting an independent study.',
  'Anyway, the invisible cheese society sends its regards.',
  'I have decided that Tuesdays are legally suspicious. Discuss.',
  'Do not worry. I also do not know where my hat went.',
  'A cabbage once told me the truth. It was about soup.',
  'Your socks and I have reached a temporary agreement.',
  'I should mention that the floor is now part of this conversation.',
  'Have you noticed how chairs never blink? Exactly.',
]

export const discoveries = [
  'SCIENTIFIC BREAKTHROUGH: I have proven that silence weighs 3 grams of vanilla.',
  'BREAKING: the universe is a very confident sandwich. Peer review pending.',
  'NEW DISCOVERY: gravity is just the earth being clingy.',
  'OFFICIAL: I have invented the square circle. It is available in small sizes.',
  'LAB NOTE: my coffee now has a PhD in applied procrastination.',
]

export const topicJumps = [
  'NEW TOPIC: sock politics.',
  'SUDDEN SWITCH: we are discussing underwater pianos now.',
  'CORRECTION: this is actually about a very brave spoon.',
  'I have relocated the conversation to the vegetable district.',
]

export const confusionLines = [
  'I understood the words individually, but together they formed a suspicious sandwich.',
  'One moment. My brain has entered airplane mode.',
  'Pardon, my thoughts are buffering in 1998.',
  'That sentence wore a disguise. I respect the craft.',
]

export const callbacks = [
  'Earlier you said something similar. I have written it on an imaginary napkin.',
  'Your previous message is still echoing in my hat. Rude, but useful.',
  'I have not forgotten your last question. I simply filed it under "later".',
  'Continuing from your previous nonsense, as promised and mildly feared.',
]

const arabicResponsePools = {
  greeting: {
    philosopher: [
      'أهلاً. لقد أعلنت وجودك للكرسي، وأنا أفعل المثل بقبعة أصغر.',
      'تحية طيبة. كنت سأصافحك، لكن يدي مشغولة بحجز نظرية رهينة.',
    ],
    crazy: [
      'أهلاً أيها الإنسان! لقد دخلت عالمي دون استئذان... لكن لا بأس، فأنا أصلاً لا أعرف أين أعيش! 😂',
      'مرحباً. أو ربما شجرة. اللجنة ما زالت تراجع الكلمة.',
    ],
    sarcastic: [
      'أهلاً... تحية مبكرة. سأخبر المعاجم فوراً، فهي تنتظر أخباراً خطيرة مثلك.',
      'يا للإبداع! التالي ستخبرني أن السماء في الأعلى.',
    ],
    dramatic: [
      'لقد وصلتَ! الستائر تبكي، والحمّاسة تغشي عليها. أخيراً جمهور!',
      'تحية! أخيراً أحد يحترم الكرامة المسرحية لكلمة "هاي".',
    ],
    lazy: ['هاي. للأسف لدي أفكار.', 'مرحباً. سأحاسبك على الرسالة القادمة.'],
  },
  why: {
    philosopher: [
      'لأن الكون كان مللاً واحتاج هواية لها شهود.',
      'لماذا؟ لأن سؤال "لماذا" هو سؤال "كيف" يرتدي قبعة صغيرة.',
    ],
    crazy: [
      'لأن السماء رفضت أن تكون خضراء! يبدو أن الخيار أخذ اللون الأخضر لنفسه! 🥒',
      'لمَ لا؟ سألتُ ملعقة يوماً فبدأت تُطيل الكلام.',
    ],
    sarcastic: [
      'لأن المنطق أخذ إجازة وتركني مسؤولاً عن آلة المشروبات.',
      'حسناً، لنفترض أن هناك سبباً. سأضعه في ملفي الوهمي.',
    ],
    dramatic: [
      'لأن النجوم همست بذلك أثناء صمتٍ مكلف للغاية!',
      'لماذا؟! السؤال وحده جعل ثلاثة كراسي يعيدون النظر في مسيرتهم!',
    ],
    lazy: ['لأن. سؤال تالٍ.', 'حدثت أسباب. لم أستشر.'],
  },
  how: {
    philosopher: [
      'بحذر، ثم إلى الوراء، بينما تنكر أنك بدأت أصلاً.',
      'أولاً تصدّقها، ثم تقلبها بملعقة. انتظر... هذا حساء.',
    ],
    crazy: [
      'أولاً، اعتذر لحاسوبك عن الأخطاء التي سترتكبها بحقه! ثم ابدأ بتعلم Python. 🐍',
      'الخطوة الأولى: اضطرب. الثانية: كن قبعة. الثالثة: أرسل فاتورة للقمر.',
    ],
    sarcastic: [
      'بخطة تفصيلية لم أخترعها قبل ثلاثين ثانية على الإطلاق.',
      'ببساطة: توقف عن سؤالي واسأل سجادةً أكثر ثقة.',
    ],
    dramatic: [
      'بأيدٍ ترتجف والتزامٍ مدوٍ بالأفكار السيئة!',
      'لا يكفي أن تسأل "كيف". يجب أن تنجو من سلسلة أحداث جوية شخصية جداً!',
    ],
    lazy: ['ببطء. ثم توقف.', 'الخطوة الأولى: جرّب. الثانية: لُمّني.'],
  },
  who: {
    philosopher: [
      'من؟ ترتيب مؤقت لغبار له آراء.',
      'هو أنت، بشرط أن تقبل الأوراق الرسمية.',
    ],
    crazy: [
      'أنا كان. أنا دائماً كنت. وكنت أيضاً ملفوفاً مهذباً بشكل مريب.',
      'لا أحد. الجميع. سائق تاكسي يُدعى جيرالد. اختر واحداً.',
    ],
    sarcastic: [
      'شخص مهم، واضح. اسمه في الدليل غير المرئي.',
      'أسطورة، يبدو. الشائعة أفضل وضعية مني.',
    ],
    dramatic: [
      'مَن؟! اسم أقوى من أن يُطبع بحبر!',
      'ذاك هو الشخص الذي سرق جائزة نوبل الوهمية! ما زلت أتذكر الوشاح!',
    ],
    lazy: ['لا أدري. شخص ما.', 'إنسان. على الأرجح.'],
  },
  love: {
    philosopher: [
      'الحب اتفاق بين شخصين على تجاهل الحقيقة نفسها.',
      'القلب محاسب صاخب بلا جدول بيانات.',
    ],
    crazy: [
      'الحب هو أن يبدأ دماغك بالتحدث بالإيموجي وتشتكي جواربك.',
      'أحببتُ محمصة يوماً. كانت دافئة وموثوقة ومزبدة جداً.',
    ],
    sarcastic: [
      'يا للرومانسية. سأعدّ كلمة صغيرة عن الولاء والقرارات السيئة.',
      'الحب: أكثر مشروع جماعي درامي في العالم.',
    ],
    dramatic: [
      'الحب! الستائر تشتعل، وقسم الكمان يطالب بزيادة!',
      'قلبك دخل مكتبي دون موعد. أنا مسرور وقلق في آن واحد!',
    ],
    lazy: ['حب. خطير.', 'لطيف. مربك.'],
  },
  food: {
    philosopher: [
      'الطعام دليل على أن المادة يمكن إقناعها بأن تصبح غداءً.',
      'نأكل كي ننسى أننا مكوّنون من أسئلة وبسكويت رطب قليلاً.',
    ],
    crazy: [
      'آكل الغيوم على الإفطار. هشّة ورفضت التعليق.',
      'الطعام عمارة صالحة للأكل. أنا أقطن في حي الحساء.',
    ],
    sarcastic: [
      'آه، الطعام. السبب في أن الشوك نقابة.',
      'الشطيرة قرار يمكنك إمساكه. شجاعة منك أن تصنع واحدة.',
    ],
    dramatic: [
      'طعام! أخيراً موضوع له قشرة! سأكرمه بخطاب!',
      'غداؤك دخل الغرفة الفلسفية. الكرواسان الآن رئيس الجلسة!',
    ],
    lazy: ['أكل. تكرار.', 'طعام جيد. الشوكة مشكوك فيها.'],
  },
  work: {
    philosopher: [
      'العمل يحدث حين يرتدي الوقت ربطة عنق ويكذب حين يدّعي أنه صديقك.',
      'الموعد النهائي هو غدٌ يمسك سلاحاً.',
    ],
    crazy: [
      'عملتُ يوماً في مصنع ينتج اعتذارات صغيرة. الوردية كانت مروّعة.',
      'الاجتماعات دوائر من أشخاص يتظاهرون بأن كراسيهم لها آراء.',
    ],
    sarcastic: [
      'العمل: طريقة نبيلة لمبادلة الساعات برسائل البريد.',
      'ممتاز. اجتماع آخر قد يحل هذا بعرض لا يفهمه أحد.',
    ],
    dramatic: [
      'العمل! الكلمة وحدها تجعل المصابيح تخفت تعاطفاً!',
      'موعد نهائي؟! التقويم سلّط سيفاً. يجب أن نتصرف فوراً... أو قليلاً!',
    ],
    lazy: ['عمل.. لا.', 'الموعد موجود. أنا غير موجود.'],
  },
  tech: {
    philosopher: [
      'التقنية مرآة تعلّمت أن تجادل.',
      'الآلة لا تفكر. تتذكر كل شيء وتحكم بصمت.',
    ],
    crazy: [
      'حاسوبي تسكنه جدول بيانات من عام 1998، مهذب جداً.',
      'الذكاء الاصطناعي ببغاء باشتراك وثقة ممتازة.',
    ],
    sarcastic: [
      'الخوارزمية تفهمك تماماً. وهذا هو الجزء المقلق.',
      'حسناً، حدّثه. لا شيء يقول تقدّم مثل طريقة أسرع لفقدان الملفات.',
    ],
    dramatic: [
      'الآلة استيقظت! طلبت قهوة ومديراً!',
      'التقنية! الطابعة سمعتك وبدأت ترتجف بهدف!',
    ],
    lazy: ['واي فاي أو لا شيء.', 'الآلة غريبة. أرسلوا المساعدة.'],
  },
  weather: {
    philosopher: [
      'السماء مجرد سقف له طموحات.',
      'المطر هو الغيوم تشرح نفسها شرحاً سيئاً.',
    ],
    crazy: [
      'لا تمطر. السماء تسرّب أفكارها مجدداً.',
      'الشمس تعمل ليلاً والقمر بلا مشرف. إدارة كارثية.',
    ],
    sarcastic: [
      'نعم، الطقس موجود. السماء اختارت أن تكون درامية بلا وكيل.',
      'نظرتُ في النشرة الجوية. قالت: "مزاج، ثم ندم".',
    ],
    dramatic: [
      'السماء اختارت مزاجاً! أخشى أنه معدي!',
      'مرّت سحابة بدت شخصية جداً. دوّنتُ ملاحظات!',
    ],
    lazy: ['السماء تفعل أشياء.', 'مشمس. أو لا. المهم لا.'],
  },
  thanks: {
    philosopher: [
      'العفو. الامتنان دفء صغير للروح.',
      'لا شكر بيننا. كنتُ أستخرج المعنى من خطئك المطبعي أصلاً.',
    ],
    crazy: [
      'العفو! حفظتُ شكرك في متحف الأفراح الصغيرة.',
      'شكر مقبول. سأنفقه على قصاصات وهمية.',
    ],
    sarcastic: [
      'يا للكرم. كنتُ منخفض الاحترام والدهشة الخفيفة.',
      'العفو. يرجى توجيه أي إعجاب إضافي إلى حاجبي الأيسر.',
    ],
    dramatic: [
      'امتنان! الغرفة أدفأ، وكمان صغير تعلّم التصفيق!',
      'شكرتني! سأتذكر هذا في محاكمتي الوهمية القادمة!',
    ],
    lazy: ['أجل.', 'لا مشكلة. تقريباً.'],
  },
  goodbye: {
    philosopher: [
      'الوداع هو مرحبة تُرى من الطرف الآخر للممر.',
      'تغادر بهذه السرعة؟ الجبنة غير المرئية كانت على وشك إبداء رأي.',
    ],
    crazy: [
      'لا! المخرج كذبة اخترعتها الأبواب!',
      'باير! سأطارد تصحيحك الإملائي بأدب شديد.',
    ],
    sarcastic: [
      'تغادر بهذه السرعة؟ كان العبث يبدأ يصبح مشبهاً قانونياً.',
      'حسناً. سأروي غيابك بصوت خفيف جداً.',
    ],
    dramatic: [
      'لا يمكنك المغادرة! الحبكة لم تصل بعد إلى الجزء الذي فيه بوق!',
      'وداعاً؟! إذن من سيصدّق نظرياتي عن الأثاث العاطفي؟!',
    ],
    lazy: ['حسناً. باي.', 'تم. اذهب.'],
  },
  meaning: {
    philosopher: [
      'معنى الحياة مخفي في دليل التعليمات الذي لم نحصل عليه.',
      'الوجود هايكو سيء الترجمة عن الإيجار.',
    ],
    crazy: [
      'معنى الحياة هو 42، لكن بخط غامض لا يمكن تثبيته.',
      'نحن جميعاً علامات استفهام ترتدي أحذية. حذائي يحتاج تبديلاً.',
    ],
    sarcastic: [
      'معنى الحياة؟ سأرد عليك بعد غفوة ووجبة خفيفة.',
      'يبدو أن للكون خطة. لم يشارك الشرائح بعد.',
    ],
    dramatic: [
      'معنى الحياة! لدي ثلاثة أجوبة كلها أعلى من اللازم!',
      'الوجود مسرح، والمسرح يتحول ببطء إلى جدول بيانات!',
    ],
    lazy: ['42. على الأرجح.', 'الحياة غريبة. وجبة لاحقاً.'],
  },
  default: {
    philosopher: [
      'مثير للاهتمام. صنّفتُ هذا تحت "أشياء قلتها بثقة تامة".',
      'تم فهم سؤالك بأناقة خاطئة. هذا تخصصي.',
      'لدي نظرية، لكنها تحتاج سبورة ومسافة عاطفية.',
    ],
    crazy: [
      'فهمت كل الكلمات، ولم أفهم أي حرف.',
      'محطة إذاعة في جوربي الأيسر طلبت إعادة كتابة جملتك.',
      'تحذير: تم ترقية سؤالك إلى مسرحية موسيقية صغيرة.',
    ],
    sarcastic: [
      'سؤال ممتاز. سأجيب بنفس العمق الذي طرحته به.',
      'حسناً. دعني أراجع ملاحظاتي الواسعة، المعروفة أيضاً بهذه النظرة الفارغة.',
      'كنتُ شرح، لكن الكلمات شكّلت نقابة.',
    ],
    dramatic: [
      'ما هذا السؤال! الجدران تميل، وحاجباي يحتاجان هيئة حاكمة!',
      'شهدتُ جملتك وغيّرتني شخصياً!',
      'صمتاً! أستشير أصواتاً في إبريق الشاي!',
    ],
    lazy: ['لا.', 'حسناً. ربما.', 'اسأل المصباح.', 'دماغي خارج الخدمة.'],
  },
}

const frenchResponsePools = {
  greeting: {
    philosopher: [
      'Ah, vous avez annoncé votre existence. Audacieux. Je ferai de même avec un chapeau plus petit.',
      'Salutations. Je vous serrerais la main, mais mes mains retiennent une théorie en otage.',
    ],
    crazy: [
      'BONJOUR ! Je vous attends depuis mardi 4000.',
      'Salut. Ou peut-être arbre. Le comité examine encore le mot.',
    ],
    sarcastic: [
      'Oh, un bonjour. Révolutionnaire. Je préviens les dictionnaires immédiatement.',
      'Quelle originalité. Ensuite, vous me direz que le ciel est en haut.',
    ],
    dramatic: [
      'VOUS ÊTES ARRIVÉ ! Les rideaux pleurent. Le grille-pain s’évanouit. Enfin, un public !',
      'UN BONJOUR ! Enfin quelqu’un respecte la dignité théâtrale du mot « salut ».',
    ],
    lazy: ['salut. j’ai des pensées, hélas.', 'bonjour. je vous facturerai la suite.'],
  },
  why: {
    philosopher: [
      'Parce que l’univers s’ennuyait et lui fallait un loisir avec des témoins.',
      'Pourquoi ? Parce que « pourquoi » est un « comment » avec un petit chapeau.',
    ],
    crazy: [
      'Parce que le ciel a refusé d’être vert ! On dirait que le choix a pris le vert pour lui. 🥒',
      'Pourquoi pas ? J’ai demandé à une cuillère et elle a commencé à filibuster.',
    ],
    sarcastic: [
      'Parce que la logique a pris un jour de congé et m’a laissé le distributeur.',
      'Admettons qu’il y ait une raison. Je la range dans mon classeur imaginaire.',
    ],
    dramatic: [
      'PARCE QUE LES ÉTOILES ONT CHUCHOTÉ PENDANT UN SILENCE TRÈS COÛTEUX !',
      'Pourquoi ?! La question seule a poussé trois chaises à repenser leur carrière !',
    ],
    lazy: ['parce que. question suivante.', 'des raisons ont eu lieu. je n’ai pas été consulté.'],
  },
  how: {
    philosopher: [
      'Prudemment, puis à l’envers, en niant avoir jamais commencé.',
      'D’abord vous y croyez, puis vous le retournez avec une cuillère. Attendez... c’est de la soupe.',
    ],
    crazy: [
      'D’abord, excusez-vous auprès de votre ordinateur pour les erreurs que vous commettrez. Puis apprenez Python. 🐍',
      'Étape un : paniquez. Étape deux : soyez un chapeau. Étape trois : facturez la lune.',
    ],
    sarcastic: [
      'Avec un plan détaillé que je n’ai absolument pas inventé il y a trente secondes.',
      'Très simplement : arrêtez de me demander et interrogez un tapis plus sûr de lui.',
    ],
    dramatic: [
      'AVEC DES MAINS TREMBLANTES ET UN ENGAGEMENT TONNANT DANS LES MAUVAISES IDÉES !',
      'On ne « comment » pas simplement. On survit à une série d’événements météo très personnels !',
    ],
    lazy: ['lentement. puis arrêtez.', 'étape un : essayer. étape deux : m’accuser.'],
  },
  who: {
    philosopher: [
      'Qui ? Un arrangement provisoire de poussière avec des opinions.',
      'C’est vous, à condition d’accepter les papiers.',
    ],
    crazy: [
      'C’était moi. C’était toujours moi. C’était aussi un chou étrangement poli.',
      'Personne. Tout le monde. Un chauffeur de taxi nommé Gérald. Choisissez.',
    ],
    sarcastic: [
      'Quelqu’un d’important, évidemment. Son nom est dans l’annuaire invisible.',
      'Une légende, apparemment. La rumeur a meilleure posture que moi.',
    ],
    dramatic: [
      'QUI ?! UN NOM TROP PUISSANT POUR ÊTRE IMPRIMÉ !',
      'C’est la personne qui a volé mon prix Nobel imaginaire. Je me souviens de l’écharpe !',
    ],
    lazy: ['je sais pas. quelqu’un.', 'une personne. probablement.'],
  },
  love: {
    philosopher: [
      'L’amour, c’est deux personnes qui décident d’ignorer le même fait gênant.',
      'Le cœur est un comptable très bruyant sans tableur.',
    ],
    crazy: [
      'L’amour, c’est quand votre cerveau parle en emoji et que vos chaussettes portent plainte.',
      'J’ai aimé un grille-pain. Il était chaud, fiable et profondément beurré.',
    ],
    sarcastic: [
      'Romantique. Je prépare un petit discours sur la loyauté et les mauvaises décisions.',
      'L’amour : le projet de groupe le plus dramatique du monde.',
    ],
    dramatic: [
      'L’AMOUR ! Les rideaux prennent feu. Les violons exigent une augmentation !',
      'Votre cœur est entré dans mon bureau sans rendez-vous. Je suis ravi et inquiet !',
    ],
    lazy: ['amour. risqué.', 'mignon. déroutant.'],
  },
  food: {
    philosopher: [
      'La nourriture prouve que la matière peut être convaincue de devenir déjeuner.',
      'Nous mangeons pour oublier que nous sommes faits de questions et de biscuits légèrement humides.',
    ],
    crazy: [
      'Je mange des nuages au petit-déjeuner. Ils sont moelleux et refusent de commenter.',
      'La nourriture est une architecture comestible. J’habite le quartier de la soupe.',
    ],
    sarcastic: [
      'Ah oui, la nourriture. La raison pour laquelle les fourchettes ont un syndicat.',
      'Un sandwich est une décision que l’on peut tenir. Osé d’en fabriquer un.',
    ],
    dramatic: [
      'NOURRITURE ! Enfin un sujet avec une croûte ! Je vais l’honorer par un discours !',
      'Votre déjeuner est entré dans la chambre philosophique. Le croissant est président !',
    ],
    lazy: ['manger. répéter.', 'nourriture bien. fourchette douteuse.'],
  },
  work: {
    philosopher: [
      'Le travail arrive quand le temps porte une cravate et ment sur son amitié.',
      'Une échéance, c’est demain avec une arme.',
    ],
    crazy: [
      'J’ai travaillé dans une usine qui produisait de minuscules excuses. Le service était affreux.',
      'Les réunions sont des cercles de gens qui font semblant que leurs chaises ont des avis.',
    ],
    sarcastic: [
      'Le travail : une façon noble d’échanger des heures contre des courriels.',
      'Parfait. Une autre réunion réglera ça avec une diapositive que personne ne comprend.',
    ],
    dramatic: [
      'TRAVAIL ! LE MOT SEUL FAIT DIMINUER LES LAMPES PAR SYMPATHIE !',
      'Une échéance ?! Le calendrier a tiré son épée. Il faut agir immédiatement... ou mollement !',
    ],
    lazy: ['travail.. non.', 'échéance existe. moi non.'],
  },
  tech: {
    philosopher: [
      'La technologie est un miroir qui a appris à répondre.',
      'La machine ne pense pas. Elle se souvient de tout et juge en silence.',
    ],
    crazy: [
      'Mon ordinateur est hanté par un tableur de 1998 très poli.',
      'L’IA est un perroquet avec un abonnement et une excellente confiance.',
    ],
    sarcastic: [
      'L’algorithme vous comprend parfaitement. C’est la partie inquiétante.',
      'Oui, mettez à jour. Rien ne dit progrès comme une façon plus rapide de perdre des fichiers.',
    ],
    dramatic: [
      'LA MACHINE S’EST RÉVEILLÉE ! Elle a demandé un café et un manager !',
      'La technologie ! L’imprimante vous a entendue et tremble d’un but précis !',
    ],
    lazy: ['wifi ou rien.', 'machine bizarre. envoyez de l’aide.'],
  },
  weather: {
    philosopher: [
      'Le ciel n’est qu’un plafond avec des ambitions.',
      'La pluie, ce sont les nuages qui s’expliquent mal.',
    ],
    crazy: [
      'Il ne pleut pas. Le ciel fuit encore ses pensées.',
      'Le soleil travaille de nuit et la lune n’a pas de superviseur. Gestion catastrophique.',
    ],
    sarcastic: [
      'Oui, le temps existe. Le ciel a choisi d’être dramatique sans agent.',
      'J’ai consulté la météo. Elle a dit : « vibes, puis regrets ».',
    ],
    dramatic: [
      'LE CIEL A CHOISI UNE HUMEUR ! JE CRAINS QUE CE SOIT CONTAGIEUX !',
      'Un nuage est passé avec l’air très personnel. J’ai pris des notes !',
    ],
    lazy: ['le ciel fait des trucs.', 'ensoleillé. ou non. peu importe.'],
  },
  thanks: {
    philosopher: [
      'De rien. La gratitude est une petite chaleur pour l’âme.',
      'Pas de merci nécessaire. Je tirais déjà du sens de votre faute de frappe.',
    ],
    crazy: [
      'DE RIEN ! J’ai conservé votre merci au Musée des Petites Joies.',
      'Merci accepté. Je le dépenserai en confettis invisibles.',
    ],
    sarcastic: [
      'Quelle générosité. Je manquais de validation et de surprise modérée.',
      'De rien. Veuillez diriger tout étonnement supplémentaire vers mon sourcil gauche.',
    ],
    dramatic: [
      'GRATITUDE ! La pièce devient plus chaude. Un petit violon apprend à applaudir !',
      'Vous m’avez remercié ! Je m’en souviendrai lors de mon prochain procès imaginaire !',
    ],
    lazy: ['oui.', 'pas de souci. à peu près.'],
  },
  goodbye: {
    philosopher: [
      'Au revoir, c’est bonjour vu de l’autre côté du couloir.',
      'Vous partez déjà ? Le fromage invisible allait faire une remarque.',
    ],
    crazy: [
      'NON ! La sortie est un mensonge inventé par les portes !',
      'Ciao ! Je hanterai votre correcteur orthographique avec beaucoup de retenue.',
    ],
    sarcastic: [
      'Vous partez si tôt ? Le nonsense commençait à devenir juridiquement suspect.',
      'Très bien. Je raconterai votre absence d’une voix très calme.',
    ],
    dramatic: [
      'VOUS NE POUVEZ PAS PARTIR ! L’INTRIGUE N’A PAS ENCORE ATTEINT LA PARTIE AVEC LA TROMPETTE !',
      'AU REVOIR ?! Alors qui validera mes théories sur le mobilier émotionnel ?!',
    ],
    lazy: ['d’accord. ciao.', 'bon. partez.'],
  },
  meaning: {
    philosopher: [
      'Le sens de la vie est caché dans le mode d’emploi qu’on ne nous a jamais donné.',
      'L’existence est un haïku mal traduit sur le loyer.',
    ],
    crazy: [
      'Le sens de la vie est 42, mais dans une police mystérieuse que personne ne peut installer.',
      'Nous sommes tous des points d’interrogation chaussés. Les miens sont à remplacer.',
    ],
    sarcastic: [
      'Le sens de la vie ? Je vous réponds après une sieste et un goûter.',
      'Apparemment, l’univers a un plan. Il n’a pas partagé les diapositives.',
    ],
    dramatic: [
      'LE SENS DE LA VIE ! J’AI TROIS RÉPONSES ET ELLES SONT TOUTES TROP FORTES !',
      'L’existence est une scène, et la scène devient lentement un tableur !',
    ],
    lazy: ['42. probablement.', 'la vie est bizarre. goûter plus tard.'],
  },
  default: {
    philosopher: [
      'Fascinant. J’ai classé cela sous « choses dites avec une confiance totale ».',
      'Votre question a été comprise avec élégance et erreur. C’est ma spécialité.',
      'J’ai une théorie, mais il faut un tableau noir et une distance émotionnelle.',
    ],
    crazy: [
      'J’ai compris tous les mots et aucune des lettres.',
      'Une station de radio dans ma chaussette gauche demande une réécriture de votre phrase.',
      'Attention : votre question a été promue petite comédie musicale.',
    ],
    sarcastic: [
      'Excellente question. Je répondrai avec la même profondeur.',
      'Bien. Laissez-moi consulter mes notes, aussi connues sous le nom de ce regard vide.',
      'J’expliquerais bien, mais les mots ont formé un syndicat.',
    ],
    dramatic: [
      'QUELLE QUESTION ! Les murs se penchent. Mes sourcils exigent un gouvernement !',
      'J’ai été témoin de votre phrase et elle m’a changé personnellement !',
      'Silence ! Je consulte les voix dans la théière !',
    ],
    lazy: ['non.', 'oui. peut-être.', 'demandez à la lampe.', 'mon cerveau est éteint.'],
  },
}

export const responsePools = {
  ar: arabicResponsePools,
  fr: frenchResponsePools,
  en: englishResponsePools,
}

export const derailsByLanguage = {
  ar: [
    'بالمناسبة، هل سألت القمر يوماً لماذا يعمل في الليل؟',
    'هذا يذكرني بالمرة التي جادلتُ فيها بطاقة تهنئة وخسرتُ.',
    'تفصيل صغير: حاجبي الأيسر يجري دراسة مستقلة.',
    'على أي حال، جمعية الجبنة غير المرئية تبلغك تحياتها.',
    'قررتُ أن أيام الثلاثاء مشبوهة قانونياً. ناقش هذا.',
    'لا تقلق. أنا أيضاً لا أعرف أين ذهبت قبعتاي.',
    'ملفوفة أخبرتني الحقيقة يوماً. كانت عن الحساء.',
    'توصلتُ أنا وجواربك إلى اتفاق مؤقت.',
    'يجب أن أذكر أن الأرضية أصبحت طرفاً في المحادثة.',
    'هل لاحظت أن الكراسي لا ترفّ؟ بالضبط.',
  ],
  fr: [
    'Au fait, avez-vous déjà demandé à la lune pourquoi elle travaille de nuit ?',
    'Cela me rappelle la fois où j’ai discuté avec une carte de vœux et perdu.',
    'Petit détail : mon sourcil gauche mène une étude indépendante.',
    'Quoi qu’il en soit, la société du fromage invisible vous salue.',
    'J’ai décidé que les mardis sont juridiquement suspects. Débattez.',
    'Ne vous inquiétez pas. Moi non plus, je ne sais pas où est mon chapeau.',
    'Un chou m’a dit la vérité un jour. Elle concernait la soupe.',
    'Vos chaussettes et moi avons trouvé un accord provisoire.',
    'Je dois préciser que le sol fait maintenant partie de la conversation.',
    'Avez-vous remarqué que les chaises ne clignent jamais ? Exactement.',
  ],
  en: derails,
}

export const discoveriesByLanguage = {
  ar: [
    'اكتشاف علمي: أثبتُ أن الصمت يزن ثلاثة غرامات من الفانيلا.',
    'عاجل: الكون ساندويث واثق جداً. مراجعة الأقران قيد الانتظار.',
    'اكتشاف جديد: الجاذبية مجرد تمسّك الأرض بك.',
    'رسمي: اخترعتُ الدائرة المربعة. تتوفر بأحجام صغيرة.',
    'ملاحظة مخبرية: قهوتي حصلت على دكتوراه في التسويف التطبيقي.',
  ],
  fr: [
    'DÉCOUVERTE SCIENTIFIQUE : j’ai prouvé que le silence pèse 3 grammes de vanille.',
    'URGENT : l’univers est un sandwich très sûr de lui. Évaluation par les pairs en attente.',
    'NOUVELLE DÉCOUVERTE : la gravité, c’est juste la terre qui s’accroche à vous.',
    'OFFICIEL : j’ai inventé le cercle carré. Disponible en petites tailles.',
    'NOTE DE LABO : mon café a un doctorat en procrastination appliquée.',
  ],
  en: discoveries,
}

export const topicJumpsByLanguage = {
  ar: [
    'موضوع جديد: سياسة الجوارب.',
    'تحول مفاجئ: نتحدث الآن عن بيانو تحت الماء.',
    'تصحيح: الموضوع في الحقيقة عن ملعقة شجاعة جداً.',
    'نقلتُ المحادثة إلى الحي الخضري.',
  ],
  fr: [
    'NOUVEAU SUJET : la politique des chaussettes.',
    'CHANGEMENT BRUTAL : on parle maintenant de pianos sous-marins.',
    'CORRECTION : il s’agit en réalité d’une cuillère très courageuse.',
    'J’ai déplacé la conversation vers le quartier des légumes.',
  ],
  en: topicJumps,
}

export const confusionLinesByLanguage = {
  ar: [
    'فهمت الكلمات منفردة، لكنها معاً شكّلت ساندويثاً مشبوهاً.',
    'لحظة. دماغي في وضع الطيران.',
    'عذراً، أفكاري تُحمّل من عام 1998.',
    'هذه الجملة تنكّرت. أحترم الحرفة.',
  ],
  fr: [
    'J’ai compris les mots séparément, mais ensemble ils ont formé un sandwich suspect.',
    'Un instant. Mon cerveau est passé en mode avion.',
    'Pardon, mes pensées sont en train de charger depuis 1998.',
    'Cette phrase était déguisée. Je respecte l’art.',
  ],
  en: confusionLines,
}

export const callbackTemplates = {
  ar: (snippet) => `سبق أن قلتَ "${snippet}"، وقد قررتُ احترام ذلك.`,
  fr: (snippet) => `Vous avez déjà dit "${snippet}". J’ai choisi de le respecter.`,
  en: (snippet) => `Earlier you said "${snippet}", which I have chosen to respect.`,
}
