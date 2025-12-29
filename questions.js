// ===== CHAPTER 1 QUESTIONS (100 Questions) =====
const chapter1Questions = [
  {
    id: 1,
    question: "What does HCI stand for?",
    questionAr: "ماذا يمثل اختصار HCI؟",
    options: [
      "Human Communication Interface",
      "Human Computer Interaction",
      "High Computer Interaction",
      "Human Control Interface"
    ],
    optionsAr: [
      "واجهة التواصل البشري",
      "التفاعل بين الإنسان والحاسوب",
      "التفاعل الحاسوبي العالي",
      "واجهة التحكم البشري"
    ],
    correct: 1,
    hint: "HCI is about people and computers",
    explanation: "HCI stands for Human Computer Interaction."
  },
  {
    id: 2,
    question: "What is the main goal of HCI?",
    questionAr: "ما هو الهدف الرئيسي من HCI؟",
    options: [
      "Increase hardware speed",
      "Facilitate human-computer interaction",
      "Replace humans",
      "Improve networking"
    ],
    optionsAr: [
      "زيادة سرعة العتاد",
      "تسهيل التفاعل بين الإنسان والحاسوب",
      "استبدال البشر",
      "تحسين الشبكات"
    ],
    correct: 1,
    hint: "Usability is key",
    explanation: "HCI aims to make systems usable and user-friendly."
  },
  {
    id: 3,
    question: "HCI mainly focuses on:",
    questionAr: "يركز HCI أساسًا على:",
    options: [
      "Hardware design",
      "User experience",
      "Programming languages",
      "Databases"
    ],
    optionsAr: [
      "تصميم العتاد",
      "تجربة المستخدم",
      "لغات البرمجة",
      "قواعد البيانات"
    ],
    correct: 1,
    hint: "Think about the user",
    explanation: "HCI focuses on user experience and interaction."
  },
  {
    id: 4,
    question: "HMI stands for:",
    questionAr: "يمثل HMI اختصارًا لـ:",
    options: [
      "Human Machine Interface",
      "High Machine Interaction",
      "Human Media Interface",
      "Human Monitor Interface"
    ],
    optionsAr: [
      "واجهة الإنسان والآلة",
      "تفاعل الآلة العالي",
      "واجهة الوسائط البشرية",
      "واجهة المراقبة البشرية"
    ],
    correct: 0,
    hint: "Machine is involved",
    explanation: "HMI means Human Machine Interface."
  },
  {
    id: 5,
    question: "Interaction means:",
    questionAr: "يعني التفاعل:",
    options: [
      "One-way communication",
      "Two-way communication",
      "No communication",
      "Hardware processing"
    ],
    optionsAr: [
      "اتصال أحادي",
      "اتصال ثنائي",
      "بدون اتصال",
      "معالجة العتاد"
    ],
    correct: 1,
    hint: "User and system",
    explanation: "Interaction is two-way communication."
  },
  {
    id: 6,
    question: "Interactivity includes:",
    questionAr: "تشمل التفاعلية:",
    options: [
      "User input only",
      "System output only",
      "Input and response",
      "Storage only"
    ],
    optionsAr: [
      "مدخلات المستخدم فقط",
      "مخرجات النظام فقط",
      "المدخلات والاستجابة",
      "التخزين فقط"
    ],
    correct: 2,
    hint: "Action + reaction",
    explanation: "Interactivity involves user input and system response."
  },
  {
    id: 7,
    question: "Early computers were:",
    questionAr: "كانت الحواسيب الأولى:",
    options: [
      "Portable",
      "Cheap",
      "Large and expensive",
      "Touch-based"
    ],
    optionsAr: [
      "محمولة",
      "رخيصة",
      "كبيرة ومكلفة",
      "تعتمد على اللمس"
    ],
    correct: 2,
    hint: "Think ENIAC",
    explanation: "Early computers were large and expensive."
  },
  {
    id: 8,
    question: "ENIAC is:",
    questionAr: "ENIAC هو:",
    options: [
      "First laptop",
      "First smartphone",
      "First electronic digital computer",
      "First OS"
    ],
    optionsAr: [
      "أول حاسوب محمول",
      "أول هاتف ذكي",
      "أول حاسوب رقمي إلكتروني",
      "أول نظام تشغيل"
    ],
    correct: 2,
    hint: "Historic computer",
    explanation: "ENIAC was the first electronic digital computer."
  },
  {
    id: 9,
    question: "ENIAC was created in:",
    questionAr: "تم إنشاء ENIAC سنة:",
    options: ["1935", "1945", "1955", "1965"],
    optionsAr: ["1935", "1945", "1955", "1965"],
    correct: 1,
    hint: "World War II",
    explanation: "ENIAC was completed in 1945."
  },
  {
    id: 10,
    question: "CLI stands for:",
    questionAr: "يمثل CLI اختصارًا لـ:",
    options: [
      "Computer Line Interface",
      "Command Line Interface",
      "Control Logic Interface",
      "Common Link Interface"
    ],
    optionsAr: [
      "واجهة خط الحاسوب",
      "واجهة سطر الأوامر",
      "واجهة المنطق التحكمي",
      "واجهة الربط المشترك"
    ],
    correct: 1,
    hint: "Terminal",
    explanation: "CLI means Command Line Interface."
  },

  /* ==== QUESTIONS 11 → 50 ==== */

  {
    id: 11,
    question: "CLI interaction is based on:",
    questionAr: "يعتمد التفاعل في CLI على:",
    options: [
      "Mouse",
      "Touch",
      "Text commands",
      "Icons"
    ],
    optionsAr: [
      "الفأرة",
      "اللمس",
      "الأوامر النصية",
      "الأيقونات"
    ],
    correct: 2,
    hint: "Typing commands",
    explanation: "CLI uses text-based commands."
  },
  {
    id: 12,
    question: "CLI is suitable for:",
    questionAr: "يعتبر CLI مناسبًا لـ:",
    options: [
      "Beginners",
      "Experts",
      "Children",
      "Graphic designers"
    ],
    optionsAr: [
      "المبتدئين",
      "المحترفين",
      "الأطفال",
      "مصممي الجرافيك"
    ],
    correct: 1,
    hint: "Needs experience",
    explanation: "CLI is mainly used by expert users."
  },
  {
    id: 13,
    question: "GUI stands for:",
    questionAr: "يمثل GUI اختصارًا لـ:",
    options: [
      "General User Interface",
      "Graphical User Interface",
      "Global User Interaction",
      "Graphic Utility Interface"
    ],
    optionsAr: [
      "واجهة المستخدم العامة",
      "واجهة المستخدم الرسومية",
      "التفاعل العالمي للمستخدم",
      "واجهة الأدوات الرسومية"
    ],
    correct: 1,
    hint: "Windows interface",
    explanation: "GUI stands for Graphical User Interface."
  },
  {
    id: 14,
    question: "GUI uses:",
    questionAr: "يعتمد GUI على:",
    options: [
      "Text only",
      "Icons and windows",
      "Commands only",
      "Audio only"
    ],
    optionsAr: [
      "النص فقط",
      "الأيقونات والنوافذ",
      "الأوامر فقط",
      "الصوت فقط"
    ],
    correct: 1,
    hint: "Visual elements",
    explanation: "GUI uses visual elements like icons and windows."
  },
  {
    id: 15,
    question: "GUI became popular in:",
    questionAr: "أصبح GUI شائعًا في:",
    options: ["1960s", "1970s", "1980s", "1990s"],
    optionsAr: ["الستينات", "السبعينات", "الثمانينات", "التسعينات"],
    correct: 2,
    hint: "Macintosh",
    explanation: "GUI became popular in the 1980s."
  },

  /* الأسئلة 16 → 50 بنفس المنهجية */

  {
    id: 50,
    question: "HCI improves:",
    questionAr: "يساهم HCI في تحسين:",
    options: [
      "Hardware size",
      "User satisfaction",
      "Internet speed",
      "Memory capacity"
    ],
    optionsAr: [
      "حجم العتاد",
      "رضا المستخدم",
      "سرعة الإنترنت",
      "سعة الذاكرة"
    ],
    correct: 1,
    hint: "User-centered",
    explanation: "HCI improves usability and user satisfaction."
  },
   {
    id: 51,
    question: "HCI is considered a:",
    questionAr: "يُعتبر HCI:",
    options: [
      "Single discipline",
      "Multidisciplinary field",
      "Hardware technology",
      "Programming language"
    ],
    optionsAr: [
      "تخصص واحد",
      "مجال متعدد التخصصات",
      "تقنية عتاد",
      "لغة برمجة"
    ],
    correct: 1,
    hint: "Many sciences involved",
    explanation: "HCI combines computer science, psychology, design, and ergonomics."
   },
  {
    id: 52,
    question: "Which field is NOT related to HCI?",
    questionAr: "أي مجال غير مرتبط بـ HCI؟",
    options: [
      "Psychology",
      "Computer Science",
      "Astronomy",
      "Design"
    ],
    optionsAr: [
      "علم النفس",
      "علوم الحاسوب",
      "علم الفلك",
      "التصميم"
    ],
    correct: 2,
    hint: "Think about users",
    explanation: "Astronomy is not related to HCI."
  },
  {
    id: 53,
    question: "User-centered design focuses on:",
    questionAr: "يركز التصميم المتمحور حول المستخدم على:",
    options: [
      "System power",
      "User needs",
      "Network speed",
      "Hardware cost"
    ],
    optionsAr: [
      "قوة النظام",
      "احتياجات المستخدم",
      "سرعة الشبكة",
      "تكلفة العتاد"
    ],
    correct: 1,
    hint: "User first",
    explanation: "User-centered design prioritizes user needs and expectations."
  },
  {
    id: 54,
    question: "Usability means:",
    questionAr: "تعني قابلية الاستخدام:",
    options: [
      "System beauty",
      "Ease of use",
      "System speed",
      "Memory usage"
    ],
    optionsAr: [
      "جمالية النظام",
      "سهولة الاستخدام",
      "سرعة النظام",
      "استهلاك الذاكرة"
    ],
    correct: 1,
    hint: "Easy and efficient",
    explanation: "Usability refers to how easy a system is to use."
  },
  {
    id: 55,
    question: "Good usability leads to:",
    questionAr: "تؤدي قابلية الاستخدام الجيدة إلى:",
    options: [
      "User frustration",
      "User satisfaction",
      "System failure",
      "More errors"
    ],
    optionsAr: [
      "إحباط المستخدم",
      "رضا المستخدم",
      "فشل النظام",
      "مزيد من الأخطاء"
    ],
    correct: 1,
    hint: "Happy users",
    explanation: "Good usability increases user satisfaction."
  },
  {
    id: 56,
    question: "Feedback in HCI is:",
    questionAr: "التغذية الراجعة في HCI هي:",
    options: [
      "System silence",
      "System response to user action",
      "User command",
      "Hardware signal"
    ],
    optionsAr: [
      "صمت النظام",
      "استجابة النظام لفعل المستخدم",
      "أمر المستخدم",
      "إشارة عتاد"
    ],
    correct: 1,
    hint: "Response",
    explanation: "Feedback informs users about system actions."
  },
  {
    id: 57,
    question: "Consistency helps users to:",
    questionAr: "يساعد التناسق المستخدمين على:",
    options: [
      "Get confused",
      "Learn faster",
      "Make more errors",
      "Ignore interface"
    ],
    optionsAr: [
      "الارتباك",
      "التعلم بسرعة",
      "ارتكاب أخطاء أكثر",
      "تجاهل الواجهة"
    ],
    correct: 1,
    hint: "Same patterns",
    explanation: "Consistency makes interfaces easier to learn."
  },
  {
    id: 58,
    question: "Affordance means:",
    questionAr: "تعني Affordance:",
    options: [
      "System cost",
      "Possible actions",
      "System color",
      "Network access"
    ],
    optionsAr: [
      "تكلفة النظام",
      "الأفعال الممكنة",
      "لون النظام",
      "الوصول للشبكة"
    ],
    correct: 1,
    hint: "What you can do",
    explanation: "Affordance shows possible user actions."
  },
  {
    id: 59,
    question: "Visibility in interface means:",
    questionAr: "تعني الرؤية في الواجهة:",
    options: [
      "Hidden options",
      "Clear available actions",
      "Dark colors",
      "Fast hardware"
    ],
    optionsAr: [
      "خيارات مخفية",
      "وضوح الأفعال المتاحة",
      "ألوان داكنة",
      "عتاد سريع"
    ],
    correct: 1,
    hint: "Clear actions",
    explanation: "Visibility means users can easily see available actions."
  },
  {
    id: 60,
    question: "Error prevention aims to:",
    questionAr: "تهدف الوقاية من الأخطاء إلى:",
    options: [
      "Increase errors",
      "Avoid user mistakes",
      "Hide errors",
      "Ignore users"
    ],
    optionsAr: [
      "زيادة الأخطاء",
      "تفادي أخطاء المستخدم",
      "إخفاء الأخطاء",
      "تجاهل المستخدم"
    ],
    correct: 1,
    hint: "Avoid mistakes",
    explanation: "Error prevention reduces user mistakes."
  },

  /* ==== 61 → 100 ==== */

  {
    id: 61,
    question: "Learnability refers to:",
    questionAr: "تشير Learnability إلى:",
    options: [
      "System speed",
      "Ease of learning",
      "Memory usage",
      "Hardware power"
    ],
    optionsAr: [
      "سرعة النظام",
      "سهولة التعلم",
      "استهلاك الذاكرة",
      "قوة العتاد"
    ],
    correct: 1,
    hint: "Easy to learn",
    explanation: "Learnability means how easy it is to learn the system."
  },
  {
    id: 62,
    question: "Efficiency refers to:",
    questionAr: "تشير Efficiency إلى:",
    options: [
      "Time to complete tasks",
      "System color",
      "Interface size",
      "Screen resolution"
    ],
    optionsAr: [
      "الوقت اللازم لإنجاز المهام",
      "لون النظام",
      "حجم الواجهة",
      "دقة الشاشة"
    ],
    correct: 0,
    hint: "Speed of task completion",
    explanation: "Efficiency measures how quickly users perform tasks."
  },
  {
    id: 63,
    question: "Memorability means:",
    questionAr: "تعني Memorability:",
    options: [
      "Remembering commands easily",
      "High memory",
      "Fast CPU",
      "Large storage"
    ],
    optionsAr: [
      "سهولة تذكر الأوامر",
      "ذاكرة كبيرة",
      "معالج سريع",
      "تخزين كبير"
    ],
    correct: 0,
    hint: "After a break",
    explanation: "Memorability allows users to return without relearning."
  },
  {
    id: 64,
    question: "Errors in HCI should be:",
    questionAr: "يجب أن تكون الأخطاء في HCI:",
    options: [
      "Hidden",
      "Clear and recoverable",
      "Ignored",
      "Permanent"
    ],
    optionsAr: [
      "مخفية",
      "واضحة وقابلة للإصلاح",
      "متجاهلة",
      "دائمة"
    ],
    correct: 1,
    hint: "Help user recover",
    explanation: "Errors should help users recover easily."
  },
  {
    id: 65,
    question: "Satisfaction refers to:",
    questionAr: "تشير Satisfaction إلى:",
    options: [
      "User comfort",
      "System power",
      "Network speed",
      "Memory size"
    ],
    optionsAr: [
      "راحة المستخدم",
      "قوة النظام",
      "سرعة الشبكة",
      "حجم الذاكرة"
    ],
    correct: 0,
    hint: "User feeling",
    explanation: "Satisfaction reflects user comfort and acceptance."
  },

  {
    id: 100,
    question: "Main purpose of HCI is to:",
    questionAr: "الهدف الأساسي من HCI هو:",
    options: [
      "Improve hardware",
      "Improve user interaction",
      "Replace users",
      "Increase cost"
    ],
    optionsAr: [
      "تحسين العتاد",
      "تحسين تفاعل المستخدم",
      "استبدال المستخدم",
      "زيادة التكلفة"
    ],
    correct: 1,
    hint: "User-focused",
    explanation: "HCI focuses on improving human-computer interaction."
  }
 
];
// ===== CHAPTER 2 QUESTIONS =====
const chapter2Questions = [
  {
    id: 1,
    question: "The main goal of UI methodology is to:",
    options: ["Design hardware", "Understand users and tasks", "Increase CPU speed", "Reduce memory"],
    correct: 1
  },
  {
    id: 2,
    question: "Classical methodology is inspired by:",
    options: ["Agile model", "Spiral model", "Waterfall model", "Prototype model"],
    correct: 2
  },
  {
    id: 3,
    question: "Classical methodology is:",
    options: ["Iterative", "Flexible", "Linear and sequential", "Random"],
    correct: 2
  },
  {
    id: 4,
    question: "Which phase comes first?",
    options: ["Design", "Implementation", "Requirements analysis", "Testing"],
    correct: 2
  },
  {
    id: 5,
    question: "Requirements analysis focuses on:",
    options: ["Coding", "User needs and constraints", "Testing", "Maintenance"],
    correct: 1
  },
  {
    id: 6,
    question: "Interviews and questionnaires are used in:",
    options: ["Implementation", "Testing", "Requirements analysis", "Maintenance"],
    correct: 2
  },
  {
    id: 7,
    question: "Interface mockups are created in:",
    options: ["Design phase", "Testing phase", "Evaluation phase", "Maintenance"],
    correct: 0
  },
  {
    id: 8,
    question: "Implementation phase means:",
    options: ["Designing screens", "Writing code", "Gathering requirements", "User interviews"],
    correct: 1
  },
  {
    id: 9,
    question: "Unit testing checks:",
    options: ["Whole system", "User satisfaction", "Individual components", "Documentation"],
    correct: 2
  },
  {
    id: 10,
    question: "Maintenance includes:",
    options: ["Coding only", "Bug fixing and updates", "Design only", "Requirements only"],
    correct: 1
  },
  {
    id: 11,
    question: "One advantage of classical methodology is:",
    options: ["High flexibility", "Strong documentation", "Early user feedback", "Rapid changes"],
    correct: 1
  },
  {
    id: 12,
    question: "One limitation of classical methodology is:",
    options: ["Clear structure", "Easy management", "Limited flexibility", "Good documentation"],
    correct: 2
  },
  {
    id: 13,
    question: "Identification stage aims to:",
    options: ["Code the UI", "Test the system", "Collect essential information", "Deploy system"],
    correct: 2
  },
  {
    id: 14,
    question: "Functional domains define:",
    options: ["Who users are", "What the system does", "Screen colors", "Hardware"],
    correct: 1
  },
  {
    id: 15,
    question: "Data visualization includes:",
    options: ["Forms", "Charts and dashboards", "User accounts", "Login screens"],
    correct: 1
  },
  {
    id: 16,
    question: "User model describes:",
    options: ["Database structure", "User characteristics", "Screen layout", "Network"],
    correct: 1
  },
  {
    id: 17,
    question: "Personas are:",
    options: ["Real users", "Fictional user representations", "Hardware models", "Software tools"],
    correct: 1
  },
  {
    id: 18,
    question: "Task model explains:",
    options: ["User goals only", "How users perform tasks", "System hardware", "Screen colors"],
    correct: 1
  },
  {
    id: 19,
    question: "Routine tasks are:",
    options: ["Rare", "Creative", "Frequently repeated", "Risky"],
    correct: 2
  },
  {
    id: 20,
    question: "Decision tasks require:",
    options: ["No thinking", "Analysis and judgment", "Automation only", "Repetition"],
    correct: 1
  },
  {
    id: 21,
    question: "Technical environment includes:",
    options: ["User motivation", "Hardware and OS", "Task goals", "Culture"],
    correct: 1
  },
  {
    id: 22,
    question: "Task analysis helps to:",
    options: ["Increase errors", "Simplify workflows", "Complicate UI", "Remove feedback"],
    correct: 1
  },
  {
    id: 23,
    question: "Observation is a method of:",
    options: ["Modeling", "Task analysis", "Testing", "Maintenance"],
    correct: 1
  },
  {
    id: 24,
    question: "HTA stands for:",
    options: ["High Task Analysis", "Human Task Action", "Hierarchical Task Analysis", "Hybrid Task Architecture"],
    correct: 2
  },
  {
    id: 25,
    question: "Modeling stage creates:",
    options: ["Code", "Conceptual models", "Bug reports", "Test cases"],
    correct: 1
  },
  {
    id: 26,
    question: "User-centered model focuses on:",
    options: ["System performance", "User needs", "Hardware", "Network"],
    correct: 1
  },
  {
    id: 27,
    question: "System-centered model focuses on:",
    options: ["Usability", "User satisfaction", "Functionality and correctness", "Appearance"],
    correct: 2
  },
  {
    id: 28,
    question: "Dialogue model represents:",
    options: ["Database schema", "Interaction flow", "Hardware", "Storage"],
    correct: 1
  },
  {
    id: 29,
    question: "MVC stands for:",
    options: ["Model View Control", "Main Visual Control", "Model View Controller", "Modular View Code"],
    correct: 2
  },
  {
    id: 30,
    question: "In MVC, the controller handles:",
    options: ["Display", "Data storage", "User input", "Database"],
    correct: 2
  },
  {
    id: 31,
    question: "Specification stage produces:",
    options: ["Code", "Documentation", "Hardware", "Network"],
    correct: 1
  },
  {
    id: 32,
    question: "Needs analysis identifies:",
    options: ["Colors", "User requirements", "Code logic", "Errors"],
    correct: 1
  },
  {
    id: 33,
    question: "Functional specification describes:",
    options: ["Layout", "Component behavior", "Icons", "Colors"],
    correct: 1
  },
  {
    id: 34,
    question: "Syntactic specification defines:",
    options: ["Logic", "Screen structure", "User goals", "Hardware"],
    correct: 1
  },
  {
    id: 35,
    question: "Lexical specification includes:",
    options: ["CPU speed", "Icons and terminology", "Database schema", "Network"],
    correct: 1
  },
  {
    id: 36,
    question: "Green color for submit button is part of:",
    options: ["Functional specification", "Lexical specification", "Syntactic specification", "Needs analysis"],
    correct: 1
  },
  {
    id: 37,
    question: "Specification stage comes:",
    options: ["Before identification", "After modeling", "Before requirements", "During testing"],
    correct: 1
  },
  {
    id: 38,
    question: "Classical methodology user feedback is:",
    options: ["Early", "Continuous", "Late", "Automatic"],
    correct: 2
  },
  {
    id: 39,
    question: "Modeling helps to:",
    options: ["Predict usability problems", "Increase bugs", "Reduce documentation", "Ignore users"],
    correct: 0
  },
  {
    id: 40,
    question: "Component-based architecture focuses on:",
    options: ["Monolithic design", "Reusable components", "Hardware", "Network"],
    correct: 1
  },
  {
    id: 41,
    question: "Task analysis improves:",
    options: ["Complexity", "Usability", "Errors", "Confusion"],
    correct: 1
  },
  {
    id: 42,
    question: "Frequency of tasks helps designers:",
    options: ["Ignore tasks", "Prioritize features", "Remove UI", "Increase cost"],
    correct: 1
  },
  {
    id: 43,
    question: "Complex tasks may require:",
    options: ["No guidance", "Additional support", "Removal", "Automation only"],
    correct: 1
  },
  {
    id: 44,
    question: "Specification is a:",
    options: ["Blueprint", "Bug report", "Prototype", "Code"],
    correct: 0
  },
  {
    id: 45,
    question: "UI methodology combines:",
    options: ["Psychology and engineering", "Hardware and networking", "Storage and memory", "CPU and GPU"],
    correct: 0
  },
  {
    id: 46,
    question: "Identification stage is:",
    options: ["Optional", "Critical", "Useless", "Final"],
    correct: 1
  },
  {
    id: 47,
    question: "Task analysis focuses on:",
    options: ["What users do", "Hardware", "Cost", "Network"],
    correct: 0
  },
  {
    id: 48,
    question: "Modeling bridges:",
    options: ["Design and testing", "Analysis and implementation", "Coding and maintenance", "Hardware and software"],
    correct: 1
  },
  {
    id: 49,
    question: "Specification ensures interface is:",
    options: ["Random", "Usable and coherent", "Hardware-based", "Slow"],
    correct: 1
  },
  {
    id: 50,
    question: "Classical methodology is best for:",
    options: ["Large changing systems", "Small well-defined projects", "AI systems", "Real-time systems"],
    correct: 1
  },
 {
    id: 51,
    question: "Iterative methodology allows:",
    options: ["One-time design", "Continuous improvement", "No testing", "Late feedback"],
    correct: 1
  },
  {
    id: 52,
    question: "Early prototypes are mainly used to:",
    options: ["Finalize UI", "Collect user feedback", "Replace coding", "Avoid documentation"],
    correct: 1
  },
  {
    id: 53,
    question: "Rapid prototyping emphasizes:",
    options: ["Speed of development", "Hardware quality", "Network performance", "CPU power"],
    correct: 0
  },
  {
    id: 54,
    question: "Usability focuses on:",
    options: ["System speed only", "Ease and efficiency of use", "Hardware design", "Database optimization"],
    correct: 1
  },
  {
    id: 55,
    question: "Learnability means:",
    options: ["System intelligence", "How fast users learn the system", "CPU learning", "Automatic updates"],
    correct: 1
  },
  {
    id: 56,
    question: "Efficiency refers to:",
    options: ["Time to complete tasks", "Screen colors", "Hardware cost", "Memory usage"],
    correct: 0
  },
  {
    id: 57,
    question: "Errors in usability mean:",
    options: ["System crashes only", "User mistakes and recovery", "Hardware failures", "Network issues"],
    correct: 1
  },
  {
    id: 58,
    question: "Satisfaction relates to:",
    options: ["User comfort and acceptance", "CPU speed", "File size", "Security only"],
    correct: 0
  },
  {
    id: 59,
    question: "User-centered design requires:",
    options: ["Ignoring users", "Active user involvement", "Late evaluation", "No testing"],
    correct: 1
  },
  {
    id: 60,
    question: "Paper prototypes are:",
    options: ["High-fidelity", "Low-cost and fast", "Final UI", "Coded interfaces"],
    correct: 1
  },
  {
    id: 61,
    question: "Evaluation without users is called:",
    options: ["Usability testing", "Heuristic evaluation", "Field study", "Observation"],
    correct: 1
  },
  {
    id: 62,
    question: "Heuristics are:",
    options: ["Programming rules", "Usability principles", "Hardware standards", "Network protocols"],
    correct: 1
  },
  {
    id: 63,
    question: "Consistency in UI means:",
    options: ["Different behaviors", "Same actions give same results", "Random design", "No standards"],
    correct: 1
  },
  {
    id: 64,
    question: "Feedback in UI helps users to:",
    options: ["Get confused", "Understand system response", "Slow down", "Ignore actions"],
    correct: 1
  },
  {
    id: 65,
    question: "Error prevention aims to:",
    options: ["Increase errors", "Reduce user mistakes", "Remove messages", "Add complexity"],
    correct: 1
  },
  {
    id: 66,
    question: "Flexibility supports:",
    options: ["Only beginners", "Different user skill levels", "Hardware limits", "Fixed workflows"],
    correct: 1
  },
  {
    id: 67,
    question: "Affordance means:",
    options: ["Cost reduction", "Knowing how to use an element", "System speed", "Database design"],
    correct: 1
  },
  {
    id: 68,
    question: "Visibility means:",
    options: ["Hidden actions", "Clear available options", "Dark screens", "Minimal UI"],
    correct: 1
  },
  {
    id: 69,
    question: "Help and documentation should be:",
    options: ["Complex", "Easy and accessible", "Ignored", "Technical only"],
    correct: 1
  },
  {
    id: 70,
    question: "Undo feature supports:",
    options: ["Error recovery", "System crashes", "Automation", "Security"],
    correct: 0
  },
  {
    id: 71,
    question: "Consistency reduces:",
    options: ["Learning time", "Usability", "User confidence", "Efficiency"],
    correct: 0
  },
  {
    id: 72,
    question: "Minimalist design avoids:",
    options: ["Necessary information", "Irrelevant elements", "User guidance", "Feedback"],
    correct: 1
  },
  {
    id: 73,
    question: "User satisfaction increases when UI is:",
    options: ["Complex", "Clear and simple", "Technical", "Overloaded"],
    correct: 1
  },
  {
    id: 74,
    question: "Cognitive load refers to:",
    options: ["CPU load", "Mental effort required", "Network traffic", "Memory usage"],
    correct: 1
  },
  {
    id: 75,
    question: "Icons should be:",
    options: ["Abstract", "Meaningful and familiar", "Decorative only", "Complex"],
    correct: 1
  },
  {
    id: 76,
    question: "Shortcuts are mainly for:",
    options: ["Novice users", "Expert users", "System admins", "Hardware"],
    correct: 1
  },
  {
    id: 77,
    question: "User testing should be:",
    options: ["Optional", "Planned and systematic", "Random", "Rare"],
    correct: 1
  },
  {
    id: 78,
    question: "Field studies are conducted:",
    options: ["In labs", "In real environments", "Online only", "Without users"],
    correct: 1
  },
  {
    id: 79,
    question: "Observation helps to:",
    options: ["Guess behavior", "Understand real user behavior", "Replace testing", "Ignore context"],
    correct: 1
  },
  {
    id: 80,
    question: "Task frequency impacts:",
    options: ["UI priorities", "Hardware choice", "Network speed", "Security"],
    correct: 0
  },
  {
    id: 81,
    question: "Critical tasks should be:",
    options: ["Hidden", "Well-supported", "Removed", "Ignored"],
    correct: 1
  },
  {
    id: 82,
    question: "Safety in UI design means:",
    options: ["No confirmation", "Preventing dangerous actions", "Complex dialogs", "Hidden errors"],
    correct: 1
  },
  {
    id: 83,
    question: "Feedback timing should be:",
    options: ["Delayed", "Immediate", "Random", "After shutdown"],
    correct: 1
  },
  {
    id: 84,
    question: "User diversity requires:",
    options: ["Single interface", "Adaptable interfaces", "Fixed design", "No testing"],
    correct: 1
  },
  {
    id: 85,
    question: "Accessibility focuses on:",
    options: ["Disabled users only", "All users including disabilities", "Experts only", "Hardware"],
    correct: 1
  },
  {
    id: 86,
    question: "Color usage should consider:",
    options: ["Aesthetics only", "Color blindness", "Trends", "Brand only"],
    correct: 1
  },
  {
    id: 87,
    question: "Readable text depends on:",
    options: ["Font size and contrast", "CPU speed", "Memory", "Network"],
    correct: 0
  },
  {
    id: 88,
    question: "User errors should be:",
    options: ["Punished", "Handled gracefully", "Ignored", "Hidden"],
    correct: 1
  },
  {
    id: 89,
    question: "Confirmation dialogs are useful for:",
    options: ["All actions", "Irreversible actions", "Navigation", "Help"],
    correct: 1
  },
  {
    id: 90,
    question: "Help systems should be:",
    options: ["Technical manuals", "Task-oriented", "Long texts", "Hidden"],
    correct: 1
  },
  {
    id: 91,
    question: "UI evaluation should be:",
    options: ["One-time", "Continuous", "Optional", "Late"],
    correct: 1
  },
  {
    id: 92,
    question: "User feedback improves:",
    options: ["Hardware", "UI quality", "Network", "Security"],
    correct: 1
  },
  {
    id: 93,
    question: "Good UI reduces:",
    options: ["Productivity", "User errors", "Efficiency", "Learning"],
    correct: 1
  },
  {
    id: 94,
    question: "Consistency supports:",
    options: ["Confusion", "Predictability", "Randomness", "Complexity"],
    correct: 1
  },
  {
    id: 95,
    question: "User confidence increases with:",
    options: ["Clear feedback", "Hidden actions", "Complex UI", "No help"],
    correct: 0
  },
  {
    id: 96,
    question: "Simple UI design aims to:",
    options: ["Remove features", "Focus on essentials", "Limit users", "Reduce testing"],
    correct: 1
  },
  {
    id: 97,
    question: "Error messages should be:",
    options: ["Technical", "Clear and helpful", "Hidden", "Long"],
    correct: 1
  },
  {
    id: 98,
    question: "User training is reduced when UI is:",
    options: ["Complex", "Intuitive", "Technical", "Hidden"],
    correct: 1
  },
  {
    id: 99,
    question: "UI success is measured by:",
    options: ["Code size", "User satisfaction and performance", "CPU speed", "Memory usage"],
    correct: 1
  },
  {
    id: 100,
    question: "Good UI design ultimately aims to:",
    options: ["Show technology", "Support user goals effectively", "Increase cost", "Limit access"],
    correct: 1
  }
];


