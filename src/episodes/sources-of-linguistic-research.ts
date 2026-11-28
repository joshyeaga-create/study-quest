import archiveHallBg from '../assets/lexicon-archive/archive_hall_bg.webp'
import drBasilImg from '../assets/lexicon-archive/dr_basil.webp'
import drBasilShockedImg from '../assets/lexicon-archive/dr_basil_shocked.webp'
import profNadiaImg from '../assets/lexicon-archive/prof_nadia.webp'
import minaImg from '../assets/lexicon-archive/researcher_mina.webp'
import minaShockedImg from '../assets/lexicon-archive/researcher_mina_shocked.webp'
import reviewChamberBg from '../assets/lexicon-archive/review_chamber_bg.webp'
import type { EpisodeData } from '../engine/types'

export const SOURCES_OF_LINGUISTIC_RESEARCH_EPISODE: EpisodeData = {
  id: 'sources-of-linguistic-research-m1',
  slug: 'sources-of-linguistic-research',
  subjectLanguage: 'en',
  themeId: 'lexicon-archive',
  courseBadge: 'MODULE 1 · LECTURES 1 & 2',
  episodeNumber: 'CASE 01',
  title: {
    en: 'The Flawed Fellowship',
    fusha: 'الزمالة المعيبة',
    egyptian: 'منحة البحث المضروبة',
  },
  subtitle: {
    en: 'Sources of Linguistic Research',
    fusha: 'مصادر البحث اللغوي',
    egyptian: 'مصادر البحث اللغوي',
  },
  tagline: {
    en: 'Audit a viral linguistics grant proposal, expose methodological & ethical blunders, and master academic sources.',
    fusha: 'دقّق مقترحاً بحثياً ذائع الصيت، واكشف أخطاءه المنهجية والأخلاقية، وأتقن مصادر البحث اللغوي.',
    egyptian: 'راجع مقترح بحث تريندي، واكشف الغلطات المنهجية والأخلاقية، وافهم مصادر البحث اللغوي صح.',
  },
  estimatedMinutes: 14,
  titleBackgroundId: 'archive_hall',
  backgrounds: {
    archive_hall: archiveHallBg,
    review_chamber: reviewChamberBg,
  },
  cast: {
    nadia: {
      id: 'nadia',
      name: {
        en: 'Prof. Nadia El-Masry',
        fusha: 'أ.د. نادية المصري',
        egyptian: 'د. نادية المصري',
      },
      role: {
        en: 'Chief Archive Editor',
        fusha: 'رئيسة تحرير الأرشيف',
        egyptian: 'رئيسة لجنة التحكيم',
      },
      accentColor: '#d49a2a',
      voicePitch: 470,
      voiceWave: 'triangle',
      sprites: {
        neutral: profNadiaImg,
        confident: profNadiaImg,
        thinking: profNadiaImg,
      },
    },
    basil: {
      id: 'basil',
      name: {
        en: 'Dr. Basil Vane',
        fusha: 'د. باسل فين',
        egyptian: 'د. باسل فين',
      },
      role: {
        en: 'Fellowship Nominee',
        fusha: 'المرشح للزمالة البحثية',
        egyptian: 'الدكتور المرشح للمنحة',
      },
      accentColor: '#3a9b6c',
      voicePitch: 290,
      voiceWave: 'square',
      sprites: {
        neutral: drBasilImg,
        confident: drBasilImg,
        shocked: drBasilShockedImg,
      },
    },
    mina: {
      id: 'mina',
      name: {
        en: 'Mina',
        fusha: 'مينا',
        egyptian: 'مينا',
      },
      role: {
        en: 'Graduate Field Researcher',
        fusha: 'باحثة ميدانية بالدراسات العليا',
        egyptian: 'باحثة ميدانية (دراسات عليا)',
      },
      accentColor: '#5ba8a0',
      voicePitch: 560,
      voiceWave: 'triangle',
      sprites: {
        neutral: minaImg,
        thinking: minaImg,
        shocked: minaShockedImg,
      },
    },
    reviewer: {
      id: 'reviewer',
      name: {
        en: 'You (Junior Reviewer)',
        fusha: 'أنت (مُحكّم مساعد)',
        egyptian: 'أنت (مراجع أبحاث)',
      },
      role: {
        en: 'Peer-Review Auditor',
        fusha: 'مدقّق مراجعة الأقران',
        egyptian: 'مدقّق لجنة التحكيم',
      },
      accentColor: '#c94038',
      voicePitch: 380,
      voiceWave: 'square',
      sprites: {},
    },
  },
  evidence: [
    {
      id: 'ev-research-question',
      category: { en: 'Act I · Process', fusha: 'الفصل ١ · المنهج', egyptian: 'الفصل ١ · خطوات البحث' },
      title: {
        en: 'Research Question & SMART Hypothesis',
        fusha: 'سؤال البحث والفرضية الذكية (SMART)',
        egyptian: 'سؤال البحث والفرضية (SMART)',
      },
      subtitle: {
        en: 'Relevance, Specificity, Feasibility + Testable Predictions',
        fusha: 'الصلة والتحديد والقابلية + تنبؤ قابل للاختبار',
        egyptian: 'مرتبط ومحدد وممكن + توقع قابل للاختبار',
      },
      icon: 'compass',
      summary: {
        en: 'Every linguistic study starts with a clear, focused Research Question (Relevant, Specific, Feasible) followed by a testable SMART Hypothesis.',
        fusha: 'يبدأ كل بحث لغوي بسؤال بحثي واضح ومركّز (ذو صلة، محدد، وقابل للإجابة)، تليه فرضية قابلة للاختبار وفق معيار SMART.',
        egyptian: 'أي بحث لغوي بيبدأ بسؤال واضح ومحدد (Relevant, Specific, Feasible)، وبعده فرضية (Hypothesis) قابلة للاختبار ومطابقة لـ SMART.',
      },
      keyPoints: [
        {
          en: '**Good Question (Specific, Relevant, Answerable):** *"How does the use of slang vary across different age groups in urban areas?"*',
          fusha: '**سؤال بحثي جيد (محدد، ذو صلة، قابل للإجابة):** «كيف يختلف استخدام اللغة العامية بين الفئات العمرية المختلفة في المناطق الحضرية؟»',
          egyptian: '**سؤال بحث شاطر (محدد وواضح):** «إزاي استخدام العامية بيختلف بين الأعمار المختلفة في المدن؟»',
        },
        {
          en: '**Bad Question (Too Broad):** *"What is language?"* — vague and impossible to answer within one project.',
          fusha: '**سؤال بحثي سيئ (فضفاض جداً):** «ما هي اللغة؟» — عامٌّ للغاية ويستحيل حسمه في مشروع واحد.',
          egyptian: '**سؤال بحث وحش (واسع أوي):** «يعني إيه لغة؟» — سؤال عايم ومستحيل يتجاوب في بحث واحد.',
        },
        {
          en: '**Hypothesis (SMART):** A testable prediction — **S**pecific, **M**easurable, **A**chievable, **R**elevant, **T**ime-bound. Example: *"Older generations use slang less frequently than younger generations in urban areas."*',
          fusha: '**الفرضية (SMART):** تنبؤ قابل للاختبار يكون محدداً، قابلاً للقياس، قابلاً للتحقيق، ذا صلة، ومقيداً بزمن. مثال: «تستخدم الأجيال الأكبر سناً العامية بوتيرة أقل من الأجيال الشابة في المدن.»',
          egyptian: '**الفرضية (SMART):** توقع ينفع نختبره ويكون محدد وقابل للقياس والوقت. مثال: «الناس الأكبر سناً بتستخدم العامية أقل من الشباب في المدن.»',
        },
      ],
      diagramId: 'research-pipeline',
    },
    {
      id: 'ev-methodology',
      category: { en: 'Act I · Process', fusha: 'الفصل ١ · المنهج', egyptian: 'الفصل ١ · خطوات البحث' },
      title: {
        en: 'Research Methodologies & Design',
        fusha: 'مناهج البحث وتصميمه',
        egyptian: 'مناهج وتصميم البحث',
      },
      subtitle: {
        en: 'Quantitative vs. Qualitative vs. Mixed Methods',
        fusha: 'الكمّي مقابل النوعي مقابل المنهج المختلط',
        egyptian: 'الكمي (أرقام) ولا النوعي (معاني) ولا المختلط؟',
      },
      icon: 'flask',
      summary: {
        en: 'Methodology matches your question: Quantitative analyzes numerical patterns, Qualitative explores non-numerical meanings/experiences, and Mixed Methods combines both.',
        fusha: 'تُختار المنهجية وفق سؤال البحث: فالكمّي يحلّل البيانات العددية والأنماط، والنوعي يستكشف المعاني والخبرات غير العددية، والمختلط يجمع بينهما.',
        egyptian: 'المنهجية بتتحدد حسب سؤالك: Quantitative للأرقام والإحصائيات، Qualitative للمعاني والتجارب والكلام، وMixed Methods بيجمع الاتنين.',
      },
      keyPoints: [
        {
          en: '**Research Designs:** Experimental, Correlational, or Descriptive.',
          fusha: '**تصميمات البحث:** تجريبي (Experimental)، ارتباطي (Correlational)، أو وصفي (Descriptive).',
          egyptian: '**تصميم البحث:** تجريبي أو ارتباطي أو وصفي.',
        },
        {
          en: '**Quantitative vs. Qualitative:** Quantitative = numerical data (patterns & trends; statistical analysis). Qualitative = non-numerical data (interviews, observations, documents; discourse/conversation analysis).',
          fusha: '**الكمّي مقابل النوعي:** الكمّي يعتمد على الأرقام والاتجاهات والتحليل الإحصائي؛ والنوعي يعتمد على المقابلات والملاحظات والوثائق وتحليل الخطاب والمحادثة.',
          egyptian: '**الفرق بينهم:** Quantitative يعني أرقام وإحصاءات وأنماط، أما Qualitative فمعناه مقابلات وملاحظات وتحليل خطاب ومحادثة بدون أرقام.',
        },
        {
          en: '**Data Collection & Sampling:** Surveys, interviews, observations, corpus analysis + careful sample size & sampling techniques.',
          fusha: '**جمع البيانات والعينات:** الاستبيانات والمقابلات والملاحظات وتحليل المدونات اللغوية (Corpus analysis)، مع تحديد حجم العينة وأسلوب اختيارها.',
          egyptian: '**جمع البيانات:** استبيانات، مقابلات، ملاحظات، أو تحليل نصوص (Corpus Analysis) مع تحديد حجم العينة وطريقة اختيارها.',
        },
      ],
      diagramId: 'methodology-map',
    },
    {
      id: 'ev-sources-hierarchy',
      category: { en: 'Act I · Sources', fusha: 'الفصل ١ · المصادر', egyptian: 'الفصل ١ · المصادر' },
      title: {
        en: 'Primary, Secondary & Tertiary Sources',
        fusha: 'المصادر الأولية والثانوية والثالثية',
        egyptian: 'المصادر الأولية والثانوية والثالثية',
      },
      subtitle: {
        en: 'Original Data vs. Interpretations vs. Directories',
        fusha: 'البيانات الأصلية مقابل التفسيرات مقابل الأدلة والفهارس',
        egyptian: 'أصل البحث ولا الشرح ولا الفهارس؟',
      },
      icon: 'scroll',
      summary: {
        en: 'Sources fall into 3 distinct tiers: Primary (original research/data), Secondary (analyses/reviews of primary sources), and Tertiary (bibliographies, indexes, databases).',
        fusha: 'تنقسم المصادر إلى ثلاث فئات: أولية (بحوث وبيانات أصلية)، وثانوية (تحليلات ومراجعات للمصادر الأولية)، وثالثية (ببليوغرافيات وفهارس وقواعد بيانات).',
        egyptian: 'المصادر 3 درجات: Primary (بحث أصلي أو بيانات خام)، Secondary (شروحات وكتب دراسية ومراجعات)، Tertiary (فهارس وقواعد بيانات بتدلك عليهم).',
      },
      keyPoints: [
        {
          en: '**Primary Sources:** Original research materials — journal articles, original books, conference papers, and primary linguistic data.',
          fusha: '**المصادر الأولية (Primary):** مواد بحثية أصلية مثل مقالات المجلات العلمية والكتب الأصلية وأوراق المؤتمرات والبيانات اللغوية الأولية.',
          egyptian: '**المصادر الأولية (Primary):** أبحاث أصلية زي مقالات المجلات، أوراق المؤتمرات، والبيانات اللغوية الخام.',
        },
        {
          en: '**Secondary Sources:** Interpretations & analyses of primary sources — literature reviews, textbooks, and encyclopedias.',
          fusha: '**المصادر الثانوية (Secondary):** تفسيرات وتحليلات للمصادر الأولية، مثل مراجعات الأدبيات والكتب الدراسية والموسوعات.',
          egyptian: '**المصادر الثانوية (Secondary):** شرح وتحليل للمصادر الأولية زي الكتب الدراسية (Textbooks) والموسوعات ومراجعات الأدبيات.',
        },
        {
          en: '**Tertiary Sources:** Bibliographies, indexes, and databases that point to primary and secondary sources.',
          fusha: '**المصادر الثالثية (Tertiary):** الببليوغرافيات والفهارس وقواعد البيانات التي ترشد إلى المصادر الأولية والثانوية.',
          egyptian: '**المصادر الثالثية (Tertiary):** الفهارس والببليوغرافيات وقواعد البيانات اللي بتعرفك فين المصادر الأولية والثانوية.',
        },
      ],
      diagramId: 'sources-pyramid',
    },
    {
      id: 'ev-key-pillars',
      category: { en: 'Act I · Rigor', fusha: 'الفصل ١ · الرصانة', egyptian: 'الفصل ١ · أساسيات الجودة' },
      title: {
        en: 'Core Pillars of Linguistic Rigor',
        fusha: 'الركائز الأساسية لرصانة البحث اللغوي',
        egyptian: 'ركائز البحث اللغوي الصح',
      },
      subtitle: {
        en: 'Theoretical Framework, Reliability/Validity, Interdisciplinarity',
        fusha: 'الإطار النظري، الموثوقية والصدق، والمنهج متعدد التخصصات',
        egyptian: 'الإطار النظري + الدقة والصدق + دمج التخصصات',
      },
      icon: 'network',
      summary: {
        en: 'Rigorous linguistic research rests on a clear Theoretical Framework, Reliability & Validity of instruments/analysis, Ethical conduct, and an Interdisciplinary Approach.',
        fusha: 'يقوم البحث اللغوي الرصين على إطار نظري واضح، وضمان الموثوقية والصدق في الأدوات والتحليل، والالتزام الأخلاقي، والانفتاح متعدد التخصصات.',
        egyptian: 'البحث المحترم لازم يرتكز على إطار نظري واضح، و Reliability & Validity، وأخلاقيات بحث، وكمان يستفيد من تخصصات تانية.',
      },
      keyPoints: [
        {
          en: '**Theoretical Framework:** Provides the conceptual basis that guides your research questions and methodology.',
          fusha: '**الإطار النظري (Theoretical Framework):** يوفّر الأساس المفاهيمي الذي يوجّه أسئلة البحث ومنهجيته.',
          egyptian: '**الإطار النظري:** الأساس الفكري اللي بيوجّه أسئلتك ومنهجيتك من الأول للآخر.',
        },
        {
          en: '**Reliability & Validity:** Crucial to ensure research instruments and data analysis techniques are consistent and actually measure what they claim.',
          fusha: '**الموثوقية والصدق (Reliability & Validity):** عنصر حاسم لضمان ثبات أدوات البحث ودقة تقنيات تحليل البيانات وصحتها.',
          egyptian: '**Reliability & Validity:** بتتأكد إن أدواتك وتحليلك ثابتين ودقيقين وبيقيسوا فعلاً اللي أنت عايز تقيسه.',
        },
        {
          en: '**Interdisciplinary Approach:** Draws valuable insights from fields like **sociology**, **psychology**, and **computer science**.',
          fusha: '**المنهج متعدد التخصصات (Interdisciplinary):** الاستفادة من علوم مجاورة كعلم الاجتماع وعلم النفس وعلوم الحاسوب.',
          egyptian: '**دمج التخصصات (Interdisciplinary):** اللغويات بتستفيد كتير من علم الاجتماع والنفس وعلوم الحاسب.',
        },
      ],
    },
    {
      id: 'ev-informed-consent',
      category: { en: 'Act II · Ethics', fusha: 'الفصل ٢ · الأخلاقيات', egyptian: 'الفصل ٢ · الأخلاقيات' },
      title: {
        en: 'Informed Consent Protocol',
        fusha: 'بروتوكول الموافقة المستنيرة',
        egyptian: 'بروتوكول الموافقة الواعية (Informed Consent)',
      },
      subtitle: {
        en: 'Disclosure · Voluntariness · Comprehension',
        fusha: 'الإفصاح · الطوعية · الاستيعاب',
        egyptian: 'المصارحة · بدون إجبار · كلام مفهوم',
      },
      icon: 'shield',
      summary: {
        en: 'Informed Consent requires voluntary agreement AFTER participants are fully informed of purpose, procedures, risks/benefits, and their right to withdraw anytime.',
        fusha: 'تتطلب الموافقة المستنيرة موافقةً طوعية بعد إحاطة المشاركين علماً بطبيعة البحث وإجراءاته ومخاطره وفوائده وحقهم في الانسحاب في أي وقت.',
        egyptian: 'الـ Informed Consent يعني المشارك يوافق بمزاجه تماماً بعد ما يعرف كل حاجة عن البحث وإنه يقدر ينسحب في أي وقت.',
      },
      keyPoints: [
        {
          en: '**Disclosure:** Clear, accurate info about purpose, procedures, potential risks & benefits, and **the right to withdraw at any time**.',
          fusha: '**الإفصاح (Disclosure):** تقديم معلومات واضحة ودقيقة حول الغرض والإجراءات والمخاطر والفوائد وحق الانسحاب في أي وقت.',
          egyptian: '**الإفصاح (Disclosure):** تشرح بوضوح هدف البحث وخطواته وأي مخاطر، وتقولهم إن ليهم حق ينسحبوا في أي لحظة.',
        },
        {
          en: '**Voluntariness:** Participants must be completely free to choose without **any pressure or coercion**.',
          fusha: '**الطوعية (Voluntariness):** حرية المشارك الكاملة في القبول أو الرفض دون أي ضغط أو إكراه.',
          egyptian: '**الطوعية (Voluntariness):** حرية كاملة من غير أي ضغط أو إجبار أو تهديد بدرجات.',
        },
        {
          en: '**Comprehension:** Researchers must use **clear, simple language** and extra explanations so participants genuinely understand.',
          fusha: '**الاستيعاب (Comprehension):** التأكد من فهم المشاركين عبر لغة واضحة وبسيطة وتقديم شروح إضافية عند الحاجة.',
          egyptian: '**الفهم (Comprehension):** تتكلم بلغة واضحة وبسيطة وتشرح زيادة لو احتاجوا عشان تضمن إنهم فاهمين صح.',
        },
      ],
    },
    {
      id: 'ev-privacy-data',
      category: { en: 'Act II · Ethics', fusha: 'الفصل ٢ · الأخلاقيات', egyptian: 'الفصل ٢ · الأخلاقيات' },
      title: {
        en: 'Privacy, Anonymization & Data Sharing',
        fusha: 'الخصوصية وإخفاء الهوية ومشاركة البيانات',
        egyptian: 'الخصوصية وحماية البيانات ومشاركتها',
      },
      subtitle: {
        en: 'Anonymization vs. Pseudonymization + Ownership & Archiving',
        fusha: 'إخفاء الهوية مقابل التشفير الرمزي + الملكية والأرشفة',
        egyptian: 'الفرق بين Anonymization و Pseudonymization + الأرشفة',
      },
      icon: 'lock',
      summary: {
        en: 'Protecting dignity requires distinguishing Anonymization (removing identifiers) from Pseudonymization (replacing them with codes), plus Secure Storage, Ownership, Agreements & Archiving.',
        fusha: 'حماية كرامة المشاركين تقتضي التمييز بين إخفاء الهوية (إزالة المعرّفات) والتشفير بالأسماء المستعارة (استبدالها برموز)، مع التخزين الآمن واتفاقيات المشاركة والأرشفة.',
        egyptian: 'عشان تحمي خصوصية الناس لازم تفرق بين Anonymization (تمسح الهوية نهائي) و Pseudonymization (تحط كود بدل الاسم)، وتخزّن البيانات بأمان وتعمل اتفاقيات مشاركة.',
      },
      keyPoints: [
        {
          en: '**Anonymization:** **Removing** all identifying information (names, addresses, personal details) completely.',
          fusha: '**إخفاء الهوية (Anonymization):** إزالة جميع المعلومات التعريفية (الأسماء والعناوين والتفاصيل الشخصية) بالكامل.',
          egyptian: '**Anonymization:** تشيل كل البيانات اللي تكشف هوية الشخص (الاسم والعنوان وكله) نهائياً.',
        },
        {
          en: '**Pseudonymization:** **Replacing** personal identifiers with **codes or pseudonyms** (e.g., `Speaker_04`).',
          fusha: '**التسمية المستعارة (Pseudonymization):** استبدال المعرّفات الشخصية برموز أو أسماء مستعارة.',
          egyptian: '**Pseudonymization:** تبدّل الاسم بكود أو اسم مستعار زي `P-01` (لكن لسه محتاجة حماية جامدة).',
        },
        {
          en: '**Secure Storage, Ownership, Agreements & Archiving:** Prevent unauthorized access; clarify who owns data (researcher, institution, or participants); sign **Data Sharing Agreements**; follow **Data Archiving** rules for future use or institutional/funding compliance.',
          fusha: '**التخزين والملكية والأرشفة:** منع الوصول غير المصرح به، وتحديد ملكية البيانات (الباحث أم المؤسسة أم المشاركون)، وإبرام اتفاقيات مشاركة البيانات، والالتزام بأرشفة البيانات مستقبلاً أو لمتطلبات الجهات الممولة.',
          egyptian: '**التخزين والملكية والأرشفة:** احفظ البيانات بأمان، وحدد مين صاحبها (الباحث ولا الجامعة ولا المشاركين)، واعمل اتفاقيات مشاركة (Data Sharing Agreements) وأرشفة (Archiving) لو الجامعة أو الجهة الممولة طالبة كده.',
        },
      ],
      diagramId: 'privacy-shield',
    },
    {
      id: 'ev-academic-journals',
      category: { en: 'Act III · Journals', fusha: 'الفصل ٣ · المجلات', egyptian: 'الفصل ٣ · المجلات العلمية' },
      title: {
        en: 'Academic Journals & Peer Review',
        fusha: 'المجلات الأكاديمية ومراجعة الأقران',
        egyptian: 'المجلات العلمية وتحكيم الأقران (Peer Review)',
      },
      subtitle: {
        en: 'Definition, Finding Relevant Journals & Quality Evaluation',
        fusha: 'التعريف، وطرق العثور على المجلات، ومعايير تقييم الجودة',
        egyptian: 'يعني إيه مجلة علمية؟ وإزاي نلاقيها ونقيّم جودتها؟',
      },
      icon: 'journal',
      summary: {
        en: 'Academic journals are peer-reviewed periodicals publishing original research articles, review articles, and book reviews. Quality is evaluated across 5 key factors.',
        fusha: 'المجلات الأكاديمية دوريات مُحكَّمة تنشر مقالات بحثية أصلية ومقالات مراجعة ومراجعات كتب؛ وتُقيَّم جودتها عبر خمسة معايير رئيسية.',
        egyptian: 'المجلة العلمية دورية بتخضع لـ Peer Review (خبراء بيراجعوا البحث قبل النشر) وبتنشر أبحاث أصلية ومراجعات، وجودتها بتتقاس بـ 5 معايير.',
      },
      keyPoints: [
        {
          en: '**Peer Review:** Articles are evaluated by **experts in the field before publication** — ensuring quality and reliability.',
          fusha: '**مراجعة الأقران (Peer Review):** تقييم المقالات من قِبل خبراء في التخصص قبل النشر لضمان الجودة والموثوقية.',
          egyptian: '**Peer Review:** خبراء في نفس المجال بيراجعوا البحث قبل ما يتنشر عشان يضمنوا إنه مضبوط وموثوق.',
        },
        {
          en: '**Finding Relevant Journals (4 ways):** Consult supervisor/advisor; Bibliographic databases (**JSTOR**, **Google Scholar**, **Web of Science**); Citation indexes; University library/librarians.',
          fusha: '**إيجاد المجلات المناسبة (٤ طرق):** استشارة المشرف، قواعد البيانات الببليوغرافية (JSTOR وGoogle Scholar وWeb of Science)، فهارس الاستشهاد، ومكتبة الجامعة وأمنائها.',
          egyptian: '**إزاي تلاقي المجلات (4 طرق):** اسأل مشرفك، دوّر على JSTOR و Google Scholar و Web of Science، شوف فهارس الاستشهادات، أو اسأل مكتبة الجامعة.',
        },
        {
          en: '**5 Quality Factors:** **Impact Factor** (avg. citations per article = influence), **Peer Review Process**, **Editorial Board**, **Citation Index**, and **Publisher Reputation**.',
          fusha: '**معايير الجودة الخمسة:** معامل التأثير (متوسط الاستشهادات لكل مقال)، عملية مراجعة الأقران، هيئة التحرير، مؤشر الاستشهاد، وسمعة الناشر.',
          egyptian: '**الـ 5 معايير للجودة:** الـ Impact Factor (متوسط الاستشهادات لكل مقال)، قوة الـ Peer Review، هيئة التحرير (Editorial Board)، مؤشر الاستشهاد، وسمعة الناشر.',
        },
      ],
      diagramId: 'journal-compass',
    },
    {
      id: 'ev-journal-access',
      category: { en: 'Act III · Journals', fusha: 'الفصل ٣ · المجلات', egyptian: 'الفصل ٣ · المجلات العلمية' },
      title: {
        en: 'Accessing Journal Articles (4 Routes)',
        fusha: 'طرق الوصول إلى مقالات المجلات (٤ مسارات)',
        egyptian: '4 طرق توصل بيهم للمقالات العلمية',
      },
      subtitle: {
        en: 'University Library · Direct Purchase · Open Access · Interlibrary Loan',
        fusha: 'مكتبة الجامعة · الشراء المباشر · الوصول المفتوح · الإعارة بين المكتبات',
        egyptian: 'مكتبة الجامعة · الشراء · Open Access · الإعارة بين المكتبات',
      },
      icon: 'key',
      summary: {
        en: 'Researchers can legally access articles via University Library subscriptions, Direct Purchase, free Open Access journals, or Interlibrary Loan when their library lacks a subscription.',
        fusha: 'يمكن للباحثين الوصول إلى المقالات عبر اشتراكات مكتبة الجامعة، أو الشراء المباشر، أو مجلات الوصول المفتوح المجانية، أو الإعارة بين المكتبات عند عدم اشتراك مكتبتهم.',
        egyptian: 'تقدر تجيب أي مقال علمي بـ 4 طرق: اشتراك مكتبة الجامعة، الشراء المباشر، مجلات Open Access المجانية، أو Interlibrary Loan لو جامعتك مش مشتركة في المجلة.',
      },
      keyPoints: [
        {
          en: '**1. University Library:** Campus subscriptions accessed through the library website or databases.',
          fusha: '**١. مكتبة الجامعة:** اشتراكات واسعة متاحة عبر موقع المكتبة وقواعد بياناتها.',
          egyptian: '**1. مكتبة الجامعة:** بتدخل على قواعد البيانات اللي جامعتك مشتركة فيها.',
        },
        {
          en: '**2. Direct Purchase:** Buying individual articles or subscribing straight from the publisher.',
          fusha: '**٢. الشراء المباشر:** شراء مقالات فردية أو الاشتراك مباشرةً لدى الناشر.',
          egyptian: '**2. الشراء المباشر:** تشتري المقال أو تشترك عند الناشر بنفسك.',
        },
        {
          en: '**3. Open Access Journals:** Freely available online with **no subscription or purchase required**.',
          fusha: '**٣. مجلات الوصول المفتوح (Open Access):** متاحة مجاناً عبر الإنترنت دون الحاجة لاشتراك أو شراء.',
          egyptian: '**3. Open Access:** مجلات مفتوحة ومجانية تماماً أونلاين من غير اشتراك ولا دفع.',
        },
        {
          en: '**4. Interlibrary Loan (ILL):** If your library does **not** subscribe to a specific journal, you can request it through **Interlibrary Loan**!',
          fusha: '**٤. الإعارة بين المكتبات (Interlibrary Loan):** إذا لم تكن مكتبتك مشتركة في مجلة محددة، يمكنك طلبها عبر خدمة الإعارة بين المكتبات.',
          egyptian: '**4. Interlibrary Loan:** لو مكتبة جامعتك مش مشتركة في المجلة، بتطلبها عن طريق خدمة الإعارة بين المكتبات!',
        },
      ],
      diagramId: 'access-routes',
    },
  ],
  intro: {
    locationStamp: 'ALEXANDRIA LINGUISTIC ARCHIVE — PEER REVIEW BOARD',
    timeStamp: 'OCTOBER 14 · 09:42 AM',
    archiveCode: 'DOSSIER #LIN-101 · MODULE 1',
    backgroundId: 'archive_hall',
    beats: [
      {
        mood: 'dark',
        speakerLabel: {
          en: 'ARCHIVE DISPATCH',
          fusha: 'بلاغ الأرشيف',
          egyptian: 'إشعار عاجل من الأرشيف',
        },
        text: {
          en: 'Every autumn, the Grand Lexicon Archive awards its most coveted research grant: **The Lexicon Fellowship**.',
          fusha: 'في كل خريف، يمنح أرشيف المعجم الكبير أرقى منحة بحثية لديه: **زمالة المعجم اللغوي**.',
          egyptian: 'كل خريف، أرشيف المعجم الكبير بيقدم أهم منحة أبحاث في الجامعة: **زمالة المعجم اللغوي**.',
        },
      },
      {
        mood: 'reveal',
        speakerLabel: {
          en: 'ARCHIVE DISPATCH',
          fusha: 'بلاغ الأرشيف',
          egyptian: 'إشعار عاجل من الأرشيف',
        },
        text: {
          en: 'This morning, celebrity academic **Dr. Basil Vane** submitted a flashy urban slang proposal that already has the campus buzzing...',
          fusha: 'صباح اليوم، قدّم الأكاديمي الشهير **د. باسل فين** مقترحاً برّاقاً حول عامية المدن أثار ضجةً في الحرم الجامعي...',
          egyptian: 'النهاردة الصبح، الدكتور المشهور **باسل فين** قدّم مقترح بحث تريندي عن العامية في المدن قالب الجامعة كلها...',
        },
      },
      {
        mood: 'dramatic',
        speakerLabel: {
          en: 'CHIEF EDITOR NADIA',
          fusha: 'رئيسة التحرير نادية',
          egyptian: 'د. نادية المصري',
        },
        text: {
          en: '...but beneath the polished cover page lie **methodological blunders, ethics violations, and bogus citations**. Grab your red pen — the peer-review audit starts NOW!',
          fusha: '...لكن خلف الغلاف البرّاق تختبئ **أخطاء منهجية، وانتهاكات أخلاقية، واستشهادات زائفة**. التقط قلمك الأحمر — جلسة التحكيم تبدأ الآن!',
          egyptian: '...بس ورا الغلاف الشيك ده فيه **غلطات منهجية، ومخالفات أخلاقية، ومصادر مضروبة**. جهّز قلمك الأحمر — جلسة التحكيم بتبدأ دلوقتي!',
        },
      },
    ],
  },
  acts: [
    // =========================================================================
    // ACT I — THE RESEARCH BLUEPRINT (Lecture 1: Process, Methodology, Sources)
    // =========================================================================
    {
      id: 'act-1',
      actNumber: 'ACT I',
      title: {
        en: 'The Research Blueprint',
        fusha: 'مخطط البحث اللغوي',
        egyptian: 'خريطة البحث اللغوي',
      },
      subtitle: {
        en: 'Questions, Hypotheses, Methodologies & Source Tiers',
        fusha: 'الأسئلة والفرضيات والمناهج ومستويات المصادر',
        egyptian: 'أسئلة البحث والفرضيات والمناهج وأنواع المصادر',
      },
      locationStamp: 'GRAND ARCHIVE READING ROOM',
      timeStamp: 'ACT I · 09:50 AM',
      defaultBackgroundId: 'archive_hall',
      steps: [
        {
          id: 'act1-briefing',
          type: 'briefing',
          title: {
            en: 'Briefing: Rules of the Linguistic Research Process',
            fusha: 'إحاطة: قواعد عملية البحث اللغوي',
            egyptian: 'مراجعة سريعة: قواعد البحث اللغوي',
          },
          backgroundId: 'archive_hall',
          lines: [
            {
              speakerId: 'nadia',
              expression: 'neutral',
              text: {
                en: 'Welcome to the Archive, Junior Reviewer! Before Dr. Basil takes the podium, let us sharpen our **Archive Folio** with the fundamentals of the **linguistic research process**.',
                fusha: 'أهلاً بك في الأرشيف أيها المحكّم المساعد! قبل أن يصعد د. باسل إلى المنصة، لنجهّز **ملف الأرشيف** بأساسيات **عملية البحث اللغوي**.',
                egyptian: 'أهلاً بيك في الأرشيف يا بطل! قبل ما د. باسل يطلع على المنصة، خلينا نجهّز **دوسيه الأرشيف** بأساسيات **خطوات البحث اللغوي**.',
              },
            },
            {
              speakerId: 'nadia',
              expression: 'confident',
              sfx: 'chime',
              unlockEvidenceIds: ['ev-research-question'],
              text: {
                en: 'Step 1 is **Identifying a Research Question**. A strong question must satisfy three rules: **Relevance** (fills a knowledge gap), **Specificity** (focused, never vague like *"What is language?"*), and **Feasibility** (answerable with your time & resources).',
                fusha: 'الخطوة الأولى هي **تحديد سؤال البحث**. يجب أن يستوفي السؤال القوي ثلاثة شروط: **الصلة (Relevance)** لسدّ فجوة معرفية، و**التحديد (Specificity)** بعيداً عن العموميات مثل «ما هي اللغة؟»، و**القابلية للتنفيذ (Feasibility)** ضمن الوقت والموارد.',
                egyptian: 'أول خطوة هي **سؤال البحث (Research Question)**. السؤال الصح لازم يكون فيه 3 حاجات: **Relevance** (مهم وبيسد فجوة)، **Specificity** (محدد مش عايم زي «إيه هي اللغة؟»)، و**Feasibility** (تقدر تجاوبه بوقتك وإمكانياتك).',
              },
            },
            {
              speakerId: 'nadia',
              expression: 'neutral',
              text: {
                en: 'Step 2 is **Formulating a Hypothesis** — a *testable prediction* of your study’s outcome. Make it **SMART**: **S**pecific, **M**easurable, **A**chievable, **R**elevant, and **T**ime-bound. For example: *"Older generations use slang less frequently than younger generations in urban areas."*',
                fusha: 'الخطوة الثانية هي **صياغة الفرضية (Hypothesis)**، وهي تنبؤ قابل للاختبار لنتائج الدراسة وفق معيار **SMART**: محددة، قابلة للقياس، قابلة للتحقيق، ذات صلة، ومقيدة بزمن. مثال: «تستخدم الأجيال الأكبر العامية بوتيرة أقل من الشباب في المدن.»',
                egyptian: 'تاني خطوة هي **الفرضية (Hypothesis)** — وده توقع قابل للاختبار ولازم يكون **SMART** (محدد، قابل للقياس، واقعي، مرتبط، وبوقت). زي: «الأجيال الأكبر بتستخدم العامية أقل من الشباب في المدن.»',
              },
            },
            {
              speakerId: 'nadia',
              expression: 'confident',
              sfx: 'chime',
              unlockEvidenceIds: ['ev-methodology'],
              text: {
                en: 'Next, **Designing Research Methodology**! Choose a design (*experimental, correlational, or descriptive*) and match your approach: **Quantitative** uses *numerical data* for patterns & statistical trends; **Qualitative** uses *non-numerical data* (interviews, observations, documents) to explore meanings & experiences; **Mixed Methods** combines both.',
                fusha: 'بعد ذلك نأتي إلى **تصميم منهجية البحث**! نختار التصميم (تجريبي، ارتباطي، أو وصفي) والنهج المناسب: **الكمّي (Quantitative)** للبيانات الرقمية والاتجاهات الإحصائية، و**النوعي (Qualitative)** للبيانات غير الرقمية كالمقابلات والملاحظات لاستكشاف المعاني، و**المختلط (Mixed Methods)** للجمع بينهما.',
                egyptian: 'بعدها **تصميم المنهجية (Methodology)**! بتختار التصميم (تجريبي، ارتباطي، وصفي) والنوع: **Quantitative** للأرقام والإحصائيات والأنماط، **Qualitative** للكلام والمقابلات والملاحظات عشان تفهم المعاني والتجارب، و**Mixed Methods** بيجمع الاتنين.',
              },
            },
            {
              speakerId: 'nadia',
              expression: 'neutral',
              sfx: 'chime',
              unlockEvidenceIds: ['ev-sources-hierarchy', 'ev-key-pillars'],
              text: {
                en: 'Finally, never confuse your **Research Sources**: **Primary** = original research (journal articles, books, conference papers, raw linguistic data); **Secondary** = interpretations/analyses (literature reviews, textbooks, encyclopedias); **Tertiary** = directories pointing to them (bibliographies, indexes, databases). Keep your **Theoretical Framework**, **Reliability & Validity**, and **Interdisciplinary Approach** (sociology, psychology, computer science) sharp!',
                fusha: 'وأخيراً، لا تخلط بين **مصادر البحث**: **الأولية** هي البحوث والبيانات الأصلية (مقالات المجلات، الكتب، أوراق المؤتمرات)، و**الثانوية** تفسيراتها (مراجعات الأدبيات، الكتب الدراسية، الموسوعات)، و**الثالثية** هي الفهارس والببليوغرافيات وقواعد البيانات. ولا تنسَ **الإطار النظري** و**الموثوقية والصدق** و**المنهج متعدد التخصصات** (علم الاجتماع والنفس والحاسوب).',
                egyptian: 'وأخيراً، أوعى تتلخبط في **المصادر**: **Primary** يعني بحث أصلي أو بيانات خام (مقالات مجلات، مؤتمرات)، **Secondary** يعني شرح وتحليل ليها (كتب دراسية، موسوعات، مراجعات)، و**Tertiary** يعني فهارس وببليوغرافيات وقواعد بيانات. وافتكر دايماً الـ **Theoretical Framework** و**Reliability & Validity** والاستفادة من تخصصات تانية!',
              },
            },
          ],
          checkIn: {
            id: 'act1-checkin',
            speakerId: 'nadia',
            conceptTag: {
              en: 'Primary vs. Secondary vs. Tertiary Sources',
              fusha: 'الفرق بين المصادر الأولية والثانوية والثالثية',
              egyptian: 'الفرق بين Primary و Secondary و Tertiary',
            },
            prompt: {
              en: 'Quick warm-up before we enter the Review Chamber: A **linguistics textbook** summarizing twenty classic dialect studies is what kind of source?',
              fusha: 'اختبار سريع قبل دخول قاعة التحكيم: **كتاب دراسي في اللغويات** يلخّص عشرين دراسة كلاسيكية في اللهجات، إلى أي فئة من المصادر ينتمي؟',
              egyptian: 'سؤال تسخين سريع قبل ما ندخل القاعة: **كتاب جامعي (Textbook)** بيلخص ويشرح عشرين دراسة قديمة عن اللهجات — ده يعتبر مصدر إيه؟',
            },
            options: [
              {
                id: 'opt-primary',
                label: {
                  en: 'Primary Source (original data)',
                  fusha: 'مصدر أولي (بيانات أصلية)',
                  egyptian: 'مصدر أولي (Primary)',
                },
                isCorrect: false,
                responseLines: [
                  {
                    speakerId: 'nadia',
                    expression: 'thinking',
                    text: {
                      en: 'Careful! **Primary sources** are original research articles, conference papers, or raw linguistic data. A **textbook** interprets and summarizes primary studies — making it a **Secondary Source**!',
                      fusha: 'انتبه! **المصادر الأولية** هي المقالات البحثية الأصلية أو أوراق المؤتمرات أو البيانات الخام. أما **الكتاب الدراسي** فيفسّر ويلخّص تلك الدراسات، لذا فهو **مصدر ثانوي (Secondary Source)**!',
                      egyptian: 'خلي بالك! الـ **Primary** هو البحث الأصلي أو البيانات الخام. لكن الـ **Textbook** بيشرح ويلخّص أبحاث تانية، فده **Secondary Source**!',
                    },
                  },
                ],
              },
              {
                id: 'opt-secondary',
                label: {
                  en: 'Secondary Source (interpretation & analysis)',
                  fusha: 'مصدر ثانوي (تفسير وتحليل)',
                  egyptian: 'مصدر ثانوي (Secondary)',
                },
                isCorrect: true,
                responseLines: [
                  {
                    speakerId: 'nadia',
                    expression: 'confident',
                    sfx: 'chime',
                    text: {
                      en: 'Spot on! Textbooks, literature reviews, and encyclopedias analyze and interpret primary research — textbook **Secondary Sources**. Now let’s face Dr. Basil!',
                      fusha: 'أحسنت! الكتب الدراسية ومراجعات الأدبيات والموسوعات تحلّل وتفسّر البحوث الأصلية، فهي **مصادر ثانوية**. هيا لنواجه د. باسل!',
                      egyptian: 'برافو عليك! الكتب الدراسية والموسوعات ومراجعات الأدبيات كلها **Secondary Sources**. يلا بينا نواجه د. باسل!',
                    },
                  },
                ],
              },
              {
                id: 'opt-tertiary',
                label: {
                  en: 'Tertiary Source (index or database)',
                  fusha: 'مصدر ثالثي (فهرس أو قاعدة بيانات)',
                  egyptian: 'مصدر ثالثي (Tertiary)',
                },
                isCorrect: false,
                responseLines: [
                  {
                    speakerId: 'nadia',
                    expression: 'thinking',
                    text: {
                      en: 'Not quite! **Tertiary sources** are bibliographies, indexes, and databases that *point* you to other sources. A **textbook** interprets primary work, so it’s a **Secondary Source**.',
                      fusha: 'ليس تماماً! **المصادر الثالثية** هي الببليوغرافيات والفهارس وقواعد البيانات التي ترشدك إلى المصادر. أما **الكتاب الدراسي** فيفسّر البحوث الأولية، فهو **مصدر ثانوي**.',
                      egyptian: 'قربت بس لأ! الـ **Tertiary** ده فهرس أو ببليوغرافيا أو قاعدة بيانات بتدلك على المصادر. إنما الـ **Textbook** بيشرح الأبحاث، فده **Secondary Source**.',
                    },
                  },
                ],
              },
            ],
          },
        },
        // Cross-Examination 1A: Dr. Basil's Research Question & Methodology
        {
          id: 'act1-exam-1',
          type: 'cross_exam',
          title: {
            en: 'Peer-Review Audit 1A: The Grand Proposal',
            fusha: 'تدقيق التحكيم ١أ: المقترح البحثي العظيم',
            egyptian: 'مراجعة ١أ: مقترح البحث العبقري',
          },
          subtitle: {
            en: 'Inspect Dr. Basil’s claims about his Research Question & Methodology',
            fusha: 'افحص ادعاءات د. باسل حول سؤال بحثه ومنهجيته',
            egyptian: 'دقّق في كلام د. باسل عن سؤال البحث والمنهجية بتاعته',
          },
          backgroundId: 'review_chamber',
          witnessId: 'basil',
          conceptTag: {
            en: 'Quantitative vs. Qualitative Methodology',
            fusha: 'المنهج الكمّي مقابل المنهج النوعي',
            egyptian: 'الفرق بين Quantitative و Qualitative',
          },
          introLines: [
            {
              speakerId: 'basil',
              expression: 'confident',
              sfx: 'slam',
              text: {
                en: 'Hmph! A junior reviewer auditing *my* Fellowship proposal? Very well — witness perfection in linguistic research design!',
                fusha: 'همف! محكّم مبتدئ يدقّق مقترحي للزمالة؟ حسناً — اشهد بنفسك الكمال في تصميم البحث اللغوي!',
                egyptian: 'همم! مراجع جديد جاي يراجع مقترح المنحة بتاعي؟ ماشي يا سيدي — اتفرج على العبقرية في تصميم الأبحاث!',
              },
            },
            {
              speakerId: 'nadia',
              expression: 'neutral',
              text: {
                en: 'Listen closely to each statement. Use **QUESTION!** to press for details, and when you spot a clear contradiction with our Archive Folio, hit **CITE PROOF!**',
                fusha: 'أنصت جيداً لكل عبارة. استخدم **استجواب!** للاستيضاح، وعندما تكتشف تناقضاً صارخاً مع ملف الأرشيف، اضغط **قدّم الدليل!**',
                egyptian: 'ركّز في كل جملة بيقولها. دوس **ثانية واحدة!** لو عايز تستجوبه وتطلع تفاصيل، ولما تمسك غلطة واضحة ضد الدوسيه بتاعنا، دوس **هات الدليل!**',
              },
            },
          ],
          statements: [
            {
              id: 's1-1',
              speakerId: 'basil',
              expression: 'confident',
              text: {
                en: 'First, my research question is laser-focused: "How does the use of slang vary across different age groups in urban areas?"',
                fusha: 'أولاً، سؤال بحثي دقيق ومركّز للغاية: «كيف يختلف استخدام اللغة العامية بين الفئات العمرية المختلفة في المناطق الحضرية؟»',
                egyptian: 'أولاً، سؤال البحث بتاعي محدد جداً: «إزاي استخدام العامية بيختلف بين الأعمار المختلفة في المدن؟»',
              },
              pressDialogue: [
                {
                  speakerId: 'reviewer',
                  text: {
                    en: 'Wait — did you actually check whether that question is relevant, specific, and feasible?',
                    fusha: 'مهلاً — هل تحققت فعلاً من أن هذا السؤال ذو صلة ومحدد وقابل للتنفيذ؟',
                    egyptian: 'ثانية — أنت فعلاً اتأكدت إن السؤال ده مرتبط ومحدد وينفع يتجاوب؟',
                  },
                },
                {
                  speakerId: 'basil',
                  expression: 'confident',
                  text: {
                    en: 'Of course! It targets slang, age groups, and urban settings — nothing vague like *"What is language?"*. Move along!',
                    fusha: 'بالطبع! إنه يستهدف العامية والفئات العمرية والمدن — ليس سؤالاً عاماً مثل «ما هي اللغة؟». انتقل لما بعده!',
                    egyptian: 'طبعاً! محدد بالعامية والأعمار والمدن — مش سؤال عايم زي «ما هي اللغة؟». خش على اللي بعده!',
                  },
                },
              ],
            },
            {
              id: 's1-2',
              speakerId: 'basil',
              expression: 'confident',
              text: {
                en: 'From that, I wrote a SMART hypothesis: "Older generations use slang less frequently than younger generations in urban areas."',
                fusha: 'ومن ذلك صغتُ فرضيةً وفق معيار SMART: «تستخدم الأجيال الأكبر سناً العامية بوتيرة أقل من الأجيال الشابة في المدن.»',
                egyptian: 'ومن السؤال ده عملت فرضية SMART: «الأجيال الأكبر بتستخدم العامية أقل من الشباب في المدن.»',
              },
              pressDialogue: [
                {
                  speakerId: 'reviewer',
                  text: {
                    en: 'Is that prediction actually testable and measurable?',
                    fusha: 'هل هذا التنبؤ قابل للاختبار والقياس فعلاً؟',
                    egyptian: 'هل التوقع ده فعلاً قابل للاختبار والقياس؟',
                  },
                },
                {
                  speakerId: 'basil',
                  expression: 'neutral',
                  text: {
                    en: 'Yes! We can measure slang frequency across age cohorts cleanly. The hypothesis is spotless — keep listening to my methodology!',
                    fusha: 'نعم! يمكننا قياس تكرار العامية بين الفئات العمرية بدقة. الفرضية سليمة تماماً — استمع إلى منهجيتي!',
                    egyptian: 'أيوة! نقدر نقيس تكرار استخدام العامية بين الأعمار بسهولة. الفرضية زي الفل — اسمع بقى المنهجية بتاعتي!',
                  },
                },
              ],
            },
            {
              id: 's1-3',
              speakerId: 'basil',
              expression: 'confident',
              text: {
                en: 'To explore the deep personal meanings and lived experiences of speakers through open interviews and documents, I naturally chose a purely Quantitative research methodology!',
                fusha: 'ولاستكشاف المعاني الشخصية العميقة وتجارب المتحدثين الحياتية عبر المقابلات المفتوحة والوثائق، اخترتُ بطبيعة الحال منهجية بحث كمّيّة (Quantitative) خالصة!',
                egyptian: 'وعشان أستكشف المعاني الشخصية وتجارب الناس من خلال مقابلات مفتوحة ووثائق، اخترت طبعاً منهجية بحث كمّي (Quantitative) صافية!',
              },
              pressDialogue: [
                {
                  speakerId: 'reviewer',
                  text: {
                    en: 'Hold on, Dr. Basil! You are collecting open interviews and documents to explore personal meanings — and calling that *Quantitative*?!',
                    fusha: 'تمهّل يا د. باسل! أنت تجمع مقابلات مفتوحة ووثائق لاستكشاف المعاني الشخصية — وتسمّي ذلك بحثاً كمّياً؟!',
                    egyptian: 'استنى عندك يا د. باسل! أنت بتجمع مقابلات ووثائق وكلام عشان تفهم المعاني والتجارب — وبتسمي ده Quantitative؟!',
                  },
                },
                {
                  speakerId: 'basil',
                  expression: 'shocked',
                  text: {
                    en: 'Er—well! "Quantitative" just sounds more scientific to grant committees, doesn’t it? You can’t prove I mixed them up!',
                    fusha: 'أأ... حسناً! كلمة «كمّي» تبدو أكثر علميةً أمام لجان المنح، أليس كذلك؟ لا يمكنك إثبات أنني خلطتُ بينهما!',
                    egyptian: 'إيه... ما هو كلمة Quantitative شكلها أشيك قدام لجان المنح! بس متقدرش تثبت إني خلطت بينهم!',
                  },
                },
              ],
              contradictedByEvidenceIds: ['ev-methodology'],
              shoutText: {
                en: 'METHOD FLAW!',
                fusha: 'خلل منهجي!',
                egyptian: 'غلطة منهجية!',
              },
              refutationLines: [
                {
                  speakerId: 'reviewer',
                  sfx: 'dramatic',
                  shake: true,
                  flash: true,
                  text: {
                    en: 'Dr. Basil, your own study goals betray you! Collecting **non-numerical data** like interviews, observations, and documents to explore **meanings and experiences** is **Qualitative research** — NOT Quantitative!',
                    fusha: 'يا د. باسل، أهداف دراستك تكشف خطأك! جمع **البيانات غير العددية** كالمقابلات والملاحظات والوثائق لاستكشاف **المعاني والخبرات** هو **بحث نوعي (Qualitative)**، وليس كمّياً!',
                    egyptian: 'كلامك فضحك يا د. باسل! جمع **بيانات غير رقمية** زي المقابلات والملاحظات والوثائق عشان تفهم **المعاني والتجارب** ده اسمه **Qualitative Research** — مش Quantitative أبداً!',
                  },
                },
                {
                  speakerId: 'basil',
                  expression: 'shocked',
                  shake: true,
                  text: {
                    en: 'Gah!! Fine! Quantitative deals with **numerical data** to find patterns and trends! If I want BOTH slang frequency numbers AND interview meanings, I should use **Mixed Methods**!',
                    fusha: 'آه!! حسناً! البحث الكمّي يتعامل مع **البيانات العددية** لرصد الأنماط والاتجاهات! وإذا أردتُ أرقام التكرار ومعاني المقابلات معاً، فعليّ استخدام **المنهج المختلط (Mixed Methods)**!',
                    egyptian: 'يا نهار! خلاص يا سيدي! الـ Quantitative بتاع **الأرقام والأنماط**! ولو عايز أرقام التكرار مع معاني المقابلات الاتنين سوا، يبقى لازم أستخدم **Mixed Methods**!',
                  },
                },
                {
                  speakerId: 'nadia',
                  expression: 'confident',
                  sfx: 'chime',
                  text: {
                    en: 'Brilliant catch! Remember: **Quantitative** = numerical patterns (statistical analysis); **Qualitative** = non-numerical meanings (interviews, observations, discourse/conversation analysis); **Mixed Methods** = both together.',
                    fusha: 'ضربة موفقة! تذكّر: **الكمّي** = أنماط رقمية وتحليل إحصائي؛ **النوعي** = معانٍ غير رقمية ومقابلات وتحليل خطاب؛ و**المختلط** = الجمع بينهما.',
                    egyptian: 'عاش يا بطل! افتكر دايماً: **Quantitative** = أرقام وإحصاء؛ **Qualitative** = مقابلات ومعاني وتحليل خطاب؛ **Mixed Methods** = الاتنين مع بعض.',
                  },
                },
              ],
            },
            {
              id: 's1-4',
              speakerId: 'basil',
              expression: 'neutral',
              text: {
                en: 'And of course, I grounded the study in an interdisciplinary perspective, combining linguistics with sociology and psychology.',
                fusha: 'وبالطبع، أسّستُ الدراسة على منظور متعدد التخصصات يجمع اللغويات مع علم الاجتماع وعلم النفس.',
                egyptian: 'وطبعاً بنيت الدراسة على نظرة متعددة التخصصات بتجمع اللغويات مع علم الاجتماع وعلم النفس.',
              },
              pressDialogue: [
                {
                  speakerId: 'reviewer',
                  text: {
                    en: 'Bringing in sociology and psychology — is that actually valid in linguistic research?',
                    fusha: 'إدخال علم الاجتماع وعلم النفس — هل هذا مقبول فعلاً في البحث اللغوي؟',
                    egyptian: 'دمج علم الاجتماع وعلم النفس — ده صح فعلاً في أبحاث اللغويات؟',
                  },
                },
                {
                  speakerId: 'basil',
                  expression: 'confident',
                  text: {
                    en: 'Absolutely! Linguistics thrives on an **interdisciplinary approach** with sociology, psychology, and computer science. That part is rock-solid!',
                    fusha: 'بالتأكيد! يزدهر البحث اللغوي بـ **المنهج متعدد التخصصات** مع علم الاجتماع وعلم النفس وعلوم الحاسوب. هذا الجزء سليم تماماً!',
                    egyptian: 'أكيد! اللغويات بتستفيد جداً من الـ **Interdisciplinary Approach** مع علم الاجتماع والنفس وعلوم الحاسب. الجزء ده مضبوط!',
                  },
                },
              ],
            },
          ],
          wrongEvidenceHint: {
            en: 'You spotted the fishy statement, but check the **Research Methodologies & Design** card in your Folio!',
            fusha: 'أحسنت في رصد العبارة المشبوهة، لكن راجع بطاقة **مناهج البحث وتصميمه** في ملفك!',
            egyptian: 'أنت مسكت الجملة الغلط صح، بس راجع كارت **مناهج وتصميم البحث** في الدوسيه بتاعك!',
          },
          wrongStatementHint: {
            en: 'That statement actually follows good linguistic research principles. Look closely at Dr. Basil’s **methodology** claim!',
            fusha: 'هذه العبارة صحيحة وفق أصول البحث اللغوي. دقّق في ادعاء د. باسل حول **منهجية البحث**!',
            egyptian: 'الجملة دي صح ومفيهاش غلطة. ركّز في الجملة اللي بيتكلم فيها عن **المنهجية (Methodology)**!',
          },
        },
        // Cross-Examination 1B: Dr. Basil's Source Classification Blunder
        {
          id: 'act1-exam-2',
          type: 'cross_exam',
          title: {
            en: 'Peer-Review Audit 1B: The Source List',
            fusha: 'تدقيق التحكيم ١ب: قائمة المصادر',
            egyptian: 'مراجعة ١ب: قائمة المصادر',
          },
          subtitle: {
            en: 'Catch Dr. Basil misclassifying Primary, Secondary & Tertiary sources',
            fusha: 'اكشف خلط د. باسل بين المصادر الأولية والثانوية والثالثية',
            egyptian: 'اقفش د. باسل وهو بيلخبط بين المصادر الأولية والثانوية والثالثية',
          },
          backgroundId: 'review_chamber',
          witnessId: 'basil',
          conceptTag: {
            en: 'Primary, Secondary & Tertiary Sources',
            fusha: 'تصنيف المصادر: أولية وثانوية وثالثية',
            egyptian: 'تصنيف المصادر (Primary / Secondary / Tertiary)',
          },
          introLines: [
            {
              speakerId: 'basil',
              expression: 'neutral',
              text: {
                en: 'A minor slip of the tongue! Surely my **bibliography and source classification** will impress the board.',
                fusha: 'مجرد زلّة لسان بسيطة! لا شكّ أن **تصنيفي للمصادر** سيبهر اللجنة.',
                egyptian: 'دي غلطة لسان بسيطة! أكيد بقى **تصنيف المصادر** بتاعي هيبهر اللجنة كلها.',
              },
            },
          ],
          statements: [
            {
              id: 's1b-1',
              speakerId: 'basil',
              expression: 'confident',
              text: {
                en: 'First, I collected raw street-speech recordings and original conference papers — classic Primary Sources.',
                fusha: 'أولاً، جمعتُ تسجيلاتٍ أصليةً لكلام الشارع وأوراقَ مؤتمراتٍ أصلية — وهي مصادر أولية بامتياز.',
                egyptian: 'أولاً، جمعت تسجيلات كلام خام وأوراق مؤتمرات أصلية — ودي طبعاً Primary Sources.',
              },
              pressDialogue: [
                {
                  speakerId: 'reviewer',
                  text: {
                    en: 'Are conference papers and raw linguistic data genuinely Primary Sources?',
                    fusha: 'هل أوراق المؤتمرات والبيانات اللغوية الخام تُعدّ مصادر أولية فعلاً؟',
                    egyptian: 'هي أوراق المؤتمرات والبيانات الخام دي فعلاً Primary Sources؟',
                  },
                },
                {
                  speakerId: 'basil',
                  expression: 'confident',
                  text: {
                    en: 'Indeed! Original journal articles, books, conference papers, and primary linguistic data are all Primary Sources.',
                    fusha: 'بالتأكيد! المقالات البحثية الأصلية والكتب وأوراق المؤتمرات والبيانات اللغوية الأولية كلها مصادر أولية.',
                    egyptian: 'طبعاً! المقالات الأصلية والكتب وأوراق المؤتمرات والبيانات اللغوية الخام كلها Primary Sources.',
                  },
                },
              ],
            },
            {
              id: 's1b-2',
              speakerId: 'basil',
              expression: 'confident',
              text: {
                en: 'Second, I packed my Primary Source section with three encyclopedias, a general bibliography, and a citation index database!',
                fusha: 'ثانياً، ملأتُ قسم المصادر الأولية بثلاث موسوعات، وببليوغرافيا عامة، وقاعدة بيانات فهارس استشهاد!',
                egyptian: 'ثانياً، حطيت في قسم الـ Primary Sources بتاعي تلات موسوعات، وببليوغرافيا عامة، وقاعدة بيانات فهارس!',
              },
              pressDialogue: [
                {
                  speakerId: 'reviewer',
                  text: {
                    en: 'Wait a minute! You listed **encyclopedias**, a **bibliography**, and an **index database** as *Primary Sources*?!',
                    fusha: 'لحظة واحدة! هل أدرجتَ **الموسوعات** و**الببليوغرافيا** و**قاعدة بيانات الفهارس** ضمن المصادر الأولية؟!',
                    egyptian: 'لحظة واحدة! أنت حاطط **موسوعات** و**ببليوغرافيا** و**فهارس** على إنهم Primary Sources؟!',
                  },
                },
                {
                  speakerId: 'basil',
                  expression: 'shocked',
                  text: {
                    en: 'W-well, they were the *first* things I clicked on! Doesn’t "Primary" mean "first thing I found"?!',
                    fusha: 'حـ... حسناً، كانت **أول** ما فتحته في بحثي! ألا تعني كلمة «أولي» أولَ ما وجدته؟!',
                    egyptian: 'ما... ما هي كانت **أول** حاجة فتحتها وأنا بدوّر! مش Primary يعني أول حاجة لقيتها؟!',
                  },
                },
              ],
              contradictedByEvidenceIds: ['ev-sources-hierarchy'],
              shoutText: {
                en: 'SOURCE MISMATCH!',
                fusha: 'تصنيف خاطئ!',
                egyptian: 'تصنيف غلط!',
              },
              refutationLines: [
                {
                  speakerId: 'reviewer',
                  sfx: 'dramatic',
                  shake: true,
                  flash: true,
                  text: {
                    en: 'Absolutely NOT! **Encyclopedias** (along with textbooks and literature reviews) are **Secondary Sources** because they interpret primary research — and **bibliographies, indexes, and databases** are **Tertiary Sources**!',
                    fusha: 'كلا إطلاقاً! **الموسوعات** (مع الكتب الدراسية ومراجعات الأدبيات) هي **مصادر ثانوية (Secondary)** لأنها تفسّر البحوث الأصلية؛ أما **الببليوغرافيات والفهارس وقواعد البيانات** فهي **مصادر ثالثية (Tertiary)**!',
                    egyptian: 'لأ طبعاً! **الموسوعات** (زي الكتب الدراسية ومراجعات الأدبيات) دي **Secondary Sources** عشان بتشرح الأبحاث الأصلية، أما **الببليوغرافيات والفهارس وقواعد البيانات** فدي **Tertiary Sources**!',
                  },
                },
                {
                  speakerId: 'basil',
                  expression: 'shocked',
                  shake: true,
                  text: {
                    en: 'Urgh! My beautiful bibliography... exposed! Fine — Primary is original research, Secondary analyzes Primary, and Tertiary indexes both!',
                    fusha: 'أوه! لقد انكشفت قائمة مصادري! حسناً — الأولي بحث أصلي، والثانوي يحلّل الأولي، والثالثي يفهرس الاثنين!',
                    egyptian: 'يا خسارة! اتقفشت! خلاص — Primary ده الأصل، Secondary بيشرح الأصل، و Tertiary ده الفهارس وقواعد البيانات اللي بتدلك عليهم!',
                  },
                },
              ],
            },
            {
              id: 's1b-3',
              speakerId: 'basil',
              expression: 'neutral',
              text: {
                en: 'At least my Theoretical Framework sets the conceptual basis guiding my questions and methodology, and I checked instrument Reliability and Validity!',
                fusha: 'على الأقل يوفّر إطاري النظري الأساس المفاهيمي لتوجيه أسئلتي ومنهجيتي، كما تحققتُ من موثوقية الأدوات وصدقها!',
                egyptian: 'على الأقل الإطار النظري (Theoretical Framework) بتاعي بيوجّه أسئلتي ومنهجيتي، واتأكدت من الـ Reliability & Validity!',
              },
              pressDialogue: [
                {
                  speakerId: 'reviewer',
                  text: {
                    en: 'Actually, using a Theoretical Framework and verifying Reliability & Validity are real Key Considerations in linguistic research.',
                    fusha: 'في الواقع، اعتماد إطار نظري والتحقق من الموثوقية والصدق هما من الاعتبارات الأساسية الصحيحة في البحث اللغوي.',
                    egyptian: 'بصراحة، الإطار النظري والتأكد من Reliability & Validity فعلاً من أهم أساسيات البحث اللغوي الصح.',
                  },
                },
              ],
            },
          ],
          wrongEvidenceHint: {
            en: 'Right statement! Now present the **Primary, Secondary & Tertiary Sources** card to shatter his claim.',
            fusha: 'العبارة الصحيحة! الآن قدّم بطاقة **المصادر الأولية والثانوية والثالثية** لدحض ادعائه.',
            egyptian: 'الجملة الصح! قدّم دلوقتي كارت **المصادر الأولية والثانوية والثالثية** عشان تقفشه.',
          },
          wrongStatementHint: {
            en: 'Check which statement lumps encyclopedias, bibliographies, and index databases into the wrong source tier!',
            fusha: 'ابحث عن العبارة التي تضع الموسوعات والببليوغرافيات والفهارس في الفئة الخاطئة!',
            egyptian: 'شوف أنهي جملة اللي حشر فيها الموسوعات والببليوغرافيا والفهارس في نوع مصادر غلط!',
          },
          outroLines: [
            {
              speakerId: 'nadia',
              expression: 'confident',
              sfx: 'chime',
              text: {
                en: 'Act I complete! Dr. Basil’s proposal is already wobbling. Next, let’s call his graduate field researcher **Mina** to audit the study’s **Ethics & Participant Data**!',
                fusha: 'اكتمل الفصل الأول! مقترح د. باسل بدأ يترنّح. تالياً، لنستدعِ باحثته الميدانية **مينا** لتدقيق **الأخلاقيات وبيانات المشاركين**!',
                egyptian: 'الفصل الأول خلص بنجاح! مقترح د. باسل اتهز جامد. دلوقتي هنستدعي الباحثة الميدانية بتاعته **مينا** عشان نراجع **الأخلاقيات وبيانات المشاركين**!',
              },
            },
          ],
        },
      ],
    },

    // =========================================================================
    // ACT II — THE ETHICS AUDIT (Informed Consent, Privacy, Data Ownership)
    // =========================================================================
    {
      id: 'act-2',
      actNumber: 'ACT II',
      title: {
        en: 'The Ethics Audit',
        fusha: 'تدقيق أخلاقيات البحث',
        egyptian: 'تفتيش أخلاقيات البحث',
      },
      subtitle: {
        en: 'Informed Consent, Privacy, Anonymization & Data Sharing',
        fusha: 'الموافقة المستنيرة والخصوصية وإخفاء الهوية ومشاركة البيانات',
        egyptian: 'الموافقة الواعية والخصوصية وإخفاء الهوية وحماية البيانات',
      },
      locationStamp: 'PEER REVIEW ETHICS CHAMBER',
      timeStamp: 'ACT II · 10:35 AM',
      defaultBackgroundId: 'archive_hall',
      steps: [
        {
          id: 'act2-briefing',
          type: 'briefing',
          title: {
            en: 'Briefing: Ethical Considerations in Linguistic Research',
            fusha: 'إحاطة: الاعتبارات الأخلاقية في البحث اللغوي',
            egyptian: 'مراجعة سريعة: أخلاقيات البحث اللغوي',
          },
          backgroundId: 'archive_hall',
          lines: [
            {
              speakerId: 'nadia',
              expression: 'neutral',
              text: {
                en: 'In linguistic fieldwork, you work with real human voices. Before Mina testifies, let us load the **Ethics Protocols** into your Folio.',
                fusha: 'في العمل الميداني اللغوي، نتعامل مع أصوات بشر حقيقيين. قبل أن تدلي مينا بشهادتها، لنُدرج **بروتوكولات الأخلاقيات** في ملفك.',
                egyptian: 'في أبحاث اللغويات الميدانية إحنا بنتعامل مع ناس حقيقية. قبل ما مينا تشهد، تعالى نضيف **قواعد الأخلاقيات** في الدوسيه بتاعك.',
              },
            },
            {
              speakerId: 'nadia',
              expression: 'confident',
              sfx: 'chime',
              unlockEvidenceIds: ['ev-informed-consent'],
              text: {
                en: 'First is **Informed Consent** — voluntary agreement after participants are fully informed. Remember its 3 elements: **Disclosure** (purpose, procedures, risks/benefits, and **right to withdraw at any time**), **Voluntariness** (zero pressure or coercion), and **Comprehension** (clear, simple language + extra explanation if needed).',
                fusha: 'أولاً **الموافقة المستنيرة (Informed Consent)**، وتقوم على ثلاثة عناصر: **الإفصاح (Disclosure)** عن الغرض والإجراءات والمخاطر والفوائد وحق الانسحاب في أي وقت، و**الطوعية (Voluntariness)** دون ضغط أو إكراه، و**الاستيعاب (Comprehension)** بلغة واضحة وبسيطة.',
                egyptian: 'أول حاجة **Informed Consent** وليها 3 شروط أساسية: **Disclosure** (توضح الهدف والخطوات والمخاطر وإن ليهم حق ينسحبوا في أي وقت)، **Voluntariness** (بمزاجهم من غير أي ضغط أو إجبار)، و**Comprehension** (تتكلم بلغة بسيطة ومفهومة).',
              },
            },
            {
              speakerId: 'nadia',
              expression: 'confident',
              sfx: 'chime',
              unlockEvidenceIds: ['ev-privacy-data'],
              text: {
                en: 'Second is **Privacy & Confidentiality**! Watch this exam favorite: **Anonymization** means **removing** identifying details (names, addresses) completely; **Pseudonymization** means **replacing** identifiers with **codes or pseudonyms**. Pair them with **Secure Data Storage**, clear **Data Ownership**, **Data Sharing Agreements**, and **Data Archiving**!',
                fusha: 'ثانياً **الخصوصية والسرية**! انتبه لهذا الفارق الجوهري: **إخفاء الهوية (Anonymization)** يعني **إزالة** البيانات التعريفية تماماً كالأسماء والعناوين؛ بينما **التسمية المستعارة (Pseudonymization)** تعني **استبدالها** برموز أو أسماء مستعارة. ويُضاف إليها التخزين الآمن، وتحديد ملكية البيانات، واتفاقيات المشاركة، وأرشفة البيانات.',
                egyptian: 'تاني حاجة **الخصوصية والسرية**! وركّز في الفرق المهم ده: **Anonymization** يعني بتمسح الاسم والعنوان خالص، إنما **Pseudonymization** بتبدّلهم بأكواد أو أسماء مستعارة. ومعاهم **التخزين الآمن** و**ملكية البيانات** و**اتفاقيات المشاركة** و**الأرشفة (Archiving)**!',
              },
            },
          ],
        },
        // Cross-Examination 2A: Mina's Informed Consent Violation
        {
          id: 'act2-exam-1',
          type: 'cross_exam',
          title: {
            en: 'Ethics Audit 2A: Recruiting the Speakers',
            fusha: 'تدقيق الأخلاقيات ٢أ: تجنيد المشاركين',
            egyptian: 'تفتيش الأخلاقيات ٢أ: إزاي جابوا المشاركين',
          },
          subtitle: {
            en: 'Audit how Mina obtained consent from campus participants',
            fusha: 'دقّق في كيفية حصول مينا على موافقة المشاركين في الجامعة',
            egyptian: 'راجع إزاي مينا خدت موافقة الطلبة المشاركين في البحث',
          },
          backgroundId: 'review_chamber',
          witnessId: 'mina',
          conceptTag: {
            en: 'Informed Consent (Disclosure, Voluntariness, Comprehension)',
            fusha: 'الموافقة المستنيرة (الإفصاح والطوعية والاستيعاب)',
            egyptian: 'شروط الـ Informed Consent (الإفصاح، الطوعية، الفهم)',
          },
          introLines: [
            {
              speakerId: 'mina',
              expression: 'neutral',
              text: {
                en: 'U-um, hi! Dr. Basil told me to collect 60 student slang interviews by Friday, so I followed all his instructions as fast as I could...',
                fusha: 'أأ... مرحباً! طلب مني د. باسل جمع ٦٠ مقابلةً لطلاب حول العامية قبل الجمعة، فاتبعتُ تعليماته بأقصى سرعة...',
                egyptian: 'إزيكم... د. باسل طلب مني أجمع 60 مقابلة من الطلبة قبل يوم الجمعة، فمشيت على كلامه بأسرع ما يمكن...',
              },
            },
          ],
          statements: [
            {
              id: 's2a-1',
              speakerId: 'mina',
              expression: 'neutral',
              text: {
                en: 'We chose a sample size of 60 urban university students across three age brackets so our corpus would be balanced.',
                fusha: 'اخترنا عينةً بحجم ٦٠ طالباً جامعياً من المدن موزّعين على ثلاث فئات عمرية لتكون المدونة اللغوية متوازنة.',
                egyptian: 'اخترنا عينة من 60 طالب جامعي متقسمين على 3 فئات عمرية عشان البيانات تكون متوازنة.',
              },
              pressDialogue: [
                {
                  speakerId: 'reviewer',
                  text: {
                    en: 'Planning sample size and sampling techniques beforehand — anything wrong there?',
                    fusha: 'تحديد حجم العينة وأساليب اختيارها مسبقاً — هل في ذلك أي مشكلة؟',
                    egyptian: 'تحديد حجم العينة وطريقة اختيارها من الأول — فيه أي مشكلة هنا؟',
                  },
                },
                {
                  speakerId: 'mina',
                  expression: 'neutral',
                  text: {
                    en: 'No, choosing sample size and sampling techniques is standard methodology! It’s how Dr. Basil made me *recruit* them that felt weird...',
                    fusha: 'لا، تحديد حجم العينة وأسلوب الاختيار خطوة منهجية سليمة! لكن الطريقة التي أمرني د. باسل بإقناعهم بها كانت غريبة...',
                    egyptian: 'لأ، اختيار حجم العينة ده تمام منهجياً! بس الطريقة اللي د. باسل خلاني أجيب بيها الطلبة هي اللي كانت غريبة...',
                  },
                },
              ],
            },
            {
              id: 's2a-2',
              speakerId: 'mina',
              expression: 'neutral',
              text: {
                en: 'Dr. Basil wrote our consent form in dense legal jargon, told freshmen they’d lose 10% of their course grade if they refused, and forbade anyone from withdrawing once started!',
                fusha: 'كتب د. باسل نموذج الموافقة بمصطلحات قانونية معقدة، وأخبر الطلاب الجدد أنهم سيخسرون ١٠٪ من درجاتهم إن رفضوا، ومنع أي شخص من الانسحاب بعد البدء!',
                egyptian: 'د. باسل كتب ورقة الموافقة بكلام قانوني معقد محدش يفهمه، وقال للطلبة هينقصوا 10% من أعمال السنة لو رفضوا، ومنع أي حد ينسحب بعد ما يبدأ!',
              },
              pressDialogue: [
                {
                  speakerId: 'reviewer',
                  text: {
                    en: 'Wait — dense jargon, grade threats, AND no right to withdraw?! That hits ALL THREE pillars at once!',
                    fusha: 'مهلاً — لغة معقدة، وتهديد بالدرجات، وحظر الانسحاب؟! هذا ينتهك الركائز الثلاث دفعةً واحدة!',
                    egyptian: 'ثانية واحدة! كلام مش مفهوم، وتهديد بالدرجات، وممنوع الانسحاب؟! ده ضرب الـ 3 شروط في مقتل!',
                  },
                },
                {
                  speakerId: 'mina',
                  expression: 'shocked',
                  text: {
                    en: 'I-I knew something felt wrong!! Which ethics protocol proves all three parts of this are a violation?',
                    fusha: 'كنتُ أشعر أن هناك خطأً فادحاً!! أي بروتوكول أخلاقي يثبت أن هذه الأمور الثلاثة جميعاً تمثّل انتهاكاً؟',
                    egyptian: 'كنت حاسة إن فيه مصيبة!! أنهي بروتوكول أخلاقي بيثبت إن التلات حاجات دول مخالفة؟',
                  },
                },
              ],
              contradictedByEvidenceIds: ['ev-informed-consent'],
              shoutText: {
                en: 'ETHICS BREACH!',
                fusha: 'انتهاك أخلاقي!',
                egyptian: 'مخالفة أخلاقية!',
              },
              refutationLines: [
                {
                  speakerId: 'reviewer',
                  sfx: 'dramatic',
                  shake: true,
                  flash: true,
                  text: {
                    en: 'That shatters every single element of **Informed Consent**! Threatening grades destroys **Voluntariness** (coercion), blocking withdrawal violates **Disclosure** (right to withdraw anytime), and unreadable jargon breaks **Comprehension** (clear, simple language)!',
                    fusha: 'هذا يحطّم جميع عناصر **الموافقة المستنيرة**! التهديد بالدرجات ينسف **الطوعية** (إكراه)، ومنع الانسحاب يخالف **الإفصاح** (حق الانسحاب في أي وقت)، واللغة المعقدة تخلّ بـ **الاستيعاب** (لغة واضحة وبسيطة)!',
                    egyptian: 'ده بيدمّر التلات شروط بتوع **Informed Consent**! التهديد بالدرجات بيبوظ **Voluntariness** (إجبار)، ومنع الانسحاب بيخالف **Disclosure** (حق الانسحاب في أي وقت)، والكلام المعقد بيضرب **Comprehension** (لازم لغة واضحة وبسيطة)!',
                  },
                },
                {
                  speakerId: 'mina',
                  expression: 'shocked',
                  shake: true,
                  text: {
                    en: 'Oh no... I’m so sorry! Participants must join freely with zero pressure, understand plain language, and be told they can withdraw anytime!',
                    fusha: 'يا إلهي... أنا آسفة جداً! يجب أن يشارك الجميع بحرية دون ضغط، وبلغة مفهومة، مع علمهم بحقهم في الانسحاب متى شاؤوا!',
                    egyptian: 'يا خبر... أنا آسفة بجد! لازم الناس تشارك بمزاجها من غير ضغط، وبلغة سهلة ومفهومة، ويعرفوا إنهم ينفع ينسحبوا في أي وقت!',
                  },
                },
              ],
            },
            {
              id: 's2a-3',
              speakerId: 'mina',
              expression: 'neutral',
              text: {
                en: 'After each interview, we logged the recordings for discourse analysis and conversation analysis.',
                fusha: 'وبعد كل مقابلة، دوّنا التسجيلات لإجراء تحليل الخطاب وتحليل المحادثة.',
                egyptian: 'وبعد كل مقابلة سجلنا الكلام عشان نعمل عليه Discourse Analysis و Conversation Analysis.',
              },
              pressDialogue: [
                {
                  speakerId: 'reviewer',
                  text: {
                    en: 'Discourse analysis and conversation analysis are legitimate qualitative analysis techniques — the real issue is how consent was forced!',
                    fusha: 'تحليل الخطاب وتحليل المحادثة من تقنيات التحليل النوعي المشروعة — المشكلة الحقيقية كانت في إجبار الطلاب على الموافقة!',
                    egyptian: 'تحليل الخطاب والمحادثة دي طرق تحليل سليمة تماماً — المشكلة الحقيقية كانت في طريقة أخذ الموافقة!',
                  },
                },
              ],
            },
          ],
          wrongEvidenceHint: {
            en: 'Right statement! Present the **Informed Consent Protocol** card from your Archive Folio.',
            fusha: 'أصبت العبارة! قدّم بطاقة **بروتوكول الموافقة المستنيرة** من ملف الأرشيف.',
            egyptian: 'الجملة صح! قدّم كارت **بروتوكول الموافقة الواعية (Informed Consent)** من الدوسيه.',
          },
          wrongStatementHint: {
            en: 'Look closely at how Dr. Basil made Mina write the form, recruit freshmen, and handle withdrawals!',
            fusha: 'دقّق في كيفية كتابة نموذج الموافقة وإقناع الطلاب ومنعهم من الانسحاب!',
            egyptian: 'ركّز في الجملة اللي مينا بتحكي فيها إزاي د. باسل كتب الاستمارة وأجبر الطلبة!',
          },
        },
        // Cross-Examination 2B: Anonymization vs Pseudonymization & Storage
        {
          id: 'act2-exam-2',
          type: 'cross_exam',
          title: {
            en: 'Ethics Audit 2B: The Participant Spreadsheet',
            fusha: 'تدقيق الأخلاقيات ٢ب: جدول بيانات المشاركين',
            egyptian: 'تفتيش الأخلاقيات ٢ب: شيت بيانات المشاركين',
          },
          subtitle: {
            en: 'Verify how Mina handled Privacy, Confidentiality & Data Sharing',
            fusha: 'تحقّق من كيفية تعامل مينا مع الخصوصية والسرية ومشاركة البيانات',
            egyptian: 'اتأكد إزاي مينا حفظت خصوصية وسرية بيانات المشاركين',
          },
          backgroundId: 'review_chamber',
          witnessId: 'mina',
          conceptTag: {
            en: 'Anonymization vs. Pseudonymization & Secure Storage',
            fusha: 'الفرق بين إخفاء الهوية والتشفير بالرموز والتخزين الآمن',
            egyptian: 'الفرق بين Anonymization و Pseudonymization والتخزين الآمن',
          },
          introLines: [
            {
              speakerId: 'nadia',
              expression: 'neutral',
              text: {
                en: 'Now tell us about the audio files and transcripts, Mina. How did you protect participant privacy and confidentiality?',
                fusha: 'الآن أخبرينا عن الملفات الصوتية والنصوص يا مينا. كيف حميتِ خصوصية المشاركين وسرية بياناتهم؟',
                egyptian: 'دلوقتي احكيلنا عن التسجيلات والملفات يا مينا. حميتي خصوصية وسرية بيانات المشاركين إزاي؟',
              },
            },
          ],
          statements: [
            {
              id: 's2b-1',
              speakerId: 'mina',
              expression: 'neutral',
              text: {
                en: 'We discussed Data Ownership early on — clarifying whether the researcher, the institution, or the participants hold rights over the recordings.',
                fusha: 'ناقشنا ملكية البيانات منذ البداية — لتوضيح ما إذا كان الباحث أم المؤسسة أم المشاركون يملكون حقوق التسجيلات.',
                egyptian: 'اتكلمنا عن ملكية البيانات (Data Ownership) من الأول — عشان نحدد هي بتاعة الباحث ولا الجامعة ولا المشاركين.',
              },
              pressDialogue: [
                {
                  speakerId: 'reviewer',
                  text: {
                    en: 'Asking who owns the collected data (researcher, institution, or participants) is actually a key ethical consideration!',
                    fusha: 'طرح سؤال ملكية البيانات (الباحث أم المؤسسة أم المشاركون) هو فعلاً من الاعتبارات الأخلاقية الأساسية!',
                    egyptian: 'تحديد مين صاحب البيانات (الباحث ولا المؤسسة ولا المشاركين) ده فعلاً سؤال أخلاقي مهم جداً وصح!',
                  },
                },
              ],
            },
            {
              id: 's2b-2',
              speakerId: 'mina',
              expression: 'neutral',
              text: {
                en: 'To achieve full Anonymization, I replaced every student’s name with a code like "STU-04" in a public unlocked folder so outside bloggers could download it freely without any data sharing agreement!',
                fusha: 'ولتحقيق إخفاء الهوية الكامل (Anonymization)، استبدلتُ اسم كل طالب برمز مثل "STU-04" في مجلد عام غير محمي ليتمكن المدونون الخارجيون من تنزيله بحرية دون أي اتفاقية لمشاركة البيانات!',
                egyptian: 'وعشان أعمل Anonymization كامل، بدّلت اسم كل طالب بكود زي "STU-04" وحطيته في فولدر مفتوح للكل عشان أي بلوجر ينزله براحته من غير أي اتفاقية مشاركة بيانات!',
              },
              pressDialogue: [
                {
                  speakerId: 'reviewer',
                  text: {
                    en: 'Wait... replacing names with codes like `STU-04` is NOT Anonymization — and leaving it in a public folder with zero agreement?!',
                    fusha: 'مهلاً... استبدال الأسماء برموز مثل `STU-04` ليس إخفاءً للهوية (Anonymization) — وتركه في مجلد عام بلا اتفاقية؟!',
                    egyptian: 'ثانية... تبديل الأسامي بأكواد زي `STU-04` ده مش Anonymization — وكمان سايباه في فولدر مفتوح من غير اتفاقية؟!',
                  },
                },
                {
                  speakerId: 'mina',
                  expression: 'shocked',
                  text: {
                    en: 'Eep! Wait — aren’t Anonymization and Pseudonymization the exact same thing?!',
                    fusha: 'يا ويلي! مهلاً — أليس إخفاء الهوية والتسمية المستعارة شيئاً واحداً؟!',
                    egyptian: 'يا لهوي! هو Anonymization و Pseudonymization مش نفس الحاجة؟!',
                  },
                },
              ],
              contradictedByEvidenceIds: ['ev-privacy-data'],
              shoutText: {
                en: 'PRIVACY BREACH!',
                fusha: 'خرق للخصوصية!',
                egyptian: 'خرق للخصوصية!',
              },
              refutationLines: [
                {
                  speakerId: 'reviewer',
                  sfx: 'dramatic',
                  shake: true,
                  flash: true,
                  text: {
                    en: 'Not at all! **Anonymization** means **removing** all identifying information completely (names, addresses, details). **Replacing** identifiers with codes like `STU-04` is **Pseudonymization**! On top of that, you broke **Secure Data Storage** and skipped **Data Sharing Agreements**!',
                    fusha: 'كلا أبداً! **إخفاء الهوية (Anonymization)** يعني **إزالة** جميع المعلومات التعريفية نهائياً، أما **استبدالها** برموز مثل `STU-04` فهو **التسمية المستعارة (Pseudonymization)**! وفوق ذلك خالفتِ **التخزين الآمن للبيانات** وتجاهلتِ **اتفاقيات مشاركة البيانات**!',
                    egyptian: 'خالص! الـ **Anonymization** معناه إنك **تمسحي** كل البيانات التعريفية نهائي، لكن **تبديلها** بأكواد زي `STU-04` ده اسمه **Pseudonymization**! وكمان كده ضيّعتي **التخزين الآمن (Secure Data Storage)** وماعملتيش **Data Sharing Agreements**!',
                  },
                },
                {
                  speakerId: 'mina',
                  expression: 'shocked',
                  shake: true,
                  text: {
                    en: 'I’m locking that folder right now! Removing identifiers = Anonymization; Replacing with codes = Pseudonymization; plus Secure Storage, Data Sharing Agreements, and Data Archiving for future compliance. I’ll never mix them up again!',
                    fusha: 'سأُغلق ذلك المجلد فوراً! إزالة المعرّفات = Anonymization؛ استبدالها برموز = Pseudonymization؛ مع التخزين الآمن واتفاقيات المشاركة وأرشفة البيانات. لن أخلط بينها مجدداً!',
                    egyptian: 'هقفل الفولدر حالاً! مسح البيانات = Anonymization؛ تبديلها بأكواد = Pseudonymization؛ ومعاهم تخزين آمن واتفاقيات مشاركة وأرشفة للبيانات. مستحيل أتلخبط فيهم تاني!',
                  },
                },
              ],
            },
            {
              id: 's2b-3',
              speakerId: 'mina',
              expression: 'neutral',
              text: {
                en: 'At least we planned for Data Archiving so the cleaned dataset complies with university and funding-body policies!',
                fusha: 'على الأقل خططنا لأرشفة البيانات (Data Archiving) لكي تمتثل البيانات المنقّحة لسياسات الجامعة والجهات الممولة!',
                egyptian: 'على الأقل عملنا حساب **أرشفة البيانات (Data Archiving)** عشان نلتزم بشروط الجامعة والجهة الممولة!',
              },
              pressDialogue: [
                {
                  speakerId: 'reviewer',
                  text: {
                    en: 'Data archiving for future use or institutional/funding compliance is indeed a proper data-management consideration.',
                    fusha: 'أرشفة البيانات للاستخدام المستقبلي أو الامتثال لمتطلبات المؤسسة والتمويل خطوة سليمة بالفعل.',
                    egyptian: 'أرشفة البيانات للاستخدام المستقبلي أو لمتطلبات الجامعة والتمويل دي فعلاً خطوة صح!',
                  },
                },
              ],
            },
          ],
          wrongEvidenceHint: {
            en: 'Right statement! Present **Privacy, Anonymization & Data Sharing** to expose the error.',
            fusha: 'العبارة الصحيحة! قدّم بطاقة **الخصوصية وإخفاء الهوية ومشاركة البيانات** لكشف الخطأ.',
            egyptian: 'الجملة الصح! قدّم كارت **الخصوصية وحماية البيانات** عشان تكشف الغلطة.',
          },
          wrongStatementHint: {
            en: 'Look at the statement where Mina explains how she coded student names and shared the folder!',
            fusha: 'انظر إلى العبارة التي تشرح فيها مينا كيف رمّزت أسماء الطلاب وشاركت المجلد!',
            egyptian: 'بص على الجملة اللي مينا بتحكي فيها إزاي حطت أكواد للطلبة وشاركت الفولدر!',
          },
        },
      ],
    },

    // =========================================================================
    // ACT III — THE JOURNAL TRIBUNAL & FINAL SHOWDOWN (Lecture 2)
    // =========================================================================
    {
      id: 'act-3',
      actNumber: 'ACT III',
      title: {
        en: 'The Journal Tribunal',
        fusha: 'محكمة المجلات الأكاديمية',
        egyptian: 'محكمة المجلات العلمية',
      },
      subtitle: {
        en: 'Academic Journals, Quality Metrics & Access Routes',
        fusha: 'المجلات الأكاديمية ومعايير الجودة ومسارات الوصول',
        egyptian: 'المجلات العلمية ومعايير جودتها وطرق الوصول ليها',
      },
      locationStamp: 'THE GRAND LEXICON TRIBUNAL',
      timeStamp: 'ACT III · 11:15 AM',
      defaultBackgroundId: 'archive_hall',
      steps: [
        {
          id: 'act3-briefing',
          type: 'briefing',
          title: {
            en: 'Briefing: Traditional Sources — Academic Journals',
            fusha: 'إحاطة: المصادر التقليدية — المجلات الأكاديمية',
            egyptian: 'مراجعة سريعة: المجلات الأكاديمية (Lecture 2)',
          },
          backgroundId: 'archive_hall',
          lines: [
            {
              speakerId: 'nadia',
              expression: 'confident',
              sfx: 'chime',
              unlockEvidenceIds: ['ev-academic-journals'],
              text: {
                en: 'We’ve reached the final act — **Lecture 2: Academic Journals**! Academic journals are **peer-reviewed** periodicals publishing original research articles, review articles, and book reviews. Experts evaluate every article *before* publication to guarantee quality and reliability.',
                fusha: 'وصلنا إلى الفصل الأخير — **المحاضرة الثانية: المجلات الأكاديمية**! هي دوريات **محكَّمة (Peer-reviewed)** تنشر مقالات بحثية أصلية ومقالات مراجعة ومراجعات كتب، حيث يقيّمها خبراء قبل النشر لضمان الجودة والموثوقية.',
                egyptian: 'وصلنا للفصل الأخير — **المحاضرة التانية: المجلات العلمية (Academic Journals)**! دي دوريات **مُحكَّمة (Peer-reviewed)** بتتنشر فيها أبحاث أصلية ومراجعات، وخبراء في المجال بيراجعوها قبل النشر عشان يضمنوا الجودة والمصداقية.',
              },
            },
            {
              speakerId: 'nadia',
              expression: 'neutral',
              text: {
                en: 'How do you find relevant journals? 4 ways: **1) Consult your supervisor/advisor**, **2) Bibliographic databases** like *JSTOR*, *Google Scholar*, and *Web of Science*, **3) Citation indexes**, and **4) Your university library/librarians**. And evaluate quality via 5 factors: **Impact Factor**, **Peer Review Process**, **Editorial Board**, **Citation Index**, and **Publisher Reputation**!',
                fusha: 'كيف نجد المجلات المناسبة؟ بـ ٤ طرق: **١) استشارة المشرف**، **٢) قواعد البيانات الببليوغرافية** مثل *JSTOR* و*Google Scholar* و*Web of Science*، **٣) فهارس الاستشهاد**، و**٤) مكتبة الجامعة**. ونقيّم جودتها بـ ٥ معايير: **معامل التأثير (Impact Factor)**، **عملية مراجعة الأقران**، **هيئة التحرير**، **مؤشر الاستشهاد**، و**سمعة الناشر**.',
                egyptian: 'وإزاي تلاقي المجلات المناسبة؟ بـ 4 طرق: **1) اسأل مشرفك**، **2) قواعد البيانات** زي *JSTOR* و*Google Scholar* و*Web of Science*، **3) فهارس الاستشهادات**، **4) مكتبة الجامعة**. وتقيّم الجودة بـ 5 عوامل: **Impact Factor**، **Peer Review**، **Editorial Board**، **Citation Index**، و**سمعة الناشر**.',
              },
            },
            {
              speakerId: 'nadia',
              expression: 'confident',
              sfx: 'chime',
              unlockEvidenceIds: ['ev-journal-access'],
              text: {
                en: 'Lastly, memorize the **4 ways to access journal articles**: **1) University Library** subscriptions, **2) Direct Purchase**, **3) Open Access Journals** (free online, no subscription/purchase), and **4) Interlibrary Loan** (when your library does *not* subscribe to a journal). Let’s finish Dr. Basil’s audit!',
                fusha: 'وأخيراً، احفظ **طرق الوصول الأربع إلى مقالات المجلات**: **١) مكتبة الجامعة**، **٢) الشراء المباشر**، **٣) مجلات الوصول المفتوح (Open Access)** المجانية، و**٤) الإعارة بين المكتبات (Interlibrary Loan)** عندما لا تشترك مكتبتك في مجلة ما. هيا لنحسم تدقيق د. باسل!',
                egyptian: 'وآخر حاجة، احفظ الـ **4 طرق للوصول للمقالات**: **1) مكتبة الجامعة**، **2) الشراء المباشر**، **3) Open Access** (مجاناً أونلاين من غير اشتراك)، و**4) Interlibrary Loan** (لما جامعتك متكونش مشتركة في المجلة). يلا نحسم القضية مع د. باسل!',
              },
            },
          ],
        },
        // Cross-Examination 3A: Dr. Basil's Fake "Academic Journal"
        {
          id: 'act3-exam-1',
          type: 'cross_exam',
          title: {
            en: 'Tribunal Audit 3A: The "Prestigious" Journal',
            fusha: 'تدقيق المحكمة ٣أ: المجلة «المرموقة»',
            egyptian: 'مراجعة ٣أ: المجلة «العالمية» المضروبة',
          },
          subtitle: {
            en: 'Expose Dr. Basil’s claim about his flagship published article',
            fusha: 'اكشف ادعاء د. باسل حول مقاله المنشور الأبرز',
            egyptian: 'اكشف كدبة د. باسل عن المجلة اللي نشر فيها بحثه',
          },
          backgroundId: 'review_chamber',
          witnessId: 'basil',
          conceptTag: {
            en: 'Academic Journals & Peer Review Standards',
            fusha: 'معايير المجلات الأكاديمية ومراجعة الأقران',
            egyptian: 'شروط المجلات العلمية وتحكيم الأقران (Peer Review)',
          },
          introLines: [
            {
              speakerId: 'basil',
              expression: 'confident',
              sfx: 'slam',
              text: {
                en: 'Enough nitpicking! You cannot reject my Fellowship when my lead paper was just published in *"Instant Slang Weekly"* — the finest academic journal on Earth!',
                fusha: 'كفى تدقيقاً في الصغائر! لا يمكنك رفض زمالتي بعد أن نُشرت ورقتي الرئيسية في مجلة «عامية فورية الأسبوعية» — أرقى مجلة أكاديمية في العالم!',
                egyptian: 'كفاية تدقيق بقى! متقدرش ترفض منحتي بعد ما بحثي اتنشر في مجلة «العامية السريعة الأسبوعية» — أعظم مجلة علمية على الكوكب!',
              },
            },
          ],
          statements: [
            {
              id: 's3a-1',
              speakerId: 'basil',
              expression: 'confident',
              text: {
                en: 'I found rival literature using bibliographic databases like JSTOR, Google Scholar, and Web of Science, plus my university librarians.',
                fusha: 'عثرتُ على الدراسات المنافسة عبر قواعد البيانات الببليوغرافية مثل JSTOR وGoogle Scholar وWeb of Science، إضافةً إلى أمناء مكتبة الجامعة.',
                egyptian: 'دوّرت على الأبحاث التانية على قواعد البيانات زي JSTOR و Google Scholar و Web of Science، وسألت مكتبة الجامعة.',
              },
              pressDialogue: [
                {
                  speakerId: 'reviewer',
                  text: {
                    en: 'Using JSTOR, Google Scholar, Web of Science, and university librarians are actually the exact right ways to identify relevant journals.',
                    fusha: 'استخدام JSTOR وGoogle Scholar وWeb of Science ومكتبة الجامعة هي بالفعل الطرق الصحيحة للعثور على المجلات المناسبة.',
                    egyptian: 'فعلاً استخدام JSTOR و Google Scholar و Web of Science ومكتبة الجامعة دي الطرق الصح للبحث عن المجلات.',
                  },
                },
              ],
            },
            {
              id: 's3a-2',
              speakerId: 'basil',
              expression: 'confident',
              text: {
                en: 'What makes "Instant Slang Weekly" a top peer-reviewed academic journal is its speed: I paid a fee and they printed my article 20 minutes later with zero expert evaluation!',
                fusha: 'وما يجعل «عامية فورية الأسبوعية» مجلةً أكاديمية محكّمة مرموقة هو سرعتها: دفعتُ رسوماً فنشروا مقالي بعد ٢٠ دقيقة دون أي تقييم من الخبراء!',
                egyptian: 'واللي بيخلي مجلة «العامية السريعة» مجلة علمية محكّمة جامدة هي سرعتها: دفعت فلوس ونشروا البحث بعد 20 دقيقة من غير ما أي خبير يراجعه!',
              },
              pressDialogue: [
                {
                  speakerId: 'reviewer',
                  text: {
                    en: 'Published in 20 minutes with ZERO expert evaluation before publication?! You call THAT a peer-reviewed academic journal?!',
                    fusha: 'نُشر خلال ٢٠ دقيقة دون أي تقييم من الخبراء قبل النشر؟! وتسمّي هذه مجلةً أكاديمية محكَّمة؟!',
                    egyptian: 'اتنشر في 20 دقيقة من غير ما أي خبير يراجعه قبل النشر؟! وبتسمي دي مجلة أكاديمية محكّمة (Peer-reviewed)؟!',
                  },
                },
                {
                  speakerId: 'basil',
                  expression: 'shocked',
                  text: {
                    en: 'S-speed is efficiency! Why wait for "experts" when you have confidence?! Prove that violates academic journal standards!',
                    fusha: 'السرعة دليل كفاءة! لماذا ننتظر «الخبراء» طالما نملك الثقة؟! أثبتْ أن هذا يخالف معايير المجلات الأكاديمية!',
                    egyptian: 'السرعة شطارة! نستنى خبراء ليه مادام الواحد واثق في نفسه؟! اثبت إن ده بيخالف معايير المجلات العلمية!',
                  },
                },
              ],
              contradictedByEvidenceIds: ['ev-academic-journals'],
              shoutText: {
                en: 'CITATION ERROR!',
                fusha: 'خطأ في المصدر!',
                egyptian: 'مجلة مضروبة!',
              },
              refutationLines: [
                {
                  speakerId: 'reviewer',
                  sfx: 'dramatic',
                  shake: true,
                  flash: true,
                  text: {
                    en: 'That is NOT a credible academic journal! Genuine **Academic Journals** are **peer-reviewed** — meaning articles MUST be **evaluated by experts in the field before publication** to ensure quality and reliability, backed by a strong **Editorial Board** and **Publisher Reputation**!',
                    fusha: 'هذه ليست مجلةً أكاديمية موثوقة! **المجلات الأكاديمية** الحقيقية **محكّمة (Peer-reviewed)** — أي يجب أن يقيّم الخبراءُ في التخصص كلَّ مقال **قبل النشر** لضمان الجودة والموثوقية، مع هيئة تحرير قوية وسمعة ناشر مرموقة!',
                    egyptian: 'دي مش مجلة علمية محترمة أبداً! الـ **Academic Journals** الحقيقية لازم تكون **Peer-reviewed** — يعني خبراء في التخصص يراجعوا المقال **قبل النشر** عشان يضمنوا الجودة والموثوقية، ومعاها هيئة تحرير قوية وسمعة ناشر محترمة!',
                  },
                },
                {
                  speakerId: 'basil',
                  expression: 'shocked',
                  shake: true,
                  text: {
                    en: 'NOOO!! My twenty-minute publication! Alright, alright — one last test! If you’re truly ready to be Chief Reviewer, solve the final three board challenges!',
                    fusha: 'لاااا!! مقالي المنشور في عشرين دقيقة! حسناً، اختبار أخير! إن كنتَ جديراً فعلاً بمقعد المحكّم، فحلّ تحديات اللجنة الثلاثة الأخيرة!',
                    egyptian: 'لأاااا!! بحثي اللي اتنشر في 20 دقيقة! طيب يا سيدي — آخر اختبار! لو أنت فعلاً مراجع قد الدنيا، عدّي تحديات اللجنة التلاتة الأخيرة!',
                  },
                },
              ],
            },
            {
              id: 's3a-3',
              speakerId: 'basil',
              expression: 'neutral',
              text: {
                en: 'Real academic journals publish original research articles, review articles, and book reviews in specific academic fields.',
                fusha: 'المجلات الأكاديمية الحقيقية تنشر مقالات بحثية أصلية، ومقالات مراجعة، ومراجعات كتب في مجالات أكاديمية محددة.',
                egyptian: 'المجلات العلمية الحقيقية بتنشر مقالات بحثية أصلية، ومقالات مراجعة (Review Articles)، ومراجعات كتب في تخصصات محددة.',
              },
              pressDialogue: [
                {
                  speakerId: 'reviewer',
                  text: {
                    en: 'That definition is actually textbook-accurate! His flaw is claiming a 20-minute unreviewed venue counts as peer-reviewed.',
                    fusha: 'هذا التعريف دقيق بالفعل! الخطأ يكمن في زعمه أن النشر الفوري بلا تحكيم يُعدّ مراجعةً للأقران.',
                    egyptian: 'التعريف ده فعلاً صح 100%! غلطته في إنه بيقول إن النشر في 20 دقيقة من غير مراجعة خبراء يعتبر Peer-reviewed.',
                  },
                },
              ],
            },
          ],
          wrongEvidenceHint: {
            en: 'Right statement! Present the **Academic Journals & Peer Review** card!',
            fusha: 'العبارة الصحيحة! قدّم بطاقة **المجلات الأكاديمية ومراجعة الأقران**!',
            egyptian: 'الجملة الصح! قدّم كارت **المجلات العلمية وتحكيم الأقران**!',
          },
          wrongStatementHint: {
            en: 'Look at the statement where Dr. Basil brags about how fast his article was printed without expert checks!',
            fusha: 'انظر إلى العبارة التي يتباهى فيها د. باسل بسرعة نشر مقاله دون فحص الخبراء!',
            egyptian: 'بص على الجملة اللي د. باسل بيتفشخر فيها إن مقاله اتنشر في 20 دقيقة من غير مراجعة خبراء!',
          },
        },
        // FINAL SHOWDOWN — 3-Stage Synthesis Climax!
        {
          id: 'act3-showdown',
          type: 'showdown',
          title: {
            en: 'FINAL SHOWDOWN: The Lexicon Verdict',
            fusha: 'المواجهة النهائية: حكم المعجم الكبير',
            egyptian: 'المواجهة الأخيرة: الحكم النهائي',
          },
          subtitle: {
            en: 'Combine everything from Module 1 to rescue the study and earn your Peer-Reviewer Seal!',
            fusha: 'اجمع كل ما تعلمته في الوحدة الأولى لإنقاذ الدراسة ونَيل ختم المحكّم!',
            egyptian: 'اجمع كل اللي ذاكرته في Module 1 عشان تنقذ البحث وتاخد ختم المحكّم!',
          },
          backgroundId: 'review_chamber',
          introLines: [
            {
              speakerId: 'nadia',
              expression: 'confident',
              sfx: 'dramatic',
              text: {
                en: 'The Fellowship Board is ready for your **Final Verdict**! Three rapid-fire decisions will determine whether Mina’s salvaged project earns the Lexicon Grant. Focus!',
                fusha: 'لجنة الزمالة مستعدة لـ **حكمك النهائي**! ثلاثة قرارات حاسمة ستحدد ما إذا كان مشروع مينا المُنقَذ سيحظى بالمنحة. ركّز جيداً!',
                egyptian: 'لجنة المنحة مستنية **حكمك النهائي**! 3 قرارات حاسمة هيحددوا إذا كان بحث مينا بعد التعديل هياخد المنحة ولا لأ. ركّز معايا!',
              },
            },
          ],
          stages: [
            {
              id: 'sd-1',
              speakerId: 'basil',
              expression: 'neutral',
              conceptTag: {
                en: 'Evaluating Journal Quality — Impact Factor',
                fusha: 'تقييم جودة المجلات — معامل التأثير (Impact Factor)',
                egyptian: 'تقييم جودة المجلات — الـ Impact Factor',
              },
              prompt: {
                en: 'Challenge 1/3: When evaluating an academic journal’s quality, what does a **higher Impact Factor** specifically measure?',
                fusha: 'التحدي ١/٣: عند تقييم جودة مجلة أكاديمية، ماذا يقيس **ارتفاع معامل التأثير (Impact Factor)** تحديداً؟',
                egyptian: 'التحدي 1/3: لما تقيّم جودة مجلة علمية، ارتفاع الـ **Impact Factor** بيقيس إيه بالظبط؟',
              },
              mode: 'choice',
              options: [
                {
                  id: 'sd1-a',
                  label: {
                    en: 'The average number of citations received by articles published in the journal (indicating higher influence)',
                    fusha: 'متوسط عدد الاستشهادات التي تتلقاها المقالات المنشورة في المجلة (ما يدل على تأثير أكبر)',
                    egyptian: 'متوسط عدد الاستشهادات (Citations) اللي بتاخدها المقالات المنشورة في المجلة (يعني تأثيرها أعلى)',
                  },
                  isCorrect: true,
                },
                {
                  id: 'sd1-b',
                  label: {
                    en: 'How fast the publisher prints submitted papers in days',
                    fusha: 'مدى سرعة الناشر في طباعة الأبحاث المقدمة بالأيام',
                    egyptian: 'سرعة الناشر في طباعة الأبحاث بعدد الأيام',
                  },
                  isCorrect: false,
                  wrongFeedback: {
                    en: 'Speed has nothing to do with Impact Factor! Remember: Impact Factor tracks **average citations per article**.',
                    fusha: 'لا علاقة للسرعة بمعامل التأثير! تذكّر أن معامل التأثير يقيس **متوسط الاستشهادات لكل مقال**.',
                    egyptian: 'السرعة ملهاش علاقة بالـ Impact Factor! افتكر إنه بيقيس **متوسط الاستشهادات (Citations)** لكل مقال.',
                  },
                },
                {
                  id: 'sd1-c',
                  label: {
                    en: 'The subscription price a university library pays per year',
                    fusha: 'سعر الاشتراك السنوي الذي تدفعه مكتبة الجامعة',
                    egyptian: 'سعر الاشتراك السنوي اللي بتدفعه مكتبة الجامعة',
                  },
                  isCorrect: false,
                  wrongFeedback: {
                    en: 'Not price! Impact Factor measures **the average number of citations received by articles** in that journal.',
                    fusha: 'ليس السعر! معامل التأثير يقيس **متوسط عدد الاستشهادات التي تتلقاها مقالات المجلة**.',
                    egyptian: 'مش السعر! الـ Impact Factor بيقيس **متوسط عدد الاستشهادات** اللي بتاخدها مقالات المجلة.',
                  },
                },
              ],
              shoutText: {
                en: 'VERIFIED!',
                fusha: 'إجابة دقيقة!',
                egyptian: 'في الجون!',
              },
              successLines: [
                {
                  speakerId: 'nadia',
                  expression: 'confident',
                  text: {
                    en: 'Exact! A higher **Impact Factor** reflects a higher average number of citations per article, signaling a more influential journal — alongside Peer Review, Editorial Board, Citation Index, and Publisher Reputation.',
                    fusha: 'بالضبط! يشير ارتفاع **معامل التأثير** إلى ارتفاع متوسط الاستشهادات لكل مقال، ما يدل على مجلة أكثر تأثيراً — إلى جانب مراجعة الأقران وهيئة التحرير ومؤشر الاستشهاد وسمعة الناشر.',
                    egyptian: 'بالظبط! ارتفاع الـ **Impact Factor** معناه إن مقالات المجلة بيستشهدوا بيها كتير، وده دليل تأثيرها القوي — جنب الـ Peer Review وهيئة التحرير ومؤشر الاستشهاد وسمعة الناشر.',
                  },
                },
              ],
            },
            {
              id: 'sd-2',
              speakerId: 'mina',
              expression: 'neutral',
              conceptTag: {
                en: 'Accessing Unsubscribed Journals — Interlibrary Loan',
                fusha: 'الوصول للمجلات غير المشترك بها — الإعارة بين المكتبات',
                egyptian: 'إزاي تجيب مجلة جامعتك مش مشتركة فيها (Interlibrary Loan)',
              },
              prompt: {
                en: 'Challenge 2/3: Mina needs a crucial peer-reviewed sociolinguistics paper, but **our university library does NOT subscribe to that journal** and we have zero budget for Direct Purchase (and it’s not Open Access). Which official route solves this?',
                fusha: 'التحدي ٢/٣: تحتاج مينا إلى ورقة محكّمة مهمة في علم اللغة الاجتماعي، لكن **مكتبة جامعتنا غير مشتركة في تلك المجلة** وليس لدينا ميزانية للشراء المباشر (وليست مفتوحة الوصول). أي مسار رسمي يحلّ هذه المشكلة؟',
                egyptian: 'التحدي 2/3: مينا محتاجة بحث مهم جداً في مجلة **مكتبة الجامعة مش مشتركة فيها**، ومفيش ميزانية نشتريه مباشر، وكمان مش Open Access. إيه الحل الرسمي؟',
              },
              mode: 'choice',
              options: [
                {
                  id: 'sd2-a',
                  label: {
                    en: 'Request it through Interlibrary Loan (ILL)',
                    fusha: 'طلبها عبر خدمة الإعارة بين المكتبات (Interlibrary Loan)',
                    egyptian: 'نطلبها عن طريق خدمة الإعارة بين المكتبات (Interlibrary Loan)',
                  },
                  isCorrect: true,
                },
                {
                  id: 'sd2-b',
                  label: {
                    en: 'Cite the title from a Tertiary bibliography without reading the article',
                    fusha: 'الاستشهاد بالعنوان من ببليوغرافيا ثالثية دون قراءة المقال',
                    egyptian: 'نكتب اسم البحث من فهرس Tertiary من غير ما نقراه',
                  },
                  isCorrect: false,
                  wrongFeedback: {
                    en: 'Never cite unread papers! Check the 4th route on your **Accessing Journal Articles** card!',
                    fusha: 'إياك والاستشهاد ببحوث لم تقرأها! راجع المسار الرابع في بطاقة **طرق الوصول إلى مقالات المجلات**!',
                    egyptian: 'أوعى تستشهد ببحث ماقريتوش! افتكر الطريقة الرابعة في كارت **4 طرق للوصول للمقالات**!',
                  },
                },
                {
                  id: 'sd2-c',
                  label: {
                    en: 'Switch to an unreviewed blog post instead',
                    fusha: 'الاستعاضة عنه بتدوينة غير محكّمة',
                    egyptian: 'نبدله ببوست على مدونة مش محكّمة وخلاص',
                  },
                  isCorrect: false,
                  wrongFeedback: {
                    en: 'Don’t sacrifice peer-reviewed quality! Libraries have a specific sharing network for unsubscribed journals...',
                    fusha: 'لا تضحِّ بجودة التحكيم العلمي! لدى المكتبات خدمة مخصصة لطلب المجلات غير المشترك بها...',
                    egyptian: 'لأ طبعاً، ماينفعش نسيب البحث المحكّم! المكتبات فيها خدمة مخصوصة لما تكون مش مشتركة في مجلة...',
                  },
                },
              ],
              shoutText: {
                en: 'INTERLIBRARY LOAN!',
                fusha: 'الإعارة بين المكتبات!',
                egyptian: 'Interlibrary Loan!',
              },
              successLines: [
                {
                  speakerId: 'mina',
                  expression: 'neutral',
                  text: {
                    en: 'Yes!! **Interlibrary Loan** lets us request articles from journals our own university library doesn’t subscribe to — and we can also check **Open Access Journals** for free peer-reviewed papers!',
                    fusha: 'نعم!! تتيح لنا **الإعارة بين المكتبات (Interlibrary Loan)** طلب المقالات من المجلات التي لا تشترك فيها مكتبتنا، كما يمكننا البحث في **مجلات الوصول المفتوح (Open Access)** المجانية!',
                    egyptian: 'أيوة بالظبط!! الـ **Interlibrary Loan** بيخلينا نطلب المقالات من المجلات اللي جامعتنا مش مشتركة فيها — وكمان نقدر ندوّر في مجلات الـ **Open Access** المجانية!',
                  },
                },
              ],
            },
            {
              id: 'sd-3',
              speakerId: 'nadia',
              expression: 'confident',
              conceptTag: {
                en: 'Master Synthesis — Presenting the Guiding Pillar',
                fusha: 'التركيب الختامي — الركيزة الموجِّهة للبحث',
                egyptian: 'الضربة القاضية — أساس رصانة البحث',
              },
              prompt: {
                en: 'Final Challenge 3/3 (Present Evidence!): Before approving the revised study, Dr. Basil demands: *"Which Folio card defines the **Theoretical Framework**, **Reliability & Validity**, and **Interdisciplinary Approach** that unify the entire research design?"* Open your Folio and present it!',
                fusha: 'التحدي الأخير ٣/٣ (قدّم الدليل!): قبل اعتماد الدراسة المعدّلة، يسأل د. باسل: «أي بطاقة في ملفك تحدّد **الإطار النظري** و**الموثوقية والصدق** و**المنهج متعدد التخصصات** التي توحّد تصميم البحث؟» افتح ملفك وقدّمها!',
                egyptian: 'آخر تحدي 3/3 (قدّم الدليل!): قبل ما نعتمد البحث المعدّل، د. باسل بيسأل: «أنهي كارت في الدوسيه بتاعك بيشرح الـ **Theoretical Framework** و**Reliability & Validity** و**Interdisciplinary Approach**؟» افتح الدوسيه وقدّمه!',
              },
              mode: 'evidence',
              correctEvidenceIds: ['ev-key-pillars'],
              wrongEvidenceFeedback: {
                en: 'Not that card! Look for the card covering **Theoretical Framework, Reliability & Validity, and Interdisciplinary Approach**.',
                fusha: 'ليست هذه البطاقة! ابحث عن البطاقة التي تغطي **الإطار النظري والموثوقية والصدق والمنهج متعدد التخصصات**.',
                egyptian: 'مش الكارت ده! دوّر على الكارت اللي فيه **الإطار النظري** و**Reliability & Validity** و**Interdisciplinary Approach**.',
              },
              shoutText: {
                en: 'CASE CLOSED!',
                fusha: 'حُسمت القضية!',
                egyptian: 'القضية خلصت!',
              },
              successLines: [
                {
                  speakerId: 'basil',
                  expression: 'shocked',
                  shake: true,
                  text: {
                    en: 'Impossible... you mastered the entire **Research Process**, **Ethics**, and **Academic Journals** without breaking a sweat! I concede — let Mina lead the revised Fellowship study under your peer-review standards!',
                    fusha: 'مستحيل... لقد أتقنتَ **عملية البحث** و**الأخلاقيات** و**المجلات الأكاديمية** بكل براعة! أُقرّ بالهزيمة — فلتَقُد مينا الدراسة المعدّلة تحت معاييرك التحكيمية!',
                    egyptian: 'مش معقول... أنت قفّلت **خطوات البحث** و**الأخلاقيات** و**المجلات العلمية** كلها من غير غلطة! أنا بأعلن استسلامي — خلي مينا تكمل البحث المعدّل بمعاييرك!',
                  },
                },
              ],
            },
          ],
          victoryLines: [
            {
              speakerId: 'nadia',
              expression: 'confident',
              sfx: 'chime',
              text: {
                en: 'Magnificent work, Peer Reviewer! The Grand Lexicon Archive stands proud — and your **Master Study Cheat Sheet** for *Sources of Linguistic Research* is now ready for exam review.',
                fusha: 'عملٌ رائع أيها المحكّم! يفخر بك أرشيف المعجم الكبير — وقد أصبحت **ورقة المراجعة الشاملة** لمادة *مصادر البحث اللغوي* جاهزةً للاستعداد للامتحان.',
                egyptian: 'شغل عالي أوي يا بطل! أرشيف المعجم الكبير فخور بيك — ودلوقتي **ملخص الامتحان الشامل** لمادة *مصادر البحث اللغوي* جاهز تراجعه وتشاركه مع صحابك!',
              },
            },
          ],
        },
      ],
    },
  ],
  debriefSummary: {
    heading: {
      en: 'Lexicon Peer-Review Certification',
      fusha: 'شهادة إتمام تحكيم المعجم الكبير',
      egyptian: 'شهادة إتمام مراجعة الأرشيف',
    },
    closingQuote: {
      en: 'Great linguistics isn’t about sounding impressive — it’s about sharp questions, honest ethics, and peer-reviewed truth.',
      fusha: 'لا يكمن تميّز البحث اللغوي في العبارات الرنانة، بل في دقة الأسئلة ونزاهة الأخلاقيات وحقيقة التحكيم العلمي.',
      egyptian: 'البحث اللغوي الصح مش بالشكل والكلام الكبير — ده بسؤال ذكي، وأخلاقيات محترمة، ومصادر علمية موثوقة.',
    },
    speakerId: 'nadia',
  },
}
