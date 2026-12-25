# ✨ InsightStream

### AI-Powered Social Listening & Brand Sentiment Dashboard

InsightStream is a modern AI-driven platform that helps you monitor brand mentions, analyze sentiment, and stay ahead of potential crises in real time. It combines social listening, AI insights, and intelligent automation into a single clean dashboard.

📦 **Repository:** [https://github.com/MO-GBR/InsightStream-AI-Powered-App](https://github.com/MO-GBR/InsightStream-AI-Powered-App)

![Preview](../my-app/public/InsightStream.png)

---

## 🚀 Overview

![Overview](../my-app/public/App_Screen.jpg)

InsightStream allows users to track keywords across the web (Reddit & RSS sources), analyze public sentiment using AI, and receive actionable insights through visual dashboards and daily voice briefings.

Whether you're a founder, marketer, or indie hacker, InsightStream helps you understand what people are saying about your brand — instantly.

---

## 🧠 Core Features

### 🔍 Social Listening Engine

* Track keywords across:

  * Reddit
  * RSS feeds
* Automatically collect and store mentions in real time

### 📊 AI Sentiment Analysis

* AI analyzes mentions and extracts:

  * Sentiment score (positive / neutral / negative / crisis)
  * Trends and patterns
  * Key discussion topics
* Data is visualized in charts and insights dashboards

### 🚨 Crisis Shield

* Detects sudden drops in sentiment
* Triggers alerts when risk is high
* Helps you react before issues escalate

### 💬 Smart AI Chat (RAG System)

* Upload files (PDFs, documents)
* Chat with your data using AI
* Perfect for internal knowledge or research

### 🎧 Daily Audio Briefing

* AI-generated summary of your mentions
* Delivered as natural human-like voice audio
* Quick way to stay updated without reading dashboards

### 🎮 Command Palette
![Command](../my-app/public/Command.jpg)

* User can excute the following commands using this command palette
  * Create a new project
  * Collect mentions and analyze them using AI
  * Scan risk and volume spikes
  * Generate a mentions briefing with AI
* And also user can navigate between pages (Dashboard / Chat / Crisis Shield / Knowledge Vault / War Room / Vibe Tracker)

### 🧹 Automated Data Cleanup

* Background worker removes very old data
* Keeps database clean and efficient
* Prevents unnecessary storage costs



---

## 🏗️ Tech Stack

### Frontend

* Next.js 16 (App Router)
* TypeScript
* Tailwind CSS
* GSAP (animations)

### Backend

* Next.js Route Handlers

### Database & ORM

* PostgreSQL
* Supabase
* Prisma

### AI / LLM

* Gemini

### Authentication

* Auth.js (Email/Password + Google OAuth)

### State Management

* Zustand

### Forms & Validation

* React Hook Form
* Zod

---

## ✨ Additional Features

* Modern, clean landing page design
* Smooth UI animations
* Scalable architecture
* Full-stack TypeScript

---

## ⚙️ How It Works

1. Create a project with a keyword
2. InsightStream starts collecting mentions from Reddit & RSS
3. AI processes and analyzes sentiment
4. Data is displayed in dashboards & charts
5. Alerts trigger if sentiment becomes risky
6. Receive a daily AI-generated audio summary

---

## 🎯 Use Cases

* Brand monitoring
* Competitor analysis
* Market research
* Crisis detection
* Content strategy insights

---

## 📌 Future Improvements

* More data sources (Twitter/X, YouTube, etc.)
* Real-time streaming dashboard
* Advanced AI insights & predictions
* Team collaboration features
* Competitor Analysis

---

## 📁 Project Structure

```Text
/
|
├── app
|   ├── (auth)
|   ├── (InsightStream)
|   └── api
├── components
|   ├── Auth
|   ├── Landing_Page
|   └── InsightStream
├── constants
├── hooks
├── lib
|   ├── actions
|   ├── events
|   ├── InsightStream
|   ├── supabase
|   ├── utils
|   └── zustand
├── prisma
├── sections
├── styles
└── types
```

---

## 🚀 How to get started with InsightStream

1. Clone this repository

```bash
git clone https://github.com/MO-GBR/InsightStream-AI-Powered-App.git
```

2. Install dependencies

```bash
npm install
```

3. Set up your environment variables

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
DB_PASSWORD=

# Connect to Supabase via connection pooling
DATABASE_URL=

# Direct connection to the database. Used for migrations
DIRECT_URL=

# Auth Secret
AUTH_SECRET=

# Google Auth
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=

# AI - GEMINI
GEMINI_API_KEY=

# ElevenLabs API Key
ELEVENLABS_API_KEY=

# Puter JS
PUTER_JS_AUTHENTICATION_TOKEN=

# Reddit
APIFY_API_TOKEN=
APIFY_REDDIT_ACTOR_ID=
```

4. Set up your vercel.json file for cron jobs

```json
{
  "crons": [
    {
      "path": "/api/cron/work",
      "schedule": ""
    },
    {
      "path": "/api/cron/cleanup",
      "schedule": ""
    },
    // User Commands
    {
      "path": "/api/cron/briefing",
      "schedule": ""
    },
    {
      "path": "/api/cron/crisis",
      "schedule": ""
    },
    {
      "path": "/api/cron/ingestion",
      "schedule": ""
    },
  ]
}
```

---

## 🧑‍💻 Author

![Main](./Main.png)

Built by Mohamed Gabr — a full-stack developer focused on modern web apps, real-time systems, and AI-powered products.

If you would like to collaborate, hire me, or provide feedback, feel free to reach out:

📬 Contact
- Portfolio: [View](https://mogabr.vercel.app/)
- Email: [Contact](mailto:mohameedgabr7@gmail.com)
- LinkedIn: [View](https://www.linkedin.com/in/mohameedgabr0/)

---

# 📄 License

* This project is available for educational and portfolio purposes.
* This project is open‑source and available under the **MIT License**.

---

⭐ If you found this project interesting, consider giving the repository a star!

---

## 💡 Final Note

InsightStream is not just a dashboard — it's your AI-powered decision engine for understanding the internet in real time.
