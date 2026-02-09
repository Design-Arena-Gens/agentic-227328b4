# 📚 Vocab Master - Interactive Vocabulary Learning App

Master English words for SSC CGL & competitive exams with Bengali mnemonics, quizzes, and visual memory tricks!

## 🚀 Live Demo

**Live URL:** https://agentic-227328b4.vercel.app

## ✨ Features

### 1️⃣ Word Management
- **Add Words Manually** - Single word entry with synonyms and antonyms
- **Bulk Upload** - Paste multiple words or upload CSV files
- **Edit & Delete** - Full control over your vocabulary list
- **Search** - Find words, synonyms, or antonyms instantly

### 2️⃣ AI Memory Engine
For every word, the app automatically generates:
- Bengali mnemonic (memory trick in Bangla)
- Bengali explanation
- Visual illustration prompt
- Story-based memory trick (Bangla + English mix)

### 3️⃣ Interactive Learning
- **Flip Cards** - Click to reveal memory tricks
- **Visual Learning** - Each word has illustrated prompts
- **Animated UI** - Engaging, colorful interface

### 4️⃣ SSC CGL Style Quizzes
Multiple quiz formats:
- Synonym questions
- Antonym questions
- Mnemonic matching
- Timed challenges (30 seconds per question)
- Instant feedback with explanations

### 5️⃣ Progress Tracking
- Points and levels
- Accuracy percentage
- Streak counter
- Performance dashboard
- Badges and achievements

## 🛠️ Tech Stack

- **Frontend:** Next.js 15 + React 19
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Storage:** Browser LocalStorage
- **Language:** TypeScript
- **Deployment:** Vercel

## 📦 Installation

```bash
# Clone the repository
git clone <repo-url>
cd vocab-master

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🎮 How to Use

### Adding Words

**Method 1: Manual Entry**
1. Click "Add Word" button
2. Enter word, synonyms, and antonyms (comma-separated)
3. AI automatically generates Bengali mnemonics and stories
4. Submit to add to your collection

**Method 2: Bulk Upload (Paste)**
1. Click "Bulk Upload" → "Paste Text"
2. Format: `Word | Synonym1, Synonym2 | Antonym1, Antonym2`
3. Example: `AMASS | Gather, Collect | Scatter, Disperse`
4. Paste multiple lines
5. Upload all at once

**Method 3: Bulk Upload (CSV)**
1. Click "Bulk Upload" → "Upload CSV"
2. CSV format: `word,synonyms,antonyms`
3. Example: `AMASS,"Gather,Collect","Scatter,Disperse"`
4. Upload your CSV file

### Learning with Cards

1. Browse your word collection
2. Click any card to flip and see:
   - Bengali mnemonic trick
   - Explanation
   - Memory story
3. Use card controls:
   - 🔄 Regenerate - Create new mnemonic
   - ✏️ Edit - Modify word details
   - 🗑️ Delete - Remove word

### Taking Quizzes

1. Click "Start Quiz" (need at least 3 words)
2. Answer 10 random questions
3. 30 seconds per question
4. Get instant feedback
5. View final score and accuracy
6. Retry or return to dashboard

### Tracking Progress

Monitor your performance:
- **Total Points** - Earn 10 points per correct answer
- **Accuracy** - Overall percentage
- **Streak** - Consecutive quiz days
- **Level** - Increases with points

## 📁 Project Structure

```
vocab-master/
├── app/
│   ├── page.tsx          # Main app page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── WordCard.tsx      # Flip card component
│   ├── AddWordForm.tsx   # Manual word entry
│   ├── BulkUpload.tsx    # Bulk upload interface
│   ├── Quiz.tsx          # Quiz game component
│   ├── QuizComplete.tsx  # Results screen
│   └── Dashboard.tsx     # Progress dashboard
├── lib/
│   ├── types.ts          # TypeScript interfaces
│   ├── aiEngine.ts       # AI mnemonic generation
│   ├── storage.ts        # LocalStorage functions
│   └── sampleData.ts     # Demo word data
├── package.json
└── README.md
```

## 🎯 Sample Words Included

The app comes pre-loaded with 5 demo words:
1. **AMASS** - Gather, Collect, Accumulate
2. **DISSIPATE** - Scatter, Disperse, Waste
3. **ASSEMBLE** - Gather, Congregate, Convene
4. **ACCUMULATE** - Amass, Collect, Pile up
5. **HOARD** - Stockpile, Store, Stash

## 🌟 Key Features Explained

### AI Mnemonic Generation
The app uses pattern-matching and sound-alike techniques to create Bengali memory tricks:
- Example: "AMASS" → "আমাস" (months) → "মাস মাস ধরে জমানো"

### Quiz Intelligence
- Shuffled questions from your word bank
- Wrong options selected from other words
- Adaptive difficulty based on your collection
- Timed challenges to simulate exam pressure

### Data Persistence
- All words saved in browser LocalStorage
- Progress tracked automatically
- Data persists between sessions
- No server/database required

## 🎨 UI Design

- **Colorful gradients** - Purple, pink, blue themes
- **Responsive layout** - Mobile-friendly
- **Interactive cards** - 3D flip animation
- **Gamified elements** - Points, badges, levels
- **Clean typography** - Easy to read

---

**Made with ❤️ for SSC CGL aspirants**

Happy Learning! 📚✨