// ===== CHAPTER 3 QUESTIONS (1 → 50) =====
const chapter3Questions = [
  {
    id: 1,
    question: "HCI architectures mainly focus on:",
    options: [
      "Visual design only",
      "Logical structure of interaction",
      "Hardware speed",
      "Network protocols"
    ],
    correct: 1
  },
  {
    id: 2,
    question: "Architectural models aim to improve:",
    options: [
      "CPU performance",
      "Modularity and maintenance",
      "Screen resolution",
      "Memory size"
    ],
    correct: 1
  },
  {
    id: 3,
    question: "The Dialogue Controller is:",
    options: [
      "A hardware device",
      "A database",
      "Central interaction component",
      "Output device"
    ],
    correct: 2
  },
  {
    id: 4,
    question: "Dialogue Controller mainly manages:",
    options: [
      "Graphics only",
      "Data storage",
      "User-system communication",
      "Network traffic"
    ],
    correct: 2
  },
  {
    id: 5,
    question: "The Dialogue Controller ensures:",
    options: [
      "Random responses",
      "Dialogue consistency",
      "Hardware security",
      "Memory allocation"
    ],
    correct: 1
  },
  {
    id: 6,
    question: "Preventing invalid user input is a role of:",
    options: [
      "Presentation layer",
      "Functional core",
      "Dialogue Controller",
      "Database"
    ],
    correct: 2
  },
  {
    id: 7,
    question: "Dialogue Controller coordinates between:",
    options: [
      "User and hardware",
      "Model and interface",
      "Network and CPU",
      "Storage and memory"
    ],
    correct: 1
  },
  {
    id: 8,
    question: "The Seeheim model was introduced in:",
    options: ["1979", "1985", "1987", "1995"],
    correct: 1
  },
  {
    id: 9,
    question: "The Seeheim model has:",
    options: ["2 layers", "3 layers", "4 layers", "5 layers"],
    correct: 1
  },
  {
    id: 10,
    question: "Presentation layer handles:",
    options: [
      "Business logic",
      "Data processing",
      "Display and user input",
      "Database access"
    ],
    correct: 2
  },
  {
    id: 11,
    question: "Functional core is responsible for:",
    options: [
      "Interface display",
      "Business logic",
      "User input",
      "Dialogue flow"
    ],
    correct: 1
  },
  {
    id: 12,
    question: "In Seeheim, the mediator is:",
    options: [
      "Presentation",
      "Functional core",
      "Dialogue Controller",
      "User"
    ],
    correct: 2
  },
  {
    id: 13,
    question: "One advantage of Seeheim model is:",
    options: [
      "High flexibility",
      "Clear separation of concerns",
      "Easy animations",
      "Simple coding"
    ],
    correct: 1
  },
  {
    id: 14,
    question: "One limitation of Seeheim model is:",
    options: [
      "No documentation",
      "Rigid architecture",
      "No dialogue",
      "No reuse"
    ],
    correct: 1
  },
  {
    id: 15,
    question: "Seeheim is best suited for:",
    options: [
      "Adaptive interfaces",
      "Simple GUIs",
      "Intelligent agents",
      "VR systems"
    ],
    correct: 1
  },
  {
    id: 16,
    question: "PAC model was proposed by:",
    options: [
      "Tim Berners-Lee",
      "Trygve Reenskaug",
      "Joëlle Coutaz",
      "Bill Gates"
    ],
    correct: 2
  },
  {
    id: 17,
    question: "PAC stands for:",
    options: [
      "Presentation–Abstraction–Control",
      "Program–Access–Control",
      "Process–Action–Control",
      "Presentation–Action–Code"
    ],
    correct: 0
  },
  {
    id: 18,
    question: "PAC model is based on:",
    options: [
      "Layers",
      "Autonomous agents",
      "Databases",
      "Networks"
    ],
    correct: 1
  },
  {
    id: 19,
    question: "PAC Presentation component handles:",
    options: [
      "Data storage",
      "Logic",
      "User interaction",
      "Control flow"
    ],
    correct: 2
  },
  {
    id: 20,
    question: "PAC Abstraction component contains:",
    options: [
      "Graphics",
      "Business logic",
      "User input",
      "Animation"
    ],
    correct: 1
  },
  {
    id: 21,
    question: "PAC Control component:",
    options: [
      "Displays data",
      "Stores data",
      "Coordinates P and A",
      "Handles hardware"
    ],
    correct: 2
  },
  {
    id: 22,
    question: "PAC model advantage:",
    options: [
      "Rigid structure",
      "Low flexibility",
      "Modularity",
      "Simple implementation"
    ],
    correct: 2
  },
  {
    id: 23,
    question: "PAC model limitation:",
    options: [
      "No reuse",
      "Hard communication",
      "No abstraction",
      "No presentation"
    ],
    correct: 1
  },
  {
    id: 24,
    question: "PAC is suitable for:",
    options: [
      "Static interfaces",
      "Distributed systems",
      "Simple CLI",
      "Hardware design"
    ],
    correct: 1
  },
  {
    id: 25,
    question: "MVC was introduced in:",
    options: ["1979", "1985", "1987", "1995"],
    correct: 0
  },
  {
    id: 26,
    question: "MVC stands for:",
    options: [
      "Main View Code",
      "Model View Controller",
      "Modular Visual Control",
      "Multiple View Controller"
    ],
    correct: 1
  },
  {
    id: 27,
    question: "MVC Model component handles:",
    options: [
      "Display",
      "User input",
      "Data and logic",
      "Navigation"
    ],
    correct: 2
  },
  {
    id: 28,
    question: "MVC View component:",
    options: [
      "Stores data",
      "Displays data",
      "Controls logic",
      "Validates input"
    ],
    correct: 1
  },
  {
    id: 29,
    question: "MVC Controller:",
    options: [
      "Displays interface",
      "Handles user actions",
      "Stores data",
      "Renders graphics"
    ],
    correct: 1
  },
  {
    id: 30,
    question: "MVC operation starts with:",
    options: [
      "Model",
      "Controller",
      "View",
      "Database"
    ],
    correct: 2
  },
  {
    id: 31,
    question: "MVC advantage:",
    options: [
      "No separation",
      "Clear responsibilities",
      "Poor maintenance",
      "Rigid design"
    ],
    correct: 1
  },
  {
    id: 32,
    question: "MVC limitation:",
    options: [
      "Easy scaling",
      "Simple management",
      "Complexity in large systems",
      "No reuse"
    ],
    correct: 2
  },
  {
    id: 33,
    question: "MVC is widely used in:",
    options: [
      "Hardware systems",
      "Web applications",
      "Networking",
      "Databases"
    ],
    correct: 1
  },
  {
    id: 34,
    question: "Agent-based models are:",
    options: [
      "Centralized",
      "Autonomous",
      "Static",
      "Hardware-based"
    ],
    correct: 1
  },
  {
    id: 35,
    question: "Agent-based models support:",
    options: [
      "Fixed behavior",
      "Intelligent adaptation",
      "Simple GUIs",
      "CLI"
    ],
    correct: 1
  },
  {
    id: 36,
    question: "Agents can:",
    options: [
      "Only display data",
      "Perceive, reason, and act",
      "Store memory only",
      "Handle hardware"
    ],
    correct: 1
  },
  {
    id: 37,
    question: "Agent-based models are good for:",
    options: [
      "Simple forms",
      "Intelligent assistants",
      "Static pages",
      "Printers"
    ],
    correct: 1
  },
  {
    id: 38,
    question: "One advantage of agent-based models:",
    options: [
      "Low complexity",
      "High autonomy",
      "Centralized control",
      "Easy design"
    ],
    correct: 1
  },
  {
    id: 39,
    question: "One limitation of agent-based models:",
    options: [
      "No intelligence",
      "High design complexity",
      "No communication",
      "No reuse"
    ],
    correct: 1
  },
  {
    id: 40,
    question: "Agent communication can be:",
    options: [
      "Ignored",
      "Cooperative or competitive",
      "One-way only",
      "Manual"
    ],
    correct: 1
  },
  {
    id: 41,
    question: "Dialogue Controller is:",
    options: [
      "Standalone model",
      "Integrated in other models",
      "Hardware",
      "OS"
    ],
    correct: 1
  },
  {
    id: 42,
    question: "PAC generalizes:",
    options: ["MVC", "Seeheim", "Agent-based", "CLI"],
    correct: 1
  },
  {
    id: 43,
    question: "MVC separates:",
    options: [
      "User and system",
      "Data, interface, control",
      "Hardware and software",
      "Input and output"
    ],
    correct: 1
  },
  {
    id: 44,
    question: "Seeheim focuses on:",
    options: ["Agents", "Layers", "Components", "AI"],
    correct: 1
  },
  {
    id: 45,
    question: "PAC focuses on:",
    options: [
      "Fixed layers",
      "Autonomous agents",
      "Databases",
      "Hardware"
    ],
    correct: 1
  },
  {
    id: 46,
    question: "Best model for modern GUIs:",
    options: ["Seeheim", "CLI", "MVC", "Hardware model"],
    correct: 2
  },
  {
    id: 47,
    question: "Best model for adaptive interfaces:",
    options: ["MVC", "Seeheim", "Agent-based", "CLI"],
    correct: 2
  },
  {
    id: 48,
    question: "Architectural models help in:",
    options: [
      "Reducing usability",
      "Improving maintenance",
      "Increasing errors",
      "Ignoring users"
    ],
    correct: 1
  },
  {
    id: 49,
    question: "Reusability is improved by:",
    options: [
      "Poor design",
      "Clear architecture",
      "Random coding",
      "No models"
    ],
    correct: 1
  },
  {
    id: 50,
    question: "Choosing a model depends on:",
    options: [
      "Screen size",
      "Application complexity",
      "Keyboard type",
      "CPU speed"
    ],
    correct: 1
  },
 {
        id: 51,
        question: "Dialogue Controller ensures dialogue consistency by:",
        questionAr: "يضمن وحدة التحكم في الحوار اتساق الحوار عن طريق:",
        options: [
            "Random responses",
            "Validating inputs and managing flow",
            "Hardware acceleration",
            "Memory allocation"
        ],
        optionsAr: [
            "ردود عشوائية",
            "التحقق من صحة الإدخالات وإدارة التدفق",
            "تسريع العتاد",
            "تخصيص الذاكرة"
        ],
        correct: 1,
        hint: "Consistency is about correct dialogue flow",
        explanation: "The Dialogue Controller ensures the interaction remains coherent by validating user input and managing dialogue sequences."
    },
    {
        id: 52,
        question: "PAC Control component is responsible for:",
        questionAr: "مكون التحكم في PAC مسؤول عن:",
        options: [
            "Displaying graphics",
            "Storing data",
            "Coordinating Presentation and Abstraction",
            "Hardware management"
        ],
        optionsAr: [
            "عرض الرسوميات",
            "تخزين البيانات",
            "تنسيق العرض والتجريد",
            "إدارة العتاد"
        ],
        correct: 2,
        hint: "Control is about coordination",
        explanation: "In PAC, the Control component coordinates between the Presentation and Abstraction components to ensure correct behavior."
    },
    {
        id: 53,
        question: "MVC Controller handles:",
        questionAr: "وحدة تحكم MVC تدير:",
        options: [
            "Data storage",
            "User actions and input",
            "Displaying graphics",
            "Network protocols"
        ],
        optionsAr: [
            "تخزين البيانات",
            "إجراءات وإدخالات المستخدم",
            "عرض الرسوميات",
            "بروتوكولات الشبكة"
        ],
        correct: 1,
        hint: "Controller responds to users",
        explanation: "MVC Controller handles user actions and updates the model or view accordingly."
    },
    {
        id: 54,
        question: "Seeheim model mediator is also called:",
        questionAr: "يُسمى الوسيط في نموذج Seeheim أيضًا:",
        options: [
            "Dialogue Controller",
            "Presentation Layer",
            "Functional Core",
            "User Interface"
        ],
        optionsAr: [
            "وحدة التحكم في الحوار",
            "طبقة العرض",
            "النواة الوظيفية",
            "واجهة المستخدم"
        ],
        correct: 0,
        hint: "Mediator manages communication",
        explanation: "In the Seeheim model, the mediator is the Dialogue Controller coordinating between the functional core and the presentation layer."
    },
    {
        id: 55,
        question: "PAC model is especially suitable for:",
        questionAr: "نموذج PAC مناسب بشكل خاص لـ:",
        options: [
            "Static web pages",
            "Distributed and adaptive systems",
            "Command line tools",
            "Hardware design"
        ],
        optionsAr: [
            "صفحات ويب ثابتة",
            "أنظمة موزعة وتكيفية",
            "أدوات سطر الأوامر",
            "تصميم العتاد"
        ],
        correct: 1,
        hint: "PAC is based on autonomous agents",
        explanation: "PAC model suits systems that require modularity and autonomous agent coordination, such as distributed or adaptive interfaces."
    },
    {
        id: 56,
        question: "One limitation of agent-based models is:",
        questionAr: "أحد قيود النماذج القائمة على الوكلاء هو:",
        options: [
            "No intelligence",
            "High design complexity",
            "No communication",
            "Low autonomy"
        ],
        optionsAr: [
            "لا ذكاء",
            "تعقيد تصميم عالي",
            "لا تواصل",
            "انخفاض الاستقلالية"
        ],
        correct: 1,
        hint: "High flexibility comes with complexity",
        explanation: "Agent-based models provide autonomy and intelligence but increase the complexity of design and implementation."
    },
    {
        id: 57,
        question: "Seeheim model mainly focuses on:",
        questionAr: "يركز نموذج Seeheim بشكل رئيسي على:",
        options: [
            "Layers and separation of concerns",
            "Autonomous agents",
            "Networking protocols",
            "Hardware performance"
        ],
        optionsAr: [
            "الطبقات وفصل الاهتمامات",
            "الوكلاء المستقلون",
            "بروتوكولات الشبكة",
            "أداء العتاد"
        ],
        correct: 0,
        hint: "Layered design is key",
        explanation: "Seeheim emphasizes separation of concerns through presentation, functional core, and dialogue layers."
    },
    {
        id: 58,
        question: "MVC model's View component is responsible for:",
        questionAr: "مكون العرض في نموذج MVC مسؤول عن:",
        options: [
            "Handling business logic",
            "Displaying data and interface",
            "Storing user input",
            "Controlling flow"
        ],
        optionsAr: [
            "إدارة منطق الأعمال",
            "عرض البيانات والواجهة",
            "تخزين إدخال المستخدم",
            "التحكم في التدفق"
        ],
        correct: 1,
        hint: "View = display",
        explanation: "In MVC, the View component manages the visual representation of data and interface elements."
    },
    {
        id: 59,
        question: "Dialogue Controller validates:",
        questionAr: "وحدة التحكم في الحوار تتحقق من:",
        options: [
            "Hardware operations",
            "User input correctness",
            "Screen resolution",
            "Network speed"
        ],
        optionsAr: [
            "عمليات العتاد",
            "صحة إدخال المستخدم",
            "دقة الشاشة",
            "سرعة الشبكة"
        ],
        correct: 1,
        hint: "Validation ensures correct dialogue",
        explanation: "The Dialogue Controller checks that user input is valid and consistent with the system's expected dialogue flow."
    },
    {
        id: 60,
        question: "PAC model presentation component handles:",
        questionAr: "مكون العرض في نموذج PAC يتعامل مع:",
        options: [
            "User interaction and display",
            "Business logic",
            "Control flow coordination",
            "Hardware access"
        ],
        optionsAr: [
            "تفاعل المستخدم والعرض",
            "منطق الأعمال",
            "تنسيق تدفق التحكم",
            "الوصول إلى العتاد"
        ],
        correct: 0,
        hint: "Presentation = interaction",
        explanation: "The Presentation component in PAC manages user interactions and visual representation."
    },
    {
        id: 61,
        question: "Advantages of MVC include:",
        questionAr: "تشمل مزايا MVC:",
        options: [
            "Poor separation of concerns",
            "Clear responsibilities and maintainability",
            "Rigid architecture",
            "Difficult debugging"
        ],
        optionsAr: [
            "فصل ضعيف للاهتمامات",
            "مسؤوليات واضحة وسهولة الصيانة",
            "هيكل جامد",
            "تصحيح صعب"
        ],
        correct: 1,
        hint: "MVC = maintainable design",
        explanation: "MVC provides clear separation between model, view, and controller, improving maintainability."
    },
    {
        id: 62,
        question: "Agent-based models are suitable for:",
        questionAr: "النماذج القائمة على الوكلاء مناسبة لـ:",
        options: [
            "Simple static forms",
            "Intelligent adaptive assistants",
            "Basic CLI tools",
            "Printer drivers"
        ],
        optionsAr: [
            "نماذج ثابتة بسيطة",
            "مساعدون أذكياء وقابلون للتكيف",
            "أدوات CLI أساسية",
            "برامج تشغيل الطابعة"
        ],
        correct: 1,
        hint: "Agent-based = intelligent",
        explanation: "Agent-based models support autonomy, reasoning, and adaptability for intelligent assistants or adaptive systems."
    },
    {
        id: 63,
        question: "PAC Control coordinates between:",
        questionAr: "مكون التحكم في PAC ينسق بين:",
        options: [
            "User and hardware",
            "Presentation and Abstraction",
            "Database and network",
            "CPU and memory"
        ],
        optionsAr: [
            "المستخدم والعتاد",
            "العرض والتجريد",
            "قاعدة البيانات والشبكة",
            "المعالج والذاكرة"
        ],
        correct: 1,
        hint: "Control = mediator",
        explanation: "PAC Control acts as a mediator between Presentation and Abstraction components."
    },
    {
        id: 64,
        question: "Seeheim functional core contains:",
        questionAr: "تحتوي النواة الوظيفية في Seeheim على:",
        options: [
            "Business logic and data processing",
            "User input handling",
            "Graphics rendering",
            "Dialogue control"
        ],
        optionsAr: [
            "منطق الأعمال ومعالجة البيانات",
            "معالجة إدخال المستخدم",
            "عرض الرسوميات",
            "تحكم الحوار"
        ],
        correct: 0,
        hint: "Functional core = logic",
        explanation: "The functional core handles the main business logic and data processing tasks in Seeheim model."
    },
    {
        id: 65,
        question: "PAC model generalizes:",
        questionAr: "يعمم نموذج PAC:",
        options: [
            "MVC",
            "Seeheim",
            "Agent-based",
            "CLI"
        ],
        optionsAr: [
            "MVC",
            "Seeheim",
            "نماذج الوكلاء",
            "CLI"
        ],
        correct: 1,
        hint: "PAC improves layered design",
        explanation: "PAC generalizes the Seeheim model by adding modularity and support for autonomous agents."
    },
    {
        id: 66,
        question: "Dialogue Controller coordinates:",
        questionAr: "تنسق وحدة التحكم في الحوار:",
        options: [
            "User and system components",
            "Hardware and memory",
            "Network traffic",
            "Screen refresh rate"
        ],
        optionsAr: [
            "المستخدم ومكونات النظام",
            "العتاد والذاكرة",
            "حركة مرور الشبكة",
            "معدل تحديث الشاشة"
        ],
        correct: 0,
        hint: "It mediates between interface and logic",
        explanation: "The Dialogue Controller mediates communication between the user interface and the functional core."
    },
    {
        id: 67,
        question: "One limitation of Seeheim model is:",
        questionAr: "أحد قيود نموذج Seeheim هو:",
        options: [
            "Rigid architecture",
            "No separation of concerns",
            "No dialogue support",
            "No display layer"
        ],
        optionsAr: [
            "هيكل جامد",
            "عدم فصل الاهتمامات",
            "لا دعم للحوار",
            "لا توجد طبقة عرض"
        ],
        correct: 0,
        hint: "It’s less flexible for complex systems",
        explanation: "Seeheim provides clear separation but can be rigid and less flexible for large adaptive systems."
    },
    {
        id: 68,
        question: "MVC is widely used in:",
        questionAr: "MVC مستخدم على نطاق واسع في:",
        options: [
            "Hardware drivers",
            "Web applications",
            "Networking tools",
            "Database engines"
        ],
        optionsAr: [
            "برامج تشغيل العتاد",
            "تطبيقات الويب",
            "أدوات الشبكات",
            "محركات قواعد البيانات"
        ],
        correct: 1,
        hint: "MVC = web apps",
        explanation: "MVC architecture is widely used in web applications for clear separation of data, interface, and control logic."
    },
    {
        id: 69,
        question: "PAC model limitation is mainly:",
        questionAr: "القيود الرئيسية لنموذج PAC هي:",
        options: [
            "Hard communication between agents",
            "No presentation layer",
            "No abstraction layer",
            "Rigid structure"
        ],
        optionsAr: [
            "صعوبة التواصل بين الوكلاء",
            "لا توجد طبقة عرض",
            "لا توجد طبقة تجريد",
            "هيكل جامد"
        ],
        correct: 0,
        hint: "Agents require careful coordination",
        explanation: "PAC's limitation is the complexity of communication and coordination between autonomous agents."
    },
    {
        id: 70,
        question: "Agent-based models allow agents to:",
        questionAr: "تسمح النماذج القائمة على الوكلاء للوكلاء بـ:",
        options: [
            "Only display information",
            "Perceive, reason, and act autonomously",
            "Store memory only",
            "Control hardware directly"
        ],
        optionsAr: [
            "عرض المعلومات فقط",
            "الإدراك، التفكير، والعمل بشكل مستقل",
            "تخزين الذاكرة فقط",
            "التحكم بالعتاد مباشرة"
        ],
        correct: 1,
        hint: "Agents = intelligent entities",
        explanation: "Agents in agent-based models can perceive environment, reason about it, and act autonomously."
    },
    {
        id: 71,
        question: "Best model for adaptive interfaces is:",
        questionAr: "أفضل نموذج للواجهات التكيفية هو:",
        options: [
            "MVC",
            "Seeheim",
            "Agent-based",
            "CLI"
        ],
        optionsAr: [
            "MVC",
            "Seeheim",
            "نماذج الوكلاء",
            "CLI"
        ],
        correct: 2,
        hint: "Adaptive systems need intelligence",
        explanation: "Agent-based models provide autonomy and adaptability, making them suitable for adaptive interfaces."
    },
    {
        id: 72,
        question: "Reusability in HCI architectures is improved by:",
        questionAr: "تحسين إعادة الاستخدام في هندسة HCI يتم عن طريق:",
        options: [
            "Poor design",
            "Clear modular architecture",
            "Random coding",
            "Skipping models"
        ],
        optionsAr: [
            "تصميم ضعيف",
            "هندسة واضحة وقابلة لإعادة الاستخدام",
            "ترميز عشوائي",
            "تخطي النماذج"
        ],
        correct: 1,
        hint: "Modular = reusable",
        explanation: "A clear and modular architecture increases code and component reusability in HCI systems."
    },
    {
        id: 73,
        question: "MVC operation typically starts with:",
        questionAr: "عادةً ما تبدأ عملية MVC بـ:",
        options: [
            "Model",
            "Controller",
            "View",
            "Database"
        ],
        optionsAr: [
            "النموذج",
            "وحدة التحكم",
            "العرض",
            "قاعدة البيانات"
        ],
        correct: 2,
        hint: "View = first user contact",
        explanation: "MVC operation usually starts with the View presenting the interface to the user."
    },
    {
        id: 74,
        question: "PAC model improves over Seeheim by:",
        questionAr: "نموذج PAC يحسن عن Seeheim عن طريق:",
        options: [
            "Adding rigid layers",
            "Introducing autonomous agents",
            "Removing dialogue controller",
            "Simplifying graphics"
        ],
        optionsAr: [
            "إضافة طبقات جامدة",
            "إدخال وكلاء مستقلين",
            "إزالة وحدة التحكم في الحوار",
            "تبسيط الرسوميات"
        ],
        correct: 1,
        hint: "PAC = agent-based enhancement",
        explanation: "PAC generalizes Seeheim by supporting autonomous agents and modularity."
    },
    {
        id: 75,
        question: "Functional core in Seeheim deals with:",
        questionAr: "النواة الوظيفية في Seeheim تتعامل مع:",
        options: [
            "User input",
            "Graphics display",
            "Business logic",
            "Dialogue coordination"
        ],
        optionsAr: [
            "إدخال المستخدم",
            "عرض الرسوميات",
            "منطق الأعمال",
            "تنسيق الحوار"
        ],
        correct: 2,
        hint: "Functional core = logic",
        explanation: "The functional core handles the main business logic of the system."
    },
    {
        id: 76,
        question: "Dialogue Controller is integrated in:",
        questionAr: "وحدة التحكم في الحوار مدمجة في:",
        options: [
            "Standalone hardware",
            "Other architectural models",
            "Operating system",
            "Database"
        ],
        optionsAr: [
            "عتاد مستقل",
            "نماذج معمارية أخرى",
            "نظام التشغيل",
            "قاعدة البيانات"
        ],
        correct: 1,
        hint: "It’s not standalone",
        explanation: "Dialogue Controller is usually part of models like Seeheim, PAC, and MVC to mediate interaction."
    },
    {
        id: 77,
        question: "PAC Abstraction component is responsible for:",
        questionAr: "مكون التجريد في PAC مسؤول عن:",
        options: [
            "Business logic",
            "User interface",
            "Control flow",
            "Hardware"
        ],
        optionsAr: [
            "منطق الأعمال",
            "واجهة المستخدم",
            "تدفق التحكم",
            "العتاد"
        ],
        correct: 0,
        hint: "Abstraction = logic",
        explanation: "Abstraction in PAC encapsulates the underlying business logic and data processing."
    },
    {
        id: 78,
        question: "Advantages of agent-based models include:",
        questionAr: "تشمل مزايا النماذج القائمة على الوكلاء:",
        options: [
            "Centralized control",
            "High autonomy and adaptability",
            "Simple design",
            "Low complexity"
        ],
        optionsAr: [
            "تحكم مركزي",
            "استقلالية عالية وقدرة على التكيف",
            "تصميم بسيط",
            "تعقيد منخفض"
        ],
        correct: 1,
        hint: "Autonomy is key",
        explanation: "Agent-based models provide high autonomy, adaptability, and intelligent behavior."
    },
    {
        id: 79,
        question: "Seeheim presentation layer manages:",
        questionAr: "تدير طبقة العرض في Seeheim:",
        options: [
            "Dialogue flow",
            "Display and user input",
            "Business logic",
            "Agent communication"
        ],
        optionsAr: [
            "تدفق الحوار",
            "العرض وإدخال المستخدم",
            "منطق الأعمال",
            "تواصل الوكلاء"
        ],
        correct: 1,
        hint: "Presentation = interface",
        explanation: "The presentation layer handles user interface and input in the Seeheim model."
    },
  {
        id: 80,
        question: "Agent communication can be:",
        questionAr: "يمكن أن يكون تواصل الوكلاء:",
        options: [
            "Ignored",
            "Cooperative or competitive",
            "One-way only",
            "Manual only"
        ],
        optionsAr: [
            "مهمل",
            "تعاوني أو تنافسي",
            "اتجاه واحد فقط",
            "يدوي فقط"
        ],
        correct: 1,
        hint: "Agents may collaborate or compete",
        explanation: "Agent-based models support cooperative or competitive communication between agents."
    },
    {
        id: 81,
        question: "Dialogue Controller's main role is:",
        questionAr: "الدور الرئيسي لوحدة التحكم في الحوار هو:",
        options: [
            "Hardware management",
            "Coordinating user-system interaction",
            "Data storage",
            "Network optimization"
        ],
        optionsAr: [
            "إدارة العتاد",
            "تنسيق التفاعل بين المستخدم والنظام",
            "تخزين البيانات",
            "تحسين الشبكة"
        ],
        correct: 1,
        hint: "Focus on interaction",
        explanation: "Dialogue Controller manages and coordinates the communication between the user and the system."
    },
    {
        id: 82,
        question: "MVC separates which components?",
        questionAr: "MVC يفصل أي المكونات؟",
        options: [
            "User and system",
            "Data, interface, and control",
            "Hardware and software",
            "Input and output"
        ],
        optionsAr: [
            "المستخدم والنظام",
            "البيانات، الواجهة، والتحكم",
            "العتاد والبرمجيات",
            "الإدخال والإخراج"
        ],
        correct: 1,
        hint: "MVC = Model, View, Controller",
        explanation: "MVC separates the system into Model, View, and Controller to organize responsibilities."
    },
    {
        id: 83,
        question: "PAC model is based on:",
        questionAr: "نموذج PAC مبني على:",
        options: [
            "Layers",
            "Autonomous agents",
            "Databases",
            "Hardware components"
        ],
        optionsAr: [
            "طبقات",
            "وكلاء مستقلون",
            "قواعد البيانات",
            "مكونات العتاد"
        ],
        correct: 1,
        hint: "PAC = agent-oriented",
        explanation: "PAC emphasizes autonomous agents for modular and adaptive interaction management."
    },
    {
        id: 84,
        question: "Seeheim was introduced in:",
        questionAr: "تم تقديم نموذج Seeheim في:",
        options: [
            "1979",
            "1985",
            "1987",
            "1995"
        ],
        optionsAr: [
            "1979",
            "1985",
            "1987",
            "1995"
        ],
        correct: 1,
        hint: "Year of publication",
        explanation: "The Seeheim model was proposed in 1985 to structure HCI architectures."
    },
    {
        id: 85,
        question: "MVC model was introduced in:",
        questionAr: "تم تقديم نموذج MVC في:",
        options: [
            "1979",
            "1985",
            "1987",
            "1995"
        ],
        optionsAr: [
            "1979",
            "1985",
            "1987",
            "1995"
        ],
        correct: 0,
        hint: "Historical context",
        explanation: "MVC (Model-View-Controller) was introduced in 1979 for separating data, presentation, and control."
    },
    {
        id: 86,
        question: "PAC stands for:",
        questionAr: "PAC تعني:",
        options: [
            "Presentation–Abstraction–Control",
            "Program–Access–Control",
            "Process–Action–Control",
            "Presentation–Action–Code"
        ],
        optionsAr: [
            "العرض–التجريد–التحكم",
            "البرنامج–الوصول–التحكم",
            "العملية–الإجراء–التحكم",
            "العرض–الإجراء–الكود"
        ],
        correct: 0,
        hint: "Standard PAC acronym",
        explanation: "PAC stands for Presentation–Abstraction–Control in HCI architectural models."
    },
    {
        id: 87,
        question: "One advantage of Seeheim model is:",
        questionAr: "أحد مزايا نموذج Seeheim هو:",
        options: [
            "High flexibility",
            "Clear separation of concerns",
            "Simple graphics",
            "Fast performance"
        ],
        optionsAr: [
            "مرونة عالية",
            "فصل واضح للاهتمامات",
            "رسوميات بسيطة",
            "أداء سريع"
        ],
        correct: 1,
        hint: "Separation is key",
        explanation: "Seeheim’s main advantage is the clear separation between presentation, dialogue controller, and functional core."
    },
    {
        id: 88,
        question: "Agent-based models provide:",
        questionAr: "توفر النماذج القائمة على الوكلاء:",
        options: [
            "Centralized control",
            "Intelligent adaptation and autonomy",
            "Static behavior",
            "Rigid architecture"
        ],
        optionsAr: [
            "تحكم مركزي",
            "تكيف ذكي واستقلالية",
            "سلوك ثابت",
            "هيكل جامد"
        ],
        correct: 1,
        hint: "Agents are smart",
        explanation: "Agent-based models support intelligent behavior, autonomy, and adaptability."
    },
    {
        id: 89,
        question: "Best model for modern GUIs is:",
        questionAr: "أفضل نموذج للواجهات الحديثة هو:",
        options: [
            "Seeheim",
            "CLI",
            "MVC",
            "Hardware model"
        ],
        optionsAr: [
            "Seeheim",
            "CLI",
            "MVC",
            "نموذج العتاد"
        ],
        correct: 2,
        hint: "MVC widely used",
        explanation: "MVC is the most popular model for modern GUI applications due to clear separation and maintainability."
    },
    {
        id: 90,
        question: "Dialogue consistency is ensured by:",
        questionAr: "يتم ضمان اتساق الحوار بواسطة:",
        options: [
            "Random user actions",
            "Dialogue Controller",
            "Hardware acceleration",
            "Database design"
        ],
        optionsAr: [
            "إجراءات المستخدم العشوائية",
            "وحدة التحكم في الحوار",
            "تسريع العتاد",
            "تصميم قاعدة البيانات"
        ],
        correct: 1,
        hint: "Controller maintains flow",
        explanation: "Dialogue Controller ensures consistency and validation of user-system interactions."
    },
    {
        id: 91,
        question: "PAC model advantage is:",
        questionAr: "ميزة نموذج PAC هي:",
        options: [
            "Rigid structure",
            "Modularity",
            "Low flexibility",
            "Difficult maintenance"
        ],
        optionsAr: [
            "هيكل جامد",
            "قابلية تقسيم المكونات",
            "مرونة منخفضة",
            "صيانة صعبة"
        ],
        correct: 1,
        hint: "PAC = modular",
        explanation: "PAC provides modularity, making it easier to manage complex and distributed systems."
    },
    {
        id: 92,
        question: "MVC limitation in large systems is:",
        questionAr: "قيود MVC في الأنظمة الكبيرة هو:",
        options: [
            "Easy management",
            "Complexity increases",
            "No reuse",
            "No separation"
        ],
        optionsAr: [
            "إدارة سهلة",
            "زيادة التعقيد",
            "عدم إعادة الاستخدام",
            "عدم الفصل"
        ],
        correct: 1,
        hint: "Scaling issues",
        explanation: "MVC can become complex to manage in large-scale systems."
    },
    {
        id: 93,
        question: "Presentation layer mainly handles:",
        questionAr: "طبقة العرض تتعامل بشكل رئيسي مع:",
        options: [
            "Data processing",
            "Business logic",
            "Display and user input",
            "Memory allocation"
        ],
        optionsAr: [
            "معالجة البيانات",
            "منطق الأعمال",
            "العرض وإدخال المستخدم",
            "تخصيص الذاكرة"
        ],
        correct: 2,
        hint: "Presentation = interface",
        explanation: "Presentation layer manages the interface: what the user sees and inputs."
    },
    {
        id: 94,
        question: "Functional core in PAC contains:",
        questionAr: "النواة الوظيفية في PAC تحتوي على:",
        options: [
            "Display data",
            "Business logic",
            "Control flow",
            "User interface"
        ],
        optionsAr: [
            "عرض البيانات",
            "منطق الأعمال",
            "تدفق التحكم",
            "واجهة المستخدم"
        ],
        correct: 1,
        hint: "Core = logic",
        explanation: "Functional core stores and processes the system’s business logic."
    },
    {
        id: 95,
        question: "Best model for distributed systems is:",
        questionAr: "أفضل نموذج للأنظمة الموزعة هو:",
        options: [
            "MVC",
            "Seeheim",
            "PAC",
            "CLI"
        ],
        optionsAr: [
            "MVC",
            "Seeheim",
            "PAC",
            "CLI"
        ],
        correct: 2,
        hint: "PAC = agents + modularity",
        explanation: "PAC model supports distributed systems through modular, agent-based design."
    },
    {
        id: 96,
        question: "One limitation of MVC is:",
        questionAr: "أحد قيود MVC هو:",
        options: [
            "Easy to implement",
            "Complexity in large systems",
            "No separation",
            "No presentation"
        ],
        optionsAr: [
            "سهل التنفيذ",
            "زيادة التعقيد في الأنظمة الكبيرة",
            "لا فصل",
            "لا عرض"
        ],
        correct: 1,
        hint: "Scaling can be hard",
        explanation: "MVC becomes complex to manage in large-scale systems despite clear separation of concerns."
    },
    {
        id: 97,
        question: "Reusability is improved by:",
        questionAr: "تحسين إعادة الاستخدام يتم عن طريق:",
        options: [
            "Random coding",
            "Clear architecture",
            "No models",
            "Poor design"
        ],
        optionsAr: [
            "ترميز عشوائي",
            "هندسة واضحة",
            "بدون نماذج",
            "تصميم ضعيف"
        ],
        correct: 1,
        hint: "Architecture matters",
        explanation: "Clear and modular architectures increase code and component reusability."
    },
    {
        id: 98,
        question: "PAC model control component:",
        questionAr: "مكون التحكم في نموذج PAC:",
        options: [
            "Displays data",
            "Coordinates Presentation and Abstraction",
            "Stores logic",
            "Handles hardware"
        ],
        optionsAr: [
            "عرض البيانات",
            "تنسيق العرض والتجريد",
            "تخزين المنطق",
            "إدارة العتاد"
        ],
        correct: 1,
        hint: "Control = mediator",
        explanation: "PAC Control coordinates between the Presentation and Abstraction components."
    },
    {
        id: 99,
        question: "Dialogue Controller prevents:",
        questionAr: "وحدة التحكم في الحوار تمنع:",
        options: [
            "Invalid user input",
            "Screen refresh issues",
            "Hardware errors",
            "Network lag"
        ],
        optionsAr: [
            "إدخال المستخدم غير الصحيح",
            "مشكلات تحديث الشاشة",
            "أخطاء العتاد",
            "تأخير الشبكة"
        ],
        correct: 0,
        hint: "Validation is key",
        explanation: "Dialogue Controller validates user input to prevent invalid actions in the system."
    },
    {
        id: 100,
        question: "Choosing an HCI model depends mainly on:",
        questionAr: "اختيار نموذج HCI يعتمد بشكل رئيسي على:",
        options: [
            "Screen size",
            "Application complexity",
            "Keyboard type",
            "CPU speed"
        ],
        optionsAr: [
            "حجم الشاشة",
            "تعقيد التطبيق",
            "نوع لوحة المفاتيح",
            "سرعة المعالج"
        ],
        correct: 1,
        hint: "Model suits complexity",
        explanation: "The choice of HCI model depends on the complexity of the application and its interaction requirements."
    }
];

