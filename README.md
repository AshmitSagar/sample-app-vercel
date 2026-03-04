# Sample App — Express + React/Vite on Vercel

A simple Todo app to demo deploying an Express backend + React/Vite frontend to Vercel.

## Project Structure

```
sample-app/
├── api/               ← Express backend (serverless on Vercel)
│   ├── index.js
│   └── package.json
├── client/            ← React + Vite frontend
│   ├── src/
│   │   ├── main.jsx
│   │   └── App.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── package.json
└── vercel.json        ← Vercel routing config
```

## Local Development

### 1. Install dependencies

```bash
# Install API deps
cd api && npm install && cd ..

# Install client deps
cd client && npm install && cd ..
```

### 2. Run both servers

**Terminal 1 — API:**
```bash
node api/index.js
# Runs on http://localhost:3001
```

**Terminal 2 — Frontend:**
```bash
cd client && npm run dev
# Runs on http://localhost:5173
# Vite proxies /api/* → localhost:3001 automatically
```

Open http://localhost:5173

## Deploy to Vercel

### Option A — CLI
```bash
npm i -g vercel
vercel        # preview deploy
vercel --prod # production deploy
```

### Option B — GitHub
1. Push this folder to a GitHub repo
2. Go to vercel.com → New Project → Import repo
3. Leave all settings as default (vercel.json handles everything)
4. Click Deploy ✓

## API Endpoints

| Method | Path           | Description        |
|--------|----------------|--------------------|
| GET    | /api/health    | Health check       |
| GET    | /api/todos     | List all todos     |
| POST   | /api/todos     | Create a todo      |
| PATCH  | /api/todos/:id | Toggle done status |
| DELETE | /api/todos/:id | Delete a todo      |
