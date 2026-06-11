# AI PPT Maker 🎯

An AI-powered presentation generator that creates, edits, and exports fully designed PowerPoint files from simple text prompts.

## ✨ Features

- **AI-Generated Slides** — Describe your topic, get a complete presentation instantly using Google Gemini API
- **Image Integration** — Relevant, high-quality images auto-fetched via Pexels API
- **Edit & Customize** — Modify slides directly in the app after generation
- **Download** — Export your final presentation as a `.pptx` file
- **Authentication** — Secure user login and session management via Clerk.js

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js, TypeScript |
| Backend | FastAPI, Flask (Python microservices) |
| AI | Google Gemini API |
| Images | Pexels API |
| Auth | Clerk.js |

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Python 3.9+
- Gemini API Key — [Get here](https://makersuite.google.com/app/apikey)
- Pexels API Key — [Get here](https://www.pexels.com/api/)
- Clerk Account — [Get here](https://clerk.com)

### Installation

**Clone the repo**
```bash
git clone https://github.com/gaurav2ai/ai-ppt-maker.git
cd ai-ppt-maker
```

**Backend setup**
```bash
cd ai-ppt-backend
pip install -r requirements.txt
cp .env.example .env   # Add your API keys here
uvicorn main:app --reload
```

**Frontend setup**
```bash
cd ai-ppt-frontend
npm install
cp .env.example .env.local   # Add your Clerk & backend URL
npm run dev
```

App runs at `http://localhost:3000`

## 🔑 Environment Variables

Create a `.env` file in `ai-ppt-backend/`:
```
GEMINI_API_KEY=your_gemini_key
PEXELS_API_KEY=your_pexels_key
```

Create a `.env.local` file in `ai-ppt-frontend/`:
```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_key
CLERK_SECRET_KEY=your_clerk_secret
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
```

## 📸 Demo

<img width="1440" height="782" alt="Screenshot 2026-06-11 at 5 01 07 PM" src="https://github.com/user-attachments/assets/084f3b69-54aa-4ef4-a70a-5e0481759942" />
<img width="1440" height="774" alt="Screenshot 2026-06-11 at 5 01 30 PM" src="https://github.com/user-attachments/assets/04ad7130-59f1-4387-a52e-fdfb2124c645" />


## 🤝 Contributing

Pull requests are welcome!

---

Built with ❤️ by [Gaurav Choubey](https://linkedin.com/in/gauravv-choubey-774b59381)
