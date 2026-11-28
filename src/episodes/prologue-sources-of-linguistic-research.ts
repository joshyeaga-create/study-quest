import type { DocumentInspectorStep, EpisodeAct } from '../engine/types'

/**
 * Full Interactive 3-Chapter Training Prologue for Episode 1 (Sources of Linguistic Research).
 * Teaches 100% of Module 1 Lectures 1 & 2 via live on-screen Chalkboard visuals +
 * all 5 tactile Nintendo DS-style mini-games in a cozy, stress-free sandbox.
 */
export const PROLOGUE_ACTS_SOURCES_OF_LINGUISTIC_RESEARCH: EpisodeAct[] = [
  /* ========================================================================
     PROLOGUE CHAPTER 1: THE RESEARCH BLUEPRINT, METHODS & SOURCES
     ======================================================================== */
  {
    id: 'prologue-1',
    actNumber: 'PROLOGUE 1',
    phase: 'prologue',
    tensionLevel: 'cozy',
    title: {
      en: 'The Research Blueprint & Sources',
      fusha: 'مخطط البحث اللغوي ومصادره',
      egyptian: 'خريطة البحث اللغوي ومصادره',
    },
    subtitle: {
      en: 'Questions · SMART Hypotheses · Methods · Primary / Secondary / Tertiary',
      fusha: 'سؤال البحث · الفرضيات الذكية · المنهجية · المصادر الأولية والثانوية والثالثية',
      egyptian: 'سؤال البحث · الفرضيات الذكية · المناهج · تصنيف المصادر',
    },
    locationStamp: 'THE SCHOLAR STUDY DESK',
    timeStamp: 'TRAINING · CH. 1',
    defaultBackgroundId: 'study_desk',
    steps: [
      {
        id: 'pro1-lesson-pipeline',
        type: 'briefing',
        title: {
          en: 'Chalkboard Lesson 1: Questions & SMART Hypotheses',
          fusha: 'درس السبورة ١: سؤال البحث والفرضيات الذكية',
          egyptian: 'درس السبورة ١: سؤال البحث والفرضيات الذكية',
        },
        backgroundId: 'study_desk',
        lines: [
          {
            speakerId: 'nadia',
            expression: 'neutral',
            sfx: 'chime',
            text: {
              en: 'Welcome to the Scholar Study Desk! Before Dr. Basil steps into the Tribunal tonight, let us master the ENTIRE linguistics research toolkit hands-on — no stress, no seals lost here.',
              fusha: 'أهلاً بك في مكتب الباحث الدراسي! قبل أن يمثل د. باسل أمام اللجنة الليلة، لنتقن معاً كامل أدوات البحث اللغوي عملياً — بلا توتر ودون خسارة أي أختام هنا.',
              egyptian: 'أهلاً بيك في مكتب المذاكرة! قبل ما د. باسل يدخل لجنة التحكيم النهاردة، تعالى نفهم المنهج كله سوا عملي وعلى رواق — هنا مفيش ضغط ولا أختام هتتكسر.',
            },
            chalkboard: {
              kicker: {
                en: 'THE BIG MAP · LECTURE 1',
                fusha: 'الخريطة الكبرى · المحاضرة ١',
                egyptian: 'الخريطة الكبيرة · المحاضرة ١',
              },
              title: {
                en: 'The 5-Step Linguistic Research Process',
                fusha: 'خطوات عملية البحث اللغوي الخمس',
                egyptian: 'الـ 5 خطوات بتوع أي بحث لغوي',
              },
              layout: 'diagram',
              diagramId: 'research-pipeline',
              caption: {
                en: 'Linguistic research is systematic — every stage builds on the one before it.',
                fusha: 'البحث اللغوي منهجي ومنظم — كل مرحلة تُبنى على ما قبلها.',
                egyptian: 'البحث اللغوي بيمشي بترتيب منطقي — كل خطوة بتسلّم للي بعدها.',
              },
            },
          },
          {
            speakerId: 'nadia',
            expression: 'confident',
            text: {
              en: 'Step 1 is crafting a sharp **Research Question**. Never ask something impossibly huge like "What is language?" A strong question must pass 3 tests: **Relevant** (fills a knowledge gap), **Specific** (narrow & focused), and **Feasible / Answerable** (doable with your time and resources).',
              fusha: 'الخطوة الأولى هي صياغة **سؤال بحث** دقيق. لا تسأل سؤالاً فضفاضاً مثل «ما هي اللغة؟». السؤال القوي يجتاز ٣ اختبارات: **ذو صلة** (يسد فجوة معرفية)، و**محدد** (واضح ومركز)، و**قابل للإجابة** (ممكن ضمن وقتك وإمكاناتك).',
              egyptian: 'أول خطوة هي **سؤال البحث**. أوعى تسأل سؤال عايم زي "ما هي اللغة؟"! السؤال القوي لازم يكون **Relevant** (مهم وبيجاوب على فجوة علمية)، و**Specific** (محدد ومركز)، و**Feasible** (ينفع يتنفذ بوقتك وإمكانياتك).',
            },
            chalkboard: {
              kicker: {
                en: 'GOOD VS. BAD QUESTION',
                fusha: 'سؤال قوي مقابل سؤال ضعيف',
                egyptian: 'الفرق بين السؤال الصح والغلط',
              },
              title: {
                en: 'Spot the Difference!',
                fusha: 'لاحظ الفرق!',
                egyptian: 'شوف الفرق بنفسك!',
              },
              layout: 'compare',
              compare: [
                {
                  badge: { en: '✓ STRONG QUESTION', fusha: '✓ سؤال قوي', egyptian: '✓ سؤال قوي ومظبوط' },
                  heading: { en: 'Specific · Relevant · Feasible', fusha: 'محدد · ذو صلة · قابل للتنفيذ', egyptian: 'محدد · مهم · يتنفذ' },
                  example: {
                    en: '"How does the use of slang vary across different age groups in urban areas?"',
                    fusha: '«كيف يختلف استخدام العامية بين الفئات العمرية المختلفة في المناطق الحضرية؟»',
                    egyptian: '«إزاي استخدام الكلام العامي (Slang) بيختلف بين الأعمار المختلفة في المدن؟»',
                  },
                  verdict: 'good',
                },
                {
                  badge: { en: '✗ WEAK QUESTION', fusha: '✗ سؤال ضعيف', egyptian: '✗ سؤال عايم وضعيف' },
                  heading: { en: 'Too Broad & Unanswerable', fusha: 'فضفاض جداً وغير قابل للإجابة', egyptian: 'واسع أوي ومش هيتحل' },
                  example: {
                    en: '"What is language?" (Way too broad for a real study!)',
                    fusha: '«ما هي اللغة؟» (عام جداً ولا يمكن حصره في دراسة واحدة!)',
                    egyptian: '«يعني إيه لغة؟» (سؤال ضخم أوي ومستحيل يتقاس في بحث!)',
                  },
                  verdict: 'bad',
                },
              ],
            },
          },
          {
            speakerId: 'nadia',
            expression: 'neutral',
            sfx: 'chime',
            unlockEvidenceIds: ['ev-research-question'],
            text: {
              en: 'Once your question is sharp, Step 2 is writing a **Hypothesis** — a testable prediction of what you expect to find. Remember the acronym **SMART**: **S**pecific, **M**easurable, **A**chievable, **R**elevant, and **T**ime-bound!',
              fusha: 'بمجرد وضوح السؤال، تأتي الخطوة الثانية: صياغة **الفرضية** — وهي تنبؤ قابل للاختبار لنتائج الدراسة. تذكّر قاعدة **SMART**: محددة، قابلة للقياس، قابلة للتحقيق، ذات صلة، ومحددة بزمن!',
              egyptian: 'بعد ما تحدد السؤال، الخطوة التانية هي **الفرضية (Hypothesis)** — يعني توقع قابل للاختبار لنتيجة البحث. احفظ كلمة **SMART**: محددة، تتقاس، تتحقق، مهمة، وبوقت محدد!',
            },
            chalkboard: {
              kicker: {
                en: 'STEP 2 · TESTABLE PREDICTION',
                fusha: 'الخطوة ٢ · التنبؤ القابل للاختبار',
                egyptian: 'الخطوة ٢ · الفرضية الذكية',
              },
              title: {
                en: 'SMART Hypothesis Checklist',
                fusha: 'قائمة شروط الفرضية الذكية (SMART)',
                egyptian: 'شروط الفرضية الـ SMART',
              },
              layout: 'tiles',
              tiles: [
                {
                  icon: '🎯',
                  title: { en: 'S · M (Specific & Measurable)', fusha: 'محددة وقابلة للقياس', egyptian: 'محددة وتتقاس' },
                  detail: {
                    en: 'Can be counted or tested with real data.',
                    fusha: 'يمكن قياسها واختبارها ببيانات حقيقية.',
                    egyptian: 'ينفع نعدّها أو نقيسها ببيانات حقيقية.',
                  },
                  accent: 'gold',
                },
                {
                  icon: '⏱️',
                  title: { en: 'A · R · T (Achievable, Relevant, Time-bound)', fusha: 'قابلة للتحقيق وذات صلة ومحددة بزمن', egyptian: 'تتحقق ومهمة وبوقت محدد' },
                  detail: {
                    en: 'Realistic inside your study schedule.',
                    fusha: 'واقعية ضمن الجدول الزمني لدراستك.',
                    egyptian: 'واقعية وتخلص في مدة البحث.',
                  },
                  accent: 'teal',
                },
                {
                  icon: '💬',
                  title: { en: 'Classic Exam Example', fusha: 'مثال المحاضرة الكلاسيكي', egyptian: 'مثال المحاضرة المشهور' },
                  detail: {
                    en: '"Older generations use slang less frequently than younger generations in urban areas."',
                    fusha: '«الأجيال الأكبر تستخدم العامية أقل من الأجيال الأصغر في المدن.»',
                    egyptian: '«الأجيال الكبيرة بتستخدم الكلام العامي أقل من الشباب في المدن.»',
                  },
                  accent: 'slate',
                },
              ],
            },
          },
          {
            speakerId: 'nadia',
            expression: 'confident',
            text: {
              en: 'Let us lock the whole 5-step Research Process into your muscle memory right now! Snap the scrambled steps onto the desk blueprint in their true order.',
              fusha: 'لنرسّخ الآن خطوات البحث الخمس في ذهنك عملياً! رتّب البطاقات المبعثرة على مخطط المكتب بترتيبها الصحيح.',
              egyptian: 'تعالى نثبّت الـ 5 خطوات دول في دماغك بإيدك دلوقتي! رصّ الكروت المتلخبطة على المكتب بالترتيب الصح.',
            },
          },
        ],
      },
      {
        id: 'pro1-mg-blueprint-order',
        type: 'blueprint_builder',
        mode: 'sequence',
        title: {
          en: 'Hands-On Lab 1A: Build the Research Pipeline',
          fusha: 'التمرين العملي ١أ: بناء مسار البحث اللغوي',
          egyptian: 'تمرين عملي ١أ: رصّ خطوات البحث بالترتيب',
        },
        instruction: {
          en: 'Tap the 5 stages in exact order from Step 1 to Step 5!',
          fusha: 'اضغط على المراحل الخمس بالترتيب الصحيح من الخطوة ١ إلى ٥!',
          egyptian: 'اضغط على الـ 5 خطوات بالترتيب الصح من ١ لحد ٥!',
        },
        backgroundId: 'study_desk',
        conceptTag: {
          en: '5-Step Research Process',
          fusha: 'خطوات البحث اللغوي الخمس',
          egyptian: 'ترتيب خطوات البحث اللغوي',
        },
        orderedItems: [
          {
            id: 'step-question',
            icon: '❓',
            label: { en: 'Identify Research Question', fusha: 'تحديد سؤال البحث', egyptian: 'تحديد سؤال البحث' },
            sublabel: { en: 'Specific · Relevant · Feasible', fusha: 'محدد · ذو صلة · ممكن', egyptian: 'محدد · مهم · يتنفذ' },
          },
          {
            id: 'step-hypothesis',
            icon: '🎯',
            label: { en: 'Formulate SMART Hypothesis', fusha: 'صياغة فرضية SMART', egyptian: 'صياغة فرضية SMART' },
            sublabel: { en: 'Testable prediction of outcome', fusha: 'تنبؤ قابل للاختبار', egyptian: 'توقع قابل للاختبار' },
          },
          {
            id: 'step-design',
            icon: '📐',
            label: { en: 'Design Methodology', fusha: 'تصميم منهجية البحث', egyptian: 'تصميم المنهجية' },
            sublabel: { en: 'Design · Data Collection · Analysis', fusha: 'التصميم · جمع البيانات · التحليل', egyptian: 'التصميم · الجمع · التحليل' },
          },
          {
            id: 'step-sources',
            icon: '📚',
            label: { en: 'Identify Research Sources', fusha: 'تحديد مصادر البحث', egyptian: 'تحديد مصادر البحث' },
            sublabel: { en: 'Primary · Secondary · Tertiary', fusha: 'أولية · ثانوية · ثالثية', egyptian: 'أولية · ثانوية · ثالثية' },
          },
          {
            id: 'step-pillars',
            icon: '🏛️',
            label: { en: 'Apply Key Research Pillars', fusha: 'تطبيق الركائز الأساسية', egyptian: 'تطبيق ركائز البحث الأربعة' },
            sublabel: { en: 'Theory · Ethics · Reliability/Validity · Interdisciplinary', fusha: 'النظرية · الأخلاقيات · الموثوقية والصدق · التعددية', egyptian: 'النظرية · الأخلاقيات · الثبات والصدق · تعدد التخصصات' },
          },
        ],
        scrambledOrder: ['step-sources', 'step-question', 'step-pillars', 'step-design', 'step-hypothesis'],
        outroLines: [
          {
            speakerId: 'nadia',
            expression: 'confident',
            sfx: 'chime',
            text: {
              en: 'Nicely snapped together! Question -> SMART Hypothesis -> Methodology -> Sources -> Key Pillars. Now let us zoom into **Methodologies** and the **4 Key Pillars**!',
              fusha: 'ترتيب رائع! السؤال ← الفرضية الذكية ← المنهجية ← المصادر ← الركائز الأساسية. لننتقل الآن إلى **المناهج البحثية** و**الركائز الأربع**!',
              egyptian: 'برافو عليك! السؤال ← الفرضية ← المنهجية ← المصادر ← الركائز الأربعة. يلا بقى نركز على **مناهج البحث** و**الـ 4 ركائز**!',
            },
          },
        ],
      },
      {
        id: 'pro1-lesson-methods-pillars',
        type: 'briefing',
        title: {
          en: 'Chalkboard Lesson 2: Methodologies & Key Pillars',
          fusha: 'درس السبورة ٢: المناهج البحثية والركائز الأربع',
          egyptian: 'درس السبورة ٢: المناهج البحثية والـ 4 ركائز',
        },
        backgroundId: 'study_desk',
        lines: [
          {
            speakerId: 'nadia',
            expression: 'neutral',
            sfx: 'chime',
            unlockEvidenceIds: ['ev-methodology'],
            text: {
              en: 'Your **Methodology** depends on your question. In linguistics we pick between **Quantitative** (numbers, counts, patterns & trends), **Qualitative** (interviews, observations, documents — meanings & human experiences), or **Mixed Methods** (combining BOTH for the fullest picture).',
              fusha: 'تعتمد **المنهجية** على سؤالك البحثي. في اللغويات نختار بين **الكمي (Quantitative)** للبيانات الرقمية والأنماط، أو **النوعي (Qualitative)** للمقابلات والملاحظات وفهم المعاني، أو **المختلط (Mixed Methods)** الذي يجمع الاثنين معاً.',
              egyptian: '**المنهجية** بتتحدد حسب سؤالك: **كمي (Quantitative)** يعني أرقام وإحصائيات واتجاهات، **نوعي (Qualitative)** يعني مقابلات وملاحظات عشان نفهم المعاني والتجارب، و**مختلط (Mixed Methods)** يعني الاتنين سوا عشان الصورة تبقى كاملة.',
            },
            chalkboard: {
              kicker: { en: 'RESEARCH METHODOLOGIES', fusha: 'المناهج البحثية في اللغويات', egyptian: 'مناهج البحث اللغوي' },
              title: { en: 'Quantitative · Qualitative · Mixed', fusha: 'الكمي · النوعي · المختلط', egyptian: 'الكمي · النوعي · المختلط' },
              layout: 'diagram',
              diagramId: 'methodology-map',
              caption: {
                en: 'Also plan: Research Design (Experimental / Correlational / Descriptive), Collection (Surveys, Interviews, Observations, Corpus), Analysis (Statistical, Discourse, Conversation), Sample Size & Ethics!',
                fusha: 'وتشمل أيضاً: التصميم (تجريبي/ارتباطي/وصفي)، وطرق الجمع (استبيانات/مقابلات/ملاحظة/مدونات)، والتحليل (إحصائي/خطاب/محادثة)، وحجم العينة والأخلاقيات.',
                egyptian: 'ومعاها كمان: التصميم (تجريبي/ارتباطي/وصفي)، وطرق الجمع (استبيان/مقابلة/ملاحظة/مدونة لغوية)، والتحليل (إحصائي/خطاب/محادثة)، وحجم العينة والأخلاقيات.',
              },
            },
          },
          {
            speakerId: 'nadia',
            expression: 'confident',
            sfx: 'chime',
            unlockEvidenceIds: ['ev-key-pillars'],
            text: {
              en: 'Every solid linguistic study also rests on **4 Key Considerations**: a **Theoretical Framework** (the conceptual lens guiding your work), **Ethics**, **Reliability & Validity** (consistent & accurate tools), and an **Interdisciplinary Approach** (borrowing insights from sociology, psychology, and computer science!).',
              fusha: 'وتستند كل دراسة لغوية رصينة إلى **٤ ركائز أساسية**: **الإطار النظري** (الأساس المفاهيمي الموجّه للبحث)، و**الأخلاقيات**، و**الموثوقية والصدق** (ثبات الأدوات ودقتها)، و**المنهج متعدد التخصصات** (الاستفادة من علم الاجتماع والنفس وعلوم الحاسوب).',
              egyptian: 'وأي بحث لغوي جامد واقف على **4 ركائز أساسية**: **إطار نظري** يوجّه البحث، **أخلاقيات**، **ثبات وصدق (Reliability & Validity)** للأدوات، و**منهج متعدد التخصصات** بيستفيد من علم الاجتماع والنفس والكمبيوتر.',
            },
            chalkboard: {
              kicker: { en: 'THE 4 KEY CONSIDERATIONS', fusha: 'الركائز الأربع للبحث الرصين', egyptian: 'الـ 4 ركائز بتوع أي بحث ناجح' },
              title: { en: 'What Keeps Research Rigorous', fusha: 'ضمانات جودة البحث اللغوي', egyptian: 'اللي بيخلي البحث مظبوط وعلمي' },
              layout: 'tiles',
              tiles: [
                {
                  icon: '🧭',
                  title: { en: 'Theoretical Framework', fusha: 'الإطار النظري', egyptian: 'الإطار النظري' },
                  detail: { en: 'Conceptual basis guiding questions & methods.', fusha: 'الأساس المفاهيمي الذي يوجّه الأسئلة والمنهج.', egyptian: 'البوصلة النظرية اللي بتوجّه الأسئلة والمنهج.' },
                  accent: 'gold',
                },
                {
                  icon: '🛡️',
                  title: { en: 'Ethical Considerations', fusha: 'الاعتبارات الأخلاقية', egyptian: 'الأخلاقيات' },
                  detail: { en: 'Informed consent, privacy, and confidentiality.', fusha: 'الموافقة المستنيرة والخصوصية والسرية.', egyptian: 'الموافقة المستنيرة والخصوصية والسرية.' },
                  accent: 'crimson',
                },
                {
                  icon: '⚖️',
                  title: { en: 'Reliability & Validity', fusha: 'الموثوقية والصدق', egyptian: 'الثبات والصدق' },
                  detail: { en: 'Consistent, trustworthy tools measuring the right thing.', fusha: 'ثبات أدوات البحث وصدق قياسها للظاهرة المقصودة.', egyptian: 'أدوات ثابتة وبتقيس فعلاً الحاجة اللي عايز تقيسها.' },
                  accent: 'teal',
                },
                {
                  icon: '🌐',
                  title: { en: 'Interdisciplinary Approach', fusha: 'المنهج متعدد التخصصات', egyptian: 'تعدد التخصصات' },
                  detail: { en: 'Insights from sociology, psychology & computer science.', fusha: 'رؤى من علم الاجتماع وعلم النفس وعلوم الحاسوب.', egyptian: 'دمج أفكار من علم الاجتماع والنفس وعلوم الحاسب.' },
                  accent: 'slate',
                },
              ],
            },
          },
        ],
      },
      {
        id: 'pro1-mg-method-match',
        type: 'blueprint_builder',
        mode: 'match',
        title: {
          en: 'Hands-On Lab 1B: Match the Research Method',
          fusha: 'التمرين العملي ١ب: طابق المنهج البحثي',
          egyptian: 'تمرين عملي ١ب: اختار المنهج الصح لكل حالة',
        },
        instruction: {
          en: 'Read each real linguistics scenario and snap the matching methodology!',
          fusha: 'اقرأ كل موقف بحثي حقيقي واختر المنهجية المناسبة له!',
          egyptian: 'اقرأ كل موقف بحثي واختار المنهج اللي يليق عليه!',
        },
        backgroundId: 'study_desk',
        conceptTag: {
          en: 'Quantitative vs. Qualitative vs. Mixed',
          fusha: 'الكمي مقابل النوعي والمختلط',
          egyptian: 'الفرق بين الكمي والنوعي والمختلط',
        },
        matchRounds: [
          {
            id: 'mm-1',
            scenario: {
              en: 'A linguist counts how many times 500 Cairo teenagers use 12 slang words on TikTok and runs statistical graphs to spot age trends.',
              fusha: 'باحث لغوي يحصي عدد مرات استخدام ٥٠٠ مراهق في القاهرة لـ ١٢ كلمة عامية على تيك توك، ويجري تحليلاً إحصائياً لرصد الاتجاهات العمرية.',
              egyptian: 'باحث بيعد كام مرة 500 شاب في القاهرة استخدموا 12 كلمة عامية على تيك توك وبيعمل رسوم وإحصائيات عشان يشوف النسب والاتجاهات.',
            },
            correctOptionId: 'quant',
            options: [
              { id: 'quant', icon: '📊', label: { en: 'Quantitative Research', fusha: 'البحث الكمي (Quantitative)', egyptian: 'بحث كمي (Quantitative)' } },
              { id: 'qual', icon: '🎙️', label: { en: 'Qualitative Research', fusha: 'البحث النوعي (Qualitative)', egyptian: 'بحث نوعي (Qualitative)' } },
              { id: 'mixed', icon: '🔀', label: { en: 'Mixed Methods', fusha: 'المناهج المختلطة (Mixed)', egyptian: 'مناهج مختلطة (Mixed)' } },
            ],
            explanation: {
              en: 'Spot on! Counting frequencies across 500 speakers and running statistics to spot trends is classic Quantitative research.',
              fusha: 'أحسنت! جمع البيانات الرقمية وتحليلها إحصائياً لرصد الأنماط والاتجاهات هو جوهر البحث الكمي.',
              egyptian: 'تمام التمام! الأرقام والإحصائيات عشان تطلع أنماط واتجاهات ده بحث كمي (Quantitative) صريح.',
            },
            wrongFeedback: {
              en: 'Look closely: this study ONLY collects numerical counts and runs statistics — which method deals with numerical data and trends?',
              fusha: 'تأمل جيداً: هذه الدراسة تعتمد فقط على الأرقام والتحليل الإحصائي — أي منهج يختص بالبيانات الرقمية؟',
              egyptian: 'بص تاني: الدراسة دي فيها أرقام وإحصائيات بس — أنهي منهج بيتعامل مع الأرقام؟',
            },
          },
          {
            id: 'mm-2',
            scenario: {
              en: 'A researcher sits down for deep open-ended interviews with 10 bilingual grandparents to understand the emotional stories behind why they switch dialects at home.',
              fusha: 'باحثة تُجري مقابلات معمّقة مفتوحة مع ١٠ أجداد ثنائيي اللغة لفهم المعاني والتجارب الشخصية وراء تبديل اللهجات في المنزل.',
              egyptian: 'باحثة بتقعد تعمل مقابلات عميقة مع 10 أجداد عشان تفهم مشاعرهم وتجاربهم الشخصية وليه بيبدّلوا اللهجات في البيت.',
            },
            correctOptionId: 'qual',
            options: [
              { id: 'quant', icon: '📊', label: { en: 'Quantitative Research', fusha: 'البحث الكمي (Quantitative)', egyptian: 'بحث كمي (Quantitative)' } },
              { id: 'qual', icon: '🎙️', label: { en: 'Qualitative Research', fusha: 'البحث النوعي (Qualitative)', egyptian: 'بحث نوعي (Qualitative)' } },
              { id: 'mixed', icon: '🔀', label: { en: 'Mixed Methods', fusha: 'المناهج المختلطة (Mixed)', egyptian: 'مناهج مختلطة (Mixed)' } },
            ],
            explanation: {
              en: 'Nailed it! Non-numerical interviews exploring meanings and lived experiences are Qualitative research.',
              fusha: 'ممتاز! المقابلات غير الرقمية لاستكشاف المعاني والتجارب هي البحث النوعي.',
              egyptian: 'برافو! المقابلات عشان تفهم المعاني والتجارب من غير أرقام ده بحث نوعي (Qualitative).',
            },
            wrongFeedback: {
              en: 'Notice there are NO numbers or statistics here — just deep interviews about meanings and experiences!',
              fusha: 'لاحظ عدم وجود أرقام أو إحصاءات هنا — بل مقابلات معمّقة حول المعاني والتجارب!',
              egyptian: 'خلي بالك مفيش هنا أرقام ولا إحصائيات — دي مقابلات عميقة عن المعاني والتجارب!',
            },
          },
          {
            id: 'mm-3',
            scenario: {
              en: 'A team surveys 300 university students with numerical frequency scales AND conducts follow-up interviews to ask WHY they use English loanwords in class.',
              fusha: 'فريق يوزّع استبياناً رقمياً على ٣٠٠ طالب جامعي ويُجري أيضاً مقابلات متابعة لفهم أسباب استخدامهم للمفردات الإنجليزية في المحاضرات.',
              egyptian: 'فريق بيعمل استبيان بالأرقام لـ 300 طالب جامعي، وكمان بيعمل مقابلات معاهم عشان يفهم ليه بيستخدموا كلمات إنجليزي في المحاضرات.',
            },
            correctOptionId: 'mixed',
            options: [
              { id: 'quant', icon: '📊', label: { en: 'Quantitative Research', fusha: 'البحث الكمي (Quantitative)', egyptian: 'بحث كمي (Quantitative)' } },
              { id: 'qual', icon: '🎙️', label: { en: 'Qualitative Research', fusha: 'البحث النوعي (Qualitative)', egyptian: 'بحث نوعي (Qualitative)' } },
              { id: 'mixed', icon: '🔀', label: { en: 'Mixed Methods', fusha: 'المناهج المختلطة (Mixed)', egyptian: 'مناهج مختلطة (Mixed)' } },
            ],
            explanation: {
              en: 'Yes! Combining numerical surveys (Quantitative) + follow-up interviews (Qualitative) gives a comprehensive Mixed Methods picture.',
              fusha: 'رائع! الجمع بين الاستبيان الرقمي والمقابلات النوعية يشكّل منهجاً مختلطاً يمنح فهماً أشمل.',
              egyptian: 'عاش! دمج الاستبيان الرقمي مع المقابلات هو ده الـ Mixed Methods عشان تاخد الصورة كاملة.',
            },
            wrongFeedback: {
              en: 'Look closely — this team uses BOTH numerical survey scales AND personal interviews!',
              fusha: 'انظر جيداً — هذا الفريق يجمع بين الأرقام والمقابلات معاً!',
              egyptian: 'بص كويس — الفريق هنا بيستخدم الأرقام والمقابلات الاتنين مع بعض!',
            },
          },
        ],
      },
      {
        id: 'pro1-lesson-sources',
        type: 'briefing',
        title: {
          en: 'Chalkboard Lesson 3: Primary, Secondary & Tertiary Sources',
          fusha: 'درس السبورة ٣: المصادر الأولية والثانوية والثالثية',
          egyptian: 'درس السبورة ٣: المصادر الأولية والثانوية والثالثية',
        },
        backgroundId: 'study_desk',
        lines: [
          {
            speakerId: 'nadia',
            expression: 'neutral',
            sfx: 'chime',
            unlockEvidenceIds: ['ev-sources-hierarchy'],
            text: {
              en: 'Last piece of Chapter 1 — and a HUGE exam favorite! Research sources sit on a 3-tier pyramid: **Primary** = original materials (raw speech data, original journal articles, books, conference papers), **Secondary** = interpretations & summaries (literature reviews, textbooks, encyclopedias), **Tertiary** = pointer guides (bibliographies, indexes, databases).',
              fusha: 'الجزء الأخير من الفصل الأول — وهو سؤال أساسي في الامتحانات! تنقسم المصادر إلى ٣ مستويات: **أولية** (مواد أصلية كالمقالات البحثية والكتب وأوراق المؤتمرات والبيانات اللغوية الخام)، و**ثانوية** (تحليلات وتلخيصات كمراجعات الأدبيات والكتب الدراسية والموسوعات)، و**ثالثية** (أدلة ترشدك إليها كالببليوغرافيات والفهارس وقواعد البيانات).',
              egyptian: 'آخر حتة في الفصل الأول — ودي مضمونة في الامتحان! المصادر 3 مستويات: **أولية (Primary)** يعني الأصل (تسجيلات خام، مقالات بحثية أصلية، كتب، أوراق مؤتمرات)، **ثانوية (Secondary)** يعني شرح وتحليل للأصل (مراجعات الأدبيات، الكتب الدراسية، الموسوعات)، و**ثالثية (Tertiary)** يعني الدليل اللي بيوصّلك ليهم (قواعد البيانات والفهارس والببليوغرافيات).',
            },
            chalkboard: {
              kicker: { en: 'THE 3-TIER SOURCE PYRAMID', fusha: 'هرم مصادر البحث اللغوي', egyptian: 'هرم الـ 3 أنواع مصادر' },
              title: { en: 'Original -> Interpreted -> Indexed', fusha: 'أصلي ← محلَّل ← مُفهرَس', egyptian: 'أصل ← شرح وتحليل ← دليل وبحث' },
              layout: 'diagram',
              diagramId: 'sources-pyramid',
              caption: {
                en: 'Quick memory trick: Primary = "I made/recorded it first!" · Secondary = "I read & summarized Primary!" · Tertiary = "I help you FIND Primary & Secondary!"',
                fusha: 'حيلة للحفظ: الأولي = «الأصل الأول» · الثانوي = «يشرح ويحلل الأولي» · الثالثي = «يدلّك على مكان الأولي والثانوي»!',
                egyptian: 'طريقة سهلة للحفظ: أولي = «الأصل نفسه» · ثانوي = «بيشرح ويلخص الأولي» · ثالثي = «دليل بيساعدك تلاقيهم»!',
              },
            },
          },
          {
            speakerId: 'nadia',
            expression: 'confident',
            text: {
              en: 'Time to test your eye at the **Archive Sorting Desk**! Six real items just arrived — toss each one into the right wooden tray and build a streak!',
              fusha: 'حان وقت اختبار مهارتك على **مكتب فرز الأرشيف**! وصلت ٦ مواد بحثية — ضع كل منها في الدرج الخشبي الصحيح وحقق سلسلة إجابات متتالية!',
              egyptian: 'يلا نجرب إيدك على **مكتب الفرز**! وصلنا 6 ملفات حقيقية — ارمي كل ملف في الدرج الصح واعمل Streak!',
            },
          },
        ],
      },
      {
        id: 'pro1-mg-sorting-sources',
        type: 'sorting_desk',
        title: {
          en: 'Hands-On Lab 1C: Archive Source Sorting Desk',
          fusha: 'التمرين العملي ١ج: مكتب فرز مصادر الأرشيف',
          egyptian: 'تمرين عملي ١ج: افرز المصادر في الأدراج الصح',
        },
        instruction: {
          en: 'Tap the right tray (Primary, Secondary, or Tertiary) for each item!',
          fusha: 'اضغط على الدرج الصحيح (أولي، ثانوي، أو ثالثي) لكل عنصر!',
          egyptian: 'اضغط على الدرج الصح (أولي ولا ثانوي ولا ثالثي) لكل ملف!',
        },
        backgroundId: 'study_desk',
        conceptTag: {
          en: 'Primary, Secondary & Tertiary Sources',
          fusha: 'المصادر الأولية والثانوية والثالثية',
          egyptian: 'الفرق بين المصادر الأولية والثانوية والثالثية',
        },
        trays: [
          {
            id: 'primary',
            icon: '📜',
            color: 'gold',
            label: { en: 'PRIMARY', fusha: 'أولي (Primary)', egyptian: 'أولي (Primary)' },
            sublabel: { en: 'Original studies & raw data', fusha: 'أبحاث وبيانات أصلية', egyptian: 'أصل وبيانات خام' },
          },
          {
            id: 'secondary',
            icon: '📖',
            color: 'teal',
            label: { en: 'SECONDARY', fusha: 'ثانوي (Secondary)', egyptian: 'ثانوي (Secondary)' },
            sublabel: { en: 'Reviews, textbooks & encyclopedias', fusha: 'مراجعات وكتب دراسية وموسوعات', egyptian: 'شروحات ومراجعات وموسوعات' },
          },
          {
            id: 'tertiary',
            icon: '🗃️',
            color: 'violet',
            label: { en: 'TERTIARY', fusha: 'ثالثي (Tertiary)', egyptian: 'ثالثي (Tertiary)' },
            sublabel: { en: 'Indexes, bibliographies & databases', fusha: 'فهارس وببليوغرافيات وقواعد بيانات', egyptian: 'فهارس وقواعد بيانات' },
          },
        ],
        items: [
          {
            id: 'src-1',
            title: {
              en: 'Raw Audio Recordings of Cairo Café Conversations',
              fusha: 'تسجيلات صوتية خام لمحادثات في مقهى بالقاهرة',
              egyptian: 'تسجيلات صوتية خام لكلام ناس في قهوة في القاهرة',
            },
            detail: {
              en: 'Unedited spoken speech collected directly from speakers for a dialect study.',
              fusha: 'بيانات لغوية منطوقة جُمعت مباشرة من المتحدثين لدراسة اللهجة.',
              egyptian: 'كلام طبيعي متسجّل مباشرة من الناس عشان دراسة اللهجة.',
            },
            correctTrayId: 'primary',
            correctNote: {
              en: 'Primary! Raw linguistic data recorded straight from speakers is original firsthand evidence.',
              fusha: 'مصدر أولي! البيانات اللغوية الخام المسجّلة مباشرة هي مادة أصلية من المصدر الأول.',
              egyptian: 'أولي طبعاً! التسجيلات الخام من الناس مباشرة هي الأصل نفسه.',
            },
            wrongHint: {
              en: 'Nobody is summarizing someone else here — this is raw firsthand speech data straight from speakers!',
              fusha: 'لا يوجد هنا تلخيص لأبحاث أخرى — هذه بيانات لغوية خام مباشرة من المتحدثين!',
              egyptian: 'ده مش ملخص ولا فهرس — ده تسجيل خام جاي مباشرة من المتحدثين!',
            },
          },
          {
            id: 'src-2',
            title: {
              en: 'The Cambridge Encyclopedia of Language',
              fusha: 'موسوعة كامبريدج للغة',
              egyptian: 'موسوعة كامبريدج للغة (Encyclopedia)',
            },
            detail: {
              en: 'Summarizes and explains decades of prior linguistics studies in accessible entries.',
              fusha: 'تلخّص وتشرح عقوداً من الدراسات اللغوية السابقة في مداخل منظمة.',
              egyptian: 'بتلخّص وتشرح عشرات السنين من أبحاث اللغويات السابقة.',
            },
            correctTrayId: 'secondary',
            correctNote: {
              en: 'Secondary! Encyclopedias, textbooks, and literature reviews interpret and synthesize primary studies.',
              fusha: 'مصدر ثانوي! الموسوعات والكتب الدراسية ومراجعات الأدبيات تفسّر وتلخّص المصادر الأولية.',
              egyptian: 'ثانوي! الموسوعات والكتب الدراسية ومراجعات الأدبيات كلها بتشرح وتلخص المصادر الأولية.',
            },
            wrongHint: {
              en: 'An encyclopedia interprets and summarizes existing research — it is neither raw original data nor a search index!',
              fusha: 'الموسوعة تشرح وتلخّص أبحاثاً سابقة — فهي ليست بيانات خام ولا مجرد فهرس بحث!',
              egyptian: 'الموسوعة بتشرح وتلخّص أبحاث اتعملت قبل كده — مش بيانات خام ولا قاعدة بيانات!',
            },
          },
          {
            id: 'src-3',
            title: {
              en: 'JSTOR & Web of Science Bibliographic Database',
              fusha: 'قاعدة البيانات الببليوغرافية JSTOR وWeb of Science',
              egyptian: 'قاعدة بيانات JSTOR و Web of Science',
            },
            detail: {
              en: 'A searchable catalog indexing millions of journal articles and reviews so you can locate them.',
              fusha: 'دليل قابل للبحث يفهرس ملايين المقالات والمراجعات لمساعدتك في العثور عليها.',
              egyptian: 'كتالوج بحث بيجمّع ويفهرس ملايين المقالات عشان تعرف تلاقيها بسهولة.',
            },
            correctTrayId: 'tertiary',
            correctNote: {
              en: 'Tertiary! Databases, indexes, and bibliographies point you toward primary and secondary sources.',
              fusha: 'مصدر ثالثي! قواعد البيانات والفهارس والببليوغرافيات ترشدك إلى المصادر الأولية والثانوية.',
              egyptian: 'ثالثي! قواعد البيانات والفهارس وظيفتها توصّلك للمصادر الأولية والثانوية.',
            },
            wrongHint: {
              en: 'Think of what a database does: it does not write original studies — it POINTS you to primary & secondary sources!',
              fusha: 'فكّر في دور قاعدة البيانات: إنها لا تكتب البحث بل ترشدك إلى مكان المصادر الأولية والثانوية!',
              egyptian: 'فكّر قاعدة البيانات بتعمل إيه: هي دليل بيوصّلك للأبحاث والمقالات!',
            },
          },
          {
            id: 'src-4',
            title: {
              en: 'Original Peer-Reviewed Conference Paper on Arabic Syntax',
              fusha: 'ورقة مؤتمر أصلية محكّمة حول النحو العربي',
              egyptian: 'ورقة مؤتمر أصلية عن النحو العربي',
            },
            detail: {
              en: 'Reports brand-new experimental findings presented for the first time by the authors.',
              fusha: 'تقدّم نتائج تجريبية جديدة ينشرها الباحثون لأول مرة.',
              egyptian: 'بتعرض نتائج تجربة جديدة عاملينها الباحثين لأول مرة.',
            },
            correctTrayId: 'primary',
            correctNote: {
              en: 'Primary! Original journal articles, books, and conference papers presenting new findings are primary sources.',
              fusha: 'مصدر أولي! أوراق المؤتمرات والمقالات الأصلية التي تعرض نتائج جديدة تُعد مصادر أولية.',
              egyptian: 'أولي! أوراق المؤتمرات والمقالات اللي بتعرض أبحاث جديدة هي مصادر أولية.',
            },
            wrongHint: {
              en: 'Remember the PDF list: journal articles, books, conference papers, and primary linguistic data are all Primary!',
              fusha: 'تذكّر قائمة المحاضرة: المقالات البحثية والكتب وأوراق المؤتمرات والبيانات الخام كلها مصادر أولية!',
              egyptian: 'افتكر قائمة المحاضرة: المقالات الأصلية والكتب وأوراق المؤتمرات كلها مصادر أولية!',
            },
          },
          {
            id: 'src-5',
            title: {
              en: 'A Literature Review Comparing 25 Previous Slang Studies',
              fusha: 'مراجعة أدبيات تقارن بين ٢٥ دراسة سابقة عن العامية',
              egyptian: 'مراجعة أدبيات (Literature Review) بتقارن بين 25 دراسة قديمة',
            },
            detail: {
              en: 'Analyzes and critiques findings already published by other researchers.',
              fusha: 'تحلل وتناقش نتائج سبق أن نشرها باحثون آخرون.',
              egyptian: 'بتحلل وتقارن بين نتائج أبحاث تانية منشورة قبل كده.',
            },
            correctTrayId: 'secondary',
            correctNote: {
              en: 'Secondary! Literature reviews interpret and analyze existing primary studies.',
              fusha: 'مصدر ثانوي! مراجعات الأدبيات تفسّر وتحلل المصادر الأولية.',
              egyptian: 'ثانوي! الـ Literature Review بيحلل ويلخص أبحاث أولية اتعملت قبل كده.',
            },
            wrongHint: {
              en: 'A literature review is NOT new raw data — it interprets and analyzes other people\'s primary studies!',
              fusha: 'مراجعة الأدبيات ليست بيانات خام جديدة — بل تحليل وتفسير لدراسات أولية سابقة!',
              egyptian: 'الـ Literature Review مش بيانات جديدة — ده تحليل وتلخيص لأبحاث أولية قديمة!',
            },
          },
          {
            id: 'src-6',
            title: {
              en: 'An Annotated Bibliography & Citation Index of Phonetics',
              fusha: 'ببليوغرافيا وفهرس استشهادات في علم الأصوات',
              egyptian: 'ببليوغرافيا وفهرس استشهادات (Index) في الصوتيات',
            },
            detail: {
              en: 'Lists author names, titles, and where to look up books and articles on phonetics.',
              fusha: 'يسرد أسماء المؤلفين والعناوين ومواضع الكتب والمقالات في الصوتيات.',
              egyptian: 'قايمة بأسماء المؤلفين والعناوين عشان تعرف تلاقي الكتب والمقالات فين.',
            },
            correctTrayId: 'tertiary',
            correctNote: {
              en: 'Tertiary! Bibliographies and indexes organize information ABOUT primary and secondary sources.',
              fusha: 'مصدر ثالثي! الببليوغرافيات والفهارس تقدّم معلومات عن المصادر الأولية والثانوية.',
              egyptian: 'ثالثي! الببليوغرافيات والفهارس بتديلك معلومات عن أماكن المصادر الأولية والثانوية.',
            },
            wrongHint: {
              en: 'Bibliographies, indexes, and databases are classic Tertiary guides!',
              fusha: 'الببليوغرافيات والفهارس وقواعد البيانات أمثلة واضحة على المصادر الثالثية!',
              egyptian: 'الببليوغرافيا والفهارس وقواعد البيانات كلهم مصادر ثالثية!',
            },
          },
        ],
        outroLines: [
          {
            speakerId: 'nadia',
            expression: 'confident',
            sfx: 'chime',
            text: {
              en: 'Chapter 1 mastered! You now own the Research Pipeline, SMART Hypotheses, Methodologies, 4 Key Pillars, and all 3 Source Tiers. Ready for Chapter 2: Ethics & Privacy!',
              fusha: 'أتممت الفصل الأول ببراعة! أتقنت الآن خطوات البحث والفرضيات الذكية والمناهج والركائز ومستويات المصادر. هيا إلى الفصل الثاني: الأخلاقيات والخصوصية!',
              egyptian: 'الفصل الأول خلص بامتياز! بقيت فاهم خطوات البحث والفرضيات والمناهج والركائز والـ 3 أنواع مصادر. يلا بينا على الفصل التاني: الأخلاقيات والخصوصية!',
            },
          },
        ],
      },
    ],
  },

  /* ========================================================================
     PROLOGUE CHAPTER 2: ETHICS, INFORMED CONSENT, PRIVACY & DATA OWNERSHIP
     ======================================================================== */
  {
    id: 'prologue-2',
    actNumber: 'PROLOGUE 2',
    phase: 'prologue',
    tensionLevel: 'cozy',
    title: {
      en: 'Ethics, Consent & The Privacy Shield',
      fusha: 'الأخلاقيات والموافقة المستنيرة ودرع الخصوصية',
      egyptian: 'الأخلاقيات والموافقة المستنيرة وحماية الخصوصية',
    },
    subtitle: {
      en: 'Informed Consent · Anonymization vs. Pseudonymization · Data Ownership',
      fusha: 'الموافقة المستنيرة · إخفاء الهوية مقابل التسمية المستعارة · ملكية البيانات',
      egyptian: 'الموافقة المستنيرة · إخفاء الهوية والرموز المستعارة · ملكية البيانات',
    },
    locationStamp: 'THE ETHICS ARCHIVE DESK',
    timeStamp: 'TRAINING · CH. 2',
    defaultBackgroundId: 'study_desk',
    steps: [
      {
        id: 'pro2-lesson-ethics',
        type: 'briefing',
        title: {
          en: 'Chalkboard Lesson 4: Informed Consent & Privacy',
          fusha: 'درس السبورة ٤: الموافقة المستنيرة والخصوصية',
          egyptian: 'درس السبورة ٤: الموافقة المستنيرة وحماية الخصوصية',
        },
        backgroundId: 'study_desk',
        lines: [
          {
            speakerId: 'nadia',
            expression: 'neutral',
            sfx: 'chime',
            unlockEvidenceIds: ['ev-informed-consent'],
            text: {
              en: 'In linguistics we study real human beings — their voices, stories, and personal lives. That is why **Informed Consent** is non-negotiable! It requires **3 key elements**: **Disclosure**, **Voluntariness**, and **Comprehension**.',
              fusha: 'في اللغويات ندرس بشراً حقيقيين — أصواتهم وقصصهم وحياتهم. لذلك فإن **الموافقة المستنيرة** أساس لا يُتجاوز! ولها **٣ عناصر رئيسية**: **الإفصاح**، و**الطوعية**، و**الفهم والاستيعاب**.',
              egyptian: 'في اللغويات إحنا بنتعامل مع ناس حقيقية — أصواتهم وكلامهم وحياتهم. عشان كده **الموافقة المستنيرة (Informed Consent)** خط أحمر! ولازم فيها **3 عناصر**: **الإفصاح (Disclosure)**، و**الطوعية (Voluntariness)**، و**الفهم (Comprehension)**.',
            },
            chalkboard: {
              kicker: { en: '3 PILLARS OF INFORMED CONSENT', fusha: 'عناصر الموافقة المستنيرة الثلاثة', egyptian: 'الـ 3 شروط بتوع الموافقة المستنيرة' },
              title: { en: 'Every Participant Has These Rights', fusha: 'حقوق كل مشارك في البحث', egyptian: 'حقوق أي شخص يشارك في بحثك' },
              layout: 'tiles',
              tiles: [
                {
                  icon: '📋',
                  title: { en: '1. Disclosure', fusha: '١. الإفصاح (Disclosure)', egyptian: '1. الإفصاح (Disclosure)' },
                  detail: {
                    en: 'Clear, accurate info on purpose, procedures, risks/benefits, & right to withdraw ANY time.',
                    fusha: 'معلومات واضحة ودقيقة عن الهدف والإجراءات والمخاطر والفوائد وحق الانسحاب في أي وقت.',
                    egyptian: 'تشرحله بوضوح هدف البحث وخطواته وأي مخاطر أو فوائد وحقه ينسحب في أي وقت.',
                  },
                  accent: 'gold',
                },
                {
                  icon: '🕊️',
                  title: { en: '2. Voluntariness', fusha: '٢. الطوعية (Voluntariness)', egyptian: '2. الطوعية (Voluntariness)' },
                  detail: {
                    en: 'Free choice to join or decline — ZERO pressure, grade threats, or coercion.',
                    fusha: 'حرية كاملة في القبول أو الرفض دون أي ضغط أو إكراه.',
                    egyptian: 'يوافق أو يرفض بمزاجه الكامل — من غير أي ضغط أو إجبار أو تهديد بالدرجات.',
                  },
                  accent: 'teal',
                },
                {
                  icon: '💡',
                  title: { en: '3. Comprehension', fusha: '٣. الفهم (Comprehension)', egyptian: '3. الفهم (Comprehension)' },
                  detail: {
                    en: 'Written in plain, simple language (plus extra explanation) so they truly understand.',
                    fusha: 'استخدام لغة واضحة وبسيطة وتقديم شروح إضافية لضمان فهم المشارك فعلاً.',
                    egyptian: 'تكتب بلغة بسيطة وواضحة وتشرحله لو محتاج عشان تتأكد إنه فاهم بجد مش بيمضي وخلاص.',
                  },
                  accent: 'crimson',
                },
              ],
            },
          },
          {
            speakerId: 'nadia',
            expression: 'confident',
            sfx: 'chime',
            unlockEvidenceIds: ['ev-privacy-data'],
            text: {
              en: 'Next: protecting **Privacy & Confidentiality**! Know the exam trap between **Anonymization** (permanently REMOVING all names, addresses & personal details) vs. **Pseudonymization** (REPLACING identifiers with codes or fake names like `Speaker_04`) — plus **Secure Storage**, **Data Ownership**, **Data Sharing Agreements**, and **Data Archiving**!',
              fusha: 'ثانياً: حماية **الخصوصية والسرية**! انتبه للفرق المهم في الامتحان بين **إخفاء الهوية (Anonymization)** أي حذف المعرّفات نهائياً، و**التسمية المستعارة (Pseudonymization)** أي استبدالها برموز أو أسماء مستعارة — مع **التخزين الآمن**، و**ملكية البيانات**، و**اتفاقيات المشاركة**، و**الأرشفة**!',
              egyptian: 'تاني حاجة: حماية **الخصوصية والسرية**! ركز في الفرق اللي بيجي في الامتحان بين **Anonymization** (تمسح كل البيانات الشخصية نهائياً) و**Pseudonymization** (تبدّل الاسم بكود زي `Speaker_04`) — ومعاهم **التخزين الآمن**، و**ملكية البيانات**، و**اتفاقيات المشاركة**، و**الأرشفة**!',
            },
            chalkboard: {
              kicker: { en: 'PRIVACY, CONFIDENTIALITY & DATA', fusha: 'الخصوصية والسرية وملكية البيانات', egyptian: 'درع الخصوصية وملكية البيانات' },
              title: { en: 'Anonymize · Pseudonymize · Secure · Share', fusha: 'إخفاء الهوية · الترميز · التخزين · المشاركة', egyptian: 'احمي بيانات الناس صح' },
              layout: 'diagram',
              diagramId: 'privacy-shield',
              caption: {
                en: 'Data Ownership asks: Who owns the data — researcher, institution, or participants? Always sign Data Sharing Agreements before sharing, and follow Data Archiving rules!',
                fusha: 'ملكية البيانات تسأل: لمن تعود البيانات — للباحث أم للمؤسسة أم للمشاركين؟ وأبرم دائماً اتفاقيات مشاركة والتزم بأرشفة البيانات!',
                egyptian: 'ملكية البيانات بتسأل: مين صاحب البيانات — الباحث ولا الجامعة ولا المشاركين؟ واعمل اتفاقيات مشاركة وأرشفة لو مطلوبة!',
              },
            },
          },
          {
            speakerId: 'nadia',
            expression: 'neutral',
            text: {
              en: 'Grab your **black redaction marker**! A raw Cairo field-interview file is about to be published. Black out EVERY private personal identifier — while keeping the valuable linguistic data intact!',
              fusha: 'أمسك **قلم الطمس الأسود**! ملف مقابلة ميدانية على وشك النشر. اطمس كل معلومة شخصية تكشف هوية المشارك — مع إبقاء البيانات اللغوية المفيدة سليمة!',
              egyptian: 'امسك **القلم الأسود** بتاع التشفير! قدامك ملف مقابلة لغوية هيتنشر. شخبط بالأسود على كل معلومة شخصية تكشف هوية الشخص — وسيب البيانات اللغوية المفيدة زي ما هي!',
            },
          },
        ],
      },
      {
        id: 'pro2-mg-privacy-redactor',
        type: 'privacy_redactor',
        title: {
          en: 'Hands-On Lab 2A: Black-Marker Privacy Redactor',
          fusha: 'التمرين العملي ٢أ: قلم طمس الخصوصية الأسود',
          egyptian: 'تمرين عملي ٢أ: شخبط بالأسود على البيانات الخاصة',
        },
        instruction: {
          en: 'Tap ONLY the 4 personal identifiers to redact them — leave the 3 linguistic research fields visible!',
          fusha: 'اضغط فقط على المعرّفات الشخصية الـ ٤ لطمسها — واترك البيانات اللغوية الـ ٣ ظاهرة!',
          egyptian: 'اضغط بس على الـ 4 بيانات الشخصية عشان تخفيهم — وسيب الـ 3 بيانات اللغوية مفتوحين!',
        },
        backgroundId: 'study_desk',
        conceptTag: {
          en: 'Anonymization & Privacy Protection',
          fusha: 'إخفاء الهوية وحماية الخصوصية',
          egyptian: 'إخفاء الهوية (Anonymization) وحماية الخصوصية',
        },
        documentCode: 'FIELD FILE #LX-2026-09 · PRE-PUBLICATION CHECK',
        documentTitle: {
          en: 'Urban Slang Field Interview Transcript',
          fusha: 'نسخة مقابلة ميدانية حول العامية الحضرية',
          egyptian: 'ملف مقابلة ميدانية عن الكلام العامي في المدينة',
        },
        excerptIntro: {
          en: 'Tap any field containing personal identity info to permanently anonymize it before archiving:',
          fusha: 'اضغط على أي حقل يحتوي على معلومات شخصية لإخفاء الهوية نهائياً قبل الأرشفة:',
          egyptian: 'اضغط على أي خانة فيها معلومات شخصية عشان تمسحها نهائياً قبل النشر:',
        },
        tokens: [
          {
            id: 'tok-name',
            label: { en: 'Full Name', fusha: 'الاسم الكامل', egyptian: 'الاسم بالكامل' },
            value: { en: 'Karim Mahmoud Hassan', fusha: 'كريم محمود حسن', egyptian: 'كريم محمود حسن' },
            isPrivate: true,
            feedback: {
              en: 'Redacted! Real full names directly identify participants and must be removed for anonymization.',
              fusha: 'تم الطمس! الأسماء الحقيقية تكشف هوية المشارك مباشرة ويجب إزالتها.',
              egyptian: 'عاش! الاسم الحقيقي بيكشف هوية الشخص مباشرة ولازم يتمسح.',
            },
          },
          {
            id: 'tok-age',
            label: { en: 'Age Bracket', fusha: 'الفئة العمرية', egyptian: 'الفئة العمرية' },
            value: { en: '18–24 Years (Young Adult)', fusha: '١٨–٢٤ سنة (شباب)', egyptian: '18–24 سنة (شباب)' },
            isPrivate: false,
            feedback: {
              en: 'Keep that visible! Broad age brackets cannot identify an individual and are essential for comparing age groups.',
              fusha: 'أبقِ هذا ظاهراً! الفئة العمرية العامة لا تكشف الهوية وهي ضرورية لمقارنة الأعمار.',
              egyptian: 'سيب دي ظاهرة! الفئة العمرية مش بتكشف مين الشخص ومهمة جداً للبحث.',
            },
          },
          {
            id: 'tok-phone',
            label: { en: 'Mobile Number', fusha: 'رقم الهاتف', egyptian: 'رقم الموبايل' },
            value: { en: '+20 10-555-0194', fusha: '+20 10-555-0194', egyptian: '+20 10-555-0194' },
            isPrivate: true,
            feedback: {
              en: 'Redacted! Phone numbers are sensitive personal contact details that violate privacy if published.',
              fusha: 'تم الطمس! أرقام الهواتف بيانات شخصية حساسة تنتهك الخصوصية عند نشرها.',
              egyptian: 'تمام! رقم الموبايل معلومة شخصية حساسة مينفعش تتنشر أبداً.',
            },
          },
          {
            id: 'tok-dialect',
            label: { en: 'Urban Dialect Region', fusha: 'نطاق اللهجة الحضرية', egyptian: 'منطقة اللهجة' },
            value: { en: 'Greater Cairo (Urban)', fusha: 'القاهرة الكبرى (حضري)', egyptian: 'القاهرة الكبرى (مدن)' },
            isPrivate: false,
            feedback: {
              en: 'Keep that! A huge metro area like Greater Cairo does not reveal who the speaker is and is core linguistic data.',
              fusha: 'أبقِ هذا ظاهراً! منطقة كبرى كالقاهرة لا تكشف هوية فرد وهي معلومة لغوية أساسية.',
              egyptian: 'خليها ظاهرة! منطقة كبيرة زي القاهرة الكبرى مش بتكشف هوية الشخص ومهمة للدراسة.',
            },
          },
          {
            id: 'tok-address',
            label: { en: 'Home Street Address', fusha: 'عنوان السكن', egyptian: 'عنوان البيت' },
            value: { en: '42 Zamalek St., Apt 9', fusha: '٤٢ شارع الزمالك، شقة ٩', egyptian: '42 شارع الزمالك، شقة 9' },
            isPrivate: true,
            feedback: {
              en: 'Redacted! Home addresses are specifically listed as identifying personal details to remove.',
              fusha: 'تم الطمس! عناوين السكن من المعرّفات الشخصية التي يجب إزالتها لحماية الخصوصية.',
              egyptian: 'ممتاز! عنوان البيت من أول الحاجات اللي لازم تتشال عشان نحمي الخصوصية.',
            },
          },
          {
            id: 'tok-id',
            label: { en: 'University Student ID', fusha: 'الرقم الجامعي للطالب', egyptian: 'رقم الكارنيه الجامعي' },
            value: { en: 'CU-2026-88412', fusha: 'CU-2026-88412', egyptian: 'CU-2026-88412' },
            isPrivate: true,
            feedback: {
              en: 'Redacted! Institutional ID numbers uniquely trace back to one real person.',
              fusha: 'تم الطمس! الرقم الجامعي يربط البيانات مباشرة بشخص بعينه ويجب إزالته.',
              egyptian: 'صح! الرقم الجامعي بيوصل للشخص بالاسم ولازم يتخفي فوراً.',
            },
          },
          {
            id: 'tok-quote',
            label: { en: 'Recorded Speech Sample', fusha: 'عينة الكلام المسجلة', egyptian: 'جملة الكلام المسجلة' },
            value: {
              en: '"We always drop three slang idioms per sentence at the café!"',
              fusha: '«نستخدم دائماً ثلاث عبارات عامية في كل جملة بالمقهى!»',
              egyptian: '«إحنا دايماً بنرمي 3 كلمات عامية في كل جملة على القهوة!»',
            },
            isPrivate: false,
            feedback: {
              en: 'Keep the speech sample! That quote is the primary linguistic data your study exists to analyze.',
              fusha: 'أبقِ العينة اللغوية! هذا الاقتباس هو البيانات الأولية التي أُجريت الدراسة لتحليلها.',
              egyptian: 'سيب الجملة دي! دي البيانات اللغوية اللي عاملين البحث عشانها أصلاً.',
            },
          },
        ],
      },
      {
        id: 'pro2-mg-glitch-ethics',
        type: 'glitch_fixer',
        title: {
          en: 'Hands-On Lab 2B: Spot & Fix the Ethics Glitch',
          fusha: 'التمرين العملي ٢ب: اكتشف الخلل الأخلاقي وأصلحه',
          egyptian: 'تمرين عملي ٢ب: امسك الكلمة الغلط وصلّحها',
        },
        instruction: {
          en: 'Tap the ONE broken phrase inside each statement, then flip it to the true concept!',
          fusha: 'اضغط على العبارة الخاطئة الوحيدة في كل جملة، ثم استبدلها بالمفهوم الصحيح!',
          egyptian: 'اضغط على الكلمة الغلط في كل جملة، وبعدين اختار البديل الصح!',
        },
        backgroundId: 'study_desk',
        conceptTag: {
          en: 'Ethics, Privacy & Data Governance',
          fusha: 'الأخلاقيات والخصوصية وإدارة البيانات',
          egyptian: 'الأخلاقيات والخصوصية وإدارة البيانات',
        },
        rounds: [
          {
            id: 'gl-1',
            conceptTag: { en: 'Anonymization vs. Pseudonymization', fusha: 'إخفاء الهوية مقابل التسمية المستعارة', egyptian: 'الفرق بين Anonymization و Pseudonymization' },
            tokens: [
              { id: 't1', text: { en: 'Replacing personal names with secret codes like "Speaker_04"', fusha: 'استبدال الأسماء الشخصية برموز سرية مثل «المتحدث_٠٤»', egyptian: 'تبديل أسماء المشاركين بأكواد زي "Speaker_04"' } },
              { id: 't2', text: { en: 'is officially called', fusha: 'يُسمى رسمياً', egyptian: 'اسمه رسمياً' } },
              { id: 't3', text: { en: 'Anonymization', fusha: 'إخفاء الهوية (Anonymization)', egyptian: 'Anonymization' }, isGlitch: true },
              { id: 't4', text: { en: 'in linguistic research ethics.', fusha: 'في أخلاقيات البحث اللغوي.', egyptian: 'في أخلاقيات البحث اللغوي.' } },
            ],
            replacements: [
              {
                id: 'r-pseudo',
                label: { en: 'Pseudonymization', fusha: 'التسمية المستعارة (Pseudonymization)', egyptian: 'Pseudonymization (التسمية المستعارة)' },
                isCorrect: true,
              },
              {
                id: 'r-archive',
                label: { en: 'Data Archiving', fusha: 'أرشفة البيانات', egyptian: 'أرشفة البيانات' },
                isCorrect: false,
                wrongFeedback: { en: 'Data archiving is storing data for future use — we need the term for replacing names with codes!', fusha: 'الأرشفة هي حفظ البيانات للمستقبل — نريد المصطلح الخاص باستبدال الأسماء برموز!', egyptian: 'الأرشفة دي حفظ البيانات للمستقبل — إحنا عايزين اسم تبديل الأسماء بأكواد!' },
              },
              {
                id: 'r-disclose',
                label: { en: 'Disclosure', fusha: 'الإفصاح', egyptian: 'الإفصاح (Disclosure)' },
                isCorrect: false,
                wrongFeedback: { en: 'Disclosure is informing participants about the study — not coding their names!', fusha: 'الإفصاح هو إعلام المشاركين بتفاصيل الدراسة — وليس ترميز أسمائهم!', egyptian: 'الإفصاح يعني تشرحلهم تفاصيل البحث — مش تبدّل أسماءهم بأكواد!' },
              },
            ],
            fixedExplanation: {
              en: 'Exactly! Anonymization REMOVES identifiers completely; Pseudonymization REPLACES them with codes or fake names.',
              fusha: 'بالضبط! إخفاء الهوية يحذف المعرّفات نهائياً، أما التسمية المستعارة فتستبدلها برموز أو أسماء مستعارة.',
              egyptian: 'بالظبط كده! الـ Anonymization بتمسح نهائياً، أما الـ Pseudonymization فبتبدّل الاسم بكود أو اسم مستعار.',
            },
          },
          {
            id: 'gl-2',
            conceptTag: { en: 'Informed Consent Elements', fusha: 'عناصر الموافقة المستنيرة', egyptian: 'شروط الموافقة المستنيرة' },
            tokens: [
              { id: 't1', text: { en: 'Once a participant signs a consent form,', fusha: 'بمجرد توقيع المشارك على استمارة الموافقة،', egyptian: 'بمجرد ما المشارك يمضي على استمارة الموافقة،' } },
              { id: 't2', text: { en: 'they are legally locked in and cannot withdraw', fusha: 'يصبح ملزماً قانونياً ولا يحق له الانسحاب', egyptian: 'بيبقى ملزم ومينفعش ينسحب أبداً' }, isGlitch: true },
              { id: 't3', text: { en: 'until the entire linguistic study finishes.', fusha: 'حتى انتهاء الدراسة اللغوية بالكامل.', egyptian: 'لحد ما البحث كله يخلص.' } },
            ],
            replacements: [
              {
                id: 'r-withdraw',
                label: { en: 'they still keep the right to withdraw at any time', fusha: 'يظل يحتفظ بحقه في الانسحاب في أي وقت', egyptian: 'لسه من حقه ينسحب في أي وقت عادي' },
                isCorrect: true,
              },
              {
                id: 'r-pay',
                label: { en: 'they must pay a fine to exit early', fusha: 'يجب أن يدفع غرامة للخروج مبكراً', egyptian: 'لازم يدفع غرامة لو مشي بدري' },
                isCorrect: false,
                wrongFeedback: { en: 'Never! Fines would violate Voluntariness — consent must remain completely free.', fusha: 'أبداً! الغرامة تنتهك الطوعية — المشاركة يجب أن تظل حرة تماماً.', egyptian: 'طبعاً لأ! ده إجبار — المشاركة لازم تفضل طوعية تماماً.' },
              },
              {
                id: 'r-jargon',
                label: { en: 'they must read complex legal jargon alone', fusha: 'يجب أن يقرأ مصطلحات قانونية معقدة وحده', egyptian: 'لازم يقرأ كلام قانوني معقد لوحده' },
                isCorrect: false,
                wrongFeedback: { en: 'Complex jargon violates Comprehension — forms must use clear, simple language!', fusha: 'اللغة المعقدة تخالف مبدأ الفهم — يجب أن تكون اللغة واضحة وبسيطة!', egyptian: 'الكلام المعقد ضد شرط الفهم — لازم اللغة تكون بسيطة وواضحة!' },
              },
            ],
            fixedExplanation: {
              en: 'True! Under Disclosure & Voluntariness, participants always retain the right to withdraw at ANY time with zero penalty.',
              fusha: 'صحيح! وفق مبدأي الإفصاح والطوعية، يحتفظ المشارك دائماً بحقه في الانسحاب في أي وقت دون أي عقوبة.',
              egyptian: 'صح ١٠٠٪! المشارك من حقه ينسحب في أي وقت من غير أي ضغط ولا عقوبة.',
            },
          },
          {
            id: 'gl-3',
            conceptTag: { en: 'Data Ownership & Sharing', fusha: 'ملكية البيانات ومشاركتها', egyptian: 'ملكية البيانات ومشاركتها' },
            tokens: [
              { id: 't1', text: { en: 'Before sharing collected linguistic recordings with another university,', fusha: 'قبل مشاركة التسجيلات اللغوية المجمّعة مع جامعة أخرى،', egyptian: 'قبل ما تبعت التسجيلات اللغوية لجامعة تانية،' } },
              { id: 't2', text: { en: 'posting the raw files on social media', fusha: 'يكفي نشر الملفات الخام على وسائل التواصل', egyptian: 'كفاية ترفع الملفات الخام على السوشيال ميديا' }, isGlitch: true },
              { id: 't3', text: { en: 'protects participant privacy and confidentiality.', fusha: 'لحماية خصوصية المشاركين وسريتهم.', egyptian: 'عشان تحمي خصوصية وسرية المشاركين.' } },
            ],
            replacements: [
              {
                id: 'r-dsa',
                label: { en: 'establishing clear Data Sharing Agreements', fusha: 'إبرام اتفاقيات واضحة لمشاركة البيانات (Data Sharing Agreements)', egyptian: 'عمل اتفاقيات مشاركة بيانات واضحة (Data Sharing Agreements)' },
                isCorrect: true,
              },
              {
                id: 'r-delete',
                label: { en: 'skipping Data Ownership questions completely', fusha: 'تجاهل مسألة ملكية البيانات تماماً', egyptian: 'تطنيش موضوع مين صاحب البيانات' },
                isCorrect: false,
                wrongFeedback: { en: 'Researchers MUST clarify who owns the data (researcher, institution, or participants)!', fusha: 'يجب على الباحثين توضيح ملكية البيانات دائماً!', egyptian: 'لأ طبعاً، لازم نحدد مين صاحب البيانات الأول!' },
              },
              {
                id: 'r-oral',
                label: { en: 'a casual handshake with zero privacy rules', fusha: 'اتفاق شفهي عابر بلا ضوابط للخصوصية', egyptian: 'كلمة شرف كده من غير قواعد حماية' },
                isCorrect: false,
                wrongFeedback: { en: 'Sharing data requires formal Data Sharing Agreements with privacy safeguards in place!', fusha: 'مشاركة البيانات تتطلب اتفاقيات رسمية واضحة لضمان حماية الخصوصية!', egyptian: 'لازم اتفاقيات واضحة لمشاركة البيانات عشان الخصوصية تبقى محمية!' },
              },
            ],
            fixedExplanation: {
              en: 'Spot on! Always clarify Data Ownership, sign clear Data Sharing Agreements, and follow institutional Data Archiving rules.',
              fusha: 'أصبت! وضّح دائماً ملكية البيانات، وأبرم اتفاقيات مشاركة واضحة، والتزم بقواعد الأرشفة المؤسسية.',
              egyptian: 'تمام التمام! حدد ملكية البيانات، اعمل اتفاقيات مشاركة واضحة، والتزم بقواعد الأرشفة.',
            },
          },
        ],
      },
    ],
  },

  /* ========================================================================
     PROLOGUE CHAPTER 3: ACADEMIC JOURNALS, QUALITY FACTORS & ACCESS ROUTES
     ======================================================================== */
  {
    id: 'prologue-3',
    actNumber: 'PROLOGUE 3',
    phase: 'prologue',
    tensionLevel: 'cozy',
    title: {
      en: 'Academic Journals & Access Routes',
      fusha: 'المجلات الأكاديمية وطرق الوصول إليها',
      egyptian: 'المجلات العلمية وإزاي توصل للمقالات',
    },
    subtitle: {
      en: 'Peer Review · 4 Ways to Find Journals · 5 Quality Criteria · 4 Access Routes',
      fusha: 'مراجعة الأقران · طرق البحث عن المجلات · معايير الجودة الخمسة · طرق الوصول الأربع',
      egyptian: 'التحكيم العلمي · طرق إيجاد المجلات · الـ 5 معايير للجودة · الـ 4 طرق للوصول',
    },
    locationStamp: 'THE PERIODICALS READING ROOM',
    timeStamp: 'TRAINING · CH. 3',
    defaultBackgroundId: 'study_desk',
    steps: [
      {
        id: 'pro3-lesson-journals',
        type: 'briefing',
        title: {
          en: 'Chalkboard Lesson 5: Academic Journals & Access',
          fusha: 'درس السبورة ٥: المجلات الأكاديمية وطرق الوصول',
          egyptian: 'درس السبورة ٥: المجلات العلمية والوصول للمقالات',
        },
        backgroundId: 'study_desk',
        lines: [
          {
            speakerId: 'nadia',
            expression: 'neutral',
            sfx: 'chime',
            text: {
              en: 'Final Prologue chapter — Lecture 2! **Academic Journals** are specialized periodicals that publish **original research articles**, **review articles**, and **book reviews**. Their secret weapon? **Peer Review** — experts evaluate every paper BEFORE publication to guarantee quality and reliability!',
              fusha: 'الفصل الأخير من التمهيد — المحاضرة الثانية! **المجلات الأكاديمية** دوريات متخصصة تنشر **مقالات بحثية أصلية** و**مقالات مراجعة** و**مراجعات كتب**. وسلاحها السري هو **مراجعة الأقران (Peer Review)** حيث يقيّم الخبراء كل مقال قبل النشر لضمان الجودة والموثوقية!',
              egyptian: 'آخر فصل في التمهيد — المحاضرة التانية! **المجلات العلمية** دوريات متخصصة بتنشر **أبحاث أصلية**، و**مقالات مراجعة**، و**مراجعات كتب**. وسرها في **تحكيم الأقران (Peer Review)** يعني خبراء بيراجعوا البحث قبل النشر عشان نضمن إنه موثوق!',
            },
            chalkboard: {
              kicker: { en: '4 WAYS TO FIND RELEVANT JOURNALS', fusha: '٤ طرق للعثور على المجلات المناسبة', egyptian: '4 طرق تلاقي بيهم المجلات الصح' },
              title: { en: 'Where Smart Researchers Look', fusha: 'أين يبحث الباحث الذكي؟', egyptian: 'الباحث الشاطر بيدوّر فين؟' },
              layout: 'tiles',
              tiles: [
                {
                  icon: '🎓',
                  title: { en: '1. Consult Supervisor / Advisor', fusha: '١. استشارة المشرف الأكاديمي', egyptian: '1. اسأل مشرفك' },
                  detail: { en: 'Guides you to the best journals for your exact topic.', fusha: 'يرشدك لأفضل المجلات الملائمة لموضوعك.', egyptian: 'هيقولك أحسن مجلات لموضوع بحثك بالظبط.' },
                  accent: 'gold',
                },
                {
                  icon: '🔎',
                  title: { en: '2. Bibliographic Databases', fusha: '٢. قواعد البيانات الببليوغرافية', egyptian: '2. قواعد البيانات' },
                  detail: { en: 'JSTOR, Google Scholar, and Web of Science.', fusha: 'مثل JSTOR وGoogle Scholar وWeb of Science.', egyptian: 'زي JSTOR و Google Scholar و Web of Science.' },
                  accent: 'teal',
                },
                {
                  icon: '📈',
                  title: { en: '3. Check Citation Indexes', fusha: '٣. فهارس الاستشهادات', egyptian: '3. فهارس الاستشهادات' },
                  detail: { en: 'Track citations to spot highly influential journals.', fusha: 'تتبع الاستشهادات لتحديد المجلات الأكثر تأثيراً.', egyptian: 'بتوريك أنهي مجلات الناس بتستشهد بيها أكتر.' },
                  accent: 'slate',
                },
                {
                  icon: '🏛️',
                  title: { en: '4. University Library', fusha: '٤. مكتبة الجامعة', egyptian: '4. مكتبة الجامعة' },
                  detail: { en: 'Librarians help you search subscription databases.', fusha: 'أمناء المكتبة يساعدونك في البحث والوصول للاشتراكات.', egyptian: 'أمناء المكتبة بيساعدوك تلاقي وتفتح الاشتراكات.' },
                  accent: 'crimson',
                },
              ],
            },
          },
          {
            speakerId: 'nadia',
            expression: 'confident',
            sfx: 'chime',
            unlockEvidenceIds: ['ev-academic-journals'],
            text: {
              en: 'Watch out for fake predatory journals! Always check all **5 Quality Factors**: **1. Impact Factor** (average citations per article = influence), **2. Peer Review Process**, **3. Editorial Board** (experienced scholars), **4. Citation Index**, and **5. Publisher Reputation**!',
              fusha: 'احذر من المجلات الوهمية المفترسة! تحقّق دائماً من **معايير الجودة الخمسة**: **١. معامل التأثير (Impact Factor)** (متوسط الاستشهادات لكل مقال)، **٢. عملية مراجعة الأقران**، **٣. هيئة التحرير**، **٤. مؤشر الاستشهاد**، و**٥. سمعة الناشر**!',
              egyptian: 'خلي بالك من المجلات المضروبة! دايماً شيك على الـ **5 معايير للجودة**: **1. معامل التأثير (Impact Factor)**، **2. قوة الـ Peer Review**، **3. هيئة التحرير (Editorial Board)**، **4. مؤشر الاستشهاد**، و**5. سمعة الناشر**!',
            },
            chalkboard: {
              kicker: { en: '5 FACTORS OF JOURNAL QUALITY', fusha: 'معايير تقييم جودة المجلة الخمسة', egyptian: 'الـ 5 معايير اللي بتقيس جودة المجلة' },
              title: { en: 'The Journal Quality Compass', fusha: 'بوصلة جودة المجلة الأكاديمية', egyptian: 'بوصلة تقييم المجلات العلمية' },
              layout: 'diagram',
              diagramId: 'journal-compass',
              caption: {
                en: 'A higher Impact Factor indicates a more influential journal — never trust a "pay to skip peer review" scam!',
                fusha: 'ارتفاع معامل التأثير يدل على مجلة أكثر تأثيراً — ولا تثق أبداً بمن يَعِدك بالنشر بلا مراجعة أقران!',
                egyptian: 'كل ما الـ Impact Factor يعلى، المجلة بتكون أقوى وأكتر تأثيراً — وأوعى تصدق أي مجلة بتلغي الـ Peer Review بفلوس!',
              },
            },
          },
          {
            speakerId: 'nadia',
            expression: 'neutral',
            sfx: 'chime',
            unlockEvidenceIds: ['ev-journal-access'],
            text: {
              en: 'And when you find the article you need, there are **4 Legal Ways to Access It**: **1. University Library** (campus subscriptions), **2. Direct Purchase** (buy from the publisher), **3. Open Access Journals** (100% FREE online!), and **4. Interlibrary Loan** (if your library does NOT subscribe, request it from another library!).',
              fusha: 'وعندما تجد المقال الذي تحتاجه، لديك **٤ طرق قانونية للوصول إليه**: **١. مكتبة الجامعة** (الاشتراكات)، **٢. الشراء المباشر** من الناشر، **٣. مجلات الوصول المفتوح (Open Access)** المجانية تماماً، و**٤. الإعارة بين المكتبات (Interlibrary Loan)** إذا لم تكن مكتبتك مشتركة في المجلة!',
              egyptian: 'ولما تلاقي المقال اللي محتاجه، قدامك **4 طرق توصلله بيهم**: **1. مكتبة الجامعة**، **2. الشراء المباشر**، **3. مجلات Open Access** المجانية أونلاين، و**4. الإعارة بين المكتبات (Interlibrary Loan)** لو مكتبة جامعتك مش مشتركة في المجلة!',
            },
            chalkboard: {
              kicker: { en: '4 WAYS TO ACCESS ARTICLES', fusha: 'طرق الوصول إلى المقالات الأربع', egyptian: 'الـ 4 طرق عشان تفتح أي مقال علمي' },
              title: { en: 'Never Get Stuck Behind a Paywall!', fusha: 'كيف تصل إلى المقالات العلمية؟', egyptian: 'إزاي تجيب المقال حتى لو مقفول؟' },
              layout: 'diagram',
              diagramId: 'access-routes',
              caption: {
                en: 'Exam tip: Library lacks a subscription? Request it via Interlibrary Loan — or check Open Access journals first!',
                fusha: 'معلومة امتحان مهمة: مكتبتك غير مشتركة؟ اطلب المقال عبر الإعارة بين المكتبات (Interlibrary Loan)!',
                egyptian: 'سؤال امتحان مضمون: لو مكتبة جامعتك مش مشتركة في المجلة، بتطلبه عن طريق الـ Interlibrary Loan!',
              },
            },
          },
          {
            speakerId: 'nadia',
            expression: 'confident',
            text: {
              en: 'Final Training Test! Two journal brochures just hit your desk. Grab your **red pen & rubber stamp** — circle every red flag and slam **APPROVED** or **REJECTED**!',
              fusha: 'الاختبار التدريبي الأخير! وصل منشوران لمجلتين على مكتبك. أمسك **القلم الأحمر والختم** — ضع دائرة حول كل علامة خطر ثم اختم **مقبول** أو **مرفوض**!',
              egyptian: 'آخر تمرين قبل المحاكمة! وصلنا ورقتين لمجلتين على المكتب. امسك **القلم الأحمر والختم** — علّم على كل حاجة مشبوهة واختم **مقبول** ولا **مرفوض**!',
            },
          },
        ],
      },
      {
        id: 'pro3-mg-journal-inspector',
        type: 'document_inspector',
        title: {
          en: 'Hands-On Lab 3A: Papers, Please — Journal Inspector',
          fusha: 'التمرين العملي ٣أ: فحص المجلات بالختم الأحمر',
          egyptian: 'تمرين عملي ٣أ: فتش المجلات واختم بالختم!',
        },
        instruction: {
          en: 'Tap suspicious lines to circle them in RED ink, then slam APPROVED or REJECTED!',
          fusha: 'اضغط على السطور المشبوهة لتحديدها بالأحمر، ثم اضغط ختم مقبول أو مرفوض!',
          egyptian: 'اضغط على السطور المشبوهة عشان تعلّم عليها بالأحمر، وبعدين اخبط الختم الصح!',
        },
        backgroundId: 'study_desk',
        conceptTag: {
          en: 'Journal Quality Evaluation & Access Routes',
          fusha: 'تقييم جودة المجلات وطرق الوصول',
          egyptian: 'تقييم جودة المجلات وطرق الوصول للمقالات',
        },
        documents: [
          {
            id: 'doc-scam-journal',
            stampCode: 'INCOMING BROCHURE #01 · JOURNAL VETTING',
            headerTitle: {
              en: 'Turbo-Speed Global Linguistics Digest',
              fusha: 'مجلة «تيربو سبيد» العالمية للغويات',
              egyptian: 'مجلة «تيربو سبيد» السريعة للغويات',
            },
            senderLine: {
              en: 'From: FastCash Publishing LLC · Unverified Email Blast',
              fusha: 'المرسل: شركة النشر السريع · بريد إعلاني غير موثق',
              egyptian: 'من: شركة النشر السريع · إيميل إعلاني مشبوه',
            },
            clauses: [
              {
                id: 'c1',
                clauseNumber: '01',
                text: {
                  en: 'Topic Focus: Accepts articles related to urban dialects and sociolinguistics.',
                  fusha: 'نطاق التخصص: تقبل مقالات حول اللهجات الحضرية وعلم اللغة الاجتماعي.',
                  egyptian: 'التخصص: بتقبل مقالات في اللهجات واللغويات الاجتماعية.',
                },
                isRedFlag: false,
                flagNote: {
                  en: 'That line is actually normal — journals specify their academic topic scope. Look for QUALITY red flags!',
                  fusha: 'هذا السطر طبيعي — المجلات تحدد نطاقها التخصصي. ابحث عن علامات الخطر في الجودة!',
                  egyptian: 'السطر ده طبيعي جداً — المجلة بتحدد تخصصها. دوّر على الكوارث في الجودة!',
                },
              },
              {
                id: 'c2',
                clauseNumber: '02',
                text: {
                  en: 'Zero Waiting! Pay $500 to skip slow Peer Review and publish GUARANTEED in 24 hours!',
                  fusha: 'بلا انتظار! ادفع ٥٠٠ دولار لتجاوز مراجعة الأقران والنشر المضمون خلال ٢٤ ساعة!',
                  egyptian: 'من غير انتظار! ادفع 500 دولار ونلغي الـ Peer Review وننشرلك مضمون في 24 ساعة!',
                },
                isRedFlag: true,
                flagNote: {
                  en: 'RED FLAG #1! Real academic journals NEVER let you pay to skip rigorous Peer Review!',
                  fusha: 'علامة خطر ١! المجلات الأكاديمية الحقيقية لا تسمح أبداً بدفع المال لتجاوز مراجعة الأقران!',
                  egyptian: 'مصيبة رقم ١! المجلات المحترمة مستحيل تلغي الـ Peer Review بفلوس!',
                },
              },
              {
                id: 'c3',
                clauseNumber: '03',
                text: {
                  en: 'Editorial Board: Kept secret & anonymous — no university scholars listed.',
                  fusha: 'هيئة التحرير: سرية ومجهولة تماماً — دون ذكر أي علماء أو أساتذة جامعيين.',
                  egyptian: 'هيئة التحرير: سرية ومجهولة — مفيش ولا أستاذ جامعة معروف فيهم.',
                },
                isRedFlag: true,
                flagNote: {
                  en: 'RED FLAG #2! A reputable journal displays a strong Editorial Board of experienced scholars!',
                  fusha: 'علامة خطر ٢! المجلة الموثوقة تعرض هيئة تحرير قوية من العلماء ذوي الخبرة!',
                  egyptian: 'مصيبة رقم ٢! المجلة المحترمة لازم يكون عندها Editorial Board من علماء معروفين!',
                },
              },
              {
                id: 'c4',
                clauseNumber: '04',
                text: {
                  en: 'Metrics: Not listed in JSTOR, Web of Science, or any Citation Index; Impact Factor is "N/A".',
                  fusha: 'المؤشرات: غير مدرجة في JSTOR أو Web of Science أو أي فهرس استشهاد، ومعامل التأثير غير موجود.',
                  egyptian: 'المؤشرات: مش موجودة لا على JSTOR ولا Web of Science ولا أي فهرس استشهادات، وملهاش Impact Factor.',
                },
                isRedFlag: true,
                flagNote: {
                  en: 'RED FLAG #3! Missing from citation indexes with zero verifiable Impact Factor or Publisher Reputation!',
                  fusha: 'علامة خطر ٣! غياب كامل عن فهارس الاستشهاد وبلا معامل تأثير أو سمعة ناشر موثوقة!',
                  egyptian: 'مصيبة رقم ٣! مش متفهرسة في أي حتة وملهاش Impact Factor ولا ناشر معروف!',
                },
              },
            ],
            correctVerdict: 'reject',
            shoutText: {
              en: 'SCAM REJECTED!',
              fusha: 'مرفوض — مجلة وهمية!',
              egyptian: 'مرفوض — مجلة مضروبة!',
            },
            successNote: {
              en: 'SLAMMED! You caught all 3 predatory journal red flags (no peer review, anonymous board, zero citation index/impact factor).',
              fusha: 'ضربة موفقة! كشفت جميع علامات المجلة الوهمية الثلاث (غياب التحكيم، هيئة مجهولة، انعدام الفهرسة ومعامل التأثير).',
              egyptian: 'ختمتها صح! مسكت الـ 3 فضايح بتوع المجلة المضروبة.',
            },
            wrongVerdictHint: {
              en: 'Wait! Would you really APPROVE a journal that skips peer review for $500 and hides its editorial board?!',
              fusha: 'مهلاً! هل توافق حقاً على مجلة تتجاوز مراجعة الأقران مقابل ٥٠٠ دولار وتخفي هيئة تحريرها؟!',
              egyptian: 'ثانية واحدة! هتوافق بجد على مجلة بتلغي الـ Peer Review بـ 500 دولار وهيئتها مجهولة؟!',
            },
            missingFlagsHint: {
              en: 'Before slamming REJECTED, tap ALL 3 red-flag clauses in the brochure to circle them in red ink!',
              fusha: 'قبل ختم «مرفوض»، اضغط على جميع البنود المشبوهة الثلاثة لتحديدها بالحبر الأحمر أولاً!',
              egyptian: 'قبل ما تخبط ختم «مرفوض»، علّم بالأحمر على الـ 3 سطور المشبوهة في الورقة الأول!',
            },
          },
          {
            id: 'doc-legit-journal',
            stampCode: 'INCOMING BROCHURE #02 · JOURNAL & ACCESS CHECK',
            headerTitle: {
              en: 'Journal of Sociolinguistic Inquiry (University Press)',
              fusha: 'مجلة بحوث علم اللغة الاجتماعي (مطبعة جامعية)',
              egyptian: 'مجلة أبحاث اللغويات الاجتماعية (دار نشر جامعية)',
            },
            senderLine: {
              en: 'Verified in JSTOR & Web of Science · Impact Factor: 4.2',
              fusha: 'موثقة في JSTOR وWeb of Science · معامل التأثير: ٤.٢',
              egyptian: 'متوثقة في JSTOR و Web of Science · معامل التأثير: 4.2',
            },
            clauses: [
              {
                id: 'l1',
                clauseNumber: '01',
                text: {
                  en: 'Rigorous double-blind Peer Review by experienced linguistics experts before publication.',
                  fusha: 'مراجعة أقران مزدوجة التعمية وصارمة من قِبل خبراء اللغويات قبل النشر.',
                  egyptian: 'فيها تحكيم أقران (Peer Review) صارم من خبراء لغويات قبل النشر.',
                },
                isRedFlag: false,
                flagNote: {
                  en: 'Clean! Rigorous expert peer review is the gold standard of academic journals.',
                  fusha: 'سليم! مراجعة الأقران الصارمة هي المعيار الذهبي للمجلات الأكاديمية.',
                  egyptian: 'ده زي الفل! الـ Peer Review الصارم هو أساس أي مجلة محترمة.',
                },
              },
              {
                id: 'l2',
                clauseNumber: '02',
                text: {
                  en: 'Strong Editorial Board of senior professors & reputable University Press publisher.',
                  fusha: 'هيئة تحرير قوية من كبار الأساتذة وناشر جامعي مرموق السمعة.',
                  egyptian: 'هيئة تحرير قوية من أساتذة كبار ودار نشر جامعية محترمة.',
                },
                isRedFlag: false,
                flagNote: {
                  en: 'Clean! Experienced editorial board + reputable publisher pass our quality checklist.',
                  fusha: 'سليم! هيئة التحرير القوية وسمعة الناشر تحقّقان معايير الجودة.',
                  egyptian: 'ممتاز! هيئة تحرير قوية وناشر محترم — مفيش أي مشكلة هنا.',
                },
              },
              {
                id: 'l3',
                clauseNumber: '03',
                text: {
                  en: 'Access: Open Access articles free online, plus University Library subscriptions & Interlibrary Loan.',
                  fusha: 'الوصول: مقالات وصول مفتوح مجانية عبر الإنترنت، إضافة لاشتراكات مكتبة الجامعة والإعارة بين المكتبات.',
                  egyptian: 'الوصول: فيها مقالات Open Access مجانية، ومتاحة عن طريق مكتبة الجامعة والـ Interlibrary Loan.',
                },
                isRedFlag: false,
                flagNote: {
                  en: 'Clean! Legitimate access routes — free Open Access, University Library, and Interlibrary Loan!',
                  fusha: 'سليم! جميعها طرق وصول قانونية وموثوقة (وصول مفتوح، مكتبة الجامعة، إعارة بين المكتبات).',
                  egyptian: 'سليم ١٠٠٪! كل دي طرق وصول شرعية (Open Access ومكتبة الجامعة والـ Interlibrary Loan).',
                },
              },
            ],
            correctVerdict: 'approve',
            shoutText: {
              en: 'JOURNAL APPROVED!',
              fusha: 'مجلة معتمدة ومقبولة!',
              egyptian: 'مجلة محترمة — مقبول!',
            },
            successNote: {
              en: 'APPROVED! High Impact Factor, rigorous Peer Review, strong Editorial Board, reputable publisher, and Open Access + Interlibrary Loan access!',
              fusha: 'مقبول! معامل تأثير مرتفع، ومراجعة أقران صارمة، وهيئة تحرير قوية، وناشر مرموق، وطرق وصول شرعية!',
              egyptian: 'ختمتها صح! مجلة محترمة مستوفية كل الـ 5 معايير وطرق الوصول الشرعية!',
            },
            wrongVerdictHint: {
              en: 'Hold on! Look at all 3 clauses again — every single quality factor and access route here is legitimate!',
              fusha: 'توقّف! راجع البنود الثلاثة مجدداً — كل معايير الجودة وطرق الوصول هنا سليمة تماماً!',
              egyptian: 'استنى! اقرأ الـ 3 سطور تاني — كل حاجة في المجلة دي سليمة ومحترمة ١٠٠٪!',
            },
            missingFlagsHint: {
              en: 'Check carefully — does this journal actually have any red flags?',
              fusha: 'تحقّق جيداً — هل توجد أي علامات خطر في هذه المجلة فعلاً؟',
              egyptian: 'بص كويس — هل المجلة دي فيها أي عيب أصلاً؟',
            },
          },
        ],
        outroLines: [
          {
            speakerId: 'nadia',
            expression: 'confident',
            sfx: 'dramatic',
            flash: true,
            text: {
              en: 'OUTSTANDING! You just completed the entire Interactive Training Prologue — every single concept from Module 1 Lectures 1 & 2 is now locked into your Archive Folio.',
              fusha: 'مذهل! لقد أتممت التمهيد التدريبي التفاعلي بالكامل — كل مفاهيم الوحدة الأولى (المحاضرتين ١ و٢) أصبحت الآن مثبتة في ملف الأرشيف الخاص بك.',
              egyptian: 'جامد جداً! كده إنت خلصت التمهيد التدريبي بالكامل — وكل معلومة في المحاضرتين ١ و٢ بقت في جيبك وجوه ملف الأرشيف بتاعك.',
            },
          },
          {
            speakerId: 'nadia',
            expression: 'thinking',
            sfx: 'slam',
            shake: true,
            backgroundId: 'high_tension_tribunal',
            text: {
              en: 'Hear that heavy gavel? The storm has rolled in and the Peer-Review Tribunal doors just swung open. Dr. Basil Vane is taking the podium — from this moment on, **the stakes are REAL**!',
              fusha: 'أتسمع طرق المطرقة الثقيلة؟ لقد فُتحت أبواب محكمة التحكيم الليلية. د. باسل فين يعتلي المنصة الآن — ومن هذه اللحظة، **الرهان حقيقي ولا مجال للتهاون**!',
              egyptian: 'سامع خبطة المطرقة دي؟ أبواب لجنة التحكيم الليلية اتفتحت، ود. باسل فين طلع على المنصة — ومن اللحظة دي **الجد بدأ والأختام على المحك**!',
            },
          },
        ],
      },
    ],
  },
]

