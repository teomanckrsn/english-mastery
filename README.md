# 🇺🇸 English Mastery — AI-Powered English Learning

> Personalized English learning app for Turkish speakers living in the USA.
> Built with React + Vite + Claude AI API.

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](https://choosealicense.com/licenses/mit/)
[![React](https://img.shields.io/badge/React-18.3-blue.svg)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-purple.svg)](https://vitejs.dev/)
[![Claude AI](https://img.shields.io/badge/Claude_AI-Powered-orange.svg)](https://anthropic.com/)

## ✨ Features

### 🎯 Level Assessment
- 8-question diagnostic test (translation, grammar, comprehension)
- Covers A1 to C2 levels
- Automatic difficulty adjustment based on results

### 📚 4 Learning Categories
| Category | What You Learn |
|----------|---------------|
| 🎤 **Interview English** | Tech interview Q&A, STAR method, self-introduction |
| 🤖 **AI & Tech Terms** | RAG, LLM, API, Agent — explained in English with pronunciation |
| 🇺🇸 **Daily American** | Coffee orders, directions, doctor appointments (NJ/NYC focused) |
| 📧 **Business Email** | Job applications, proposals, meeting scheduling, follow-ups |

### 💬 AI Conversation Practice
- Real-time conversation with Claude AI
- Speaks English, explains in Turkish
- Corrects your mistakes gently
- Gives pronunciation tips
- Adapts to your level automatically

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed ([Download](https://nodejs.org/))
- A modern browser (Chrome, Safari, Firefox)

### Run Locally (Mac)

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/english-mastery.git
cd english-mastery

# Install dependencies
npm install

# Start development server
npm run dev

# Open in browser
# → http://localhost:3000
```

### Build for Production

```bash
npm run build
# Output in /dist folder
```

## 🌐 Deploy to Vercel (Free — Recommended)

The easiest way to deploy. One click, free, automatic HTTPS.

### Option 1: Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts — done!
```

### Option 2: GitHub → Vercel
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" → Import your GitHub repo
4. Framework: **Vite** (auto-detected)
5. Click **Deploy**
6. Your site is live at `https://english-mastery-xxx.vercel.app`

### Option 3: Netlify (Also Free)
1. Push to GitHub
2. Go to [netlify.com](https://netlify.com)
3. "New site from Git" → Select repo
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy!

## 📁 Project Structure

```
english-mastery/
├── public/                  # Static assets
├── src/
│   ├── data/
│   │   ├── questions.js     # Assessment test questions & level definitions
│   │   └── prompts.js       # Practice prompts for all 4 categories
│   ├── screens/
│   │   ├── Welcome.jsx      # Landing page with feature overview
│   │   ├── Assessment.jsx   # Level test with scoring
│   │   ├── Result.jsx       # Score display + personalized plan
│   │   ├── Learn.jsx        # Category selection + resources
│   │   ├── Practice.jsx     # Flashcard-style lessons with tips
│   │   └── Chat.jsx         # AI conversation (Claude API)
│   ├── App.jsx              # Main app with screen routing
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles
├── index.html               # HTML template
├── vite.config.js           # Vite configuration
├── package.json             # Dependencies & scripts
├── .gitignore
├── LICENSE
└── README.md                # This file
```

## 🔧 Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 18** | UI framework |
| **Vite 6** | Build tool & dev server |
| **Claude API** | AI-powered conversation (Anthropic) |
| **Vercel** | Hosting & deployment |
| **DM Sans + Playfair Display** | Typography |

## 🤖 How the AI Works

The app uses the [Anthropic Messages API](https://docs.anthropic.com/en/api/messages) to power the conversation feature:

1. User selects a topic (interview, tech terms, daily English, email)
2. A system prompt is generated based on the user's level and topic
3. Claude responds with English lessons + Turkish explanations
4. The conversation continues with context maintained
5. Claude corrects mistakes and provides pronunciation tips

**Note:** The Claude API is called directly from the browser in this demo. For production use, you should proxy API calls through a backend to protect your API key.

## 📝 Adding More Content

### Add Assessment Questions
Edit `src/data/questions.js`:
```javascript
{
  id: 9,
  type: "translate", // translate | fill | meaning
  question: "Your question in Turkish",
  prompt: "The English sentence or prompt",
  options: ["Correct answer", "Wrong 1", "Wrong 2", "Wrong 3"],
  correct: 0, // Index of correct answer
  level: 2    // 1=easy, 2=medium, 3=hard
}
```

### Add Practice Prompts
Edit `src/data/prompts.js`:
```javascript
{
  tr: "Turkish description of the scenario",
  en: "English phrase or question",
  tip: "Detailed tip with example sentences and pronunciation notes"
}
```

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Add more assessment questions
- Add new practice categories
- Improve the UI/UX
- Add speech-to-text for pronunciation practice
- Add progress tracking with localStorage

## 📄 License

MIT License — see [LICENSE](LICENSE) file.

## 👤 Author

**Teoman Cakirsen**
- GitHub: [@your-username](https://github.com/your-username)
- LinkedIn: [your-profile](https://linkedin.com/in/your-profile)

---

Built with ❤️ for Turkish speakers chasing their American dream.
