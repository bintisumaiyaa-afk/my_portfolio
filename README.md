# Sumaiya Binti – Portfolio

```
sumaiya-binti-portfolio/
├── frontend/   React + Vite + Tailwind CSS  (Vercel-এ deploy)
└── backend/    Node.js + Express            (contact form API, Render/Railway-এ deploy)
```

## Run locally (দুইটা আলাদা terminal)

```bash
# Terminal 1 – backend
cd backend
npm install
cp .env.example .env     # তারপর .env-এ নিজের তথ্য বসাও
npm run dev              # http://localhost:5000

# Terminal 2 – frontend
cd frontend
npm install
cp .env.example .env
npm run dev              # http://localhost:5173
```

## আগে যা বদলাবে
- `frontend/src/data/projects.js` → আসল live/GitHub link ও screenshot
- `frontend/src/data/skills.js` → শুধু যেগুলো সত্যিই জানো
- `frontend/src/sections/*.jsx` → Experience, Education, Contact-এর আসল তথ্য (TODO লেখা জায়গা)
- `frontend/public/Sumaiya-Binti-CV.pdf` → নিজের CV রাখো
- `frontend/public/images/` → project screenshot রাখো

## Deploy
- Frontend: GitHub-এ push → Vercel-এ import → Root Directory = `frontend`, Framework = Vite, Output = `dist`.
  Environment variable: `VITE_API_URL` = তোমার deployed backend URL।
- Backend: Render/Railway-এ Root Directory = `backend`, Start command = `npm start`.
  `.env`-এর সব variable ওখানে দাও, আর `CLIENT_ORIGIN` = তোমার Vercel URL।
  https://binti129.vercel.app/
