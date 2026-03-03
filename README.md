# 🎬 IMDb Sentiment Analyzer — Frontend

A premium Next.js application that lets users search any IMDb movie by ID
and view rich details alongside OpenAi AI-powered audience sentiment analysis.

---

##  Project Structure
```
brew-frontend/
├── src/
│   ├── __tests__/          # Jest + React Testing Library tests
│   ├── app/                # Next.js App Router pages + layout
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/         # All UI components
│   │   ├── CastList.tsx
│   │   ├── ErrorMessage.tsx
│   │   ├── LoadingSkeleton.tsx
│   │   ├── MovieCard.tsx
│   │   ├── MoviePoster.tsx
│   │   ├── RatingsBadges.tsx
│   │   ├── SearchBar.tsx
│   │   ├── SentimentCard.tsx
│   │   └── SentimentMeter.tsx
│   ├── hooks/
│   │   └── useMovieSearch.ts   # State + API logic
│   ├── lib/
│   │   ├── api.ts              # Typed fetch wrapper
│   │   └── utils.ts            # Helpers + formatters
│   └── types/
│       └── index.ts            # Shared TypeScript interfaces
├── .env
├── jest.config.ts
├── next.config.ts
└── package.json
```

---

##  Setup Instructions

### Prerequisites

- Node.js 18+
- npm or yarn
- Backend server running (see `brew-backend`)

### 1. Clone & Install
```bash
git clone https://github.com/yashu-tandon/brew-frontend.git
cd brew-frontend
npm install
```

### 2. Configure Environment
```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

> In production, replace with your deployed backend URL.

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Build for Production
```bash
npm run build
npm start
```

### 5. Run Tests
```bash
npm test
```

---

##  Design System

| Element     | Choice                              | Why                                           |
| ----------- | ----------------------------------- | --------------------------------------------- |
| Background  | `#0a0a0a` near-black                | Cinema darkness — immersive                   |
| Accent      | Amber `#fbbf24`                     | Golden film reel feel                         |
| Typography  | Playfair Display + DM Sans          | Editorial serif title + clean body            |
| Animations  | Framer Motion                       | Physics-based spring animations               |
| Layout      | CSS Grid + Flexbox via Tailwind     | Responsive without a CSS-in-JS runtime        |
| Grain       | CSS SVG filter                      | Cinematic film grain texture                  |
| Glassmorphism | `bg-white/5 border-white/10`      | Depth without heavy shadows                   |

---

##  Tech Stack Rationale

| Technology          | Reason                                                                 |
| ------------------- | ---------------------------------------------------------------------- |
| **Next.js 16**      | App Router, server-side image optimization, built-in TypeScript       |
| **Framer Motion**   | Declarative animations that are easy to maintain and feel premium     |
| **Tailwind CSS**    | Utility-first keeps components self-contained; no naming collisions   |
| **lucide-react**    | Consistent, tree-shakeable icon set                                   |
| **RTL + Jest**      | Industry-standard React testing toolchain                             |

---

##  Assumptions

1. **Backend is running** — The frontend is a pure client; it makes no direct
   calls to OMDB or OpenAi. All data flows through the Node.js backend.
2. **NEXT_PUBLIC_API_URL** — Must point to a running backend instance.
3. **Poster images** come from `m.media-amazon.com` — whitelisted in `next.config.ts`.
4. **IMDb ID format** — Validated both client-side (`useMovieSearch`) and
   server-side for defence in depth.
5. **No authentication** — This is a public demo tool. For production, add auth
   to protect the OpenAi API budget.

---

##  Responsive Breakpoints

| Breakpoint | Layout                                              |
| ---------- | --------------------------------------------------- |
| Mobile     | Single column, stacked poster + details             |
| `sm` 640px | Quick-example buttons wrap nicely                   |
| `md` 768px | Two-column grid: 280px poster + flex details column |
| `lg` 1024px| Max 5xl container with generous padding             |