/**
 * High-Stakes Trial "Papers, Please" Consent Form Audit for Act II!
 * Runs under REAL Exam Mode Credibility Seal stakes inside Dr. Basil's Tribunal.
 */
export const ACT2_HIGH_STAKES_CONSENT_AUDIT: DocumentInspectorStep = {
  id: 'act2-consent-audit',
  type: 'document_inspector',
  title: {
    en: 'Tribunal Desk Audit: Dr. Basil’s Consent Form',
    fusha: 'تدقيق المنصة: استمارة موافقة د. باسل',
    egyptian: 'تفتيش المحكمة: استمارة موافقة د. باسل',
  },
  instruction: {
    en: 'HIGH STAKES! Circle all 3 ethical breaches in Dr. Basil’s Consent Form in RED ink, then slam REJECTED!',
    fusha: 'رهان حقيقي! حدّد الانتهاكات الأخلاقية الثلاثة في استمارة د. باسل بالأحمر ثم اختم «مرفوض»!',
    egyptian: 'الجد بدأ! علّم بالأحمر على الـ 3 فضايح الأخلاقية في استمارة د. باسل واخبط ختم «مرفوض»!',
  },
  backgroundId: 'high_tension_tribunal',
  conceptTag: {
    en: 'Informed Consent & Privacy Breaches',
    fusha: 'انتهاكات الموافقة المستنيرة والخصوصية',
    egyptian: 'مخالفات الموافقة المستنيرة والخصوصية',
  },
  introLines: [
    {
      speakerId: 'basil',
      expression: 'confident',
      backgroundId: 'high_tension_tribunal',
      text: {
        en: 'Hmph! Fine — you want proof of my "ethics"? Here is the official Participant Consent Form I handed out to all 80 students! Put it on the Tribunal desk and try to find a single flaw!',
        fusha: 'همف! حسناً — تريد دليلاً على «أخلاقياتي»؟ ها هي استمارة الموافقة الرسمية التي وزعتها على الطلاب الثمانين! ضعها على منصة اللجنة وحاول إيجاد عيب واحد!',
        egyptian: 'همف! ماشي — عايز دليل على «أخلاقياتي»؟ اتفضل يا سيدي استمارة الموافقة اللي وزعتها على الـ 80 طالب! حطها على الترابيزة ووريني شطارتك!',
      },
    },
    {
      speakerId: 'nadia',
      expression: 'thinking',
      backgroundId: 'high_tension_tribunal',
      sfx: 'slam',
      shake: true,
      text: {
        en: 'Stay sharp! In Exam Mode, a wrong stamp now shatters a Credibility Seal. Inspect EVERY clause against Disclosure, Voluntariness, Comprehension, and Privacy!',
        fusha: 'كن حذراً! في وضع الاختبار، أي ختم خاطئ سيكسر ختماً من أختام المصداقية. افحص كل بند وفق الإفصاح والطوعية والفهم والخصوصية!',
        egyptian: 'خلي بالك وركز! في وضع الامتحان أي غلطة هنا هتكسرلك ختم مصداقية. فتش كل سطر في الاستمارة كويس!',
      },
    },
  ],
  documents: [
    {
      id: 'doc-basil-consent',
      stampCode: 'EXHIBIT B-02 · DR. VANE FELLOWSHIP CONSENT FORM',
      headerTitle: {
        en: 'Urban Slang Study — Participant Agreement',
        fusha: 'دراسة العامية الحضرية — اتفاقية المشارك',
        egyptian: 'دراسة الكلام العامي — استمارة موافقة المشارك',
      },
      senderLine: {
        en: 'Submitted by: Dr. Basil Vane · Signed by 80 Undergraduate Students',
        fusha: 'مقدّمة من: د. باسل فين · موقّعة من ٨٠ طالباً جامعياً',
        egyptian: 'مقدمة من: د. باسل فين · ممضية من 80 طالب جامعي',
      },
      clauses: [
        {
          id: 'bc1',
          clauseNumber: '§1',
          text: {
            en: 'Study Duration: Audio recording takes approximately 20 minutes in the campus linguistics lab.',
            fusha: 'مدة الدراسة: يستغرق التسجيل الصوتي نحو ٢٠ دقيقة في مختبر اللغويات بالجامعة.',
            egyptian: 'مدة الدراسة: التسجيل الصوتي بياخد حوالي 20 دقيقة في معمل اللغويات بالجامعة.',
          },
          isRedFlag: false,
          flagNote: {
            en: 'That clause is fine — stating the 20-minute procedure is normal Disclosure. Look for the actual ethical violations!',
            fusha: 'هذا البند سليم — توضيح مدة الإجراء جزء طبيعي من الإفصاح. ابحث عن المخالفات الأخلاقية الفعلية!',
            egyptian: 'البند ده سليم — بيوضح المدة عادي. دوّر على الكوارث الأخلاقية الحقيقية!',
          },
        },
        {
          id: 'bc2',
          clauseNumber: '§2',
          text: {
            en: 'Mandatory Grade Rule: Students who refuse to sign will lose 15% of their final semester grade.',
            fusha: 'قاعدة الدرجات الإلزامية: الطلاب الذين يرفضون التوقيع سيخسرون ١٥٪ من درجتهم النهائية.',
            egyptian: 'شرط الدرجات الإجباري: أي طالب يرفض يمضي هينقص 15% من درجات آخر السنة.',
          },
          isRedFlag: true,
          flagNote: {
            en: 'BREACH #1 — COERCION! Threatening grades destroys Voluntariness — participation must be 100% free of pressure!',
            fusha: 'انتهاك ١ — إكراه! التهديد بالدرجات ينسف مبدأ الطوعية — يجب أن تكون المشاركة حرة بلا أي ضغط!',
            egyptian: 'فضيحة ١ — إجبار! التهديد بنقص الدرجات بيدمر شرط الطوعية (Voluntariness)!',
          },
        },
        {
          id: 'bc3',
          clauseNumber: '§3',
          text: {
            en: 'No-Exit Policy: Once you begin recording, you waive your right to withdraw and cannot leave early.',
            fusha: 'سياسة عدم الانسحاب: بمجرد بدء التسجيل، تتنازل عن حقك في الانسحاب ولا يمكنك المغادرة مبكراً.',
            egyptian: 'ممنوع الانسحاب: أول ما التسجيل يبدأ، بتتنازل عن حقك في الانسحاب ومينفعش تمشي بدري.',
          },
          isRedFlag: true,
          flagNote: {
            en: 'BREACH #2 — NO WITHDRAWAL! Ethical Disclosure guarantees participants the right to withdraw at ANY time!',
            fusha: 'انتهاك ٢ — منع الانسحاب! الإفصاح الأخلاقي يضمن للمشارك حق الانسحاب في أي وقت!',
            egyptian: 'فضيحة ٢ — منع الانسحاب! لازم المشارك يكون ليه الحق ينسحب في أي وقت!',
          },
        },
        {
          id: 'bc4',
          clauseNumber: '§4',
          text: {
            en: 'Public Sharing: Your full name, student ID, and raw voice clips will be posted publicly online with no sharing agreement.',
            fusha: 'النشر العلني: سيُنشر اسمك الكامل ورقمك الجامعي وتسجيلك الصوتي الخام علناً عبر الإنترنت دون اتفاقية مشاركة.',
            egyptian: 'النشر العلني: اسمك بالكامل ورقم الكارنيه والتسجيل الصوتي هيتنشروا علناً أونلاين من غير أي اتفاقية حماية.',
          },
          isRedFlag: true,
          flagNote: {
            en: 'BREACH #3 — PRIVACY VIOLATION! Publishing full names & IDs with zero anonymization, security, or Data Sharing Agreement!',
            fusha: 'انتهاك ٣ — خرق للخصوصية! نشر الأسماء والأرقام الجامعية بلا إخفاء هوية ولا تخزين آمن ولا اتفاقية مشاركة!',
            egyptian: 'فضيحة ٣ — كارثة خصوصية! نشر الاسم والكارنيه من غير إخفاء هوية ولا اتفاقية مشاركة بيانات!',
          },
        },
      ],
      correctVerdict: 'reject',
      shoutText: {
        en: 'ETHICS BREACH — REJECTED!',
        fusha: 'انتهاك أخلاقي — مرفوض!',
        egyptian: 'كارثة أخلاقية — مرفوض!',
      },
      successNote: {
        en: 'DEVASTATING! You circled all 3 violations (Coercion, No-Withdrawal, and Privacy/Sharing Breach) and rejected Dr. Basil’s form right on the Tribunal floor!',
        fusha: 'ضربة قاضية! حددت الانتهاكات الثلاثة (الإكراه، منع الانسحاب، وخرق الخصوصية) ورفضت استمارة د. باسل أمام اللجنة!',
        egyptian: 'ضربة قاضية! علّمت على الـ 3 فضايح ورفضت استمارة د. باسل قدام اللجنة كلها!',
      },
      wrongVerdictHint: {
        en: 'APPROVE THIS?! Look at §§2–4 — grade threats, banned withdrawal, and public leaks of student names!',
        fusha: 'توافق على هذه الاستمارة؟! انظر للبنود ٢–٤ — تهديد بالدرجات ومنع للانسحاب وتسريب لأسماء الطلاب!',
        egyptian: 'هتوافق على الكارثة دي؟! بص على البنود 2 و3 و4 — تهديد بالدرجات ومنع انسحاب وتسريب أسماء!',
      },
      missingFlagsHint: {
        en: 'Expose EVERY breach first! Circle all 3 red-flag clauses in red ink before slamming REJECTED!',
        fusha: 'اكشف كل المخالفات أولاً! حدّد البنود الثلاثة المخالفة بالحبر الأحمر قبل ختم «مرفوض»!',
        egyptian: 'افضح كل المخالفات الأول! علّم بالأحمر على الـ 3 سطور المصيبة قبل ما تخبط ختم «مرفوض»!',
      },
    },
  ],
  outroLines: [
    {
      speakerId: 'basil',
      expression: 'shocked',
      backgroundId: 'high_tension_tribunal',
      sfx: 'shock',
      shake: true,
      flash: true,
      text: {
        en: 'GAAAH!! Who let you take a red pen to my fellowship paperwork?! Mina — get up here and defend our data handling IMMEDIATELY!',
        fusha: 'آآآه!! من سمح لك بوضع القلم الأحمر على أوراق زمالتي؟! مينا — اصعدي فوراً ودافعي عن طريقة تعاملنا مع البيانات!',
        egyptian: 'آآآه!! مين سمحلك تمسك قلم أحمر وتشخبط على ورق منحتي؟! يا مينا — اطلعي حالاً دافعي عن شغلنا في البيانات!',
      },
    },
  ],
}
