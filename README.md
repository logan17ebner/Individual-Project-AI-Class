# Real Estate Development Idea Generator

An AI-powered web application that generates structured development concept briefs based on location, budget, property type, and target demographic — powered by the Anthropic Claude API.

---

## Features

- Input form: location, budget range, property type, and target demographic
- AI-generated **Development Brief** containing:
  - Project name
  - Concept summary
  - Target market profile
  - Design direction
  - Estimated ROI rationale
  - Key risks
  - Recommended next step
- One-click **Copy to Clipboard** in plain-text report format
- **Generate Another** to start a new brief without reloading
- Dark navy + gold professional UI

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS 3 |
| Backend | Node.js, Express 4 |
| AI | Anthropic Claude API (`claude-opus-4-6`) |

---

## Project Structure

```
.
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── IdeaForm.jsx          # Input form
│   │   │   ├── DevelopmentBrief.jsx  # Output "report" card
│   │   │   └── LoadingSpinner.jsx    # Animated loading state
│   │   ├── App.jsx                   # Root component & state machine
│   │   ├── main.jsx
│   │   └── index.css                 # Tailwind + custom component classes
│   ├── index.html
│   ├── vite.config.js                # Dev-server proxy to backend
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
├── server/
│   ├── index.js                      # Express app + /api/generate route
│   └── package.json
├── .env.example                      # Environment variable template
├── package.json                      # Root scripts (runs both via concurrently)
└── README.md
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone <repo-url>
cd Individual-Project-AI-Class
```

### 2. Set up environment variables

```bash
cp .env.example server/.env
```

Open `server/.env` and add your Anthropic API key:

```env
ANTHROPIC_API_KEY=sk-ant-...
PORT=3001
```

> Get your API key at [console.anthropic.com](https://console.anthropic.com).

### 3. Install all dependencies

```bash
npm run install:all
```

### 4. Start the development servers

```bash
npm run dev
```

This starts:
- **Frontend** at `http://localhost:5173` (Vite dev server)
- **Backend** at `http://localhost:3001` (Express)

The Vite dev server proxies `/api/*` requests to the Express backend, so you only need to open `http://localhost:5173`.

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `ANTHROPIC_API_KEY` | Yes | Your Anthropic API key |
| `PORT` | No | Port for the Express server (default: `3001`) |

Place these in `server/.env` (never commit `.env` files).

---

## API Reference

### `POST /api/generate`

Generates a development brief using the Claude API.

**Request body**

```json
{
  "location": "Austin, TX",
  "budget": "5m_20m",
  "propertyType": "mixed-use",
  "demographic": "young_professionals"
}
```

**Response**

```json
{
  "brief": {
    "project_name": "string",
    "concept_summary": "string",
    "target_market": "string",
    "design_direction": "string",
    "roi_rationale": "string",
    "key_risks": ["string", "..."],
    "recommended_next_step": "string"
  }
}
```

---

## Disclaimer

AI-generated briefs are for ideation and exploratory purposes only. They do not constitute financial, legal, or professional real estate advice. Always engage qualified professionals before making investment decisions.
