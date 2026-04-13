export const ASSESSMENT_QUESTIONS = [
  {
    id: 1, type: "translate",
    question: "Bu cümleyi İngilizce'ye çevir:",
    prompt: "Yarın sabah bir toplantım var, geç kalabilirim.",
    options: [
      "I have a meeting tomorrow morning, I might be late.",
      "Tomorrow morning meeting I have, late I can be.",
      "I am have meeting tomorrow, I am late maybe.",
      "Meeting tomorrow morning, can late."
    ],
    correct: 0, level: 1
  },
  {
    id: 2, type: "fill",
    question: "Boşluğu doldurun:",
    prompt: "She ___ working on a new AI project since January.",
    options: ["has been", "have been", "is being", "was"],
    correct: 0, level: 2
  },
  {
    id: 3, type: "meaning",
    question: "Bu cümle ne anlama geliyor?",
    prompt: '"We need to circle back on this after the standup."',
    options: [
      "Standup toplantısından sonra bu konuya tekrar dönmemiz lazım",
      "Standuptan sonra daire çizmemiz gerekiyor",
      "Bu konuyu tamamen bırakmamız gerekiyor",
      "Standup toplantısını iptal edelim"
    ],
    correct: 0, level: 3
  },
  {
    id: 4, type: "translate",
    question: "Bu cümleyi İngilizce'ye çevir:",
    prompt: "Bu projede yapay zeka kullanarak müşteri sorularını otomatik yanıtlayan bir sistem kurdum.",
    options: [
      "In this project, I built a system that automatically answers customer questions using artificial intelligence.",
      "This project I made AI customer answer automatic system.",
      "I used AI for make customer question answer system in project.",
      "For this project, building system of AI to answer customer automatically."
    ],
    correct: 0, level: 2
  },
  {
    id: 5, type: "meaning",
    question: "Bir iş interview'ında bu soru sorulsa ne demek?",
    prompt: '"Can you walk me through your most recent project?"',
    options: [
      "En son projeni adım adım anlatır mısın?",
      "En son projende yürüdün mü?",
      "Projenin içinde gezebilir miyim?",
      "Son projeyi bana gönderir misin?"
    ],
    correct: 0, level: 1
  },
  {
    id: 6, type: "fill",
    question: "Doğru kelimeyi seçin:",
    prompt: "The AI agent ___ the customer's intent before generating a response.",
    options: ["analyzes", "analyze", "analyzing", "to analyze"],
    correct: 0, level: 2
  },
  {
    id: 7, type: "meaning",
    question: "Tech interview'da bu ne anlama gelir?",
    prompt: '"What\'s your approach to handling edge cases in production?"',
    options: [
      "Production'da uç/nadir durumları nasıl ele alıyorsun?",
      "Production'da kenar kasaları nasıl taşıyorsun?",
      "Üretimde kenarlarda nasıl duruyorsun?",
      "İş yerinde köşe durumlarını nasıl kapatıyorsun?"
    ],
    correct: 0, level: 3
  },
  {
    id: 8, type: "translate",
    question: "Bunu doğal İngilizce ile nasıl söylersin?",
    prompt: "Anlattıklarınızı anladım ama bir sorum var — bu sistem büyük ölçekte çalışır mı?",
    options: [
      "I understand what you've described, but I have a question — does this system scale?",
      "I understood your telling but my question — this system works big scale?",
      "What you described I understand, but question I have — big scale this system works?",
      "Your descriptions are understood by me, however I am questioning the large scale working."
    ],
    correct: 0, level: 3
  }
];

export const LEVELS = [
  "Başlangıç (A1-A2)",
  "Orta (B1)",
  "Orta-Üst (B2)",
  "İleri (C1-C2)"
];

export const LEVEL_DETAILS = [
  {
    title: "Başlangıç (A1-A2)",
    desc: "Temel cümleler kurabiliyorsun ama gramer ve kelime hazinesi geliştirilmeli. Günlük konuşma ve basit iş İngilizcesine odaklanacağız.",
    color: "#EF4444"
  },
  {
    title: "Orta (B1)",
    desc: "Günlük konuşmayı anlıyorsun, basit paragraflar yazabiliyorsun. Interview İngilizcesi ve teknik terimler üzerinde çalışacağız.",
    color: "#F59E0B"
  },
  {
    title: "Orta-Üst (B2)",
    desc: "İyi seviyedesin! Karmaşık cümleler kurabiliyorsun. Doğal Amerikan İngilizcesi, idiomlar ve profesyonel iletişime odaklanacağız.",
    color: "#818CF8"
  },
  {
    title: "İleri (C1-C2)",
    desc: "Çok iyisin! İnce nüanslar, ikna edici konuşma ve native-level iş İngilizcesine odaklanacağız.",
    color: "#34D399"
  }
];