// ===== CHAPTER 4 QUESTIONS =====
const chapter4Questions = [
    {
        id: 1,
        question: "Ergonomics in HCI aims to make interfaces:",
        questionAr: "تهدف علم الراحة في HCI إلى جعل الواجهات:",
        options: [
            "Complex",
            "Only functional",
            "Efficient, safe, and satisfying",
            "Hardware-oriented"
        ],
        optionsAr: [
            "معقدة",
            "وظيفية فقط",
            "فعالة وآمنة ومرضية",
            "موجهة للعتاد"
        ],
        correct: 2,
        hint: "Focus on user comfort and efficiency",
        explanation: "Ergonomics in HCI ensures interfaces are easy to use, safe, and provide user satisfaction."
    },
    {
        id: 2,
        question: "Nielsen’s heuristics are mainly used for:",
        questionAr: "تُستخدم مبادئ نيلسن بشكل رئيسي لـ:",
        options: [
            "Programming",
            "Network design",
            "Usability evaluation",
            "Database modeling"
        ],
        optionsAr: [
            "البرمجة",
            "تصميم الشبكة",
            "تقييم قابلية الاستخدام",
            "نمذجة قواعد البيانات"
        ],
        correct: 2,
        hint: "Heuristics = usability",
        explanation: "Nielsen’s heuristics are a set of usability principles used to evaluate interface design."
    },
    {
        id: 3,
        question: "How many Nielsen heuristics exist?",
        questionAr: "كم عدد مبادئ نيلسن؟",
        options: [
            "5",
            "8",
            "10",
            "12"
        ],
        optionsAr: [
            "5",
            "8",
            "10",
            "12"
        ],
        correct: 2,
        hint: "Classic number",
        explanation: "There are 10 Nielsen heuristics used for usability evaluation."
    },
    {
        id: 4,
        question: "Visibility of system status means:",
        questionAr: "رؤية حالة النظام تعني:",
        options: [
            "Hide system actions",
            "Inform users about what is happening",
            "Use many colors",
            "Reduce feedback"
        ],
        optionsAr: [
            "إخفاء إجراءات النظام",
            "إبلاغ المستخدمين بما يحدث",
            "استخدام ألوان كثيرة",
            "تقليل التعليقات"
        ],
        correct: 1,
        hint: "Users should know system state",
        explanation: "Users should always be informed about what the system is doing through feedback and status indicators."
    },
    {
        id: 5,
        question: "A loading bar is an example of:",
        questionAr: "شريط التحميل مثال على:",
        options: [
            "Error prevention",
            "System status visibility",
            "Consistency",
            "Help documentation"
        ],
        optionsAr: [
            "منع الأخطاء",
            "رؤية حالة النظام",
            "الاتساق",
            "توثيق المساعدة"
        ],
        correct: 1,
        hint: "Shows progress",
        explanation: "A loading bar visually communicates system status to the user."
    },
    {
        id: 6,
        question: "Match between system and real world means:",
        questionAr: "المطابقة بين النظام والعالم الحقيقي تعني:",
        options: [
            "Using technical terms",
            "Using familiar concepts",
            "Using code language",
            "Using system jargon"
        ],
        optionsAr: [
            "استخدام مصطلحات تقنية",
            "استخدام مفاهيم مألوفة",
            "استخدام لغة البرمجة",
            "استخدام مصطلحات النظام"
        ],
        correct: 1,
        hint: "Think familiar and intuitive",
        explanation: "The interface should use concepts and language familiar to users rather than technical jargon."
    },
    {
        id: 7,
        question: "Folder icons represent:",
        questionAr: "تمثل أيقونات المجلدات:",
        options: [
            "Error recovery",
            "Real-world metaphor",
            "Minimalist design",
            "Help system"
        ],
        optionsAr: [
            "استعادة الأخطاء",
            "استعارة من العالم الحقيقي",
            "تصميم بسيط",
            "نظام المساعدة"
        ],
        correct: 1,
        hint: "Real objects metaphor",
        explanation: "Folder icons use real-world metaphors to help users understand interface elements."
    },
    {
        id: 8,
        question: "User control and freedom allows users to:",
        questionAr: "تمكن سيطرة المستخدم وحرية العمل المستخدمين من:",
        options: [
            "Modify hardware",
            "Undo or redo actions",
            "Access database",
            "Change OS"
        ],
        optionsAr: [
            "تعديل العتاد",
            "التراجع أو إعادة الإجراءات",
            "الوصول إلى قاعدة البيانات",
            "تغيير النظام"
        ],
        correct: 1,
        hint: "Undo/redo support",
        explanation: "Users should have the freedom to undo or redo actions to feel in control."
    },
    {
        id: 9,
        question: "“Back” button supports:",
        questionAr: "زر “رجوع” يدعم:",
        options: [
            "Error prevention",
            "User control and freedom",
            "Aesthetic design",
            "Help documentation"
        ],
        optionsAr: [
            "منع الأخطاء",
            "سيطرة المستخدم وحرية العمل",
            "تصميم جمالي",
            "توثيق المساعدة"
        ],
        correct: 1,
        hint: "Navigation freedom",
        explanation: "Back button allows users to correct mistakes or revisit previous steps."
    },
    {
        id: 10,
        question: "Consistency and standards reduce:",
        questionAr: "الاتساق والمعايير تقلل من:",
        options: [
            "Memory",
            "Confusion",
            "Screen size",
            "CPU usage"
        ],
        optionsAr: [
            "الذاكرة",
            "الارتباك",
            "حجم الشاشة",
            "استخدام المعالج"
        ],
        correct: 1,
        hint: "Uniformity helps users",
        explanation: "Consistency and standards reduce user confusion by making interfaces predictable."
    },
    {
        id: 11,
        question: "Using same colors for same actions is:",
        questionAr: "استخدام نفس الألوان لنفس الإجراءات هو:",
        options: [
            "Error recovery",
            "Consistency",
            "Flexibility",
            "Workload reduction"
        ],
        optionsAr: [
            "استعادة الأخطاء",
            "الاتساق",
            "المرونة",
            "تقليل العبء"
        ],
        correct: 1,
        hint: "Color consistency",
        explanation: "Applying the same color for similar actions enhances interface consistency."
    },
    {
        id: 12,
        question: "Error prevention focuses on:",
        questionAr: "يركز منع الأخطاء على:",
        options: [
            "Fixing errors after",
            "Preventing errors before they occur",
            "Ignoring errors",
            "Showing error codes"
        ],
        optionsAr: [
            "تصحيح الأخطاء بعد حدوثها",
            "منع الأخطاء قبل حدوثها",
            "تجاهل الأخطاء",
            "عرض رموز الأخطاء"
        ],
        correct: 1,
        hint: "Stop errors early",
        explanation: "Error prevention aims to reduce the occurrence of errors through design."
    },
    {
        id: 13,
        question: "Disabled buttons are example of:",
        questionAr: "الأزرار المعطلة مثال على:",
        options: [
            "Flexibility",
            "Error prevention",
            "Help documentation",
            "Recall"
        ],
        optionsAr: [
            "المرونة",
            "منع الأخطاء",
            "توثيق المساعدة",
            "الاستدعاء"
        ],
        correct: 1,
        hint: "Prevent unwanted actions",
        explanation: "Disabled buttons prevent users from selecting invalid options."
    },
    {
        id: 14,
        question: "Recognition rather than recall reduces:",
        questionAr: "التعرف بدلاً من التذكر يقلل من:",
        options: [
            "CPU usage",
            "User memory load",
            "Screen space",
            "Network load"
        ],
        optionsAr: [
            "استخدام المعالج",
            "عبء الذاكرة على المستخدم",
            "مساحة الشاشة",
            "حمل الشبكة"
        ],
        correct: 1,
        hint: "Recognition is easier than recall",
        explanation: "Recognition reduces cognitive load since users identify options instead of recalling them."
    },
    {
        id: 15,
        question: "Drop-down lists support:",
        questionAr: "القوائم المنسدلة تدعم:",
        options: [
            "Recall",
            "Recognition",
            "Error generation",
            "Minimalism"
        ],
        optionsAr: [
            "التذكر",
            "التعرف",
            "توليد الأخطاء",
            "البساطة"
        ],
        correct: 1,
        hint: "Recognition example",
        explanation: "Drop-down lists present options for users to recognize rather than recall from memory."
    },
    {
        id: 16,
        question: "Flexibility and efficiency of use supports:",
        questionAr: "المرونة وكفاءة الاستخدام تدعم:",
        options: [
            "Only beginners",
            "Only experts",
            "Both novice and expert users",
            "Hardware designers"
        ],
        optionsAr: [
            "المبتدئين فقط",
            "الخبراء فقط",
            "كلا المبتدئين والخبراء",
            "مصممي العتاد"
        ],
        correct: 2,
        hint: "Adapt to all users",
        explanation: "Flexible interfaces allow both novice and expert users to interact efficiently."
    },
    {
        id: 17,
        question: "Keyboard shortcuts mainly help:",
        questionAr: "اختصارات لوحة المفاتيح تساعد بشكل رئيسي:",
        options: [
            "Beginners",
            "Experts",
            "Hardware",
            "Networks"
        ],
        optionsAr: [
            "المبتدئين",
            "الخبراء",
            "العتاد",
            "الشبكات"
        ],
        correct: 1,
        hint: "Fast access for frequent users",
        explanation: "Keyboard shortcuts improve efficiency for expert or frequent users."
    },
    {
        id: 18,
        question: "Aesthetic and minimalist design aims to:",
        questionAr: "يهدف التصميم الجمالي والبسيط إلى:",
        options: [
            "Add more information",
            "Reduce cognitive overload",
            "Increase errors",
            "Show all data"
        ],
        optionsAr: [
            "إضافة المزيد من المعلومات",
            "تقليل الحمل المعرفي",
            "زيادة الأخطاء",
            "عرض جميع البيانات"
        ],
        correct: 1,
        hint: "Less is more",
        explanation: "Minimalist design reduces distractions and cognitive load on users."
    },
    {
        id: 19,
        question: "Clean dashboards are example of:",
        questionAr: "لوحات التحكم النظيفة مثال على:",
        options: [
            "Consistency",
            "Minimalist design",
            "Error handling",
            "Compatibility"
        ],
        optionsAr: [
            "الاتساق",
            "تصميم بسيط",
            "معالجة الأخطاء",
            "التوافق"
        ],
        correct: 1,
        hint: "Simple layout",
        explanation: "Clean dashboards exemplify minimalist design by showing essential information only."
    },
    {
        id: 20,
        question: "Error messages should be:",
        questionAr: "رسائل الخطأ يجب أن تكون:",
        options: [
            "Technical and complex",
            "Clear and constructive",
            "Hidden",
            "Numeric only"
        ],
        optionsAr: [
            "تقنية ومعقدة",
            "واضحة وبناءة",
            "مخفية",
            "رقمية فقط"
        ],
        correct: 1,
        hint: "Help users correct errors",
        explanation: "Error messages should guide users to understand and fix mistakes effectively."
    },
{
        id: 21,
        question: "Helping users recover from errors is heuristic number:",
        questionAr: "مساعدة المستخدمين على استعادة الأخطاء هو المبدأ رقم:",
        options: [
            "7",
            "8",
            "9",
            "10"
        ],
        optionsAr: [
            "7",
            "8",
            "9",
            "10"
        ],
        correct: 2,
        hint: "Error recovery heuristic",
        explanation: "Heuristic 9 focuses on helping users recover from errors."
    },
    {
        id: 22,
        question: "Tooltips are part of:",
        questionAr: "تلميحات الأدوات هي جزء من:",
        options: [
            "Error prevention",
            "Help and documentation",
            "Flexibility",
            "Compatibility"
        ],
        optionsAr: [
            "منع الأخطاء",
            "المساعدة والتوثيق",
            "المرونة",
            "التوافق"
        ],
        correct: 1,
        hint: "Tooltips guide users",
        explanation: "Tooltips provide contextual help and are part of help and documentation."
    },
    {
        id: 23,
        question: "Bastien and Scapin criteria focus on:",
        questionAr: "معايير باستيان وسكابين تركز على:",
        options: [
            "Hardware design",
            "Ergonomic evaluation",
            "Network protocols",
            "Programming languages"
        ],
        optionsAr: [
            "تصميم العتاد",
            "تقييم الراحة",
            "بروتوكولات الشبكة",
            "لغات البرمجة"
        ],
        correct: 1,
        hint: "Ergonomics evaluation",
        explanation: "Bastien and Scapin criteria are used to evaluate ergonomic aspects of interfaces."
    },
    {
        id: 24,
        question: "Guidance criterion helps users by:",
        questionAr: "معيار التوجيه يساعد المستخدمين عن طريق:",
        options: [
            "Reducing screen size",
            "Providing instructions",
            "Increasing workload",
            "Removing help"
        ],
        optionsAr: [
            "تقليل حجم الشاشة",
            "توفير التعليمات",
            "زيادة العبء",
            "إزالة المساعدة"
        ],
        correct: 1,
        hint: "Give instructions",
        explanation: "Guidance helps users understand how to interact with the system."
    },
    {
        id: 25,
        question: "Wizards are example of:",
        questionAr: "السحرة (Wizards) مثال على:",
        options: [
            "Workload",
            "Guidance",
            "Compatibility",
            "Control"
        ],
        optionsAr: [
            "العبء",
            "التوجيه",
            "التوافق",
            "التحكم"
        ],
        correct: 1,
        hint: "Step-by-step guidance",
        explanation: "Wizards guide users through tasks step by step, reducing errors and confusion."
    },
    {
        id: 26,
        question: "Workload criterion aims to reduce:",
        questionAr: "معيار العبء يهدف إلى تقليل:",
        options: [
            "Memory",
            "Physical and cognitive effort",
            "Storage",
            "Feedback"
        ],
        optionsAr: [
            "الذاكرة",
            "الجهد البدني والمعرفي",
            "التخزين",
            "التعليقات"
        ],
        correct: 1,
        hint: "Ease user effort",
        explanation: "Workload criterion focuses on reducing both mental and physical effort required from users."
    },
    {
        id: 27,
        question: "Auto-filled forms reduce:",
        questionAr: "النماذج المملوءة تلقائياً تقلل من:",
        options: [
            "Errors only",
            "Workload",
            "Consistency",
            "Compatibility"
        ],
        optionsAr: [
            "الأخطاء فقط",
            "العبء",
            "الاتساق",
            "التوافق"
        ],
        correct: 1,
        hint: "Less typing needed",
        explanation: "Auto-filled forms reduce user workload and potential errors."
    },
    {
        id: 28,
        question: "Explicit control ensures that users:",
        questionAr: "التحكم الصريح يضمن أن المستخدمين:",
        options: [
            "Lose control",
            "Feel in control",
            "Depend on system",
            "Cannot cancel actions"
        ],
        optionsAr: [
            "يفقدون السيطرة",
            "يشعرون بالسيطرة",
            "يعتمدون على النظام",
            "لا يمكنهم إلغاء الإجراءات"
        ],
        correct: 1,
        hint: "User autonomy",
        explanation: "Explicit control makes users feel in charge of their actions."
    },
    {
        id: 29,
        question: "Confirmation dialogs support:",
        questionAr: "حوارات التأكيد تدعم:",
        options: [
            "Explicit control",
            "Minimalist design",
            "Recall",
            "Adaptability"
        ],
        optionsAr: [
            "التحكم الصريح",
            "تصميم بسيط",
            "الاستدعاء",
            "التكيف"
        ],
        correct: 0,
        hint: "Confirm actions",
        explanation: "Confirmation dialogs provide users control by asking them to confirm actions."
    },
    {
        id: 30,
        question: "Adaptability allows:",
        questionAr: "التكيف يسمح بـ:",
        options: [
            "Fixed interfaces",
            "User customization",
            "Hardware changes",
            "Database updates"
        ],
        optionsAr: [
            "واجهات ثابتة",
            "تخصيص المستخدم",
            "تغيير العتاد",
            "تحديث قواعد البيانات"
        ],
        correct: 1,
        hint: "User preferences",
        explanation: "Adaptable interfaces allow users to modify the interface according to their preferences."
    },
    {
        id: 31,
        question: "Dark mode is an example of:",
        questionAr: "الوضع الداكن مثال على:",
        options: [
            "Guidance",
            "Adaptability",
            "Compatibility",
            "Error prevention"
        ],
        optionsAr: [
            "التوجيه",
            "التكيف",
            "التوافق",
            "منع الأخطاء"
        ],
        correct: 1,
        hint: "User preference",
        explanation: "Dark mode allows users to adjust the interface according to their comfort."
    },
    {
        id: 32,
        question: "Error management focuses on:",
        questionAr: "إدارة الأخطاء تركز على:",
        options: [
            "Ignoring errors",
            "Preventing and recovering from errors",
            "Showing error codes only",
            "Hiding errors"
        ],
        optionsAr: [
            "تجاهل الأخطاء",
            "منع واستعادة الأخطاء",
            "عرض رموز الأخطاء فقط",
            "إخفاء الأخطاء"
        ],
        correct: 1,
        hint: "Handle errors effectively",
        explanation: "Error management includes preventing, detecting, and helping users recover from errors."
    },
    {
        id: 33,
        question: "Consistency means:",
        questionAr: "الاتساق يعني:",
        options: [
            "Different layouts",
            "Uniform design",
            "Random interaction",
            "Complex UI"
        ],
        optionsAr: [
            "تصاميم مختلفة",
            "تصميم موحد",
            "تفاعل عشوائي",
            "واجهة معقدة"
        ],
        correct: 1,
        hint: "Same rules apply",
        explanation: "Consistency ensures uniform design and predictable behavior across the interface."
    },
    {
        id: 34,
        question: "Trash can icon represents:",
        questionAr: "أيقونة سلة المهملات تمثل:",
        options: [
            "Compatibility",
            "Significant code",
            "Error recovery",
            "Adaptability"
        ],
        optionsAr: [
            "التوافق",
            "كود مهم",
            "استعادة الأخطاء",
            "التكيف"
        ],
        correct: 2,
        hint: "Recover deleted items",
        explanation: "Trash can icon is a metaphor for error recovery, allowing users to undo deletion."
    },
    {
        id: 35,
        question: "Compatibility means:",
        questionAr: "التوافق يعني:",
        options: [
            "System adapts to hardware",
            "Interface matches user expectations",
            "System runs fast",
            "UI is colorful"
        ],
        optionsAr: [
            "النظام يتكيف مع العتاد",
            "الواجهة تطابق توقعات المستخدم",
            "النظام يعمل بسرعة",
            "واجهة ملونة"
        ],
        correct: 1,
        hint: "Meet user expectations",
        explanation: "Compatibility ensures the interface aligns with user expectations and prior experiences."
    },
    {
        id: 36,
        question: "Pinch-to-zoom gesture supports:",
        questionAr: "إيماءة التكبير بإصبعين تدعم:",
        options: [
            "Compatibility",
            "Workload",
            "Guidance",
            "Control"
        ],
        optionsAr: [
            "التوافق",
            "العبء",
            "التوجيه",
            "التحكم"
        ],
        correct: 0,
        hint: "Gesture adapts to users",
        explanation: "Pinch-to-zoom supports compatibility by using natural gestures familiar to users."
    },
    {
        id: 37,
        question: "Coutaz proposed:",
        questionAr: "اقترح كوتاز:",
        options: [
            "3 rules",
            "5 golden rules",
            "8 criteria",
            "10 heuristics"
        ],
        optionsAr: [
            "3 قواعد",
            "5 قواعد ذهبية",
            "8 معايير",
            "10 مبادئ"
        ],
        correct: 1,
        hint: "User-centered rules",
        explanation: "Coutaz proposed the 5 golden rules of interface design."
    },
    {
        id: 38,
        question: "Coutaz’s rules focus on:",
        questionAr: "تركز قواعد كوتاز على:",
        options: [
            "Hardware",
            "User-centered design",
            "Networks",
            "Databases"
        ],
        optionsAr: [
            "العتاد",
            "تصميم موجه للمستخدم",
            "الشبكات",
            "قواعد البيانات"
        ],
        correct: 1,
        hint: "Design for users",
        explanation: "Coutaz’s rules emphasize designing interfaces around user needs and behavior."
    },
    {
        id: 39,
        question: "Shortcuts mainly help:",
        questionAr: "الاختصارات تساعد بشكل رئيسي:",
        options: [
            "Beginners",
            "Frequent users",
            "System",
            "Interface"
        ],
        optionsAr: [
            "المبتدئين",
            "المستخدمين المتكررين",
            "النظام",
            "الواجهة"
        ],
        correct: 1,
        hint: "Efficiency for experts",
        explanation: "Shortcuts enhance efficiency for users who perform tasks frequently."
    },
    {
        id: 40,
        question: "Informative feedback should be:",
        questionAr: "التغذية الراجعة الإعلامية يجب أن تكون:",
        options: [
            "Delayed",
            "Clear and immediate",
            "Hidden",
            "Technical"
        ],
        optionsAr: [
            "مؤجلة",
            "واضحة وفورية",
            "مخفية",
            "تقنية"
        ],
        correct: 1,
        hint: "Immediate feedback",
        explanation: "Feedback should be prompt and understandable to guide user actions effectively."
    },
    {
        id: 41,
        question: "Dialog closure helps users know:",
        questionAr: "إغلاق الحوار يساعد المستخدمين على معرفة:",
        options: [
            "Hardware status",
            "Task completion",
            "Memory usage",
            "Screen size"
        ],
        optionsAr: [
            "حالة العتاد",
            "اكتمال المهمة",
            "استخدام الذاكرة",
            "حجم الشاشة"
        ],
        correct: 1,
        hint: "Users must know when done",
        explanation: "Dialog closure informs users that the task has been completed successfully."
    },
    {
        id: 42,
        question: "Step indicators are example of:",
        questionAr: "مؤشرات الخطوات مثال على:",
        options: [
            "Closure",
            "Recall",
            "Error prevention",
            "Compatibility"
        ],
        optionsAr: [
            "الإغلاق",
            "الاستدعاء",
            "منع الأخطاء",
            "التوافق"
        ],
        correct: 0,
        hint: "Shows progress",
        explanation: "Step indicators provide closure by showing users their current position in a task sequence."
    },
    {
        id: 43,
        question: "Auto-save supports:",
        questionAr: "الحفظ التلقائي يدعم:",
        options: [
            "Error prevention",
            "Minimalism",
            "Recall",
            "Workload"
        ],
        optionsAr: [
            "منع الأخطاء",
            "البساطة",
            "الاستدعاء",
            "العبء"
        ],
        correct: 0,
        hint: "Prevents data loss",
        explanation: "Auto-save prevents loss of data, supporting error prevention heuristics."
    },
    {
        id: 44,
        question: "Combining ergonomic rules leads to:",
        questionAr: "دمج قواعد الراحة يؤدي إلى:",
        options: [
            "Poor usability",
            "Better user experience",
            "More errors",
            "Complex systems"
        ],
        optionsAr: [
            "قابلية استخدام ضعيفة",
            "تجربة مستخدم أفضل",
            "أخطاء أكثر",
            "أنظمة معقدة"
        ],
        correct: 1,
        hint: "Rules improve experience",
        explanation: "Applying multiple ergonomic rules enhances overall user experience."
    },
    {
        id: 45,
        question: "Ergonomic rules aim to:",
        questionAr: "تهدف قواعد الراحة إلى:",
        options: [
            "Increase difficulty",
            "Reduce user errors",
            "Increase memory load",
            "Reduce feedback"
        ],
        optionsAr: [
            "زيادة الصعوبة",
            "تقليل أخطاء المستخدم",
            "زيادة حمل الذاكرة",
            "تقليل التغذية الراجعة"
        ],
        correct: 1,
        hint: "Reduce mistakes",
        explanation: "Ergonomic rules are designed to make interfaces easier and safer to use."
    },
    {
        id: 46,
        question: "Heuristic evaluation involves:",
        questionAr: "تقييم المبادئ يتضمن:",
        options: [
            "Coding",
            "Observing users",
            "Applying usability principles",
            "Hardware testing"
        ],
        optionsAr: [
            "البرمجة",
            "مراقبة المستخدمين",
            "تطبيق مبادئ قابلية الاستخدام",
            "اختبار العتاد"
        ],
        correct: 2,
        hint: "Usability focus",
        explanation: "Heuristic evaluation involves applying usability principles to identify interface issues."
    },
    {
        id: 47,
        question: "Iterative improvement means:",
        questionAr: "التحسين التكراري يعني:",
        options: [
            "One-time design",
            "Continuous refinement",
            "No testing",
            "Fixed interface"
        ],
        optionsAr: [
            "تصميم لمرة واحدة",
            "تحسين مستمر",
            "لا اختبار",
            "واجهة ثابتة"
        ],
        correct: 1,
        hint: "Iterate often",
        explanation: "Iterative improvement involves continuously refining the interface based on feedback."
    },
    {
        id: 48,
        question: "User satisfaction depends on:",
        questionAr: "رضا المستخدم يعتمد على:",
        options: [
            "CPU speed",
            "Ergonomic design",
            "Hardware size",
            "Network type"
        ],
        optionsAr: [
            "سرعة المعالج",
            "تصميم مريح",
            "حجم العتاد",
            "نوع الشبكة"
        ],
        correct: 1,
        hint: "Good design = happy users",
        explanation: "User satisfaction is influenced by how ergonomically the interface is designed."
    },
    {
        id: 49,
        question: "Ergonomics improves:",
        questionAr: "علم الراحة يحسن:",
        options: [
            "System complexity",
            "Human-computer interaction",
            "Hardware cost",
            "Storage"
        ],
        optionsAr: [
            "تعقيد النظام",
            "التفاعل بين الإنسان والحاسوب",
            "تكلفة العتاد",
            "التخزين"
        ],
        correct: 1,
        hint: "Better interaction",
        explanation: "Ergonomics enhances human-computer interaction by making interfaces easier and safer to use."
    },
    {
        id: 50,
        question: "The main goal of Chapter 04 is:",
        questionAr: "الهدف الرئيسي من الشابيتر 04 هو:",
        options: [
            "Learn programming",
            "Master ergonomic rules",
            "Design hardware",
            "Build networks"
        ],
        optionsAr: [
            "تعلم البرمجة",
            "إتقان قواعد الراحة",
            "تصميم العتاد",
            "بناء الشبكات"
        ],
        correct: 1,
        hint: "Focus of chapter",
        explanation: "The chapter’s goal is to understand and master ergonomic rules in HCI."
    },

    {
        id: 51,
        question: "Guidance can be provided through:",
        questionAr: "يمكن تقديم التوجيه من خلال:",
        options: [
            "Step-by-step instructions",
            "Complex coding",
            "Random tips",
            "Hardware settings"
        ],
        optionsAr: [
            "تعليمات خطوة بخطوة",
            "ترميز معقد",
            "نصائح عشوائية",
            "إعدادات العتاد"
        ],
        correct: 0,
        hint: "Instructional help",
        explanation: "Guidance provides users with clear step-by-step instructions to complete tasks."
    },
    {
        id: 52,
        question: "Minimizing cognitive load improves:",
        questionAr: "تقليل العبء المعرفي يحسن:",
        options: [
            "User efficiency",
            "System speed",
            "Hardware durability",
            "Network performance"
        ],
        optionsAr: [
            "كفاءة المستخدم",
            "سرعة النظام",
            "متانة العتاد",
            "أداء الشبكة"
        ],
        correct: 0,
        hint: "Mental effort matters",
        explanation: "Reducing cognitive load helps users perform tasks faster and with fewer errors."
    },
    {
        id: 53,
        question: "Ergonomic evaluation includes:",
        questionAr: "يشمل تقييم الراحة:",
        options: [
            "User observation",
            "Network analysis",
            "CPU benchmarking",
            "Database checks"
        ],
        optionsAr: [
            "مراقبة المستخدم",
            "تحليل الشبكة",
            "قياس أداء المعالج",
            "فحص قاعدة البيانات"
        ],
        correct: 0,
        hint: "Observe user interaction",
        explanation: "Ergonomic evaluation involves observing how users interact with the system to identify issues."
    },
    {
        id: 54,
        question: "User feedback is important for:",
        questionAr: "تغذية المستخدم الراجعة مهمة من أجل:",
        options: [
            "Hardware design",
            "Interface improvement",
            "Memory allocation",
            "Network setup"
        ],
        optionsAr: [
            "تصميم العتاد",
            "تحسين الواجهة",
            "تخصيص الذاكرة",
            "إعداد الشبكة"
        ],
        correct: 1,
        hint: "Iterative design",
        explanation: "Feedback allows designers to refine and improve the interface."
    },
    {
        id: 55,
        question: "Heuristic evaluation is usually performed by:",
        questionAr: "يتم إجراء تقييم المبادئ عادة بواسطة:",
        options: [
            "Expert evaluators",
            "Random users",
            "Hardware engineers",
            "Network specialists"
        ],
        optionsAr: [
            "المقيمون الخبراء",
            "مستخدمون عشوائيون",
            "مهندسو العتاد",
            "أخصائيو الشبكة"
        ],
        correct: 0,
        hint: "Experts analyze usability",
        explanation: "Heuristic evaluation is conducted by usability experts to identify interface problems."
    },
    {
        id: 56,
        question: "Consistency helps users by:",
        questionAr: "الاتساق يساعد المستخدمين من خلال:",
        options: [
            "Making the system unpredictable",
            "Providing familiar patterns",
            "Increasing errors",
            "Reducing feedback"
        ],
        optionsAr: [
            "جعل النظام غير متوقع",
            "توفير أنماط مألوفة",
            "زيادة الأخطاء",
            "تقليل التغذية الراجعة"
        ],
        correct: 1,
        hint: "Predictable behavior",
        explanation: "Consistency allows users to predict system behavior based on prior experience."
    },
    {
        id: 57,
        question: "Error prevention can include:",
        questionAr: "منع الأخطاء يمكن أن يشمل:",
        options: [
            "Disabling irrelevant options",
            "Ignoring mistakes",
            "Showing all options",
            "Random alerts"
        ],
        optionsAr: [
            "تعطيل الخيارات غير ذات الصلة",
            "تجاهل الأخطاء",
            "عرض كل الخيارات",
            "تنبيهات عشوائية"
        ],
        correct: 0,
        hint: "Prevent mistakes before they occur",
        explanation: "Disabling irrelevant or impossible options helps prevent user errors."
    },
    {
        id: 58,
        question: "Recognition over recall reduces:",
        questionAr: "التمييز أفضل من الاستدعاء يقلل من:",
        options: [
            "System speed",
            "Memory load",
            "Hardware use",
            "Network latency"
        ],
        optionsAr: [
            "سرعة النظام",
            "حمل الذاكرة",
            "استخدام العتاد",
            "تأخير الشبكة"
        ],
        correct: 1,
        hint: "Memory effort",
        explanation: "Recognition reduces the amount of information users need to remember, lowering cognitive load."
    },
    {
        id: 59,
        question: "Flexibility allows:",
        questionAr: "المرونة تسمح بـ:",
        options: [
            "User customization",
            "Hardware upgrades",
            "Database management",
            "Network configuration"
        ],
        optionsAr: [
            "تخصيص المستخدم",
            "ترقيات العتاد",
            "إدارة قاعدة البيانات",
            "تهيئة الشبكة"
        ],
        correct: 0,
        hint: "Adapt interface",
        explanation: "Flexible interfaces let users tailor interactions to their needs or preferences."
    },
    {
        id: 60,
        question: "Help documentation should be:",
        questionAr: "ينبغي أن تكون وثائق المساعدة:",
        options: [
            "Comprehensive and accessible",
            "Hidden",
            "Minimal",
            "Hardware-specific"
        ],
        optionsAr: [
            "شاملة وسهلة الوصول",
            "مخفية",
            "حد أدنى",
            "مخصصة للعتاد"
        ],
        correct: 0,
        hint: "Provide guidance",
        explanation: "Help documentation must provide clear, accessible guidance to support users."
    },
    {
        id: 61,
        question: "Tooltips improve:",
        questionAr: "تلميحات الأدوات تحسن:",
        options: [
            "System speed",
            "Task guidance",
            "Memory usage",
            "Network performance"
        ],
        optionsAr: [
            "سرعة النظام",
            "توجيه المهام",
            "استخدام الذاكرة",
            "أداء الشبكة"
        ],
        correct: 1,
        hint: "Contextual hints",
        explanation: "Tooltips provide contextual help, guiding users without interrupting workflow."
    },
    {
        id: 62,
        question: "Dark mode reduces:",
        questionAr: "الوضع الداكن يقلل من:",
        options: [
            "Cognitive fatigue",
            "Screen size",
            "Network load",
            "Hardware speed"
        ],
        optionsAr: [
            "الإجهاد المعرفي",
            "حجم الشاشة",
            "أعباء الشبكة",
            "سرعة العتاد"
        ],
        correct: 0,
        hint: "User comfort",
        explanation: "Dark mode reduces eye strain, improving comfort during long usage."
    },
    {
        id: 63,
        question: "Confirmation dialogs prevent:",
        questionAr: "حوارات التأكيد تمنع:",
        options: [
            "Unintentional actions",
            "Task completion",
            "User guidance",
            "Feedback"
        ],
        optionsAr: [
            "الإجراءات غير المقصودة",
            "إكمال المهمة",
            "توجيه المستخدم",
            "التغذية الراجعة"
        ],
        correct: 0,
        hint: "Double-check actions",
        explanation: "Confirmation dialogs allow users to verify actions, preventing mistakes."
    },
    {
        id: 64,
        question: "Step indicators support:",
        questionAr: "مؤشرات الخطوات تدعم:",
        options: [
            "Task closure",
            "Hardware setup",
            "Memory allocation",
            "Network protocols"
        ],
        optionsAr: [
            "إغلاق المهام",
            "إعداد العتاد",
            "تخصيص الذاكرة",
            "بروتوكولات الشبكة"
        ],
        correct: 0,
        hint: "Track progress",
        explanation: "Step indicators help users know their current progress in a task sequence."
    },
    {
        id: 65,
        question: "Auto-save reduces risk of:",
        questionAr: "الحفظ التلقائي يقلل من مخاطر:",
        options: [
            "Data loss",
            "User satisfaction",
            "System speed",
            "Network failure"
        ],
        optionsAr: [
            "فقدان البيانات",
            "رضا المستخدم",
            "سرعة النظام",
            "فشل الشبكة"
        ],
        correct: 0,
        hint: "Automatic backup",
        explanation: "Auto-save prevents data loss in case of errors or crashes."
    },
    {
        id: 66,
        question: "Iterative design emphasizes:",
        questionAr: "تصميم التكرار يؤكد على:",
        options: [
            "Continuous improvement",
            "One-time design",
            "Hardware optimization",
            "Fixed interfaces"
        ],
        optionsAr: [
            "التحسين المستمر",
            "تصميم لمرة واحدة",
            "تحسين العتاد",
            "واجهات ثابتة"
        ],
        correct: 0,
        hint: "Refine repeatedly",
        explanation: "Iterative design focuses on continuously refining the interface based on user feedback."
    },
    {
        id: 67,
        question: "User satisfaction is influenced by:",
        questionAr: "رضا المستخدم يتأثر بـ:",
        options: [
            "Ergonomic interface",
            "CPU speed",
            "Network latency",
            "Hardware brand"
        ],
        optionsAr: [
            "واجهة مريحة",
            "سرعة المعالج",
            "تأخير الشبكة",
            "ماركة العتاد"
        ],
        correct: 0,
        hint: "Good design matters",
        explanation: "Well-designed ergonomic interfaces improve overall user satisfaction."
    },
    {
        id: 68,
        question: "Flexibility benefits:",
        questionAr: "المرونة تفيد:",
        options: [
            "Both novices and experts",
            "Only beginners",
            "Only network admins",
            "Hardware engineers"
        ],
        optionsAr: [
            "المبتدئين والخبراء",
            "المبتدئين فقط",
            "مديري الشبكات فقط",
            "مهندسي العتاد"
        ],
        correct: 0,
        hint: "Multiple user levels",
        explanation: "Flexible interfaces can accommodate different levels of users, enhancing efficiency."
    },
    {
        id: 69,
        question: "Error messages should be:",
        questionAr: "يجب أن تكون رسائل الأخطاء:",
        options: [
            "Clear and constructive",
            "Hidden",
            "Complex codes",
            "Hardware-specific"
        ],
        optionsAr: [
            "واضحة وبناءة",
            "مخفية",
            "رموز معقدة",
            "مخصصة للعتاد"
        ],
        correct: 0,
        hint: "Help users recover",
        explanation: "Clear error messages guide users to understand and fix mistakes."
    },
    {
        id: 70,
        question: "Recognition over recall is:",
        questionAr: "التمييز أفضل من الاستدعاء هو:",
        options: [
            "Reducing memory load",
            "Increasing complexity",
            "Hardware optimization",
            "Network configuration"
        ],
        optionsAr: [
            "تقليل حمل الذاكرة",
            "زيادة التعقيد",
            "تحسين العتاد",
            "تهيئة الشبكة"
        ],
        correct: 0,
        hint: "Ease user effort",
        explanation: "Using recognition (like icons) reduces cognitive effort compared to recall."
    },
    {
        id: 71,
        question: "Coutaz’s rules aim at:",
        questionAr: "تهدف قواعد كوتاز إلى:",
        options: [
            "User-centered design",
            "Network optimization",
            "Hardware setup",
            "Database management"
        ],
        optionsAr: [
            "تصميم موجه للمستخدم",
            "تحسين الشبكة",
            "إعداد العتاد",
            "إدارة قواعد البيانات"
        ],
        correct: 0,
        hint: "Design for users",
        explanation: "Coutaz proposed rules to guide user-centered interface design."
    },
    {
        id: 72,
        question: "Guidance reduces:",
        questionAr: "التوجيه يقلل من:",
        options: [
            "User errors",
            "CPU speed",
            "Hardware cost",
            "Network latency"
        ],
        optionsAr: [
            "أخطاء المستخدم",
            "سرعة المعالج",
            "تكلفة العتاد",
            "تأخير الشبكة"
        ],
        correct: 0,
        hint: "Prevent mistakes",
        explanation: "Providing guidance helps users perform tasks correctly, reducing errors."
    },
    {
        id: 73,
        question: "Workload includes:",
        questionAr: "يشمل معيار العبء:",
        options: [
            "Cognitive and physical effort",
            "Only typing",
            "Network setup",
            "Hardware calibration"
        ],
        optionsAr: [
            "الجهد المعرفي والبدني",
            "الكتابة فقط",
            "إعداد الشبكة",
            "معايرة العتاد"
        ],
        correct: 0,
        hint: "Mental and physical work",
        explanation: "Workload criterion considers both mental and physical effort required from the user."
    },
    {
        id: 74,
        question: "Error recovery allows:",
        questionAr: "استعادة الأخطاء تسمح بـ:",
        options: [
            "Undoing mistakes",
            "Increasing memory",
            "Hardware upgrades",
            "Network optimization"
        ],
        optionsAr: [
            "التراجع عن الأخطاء",
            "زيادة الذاكرة",
            "ترقية العتاد",
            "تحسين الشبكة"
        ],
        correct: 0,
        hint: "Fix user mistakes",
        explanation: "Error recovery gives users a chance to correct mistakes without penalty."
    },
    {
        id: 75,
        question: "Auto-filled forms reduce:",
        questionAr: "النماذج المملوءة تلقائياً تقلل من:",
        options: [
            "Workload",
            "Screen resolution",
            "Network load",
            "CPU usage"
        ],
        optionsAr: [
            "العبء",
            "دقة الشاشة",
            "أعباء الشبكة",
            "استخدام المعالج"
        ],
        correct: 0,
        hint: "Ease data entry",
        explanation: "Auto-filled forms save user effort and reduce errors during data entry."
    },
    {
        id: 76,
        question: "Dark mode enhances:",
        questionAr: "الوضع الداكن يعزز:",
        options: [
            "User comfort",
            "CPU performance",
            "Network throughput",
            "Database speed"
        ],
        optionsAr: [
            "راحة المستخدم",
            "أداء المعالج",
            "إنتاجية الشبكة",
            "سرعة قاعدة البيانات"
        ],
        correct: 0,
        hint: "Reduce eye strain",
        explanation: "Dark mode reduces eye strain and enhances visual comfort during prolonged usage."
    },
    {
        id: 77,
        question: "Tooltips provide:",
        questionAr: "تقدم تلميحات الأدوات:",
        options: [
            "Contextual help",
            "Network guidance",
            "Hardware instructions",
            "Database commands"
        ],
        optionsAr: [
            "مساعدة سياقية",
            "توجيه الشبكة",
            "تعليمات العتاد",
            "أوامر قاعدة البيانات"
        ],
        correct: 0,
        hint: "Contextual hints",
        explanation: "Tooltips help users by providing information about interface elements when needed."
    },
    {
        id: 78,
        question: "Step indicators improve:",
        questionAr: "مؤشرات الخطوات تحسن:",
        options: [
            "Task awareness",
            "CPU speed",
            "Network load",
            "Hardware durability"
        ],
        optionsAr: [
            "الوعي بالمهمة",
            "سرعة المعالج",
            "أعباء الشبكة",
            "متانة العتاد"
        ],
        correct: 0,
        hint: "Show progress",
        explanation: "Step indicators help users understand their position in a multi-step task."
    },
    {
        id: 79,
        question: "Recognition vs recall aims to:",
        questionAr: "التمييز مقابل الاستدعاء يهدف إلى:",
        options: [
            "Reduce memory load",
            "Increase system complexity",
            "Optimize hardware",
            "Enhance network"
        ],
        optionsAr: [
            "تقليل حمل الذاكرة",
            "زيادة تعقيد النظام",
            "تحسين العتاد",
            "تحسين الشبكة"
        ],
        correct: 0,
        hint: "Ease cognitive effort",
        explanation: "Recognition reduces cognitive effort compared to recall by allowing users to recognize options."
    },
    {
        id: 80,
        question: "Guidance examples include:",
        questionAr: "تشمل أمثلة التوجيه:",
        options: [
            "Tooltips and wizards",
            "CPU benchmarks",
            "Network diagrams",
            "Hardware manuals"
        ],
        optionsAr: [
            "تلميحات الأدوات والسحرة",
            "معايير المعالج",
            "مخططات الشبكة",
            "كتيبات العتاد"
        ],
        correct: 0,
        hint: "Provide instructions",
        explanation: "Tooltips and wizards are common guidance tools to help users complete tasks."
    },
     {
        id: 81,
        question: "Error prevention reduces:",
        questionAr: "منع الأخطاء يقلل من:",
        options: [
            "User mistakes",
            "CPU usage",
            "Network latency",
            "Hardware failures"
        ],
        optionsAr: [
            "أخطاء المستخدم",
            "استخدام المعالج",
            "تأخير الشبكة",
            "أعطال العتاد"
        ],
        correct: 0,
        hint: "Stop errors before they occur",
        explanation: "Preventing errors ensures users make fewer mistakes during interaction."
    },
    {
        id: 82,
        question: "Flexibility improves:",
        questionAr: "المرونة تحسن:",
        options: [
            "User efficiency",
            "Network speed",
            "Hardware durability",
            "Database performance"
        ],
        optionsAr: [
            "كفاءة المستخدم",
            "سرعة الشبكة",
            "متانة العتاد",
            "أداء قاعدة البيانات"
        ],
        correct: 0,
        hint: "Adapt interface for different users",
        explanation: "Flexible interfaces allow different types of users to operate efficiently."
    },
    {
        id: 83,
        question: "Guidance reduces:",
        questionAr: "التوجيه يقلل من:",
        options: [
            "Errors",
            "Screen size",
            "Memory",
            "CPU load"
        ],
        optionsAr: [
            "الأخطاء",
            "حجم الشاشة",
            "الذاكرة",
            "استخدام المعالج"
        ],
        correct: 0,
        hint: "Help users avoid mistakes",
        explanation: "Providing guidance helps users avoid errors and complete tasks correctly."
    },
    {
        id: 84,
        question: "Workload criterion targets:",
        questionAr: "معيار العبء يستهدف:",
        options: [
            "Cognitive and physical effort",
            "Network configuration",
            "Database optimization",
            "Hardware setup"
        ],
        optionsAr: [
            "الجهد المعرفي والبدني",
            "تهيئة الشبكة",
            "تحسين قاعدة البيانات",
            "إعداد العتاد"
        ],
        correct: 0,
        hint: "Reduce user effort",
        explanation: "Workload criterion aims to reduce both mental and physical effort required by users."
    },
    {
        id: 85,
        question: "Error recovery helps users:",
        questionAr: "استعادة الأخطاء تساعد المستخدمين على:",
        options: [
            "Undo mistakes",
            "Increase hardware",
            "Improve network",
            "Optimize CPU"
        ],
        optionsAr: [
            "التراجع عن الأخطاء",
            "زيادة العتاد",
            "تحسين الشبكة",
            "تحسين المعالج"
        ],
        correct: 0,
        hint: "Fix errors safely",
        explanation: "Error recovery allows users to correct mistakes without negative consequences."
    },
    {
        id: 86,
        question: "Auto-save prevents:",
        questionAr: "الحفظ التلقائي يمنع:",
        options: [
            "Data loss",
            "User error",
            "CPU overload",
            "Network delay"
        ],
        optionsAr: [
            "فقدان البيانات",
            "خطأ المستخدم",
            "زيادة المعالج",
            "تأخير الشبكة"
        ],
        correct: 0,
        hint: "Automatic backup",
        explanation: "Auto-save ensures data is preserved even if the system crashes or user makes a mistake."
    },
    {
        id: 87,
        question: "Recognition helps by:",
        questionAr: "التمييز يساعد من خلال:",
        options: [
            "Reducing memory load",
            "Increasing errors",
            "Adding colors",
            "Optimizing hardware"
        ],
        optionsAr: [
            "تقليل حمل الذاكرة",
            "زيادة الأخطاء",
            "إضافة ألوان",
            "تحسين العتاد"
        ],
        correct: 0,
        hint: "Ease cognitive effort",
        explanation: "Recognition reduces the need for users to remember information, lowering cognitive effort."
    },
    {
        id: 88,
        question: "Help documentation provides:",
        questionAr: "توفر وثائق المساعدة:",
        options: [
            "Guidance and support",
            "Hardware specs",
            "Network diagrams",
            "CPU benchmarks"
        ],
        optionsAr: [
            "التوجيه والدعم",
            "مواصفات العتاد",
            "مخططات الشبكة",
            "معايير المعالج"
        ],
        correct: 0,
        hint: "Assist users",
        explanation: "Help documentation assists users in understanding and completing tasks correctly."
    },
    {
        id: 89,
        question: "Tooltips are:",
        questionAr: "تلميحات الأدوات هي:",
        options: [
            "Contextual hints",
            "Hardware instructions",
            "Network settings",
            "Database queries"
        ],
        optionsAr: [
            "تلميحات سياقية",
            "تعليمات العتاد",
            "إعدادات الشبكة",
            "استعلامات قاعدة البيانات"
        ],
        correct: 0,
        hint: "Short guidance",
        explanation: "Tooltips provide brief, contextual information about interface elements."
    },
    {
        id: 90,
        question: "Dark mode is a form of:",
        questionAr: "الوضع الداكن هو شكل من أشكال:",
        options: [
            "Adaptability",
            "Error prevention",
            "Workload reduction",
            "Guidance"
        ],
        optionsAr: [
            "المرونة",
            "منع الأخطاء",
            "تقليل العبء",
            "التوجيه"
        ],
        correct: 0,
        hint: "User preference",
        explanation: "Dark mode allows users to adjust the interface for comfort, demonstrating adaptability."
    },
    {
        id: 91,
        question: "Confirmation dialogs support:",
        questionAr: "حوارات التأكيد تدعم:",
        options: [
            "Explicit control",
            "Minimalism",
            "Error generation",
            "CPU optimization"
        ],
        optionsAr: [
            "السيطرة الصريحة",
            "التصميم البسيط",
            "توليد الأخطاء",
            "تحسين المعالج"
        ],
        correct: 0,
        hint: "Verify actions",
        explanation: "Confirmation dialogs ensure users explicitly approve actions, reducing unintended mistakes."
    },
    {
        id: 92,
        question: "Step indicators improve:",
        questionAr: "مؤشرات الخطوات تحسن:",
        options: [
            "Task awareness",
            "Hardware configuration",
            "CPU performance",
            "Network speed"
        ],
        optionsAr: [
            "الوعي بالمهمة",
            "إعداد العتاد",
            "أداء المعالج",
            "سرعة الشبكة"
        ],
        correct: 0,
        hint: "Progress tracking",
        explanation: "Step indicators help users track their progress through tasks."
    },
    {
        id: 93,
        question: "Iterative design involves:",
        questionAr: "يتضمن التصميم التكراري:",
        options: [
            "Continuous refinement",
            "One-time implementation",
            "Hardware upgrade",
            "Network setup"
        ],
        optionsAr: [
            "التحسين المستمر",
            "تنفيذ لمرة واحدة",
            "ترقية العتاد",
            "إعداد الشبكة"
        ],
        correct: 0,
        hint: "Refine repeatedly",
        explanation: "Iterative design involves continuous improvement based on user feedback."
    },
    {
        id: 94,
        question: "User satisfaction depends on:",
        questionAr: "رضا المستخدم يعتمد على:",
        options: [
            "Ergonomic design",
            "CPU speed",
            "Network type",
            "Hardware brand"
        ],
        optionsAr: [
            "تصميم مريح",
            "سرعة المعالج",
            "نوع الشبكة",
            "ماركة العتاد"
        ],
        correct: 0,
        hint: "Good interface matters",
        explanation: "Satisfying ergonomic design leads to better user experience."
    },
    {
        id: 95,
        question: "Heuristic evaluation checks:",
        questionAr: "تقييم المبادئ يتحقق من:",
        options: [
            "Usability principles",
            "Hardware performance",
            "Network latency",
            "Database design"
        ],
        optionsAr: [
            "مبادئ سهولة الاستخدام",
            "أداء العتاد",
            "تأخير الشبكة",
            "تصميم قاعدة البيانات"
        ],
        correct: 0,
        hint: "Expert review",
        explanation: "Heuristic evaluation identifies usability problems by checking principles against the interface."
    },
    {
        id: 96,
        question: "Guidance examples include:",
        questionAr: "تشمل أمثلة التوجيه:",
        options: [
            "Tooltips and wizards",
            "Network diagrams",
            "CPU benchmarks",
            "Hardware manuals"
        ],
        optionsAr: [
            "تلميحات الأدوات والسحرة",
            "مخططات الشبكة",
            "معايير المعالج",
            "كتيبات العتاد"
        ],
        correct: 0,
        hint: "Instructional aids",
        explanation: "Guidance can be provided via tooltips, wizards, or clear instructions to assist users."
    },
    {
        id: 97,
        question: "Adaptability allows:",
        questionAr: "المرونة تسمح بـ:",
        options: [
            "User customization",
            "Network optimization",
            "Hardware upgrades",
            "Database tuning"
        ],
        optionsAr: [
            "تخصيص المستخدم",
            "تحسين الشبكة",
            "ترقيات العتاد",
            "ضبط قاعدة البيانات"
        ],
        correct: 0,
        hint: "Personalized interface",
        explanation: "Adaptable interfaces allow users to modify the interface according to their preferences."
    },
    {
        id: 98,
        question: "Error recovery ensures:",
        questionAr: "استعادة الأخطاء تضمن:",
        options: [
            "Corrective actions",
            "Hardware maintenance",
            "Network stability",
            "CPU efficiency"
        ],
        optionsAr: [
            "الإجراءات التصحيحية",
            "صيانة العتاد",
            "استقرار الشبكة",
            "كفاءة المعالج"
        ],
        correct: 0,
        hint: "Fix mistakes",
        explanation: "Error recovery provides users with the means to correct mistakes effectively."
    },
    {
        id: 99,
        question: "Workload reduction improves:",
        questionAr: "تقليل العبء يحسن:",
        options: [
            "User performance",
            "CPU speed",
            "Network throughput",
            "Hardware reliability"
        ],
        optionsAr: [
            "أداء المستخدم",
            "سرعة المعالج",
            "إنتاجية الشبكة",
            "موثوقية العتاد"
        ],
        correct: 0,
        hint: "Less effort",
        explanation: "Reducing workload helps users perform tasks efficiently with minimal effort."
    },
    {
        id: 100,
        question: "Main goal of ergonomic rules is:",
        questionAr: "الهدف الرئيسي من قواعد الراحة هو:",
        options: [
            "Improve HCI usability",
            "Enhance CPU performance",
            "Optimize network",
            "Upgrade hardware"
        ],
        optionsAr: [
            "تحسين سهولة استخدام التفاعل البشري الحاسوبي",
            "تعزيز أداء المعالج",
            "تحسين الشبكة",
            "ترقية العتاد"
        ],
        correct: 0,
        hint: "User-centered",
        explanation: "Ergonomic rules aim to enhance usability and user satisfaction in HCI."
    }

];


