export const CATEGORIES = [
  { id: "interview", icon: "🎤", title: "Interview English", desc: "İş görüşmesi İngilizcesi — ABD tech interview'larına hazırlan" },
  { id: "tech", icon: "🤖", title: "AI & Tech Terms", desc: "RAG, LLM, API gibi terimleri İngilizce açıkla" },
  { id: "daily", icon: "🇺🇸", title: "Daily American", desc: "NJ/NYC'de günlük hayatta kullanacağın İngilizce" },
  { id: "email", icon: "📧", title: "Business Email", desc: "Profesyonel e-posta yazma — müşteri & iş başvurusu" },
];

export const PRACTICE_PROMPTS = {
  interview: [
    {
      tr: "Kendini tanıt",
      en: "Tell me about yourself",
      tip: "Formül: Kim olduğun (1 cümle) + Ne yaptığın (1-2 cümle) + Nereye gitmek istediğin (1 cümle)\n\nÖrnek: \"I'm a computer engineering student at Gazi University with hands-on experience in AI agent development. I've built several production chatbots and automation systems using n8n and RAG. I'm looking to transition into a full-time AI engineering role where I can build intelligent systems at scale.\""
    },
    {
      tr: "En son projeni anlat",
      en: "Walk me through your most recent project",
      tip: "Formül: Problem → Çözüm → Sonuç\n\nÖrnek: \"My most recent project is a multi-agent content pipeline. The problem was that small businesses spend hours creating blog posts. My solution uses three AI agents — a researcher, a writer, and an editor — orchestrated through n8n. The result is a system that reduces content creation time by about 70%.\""
    },
    {
      tr: "Neden bu pozisyona başvurdun?",
      en: "Why are you interested in this role?",
      tip: "Formül: Şirket hakkında bilgi + Rolün sana uygunluğu + Katkın\n\nÖrnek: \"I've been following your company's work in AI automation, and I'm impressed by your approach to enterprise chatbots. My experience building RAG-powered knowledge base systems aligns directly with what this role requires. I'm excited about the opportunity to bring my hands-on agent development skills to your team.\""
    },
    {
      tr: "Zor bir teknik problem nasıl çözdün?",
      en: "Describe a challenging technical problem you solved",
      tip: "STAR formatı: Situation, Task, Action, Result\n\nÖrnek: \"When building a customer support chatbot, I noticed it was hallucinating answers about return policies. The task was to make it accurate without slowing response time. I implemented a RAG system with guardrails that only answers from verified documents. The result was a 90% reduction in incorrect responses while maintaining sub-2-second response times.\""
    },
    {
      tr: "5 yıl sonra kendini nerede görüyorsun?",
      en: "Where do you see yourself in 5 years?",
      tip: "Büyüme + şirkete katkı odaklı\n\nÖrnek: \"In five years, I see myself as a senior AI engineer leading a team that builds intelligent automation systems. I want to deepen my expertise in multi-agent architectures and eventually help shape the AI strategy for the organization.\""
    },
  ],
  tech: [
    {
      tr: "RAG nedir? İngilizce açıkla",
      en: "What is RAG?",
      tip: "RAG stands for Retrieval Augmented Generation. It's a technique where you connect an LLM to external documents or databases. Instead of relying only on its training data, the model first retrieves relevant information from your knowledge base, then generates a response based on that context. This makes answers more accurate and grounded.\n\nTelaffuz: ræɡ (tek hece, 'bag' gibi)"
    },
    {
      tr: "API ne demek?",
      en: "What is an API?",
      tip: "API stands for Application Programming Interface. Think of it as a waiter in a restaurant — you tell the waiter what you want, the waiter goes to the kitchen, and brings back your food. Similarly, an API takes your request, sends it to a server, and returns the response.\n\nTelaffuz: ey-pi-ay (harf harf söylenir)"
    },
    {
      tr: "LLM ne demek?",
      en: "What is an LLM?",
      tip: "LLM stands for Large Language Model. It's an AI system trained on massive amounts of text data that can understand and generate human-like text. Examples include GPT-4, Claude, and Gemini. They work by predicting the next most likely word in a sequence.\n\nTelaffuz: el-el-em (harf harf)"
    },
    {
      tr: "Agent ne yapar?",
      en: "What does an AI agent do?",
      tip: "An AI agent is a system that can autonomously take actions to achieve a goal. Unlike a simple chatbot that just responds to questions, an agent can use tools, make decisions, and execute multi-step workflows. For example, it can search the web, call APIs, write code, and combine the results — all without human intervention at each step.\n\nTelaffuz: AY-jənt (vurgu ilk hecede)"
    },
    {
      tr: "Deployment ne demek?",
      en: "What does deployment mean?",
      tip: "Deployment is the process of taking your application from your local development environment and making it available on a server where real users can access it. For example, when I deploy my n8n workflows to a DigitalOcean server, they become accessible 24/7 instead of only running on my laptop.\n\nTelaffuz: dih-PLOY-mənt (vurgu ikinci hecede)"
    },
  ],
  daily: [
    {
      tr: "Kahve siparişi ver",
      en: "Order a coffee",
      tip: "Basit: \"Can I get a large iced latte with oat milk, please?\"\n\nDetaylı: \"Hi, can I get a grande iced caramel latte with oat milk and light ice? Oh, and can you make that with an extra shot?\"\n\nÖdeme: \"Can I pay with card?\" veya \"I'll tap.\" (temassız ödeme)\n\nİpucu: Starbucks boyutları — Tall (küçük), Grande (orta), Venti (büyük)"
    },
    {
      tr: "Yol tarifi sor",
      en: "Ask for directions",
      tip: "\"Excuse me, could you tell me how to get to the nearest gas station?\"\n\"Is there a pharmacy around here?\"\n\"How far is it to the train station?\"\n\nCevabı anlamak için: \"take a left\" = sola dön, \"take a right\" = sağa dön, \"go straight\" = düz git, \"it's on your right\" = sağında"
    },
    {
      tr: "Doktora randevu al",
      en: "Schedule a doctor appointment",
      tip: "Telefonda: \"Hi, I'd like to schedule an appointment with Dr. Smith.\"\n\"I need to see a doctor — what's the earliest available?\"\n\"Do you accept [insurance name]?\"\n\"I'm a new patient.\"\n\nAcil: \"I need an urgent appointment. I've been having [symptom] for [duration].\""
    },
    {
      tr: "Komşuyla tanış",
      en: "Introduce yourself to a neighbor",
      tip: "\"Hey, I'm [name]. I just moved in next door / upstairs / downstairs.\"\n\"Nice to meet you! How long have you been living here?\"\n\"If you ever need anything, don't hesitate to knock.\"\n\nİpucu: Amerikalılar genelde çok samimi başlar ama derin sohbet beklemez. Kısa tut, gülümse."
    },
    {
      tr: "Markette yardım iste",
      en: "Ask for help at a store",
      tip: "\"Excuse me, do you know where I can find the olive oil?\"\n\"Hi, I'm looking for [product]. Could you point me in the right direction?\"\n\"Is this on sale?\" = İndirimde mi?\n\"Can I get a rain check?\" = İndirim bitti ama sonra alabilir miyim?\n\nİpucu: \"Aisle\" (koridör) telaffuzu: \"AYL\" — \"r\" yok!"
    },
  ],
  email: [
    {
      tr: "Toplantı ertele",
      en: "Reschedule a meeting",
      tip: "Subject: Request to Reschedule Our Meeting\n\nHi [Name],\n\nI hope this email finds you well. Unfortunately, something came up and I won't be able to make our meeting on [date/time]. Would it be possible to reschedule to [new date/time]? I apologize for the inconvenience.\n\nBest regards,\n[Your name]\n\nİpucu: \"Something came up\" = bir şey çıktı (detay verme zorunluluğun yok)"
    },
    {
      tr: "İş başvurusu yap",
      en: "Job application email",
      tip: "Subject: Application for AI Agent Developer Position\n\nDear Hiring Manager,\n\nI'm writing to express my interest in the AI Agent Developer position posted on LinkedIn. With hands-on experience building multi-agent systems using n8n and LangChain, and Google AI and IBM certifications, I'm confident I can contribute to your team from day one.\n\nI've attached my resume for your review. I'd welcome the opportunity to discuss how my skills align with your needs.\n\nBest regards,\n[Name]"
    },
    {
      tr: "Interview sonrası teşekkür",
      en: "Thank you after interview",
      tip: "Subject: Thank You — [Position] Interview\n\nHi [Interviewer Name],\n\nThank you for taking the time to meet with me today. I really enjoyed learning about [specific thing discussed]. Our conversation about [topic] reinforced my excitement about this role.\n\nPlease don't hesitate to reach out if you need any additional information.\n\nBest regards,\n[Name]\n\nİpucu: Interview'dan sonra 24 saat içinde gönder. Fark yaratır."
    },
    {
      tr: "Müşteriye teklif sun",
      en: "Send a proposal to client",
      tip: "Subject: AI Chatbot Proposal for [Company Name]\n\nHi [Name],\n\nFollowing our conversation, I'd like to propose building an AI-powered FAQ chatbot for your business. Here's what I have in mind:\n\n- Scope: AI chatbot trained on your company documents\n- Timeline: 5 business days\n- Investment: $500 one-time setup + $100/month maintenance\n- What's included: Setup, testing, 2 rounds of revisions, 30-day support\n\nI'd be happy to schedule a quick demo call to show you a working prototype.\n\nBest,\n[Name]"
    },
    {
      tr: "Gecikme bildirimi",
      en: "Notify about a delay",
      tip: "Subject: Update on Project Timeline\n\nHi [Name],\n\nI wanted to give you a heads up — the chatbot integration is taking a bit longer than expected due to [reason]. The new estimated completion date is [date].\n\nI want to make sure the quality meets your expectations, so I'd rather take an extra day than rush it. I'll keep you posted on the progress.\n\nSorry for the delay, and thanks for your patience.\n\nBest,\n[Name]\n\nİpucu: \"Heads up\" = önceden bilgilendirme. Çok kullanılır."
    },
  ]
};