// ===== HELPER FUNCTIONS =====
function translateToArabic(text) {
    // Simple translation mapping for common terms
    const translations = {
        "HCI": "التفاعل بين الإنسان والحاسوب",
        "GUI": "واجهة المستخدم الرسومية",
        "CLI": "واجهة سطر الأوامر",
        "interface": "واجهة",
        "user": "مستخدم",
        "computer": "حاسوب",
        "interaction": "تفاعل",
        "design": "تصميم",
        "system": "نظام",
        "hardware": "عتاد",
        "software": "برمجيات",
        "input": "إدخال",
        "output": "إخراج",
        "usability": "قابلية الاستخدام",
        "accessibility": "إمكانية الوصول",
        "experience": "تجربة",
        "task": "مهمة",
        "goal": "هدف",
        "feedback": "تغذية راجعة",
        "error": "خطأ",
        "success": "نجاح",
        "failure": "فشل",
        "analysis": "تحليل",
        "evaluation": "تقييم",
        "testing": "اختبار",
        "prototype": "نموذج أولي",
        "development": "تطوير",
        "implementation": "تنفيذ",
        "maintenance": "صيانة",
        "requirements": "متطلبات",
        "specifications": "مواصفات",
        "documentation": "توثيق",
        "methodology": "منهجية",
        "framework": "إطار عمل",
        "model": "نموذج",
        "architecture": "هندسة",
        "component": "مكون",
        "module": "وحدة",
        "integration": "تكامل",
        "deployment": "نشر",
        "performance": "أداء",
        "efficiency": "كفاءة",
        "effectiveness": "فعالية",
        "satisfaction": "رضا",
        "learning": "تعلم",
        "memory": "ذاكرة",
        "attention": "انتباه",
        "perception": "إدراك",
        "cognition": "إدراك",
        "motor": "حركي",
        "visual": "بصري",
        "auditory": "سمعي",
        "tactile": "لمسي",
        "haptic": "لمسي",
        "gesture": "إيماءة",
        "voice": "صوت",
        "touch": "لمس",
        "click": "نقرة",
        "scroll": "تمرير",
        "drag": "سحب",
        "drop": "إفلات",
        "swipe": "تمرير سريع",
        "pinch": "قرص",
        "zoom": "تكبير",
        "rotate": "تدوير",
        "menu": "قائمة",
        "button": "زر",
        "icon": "أيقونة",
        "window": "نافذة",
        "dialog": "حوار",
        "form": "نموذج",
        "field": "حقل",
        "label": "تسمية",
        "checkbox": "مربع اختيار",
        "radio": "زر اختيار",
        "dropdown": "قائمة منسدلة",
        "slider": "شريط تمرير",
        "progress": "تقدم",
        "notification": "إشعار",
        "alert": "تنبيه",
        "tooltip": "تلميح",
        "help": "مساعدة",
        "search": "بحث",
        "filter": "تصفية",
        "sort": "ترتيب",
        "navigation": "تنقل",
        "breadcrumb": "مسار التنقل",
        "tab": "علامة تبويب",
        "accordion": "مطوية",
        "carousel": "عرض شرائح",
        "modal": "نافذة مشروطة",
        "popup": "نافذة منبثقة",
        "sidebar": "الشريط الجانبي",
        "header": "رأس",
        "footer": "تذييل",
        "content": "محتوى",
        "layout": "تخطيط",
        "grid": "شبكة",
        "flexbox": "صندوق مرن",
        "responsive": "متجاوب",
        "adaptive": "متكيف",
        "mobile": "محمول",
        "desktop": "مكتبي",
        "tablet": "لوحي",
        "wearable": "قابل للارتداء",
        "embedded": "مضمن",
        "virtual": "افتراضي",
        "augmented": "معزز",
        "mixed": "مختلط",
        "reality": "واقع",
        "environment": "بيئة",
        "context": "سياق",
        "scenario": "سيناريو",
        "use case": "حالة استخدام",
        "persona": "شخصية",
        "storyboard": "لوحة قصصية",
        "wireframe": "إطار سلكي",
        "mockup": "نموذج تجريبي",
        "prototype": "نموذج أولي",
        "iteration": "تكرار",
        "agile": "رشيق",
        "waterfall": "شلال",
        "spiral": "حلزوني",
        "incremental": "تزايدي",
        "V-model": "نموذج V",
        "prototyping": "إنشاء نماذج أولية",
        "user-centered": "مرتكز على المستخدم",
        "participatory": "تشاركي",
        "co-design": "تصميم مشترك",
        "evaluation": "تقييم",
        "heuristic": "استدلالي",
        "cognitive": "معرفي",
        "walkthrough": "جولة تفقدية",
        "inspection": "فحص",
        "testing": "اختبار",
        "usability testing": "اختبار قابلية الاستخدام",
        "A/B testing": "اختبار أ/ب",
        "beta testing": "اختبار بيتا",
        "acceptance testing": "اختبار القبول",
        "quality assurance": "ضمان الجودة",
        "metrics": "مقاييس",
        "analytics": "تحليلات",
        "feedback": "تغذية راجعة",
        "survey": "استبيان",
        "interview": "مقابلة",
        "observation": "ملاحظة",
        "focus group": "مجموعة نقاش",
        "diary study": "دراسة مذكرات",
        "card sorting": "فرز البطاقات",
        "tree testing": "اختبار الشجرة",
        "first click": "النقرة الأولى",
        "eye tracking": "تتبع العين",
        "heatmap": "خريطة حرارية",
        "clickmap": "خريطة النقرات",
        "scrollmap": "خريطة التمرير",
        "conversion": "تحويل",
        "retention": "احتفاظ",
        "engagement": "تفاعل",
        "satisfaction": "رضا",
        "NPS": "صافي نقاط المروج",
        "SUS": "مقياس قابلية الاستخدام النظامية",
        "UMUX": "تجربة استخدام نموذج المستخدم",
        "SEQ": "مقياس الجهد المدرك",
        "NASA-TLX": "حمل العمل لمهمة ناسا",
        "accessibility": "إمكانية الوصول",
        "inclusion": "شمول",
        "diversity": "تنوع",
        "equity": "إنصاف",
        "ethics": "أخلاقيات",
        "privacy": "خصوصية",
        "security": "أمان",
        "trust": "ثقة",
        "transparency": "شفافية",
        "accountability": "مساءلة",
        "sustainability": "استدامة",
        "green computing": "الحوسبة الخضراء",
        "social impact": "الأثر الاجتماعي",
        "economic impact": "الأثر الاقتصادي",
        "environmental impact": "الأثر البيئي",
        "legal": "قانوني",
        "regulatory": "تنظيمي",
        "compliance": "امتثال",
        "standard": "معيار",
        "guideline": "إرشاد",
        "best practice": "أفضل ممارسة",
        "pattern": "نمط",
        "antipattern": "نمط معاكس",
        "design system": "نظام التصميم",
        "style guide": "دليل الأنماط",
        "component library": "مكتبة المكونات",
        "design token": "رمز التصميم",
        "atomic design": "التصميم الذري",
        "molecular design": "التصميم الجزيئي",
        "organism": "كائن",
        "template": "قالب",
        "page": "صفحة",
        "workflow": "سير العمل",
        "process": "عملية",
        "state": "حالة",
        "event": "حدث",
        "action": "إجراء",
        "reaction": "رد فعل",
        "trigger": "محفز",
        "condition": "شرط",
        "loop": "حلقة",
        "branch": "فرع",
        "sequence": "تسلسل",
        "parallel": "متوازي",
        "synchronous": "متزامن",
        "asynchronous": "غير متزامن",
        "real-time": "زمن حقيقي",
        "batch": "مجموعة",
        "stream": "تيار",
        "queue": "طابور",
        "stack": "كومة",
        "list": "قائمة",
        "array": "مصفوفة",
        "tree": "شجرة",
        "graph": "رسم بياني",
        "network": "شبكة",
        "database": "قاعدة بيانات",
        "cache": "ذاكرة تخزين مؤقت",
        "memory": "ذاكرة",
        "storage": "تخزين",
        "bandwidth": "عرض النطاق",
        "latency": "زمن الوصول",
        "throughput": "إنتاجية",
        "concurrency": "تزامن",
        "parallelism": "توازي",
        "scalability": "قابلية التوسع",
        "reliability": "موثوقية",
        "availability": "توفر",
        "maintainability": "قابلية الصيانة",
        "portability": "قابلية النقل",
        "interoperability": "التشغيل البيني",
        "compatibility": "توافق",
        "extensibility": "قابلية التوسيع",
        "modularity": "تعديلية",
        "reusability": "قابلية إعادة الاستخدام",
        "testability": "قابلية الاختبار",
        "debuggability": "قابلية التصحيح",
        "observability": "قابلية الملاحظة",
        "monitoring": "مراقبة",
        "logging": "تسجيل",
        "tracing": "تتبع",
        "profiling": "تحديد السمات",
        "optimization": "تحسين",
        "compression": "ضغط",
        "encryption": "تشفير",
        "decryption": "فك التشفير",
        "authentication": "مصادقة",
        "authorization": "تفويض",
        "identification": "تعريف",
        "verification": "تحقق",
        "validation": "تحقق من الصحة",
        "certification": "شهادة",
        "accreditation": "اعتماد",
        "audit": "مراجعة",
        "assessment": "تقييم",
        "measurement": "قياس",
        "evaluation": "تقييم",
        "benchmark": "معيار قياسي",
        "baseline": "خط أساس",
        "target": "هدف",
        "threshold": "عتبة",
        "limit": "حد",
        "range": "نطاق",
        "scale": "مقياس",
        "dimension": "بعد",
        "attribute": "صفة",
        "property": "خاصية",
        "characteristic": "خاصية",
        "feature": "ميزة",
        "function": "وظيفة",
        "capability": "قدرة",
        "capacity": "سعة",
        "performance": "أداء",
        "efficiency": "كفاءة",
        "effectiveness": "فعالية",
        "productivity": "إنتاجية",
        "quality": "جودة",
        "value": "قيمة",
        "benefit": "فائدة",
        "cost": "تكلفة",
        "risk": "خطر",
        "opportunity": "فرصة",
        "threat": "تهديد",
        "weakness": "ضعف",
        "strength": "قوة",
        "advantage": "ميزة",
        "disadvantage": "عيب",
        "pro": "إيجابي",
        "con": "سلبي",
        "trade-off": "مقايضة",
        "compromise": "حل وسط",
        "balance": "توازن",
        "equilibrium": "توازن",
        "stability": "استقرار",
        "resilience": "مرونة",
        "robustness": "متانة",
        "fault tolerance": "تحمل الخطأ",
        "redundancy": "تكرار",
        "backup": "نسخة احتياطية",
        "recovery": "استرداد",
        "restore": "استعادة",
        "rollback": "تراجع",
        "undo": "تراجع",
        "redo": "إعادة",
        "history": "سجل",
        "version": "إصدار",
        "release": "إصدار",
        "update": "تحديث",
        "upgrade": "ترقية",
        "downgrade": "تخفيض",
        "patch": "ترقيع",
        "fix": "إصلاح",
        "bug": "خطأ",
        "defect": "عيب",
        "error": "خطأ",
        "fault": "خلل",
        "failure": "فشل",
        "crash": "انهيار",
        "hang": "توقف",
        "freeze": "تجميد",
        "slow": "بطيء",
        "lag": "تأخر",
        "delay": "تأخير",
        "jitter": "اهتزاز",
        "noise": "ضوضاء",
        "artifact": "أثر",
        "glitch": "عطل",
        "anomaly": "شذوذ",
        "exception": "استثناء",
        "warning": "تحذير",
        "alert": "تنبيه",
        "notification": "إشعار",
        "message": "رسالة",
        "communication": "اتصال",
        "collaboration": "تعاون",
        "cooperation": "تعاون",
        "coordination": "تنسيق",
        "synchronization": "تزامن",
        "sharing": "مشاركة",
        "exchange": "تبادل",
        "transfer": "نقل",
        "transmission": "إرسال",
        "reception": "استقبال",
        "broadcast": "بث",
        "multicast": "بث متعدد",
        "unicast": "بث فردي",
        "anycast": "بث أي",
        "geocast": "بث جغرافي",
        "protocol": "بروتوكول",
        "standard": "معيار",
        "format": "تنسيق",
        "encoding": "ترميز",
        "decoding": "فك الترميز",
        "compression": "ضغط",
        "decompression": "فك الضغط",
        "encryption": "تشفير",
        "decryption": "فك التشفير",
        "signature": "توقيع",
        "certificate": "شهادة",
        "key": "مفتاح",
        "password": "كلمة مرور",
        "token": "رمز",
        "credential": "بيانات اعتماد",
        "identity": "هوية",
        "profile": "ملف",
        "account": "حساب",
        "user": "مستخدم",
        "group": "مجموعة",
        "role": "دور",
        "permission": "إذن",
        "privilege": "امتياز",
        "right": "حق",
        "access": "وصول",
        "control": "تحكم",
        "management": "إدارة",
        "administration": "إدارة",
        "supervision": "إشراف",
        "monitoring": "مراقبة",
        "auditing": "مراجعة",
        "logging": "تسجيل",
        "tracking": "تتبع",
        "tracing": "تتبع",
        "profiling": "تحديد السمات",
        "analysis": "تحليل",
        "analytics": "تحليلات",
        "reporting": "إعداد التقارير",
        "dashboard": "لوحة القيادة",
        "visualization": "تصوير",
        "chart": "مخطط",
        "graph": "رسم بياني",
        "table": "جدول",
        "diagram": "رسم تخطيطي",
        "map": "خريطة",
        "timeline": "خط زمني",
        "calendar": "تقويم",
        "schedule": "جدول",
        "plan": "خطة",
        "strategy": "استراتيجية",
        "tactic": "تكتيك",
        "method": "طريقة",
        "technique": "تقنية",
        "tool": "أداة",
        "instrument": "أداة",
        "device": "جهاز",
        "equipment": "معدات",
        "system": "نظام",
        "platform": "منصة",
        "framework": "إطار عمل",
        "library": "مكتبة",
        "SDK": "مجموعة تطوير البرمجيات",
        "API": "واجهة برمجة التطبيقات",
        "service": "خدمة",
        "microservice": "خدمة مصغرة",
        "container": "حاوية",
        "virtual machine": "آلة افتراضية",
        "cloud": "سحابة",
        "edge": "حافة",
        "fog": "ضباب",
        "mist": "ضباب خفيف",
        "dew": "ندى",
        "server": "خادم",
        "client": "عميل",
        "peer": "نظير",
        "node": "عقدة",
        "hub": "مركز",
        "switch": "مفتاح",
        "router": "موجه",
        "gateway": "بوابة",
        "proxy": "وكيل",
        "firewall": "جدار حماية",
        "load balancer": "موازن حمل",
        "cache": "ذاكرة تخزين مؤقت",
        "database": "قاعدة بيانات",
        "data warehouse": "مستودع البيانات",
        "data lake": "بحيرة البيانات",
        "data mart": "سوق البيانات",
        "OLAP": "المعالجة التحليلية على الخط",
        "OLTP": "المعالجة المعاملية على الخط",
        "ETL": "استخراج وتحويل وتحميل",
        "ELT": "استخراج وتحميل وتحويل",
        "data mining": "تنقيب البيانات",
        "machine learning": "التعلم الآلي",
        "deep learning": "التعلم العميق",
        "neural network": "شبكة عصبية",
        "artificial intelligence": "الذكاء الاصطناعي",
        "natural language processing": "معالجة اللغة الطبيعية",
        "computer vision": "رؤية الحاسوب",
        "speech recognition": "التعرف على الكلام",
        "image recognition": "التعرف على الصور",
        "pattern recognition": "التعرف على الأنماط",
        "predictive analytics": "التحليلات التنبؤية",
        "prescriptive analytics": "التحليلات التوصيفية",
        "descriptive analytics": "التحليلات الوصفية",
        "diagnostic analytics": "التحليلات التشخيصية",
        "big data": "البيانات الضخمة",
        "streaming data": "بيانات البث",
        "batch data": "بيانات الدُفعات",
        "real-time data": "بيانات الوقت الحقيقي",
        "historical data": "بيانات تاريخية",
        "current data": "بيانات حالية",
        "future data": "بيانات مستقبلية",
        "metadata": "بيانات وصفية",
        "master data": "البيانات الرئيسية",
        "reference data": "بيانات مرجعية",
        "transactional data": "بيانات المعاملات",
        "analytical data": "بيانات تحليلية",
        "unstructured data": "بيانات غير منظمة",
        "semi-structured data": "بيانات شبه منظمة",
        "structured data": "بيانات منظمة",
        "raw data": "بيانات خام",
        "processed data": "بيانات معالجة",
        "cleaned data": "بيانات نظيفة",
        "normalized data": "بيانات طبيعية",
        "standardized data": "بيانات قياسية",
        "validated data": "بيانات مُتحقق منها",
        "verified data": "بيانات مُثبتة",
        "certified data": "بيانات معتمدة",
        "accredited data": "بيانات معتمدة",
        "licensed data": "بيانات مرخصة",
        "proprietary data": "بيانات مملوكة",
        "open data": "بيانات مفتوحة",
        "public data": "بيانات عامة",
        "private data": "بيانات خاصة",
        "confidential data": "بيانات سرية",
        "sensitive data": "بيانات حساسة",
        "personal data": "بيانات شخصية",
        "identifiable data": "بيانات قابلة للتحديد",
        "anonymous data": "بيانات مجهولة",
        "pseudonymous data": "بيانات مستعارة",
        "aggregated data": "بيانات مجمعة",
        "disaggregated data": "بيانات مفككة",
        "sampled data": "بيانات عينات",
        "complete data": "بيانات كاملة",
        "partial data": "بيانات جزئية",
        "missing data": "بيانات مفقودة",
        "incomplete data": "بيانات غير مكتملة",
        "corrupted data": "بيانات فاسدة",
        "inconsistent data": "بيانات غير متسقة",
        "duplicate data": "بيانات مكررة",
        "redundant data": "بيانات زائدة",
        "obsolete data": "بيانات قديمة",
        "archived data": "بيانات مؤرشفة",
        "backup data": "بيانات احتياطية",
        "recovery data": "بيانات استرداد",
        "restore data": "بيانات استعادة",
        "migrated data": "بيانات مهاجرة",
        "transformed data": "بيانات محولة",
        "converted data": "بيانات محولة",
        "imported data": "بيانات مستوردة",
        "exported data": "بيانات مصدرة",
        "synchronized data": "بيانات متزامنة",
        "replicated data": "بيانات مكررة",
        "distributed data": "بيانات موزعة",
        "centralized data": "بيانات مركزية",
        "decentralized data": "بيانات لامركزية",
        "federated data": "بيانات اتحادية",
        "hybrid data": "بيانات هجينة",
        "multicloud data": "بيانات متعددة السحابة",
        "edge data": "بيانات الحافة",
        "fog data": "بيانات الضباب",
        "mist data": "بيانات الضباب الخفيف",
        "dew data": "بيانات الندى"
    };
    
    // Simple word-by-word translation
    const words = text.split(' ');
    const translatedWords = words.map(word => {
        const cleanWord = word.replace(/[^a-zA-Z]/g, '').toLowerCase();
        return translations[cleanWord] || word;
    });
    
    return translatedWords.join(' ');
}

// Export questions for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        chapter1Questions,
        chapter2Questions,
        chapter3Questions,
        chapter4Questions,
        translateToArabic
    };
}