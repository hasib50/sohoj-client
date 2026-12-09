# Sohoj (সহজ)

**Read it. Understand it. Do it. In simple Bangla.**

Sohoj is an AI-powered accessibility and digital-inclusion web app. It turns confusing text, official notices, forms and images into simple Bangla that people can read, listen to, and act on step by step.

Built for the **TechArenaX Vibe Coding Challenge, Season 01**.

## Team and contributions

| Member | Role | Contribution |
|---|---|---|
| **Md. Al Hasib** (Team Leader) | Full-stack developer | Frontend (about 60%) and the entire backend (API, database, authentication, AI integration). Managed the GitHub repositories and issues, and pushed and committed all of the project code. |
| **Somiya Akter** | UI/UX designer, frontend developer | UI/UX design and frontend (about 40%). |

All code in the GitHub repositories was committed by the team leader, Md. Al Hasib, who also tracked tasks through GitHub issues.

---

## Submission details

| | |
|---|---|
| **Team** | NEXORA (Duo): MD. AL HASIB and SOMIYA AKTER |
| **Team ID** | NEXORA |
| **Theme** | Theme 01: Empower People |
| **Category** | Accessibility & Digital Inclusion |
| **Live web app** | https://sohoj-client.vercel.app/ |
| **API (server)** | https://sohoj-server-ten.vercel.app/ |
| **GitHub (client)** | https://github.com/hasib50/sohoj-client |
| **GitHub (server)** | https://github.com/hasib50/sohoj-server |
| **Final commit (client)** | https://github.com/hasib50/sohoj-client/commit/42c9a0ab87b18b1e4fc09a90741444bb611383ce |
| **Final commit (server)** | https://github.com/hasib50/sohoj-server/commit/49dab11bd22c4d9859674e99d208097101057536 |
| **Demo video** | https://drive.google.com/drive/folders/15aDC7QEbt8BQCnIz37v9CUL8TwwOmdRZ?usp=sharing |
| **AI tools used** | Claude, ChatGPT, OpenAI tools, Google Gemini (all free versions). Details in [AI tools used](#ai-tools-used) |

### Demo accounts

Please use these accounts to test the app. On the sign-in page, the **Quick demo login** buttons fill the form for you; then press **Sign in**.

| Role | Email | Password |
|---|---|---|
| User | `user@sohoj.demo` | `User@12345` |
| Admin | `admin@sohoj.demo` | `Admin@12345` |

You can also try the app without any account at [/try](https://sohoj-client.vercel.app/try), or sign in with Google.

---

## The problem

More and more everyday services (bills, bank messages, government notices, application forms, medicine instructions) are moving online. Many people cannot easily read or understand them:

- people with low literacy or reading difficulty (for example dyslexia),
- people with low vision,
- elderly people and first-time internet users,
- families and volunteers who spend time explaining documents to others.

Most helper tools are English-first. Bangla-first tools that explain a document in plain words, read it aloud, and tell the person what to do next are rare.

## Who it is for

| User | How Sohoj helps |
|---|---|
| Low-literacy or reading-difficulty users | Rewrites hard text in short, everyday Bangla and reads it aloud with the current word highlighted |
| Low-vision users | Describes images in Bangla, reads visible text, and lets them set large text, wide spacing and high contrast |
| Elderly and first-time internet users | Explains a notice or form: what it is, what to do, which papers to bring, which dates matter |
| Helpers (family, volunteers) | Share a simple result as a public link, and use curated how-to guides |
| Admin | Manages guides and users, and watches result quality through feedback |

## How Sohoj addresses the problem

Sohoj stays inside one category: **Accessibility & Digital Inclusion**. The user gives Sohoj a piece of text or an image, and gets back:

1. a simple Bangla version at the level they choose (Easy or Very easy),
2. a short summary (up to 3 sentences),
3. for notices and forms: a tick-box checklist of steps, the documents needed, and the deadlines,
4. for images: a Bangla description and any text visible in the image,
5. audio, with the word being spoken highlighted,
6. a saved library, so results can be opened again, shared, or rated.

The app is also built to be accessible itself: reading settings (text size, spacing, contrast, motion, speech speed), full keyboard use, a skip link, and an English / Bangla interface switch.

---

## Features

### What works (live now)

| Area | Details |
|---|---|
| Simplify text | Paste Bangla or English text (up to 4,000 characters). Choose Easy or Very easy. Get simple Bangla, a 3-sentence summary and a glossary of up to 6 hard words |
| Explain a notice / form | Plain explanation, step checklist (progress is saved per step), required documents, deadlines. Nothing is guessed: items not in the text stay empty |
| Describe an image | Upload PNG, JPG or WEBP (up to 4 MB). Gemini vision returns a Bangla description and the visible text |
| Read aloud | Uses the device's Bangla (bn-BD) voice if it has one. Otherwise the server makes Bangla audio with Gemini text-to-speech. Word highlighting and speed control in both cases |
| Free try (no account) | Guests can simplify one short text (up to 800 characters), limited to 3 tries per day |
| Library | Every result is saved automatically. Server-side search, type filter, pagination, delete |
| Share link | Make any result public at `/s/<shareId>` (the original text and owner email are never exposed), and turn it off again at any time |
| Feedback | Helpful / not helpful on every result |
| Guides | 40 curated guides in 5 categories (Reading, Money & Bills, Safety, Forms & Documents, Health). Search, category filter, pagination, listen to a guide |
| Reading settings | Text size, line spacing, wide letter spacing, high contrast, reduce motion, speech speed. Applied instantly, saved on the device, and saved to the account to follow the user across devices |
| Authentication | Email + password and Google login (BetterAuth). JWT-protected API with `verifyToken`, `verifyUser` and `verifyAdmin` middleware |
| Profile | Name, phone, bio, profile photo link |
| Admin dashboard | Platform stats, user list with role change, guide create / edit / delete, feedback review |
| UI | Animated home page, dark and light mode, English / Bangla interface toggle, responsive layout with a hamburger menu on phones and tablets, collapsible dashboard sidebar, skeleton loaders, toasts, custom 404 and error pages |

### Not built yet / known limits

We want to be clear about what is incomplete:

- **AI can be wrong.** Every result carries a warning. Please check important documents with a trusted person or the issuing office.
- **Text and images only.** PDF upload and OCR of scanned documents are not built. Photos of notices work through *Describe an image*.
- **Profile photo is a link** (`https://...`). Direct upload is not built.
- **Free-tier limits.** Gemini free-tier quotas and rate limits apply (12 AI requests per minute per IP, 40 audio requests per hour, 3 guest tries per day). If the AI service is busy, the app shows a friendly message and the user can retry.
- **Server-made audio** needs a working Gemini TTS model. If it fails, the app falls back to the browser voice, which may not be Bangla on every device.
- **Planned ideas, not built:** a dyslexia-friendly font option, a reading ruler, voice input, PDF upload, more guide languages.
- **No automated tests yet.** The app was tested by hand through the flows above.

---

## How it works

```mermaid
flowchart LR
  U[User browser] -->|sign in or Google| C[Next.js client with BetterAuth]
  C -->|users, session, jwks| M[(MongoDB Atlas)]
  U -->|Bearer JWT| S[Express API]
  S -->|verify JWT with public keys| C
  S -->|documents, guides, feedback| M
  S -->|prompt, text, image| G[Gemini API]
```

### Authentication flow

1. BetterAuth runs inside the Next.js app (`/api/auth/*`) and handles sign up, sign in and Google login. Users are stored in the `users` collection.
2. After login the browser asks BetterAuth for a short-lived JWT (`authClient.token()`) and sends it as `Authorization: Bearer ...` to the Express API.
3. The Express middleware `verifyToken` checks the JWT signature using BetterAuth's public keys at `CLIENT_URL/api/auth/jwks`, then loads the fresh user and role from MongoDB. `verifyAdmin` allows admins only.
4. The account that signs up with `ADMIN_EMAIL` becomes the admin automatically.

### AI flow

The Gemini API is called **from the server only**, so the key is never in the browser. Each tool has its own strict system prompt that asks for simple Bangla and one JSON object. The server parses the JSON, cuts every field to a safe length, and saves the result. If a Gemini model is not found, the server tries a backup model. Setting `AI_MOCK=true` returns sample answers so the whole UI can be tested without a key.

---

## Tech stack

| Layer | Technology |
|---|---|
| Client | Next.js 14 (App Router), React 18, Tailwind CSS, Framer Motion, next-themes, sonner, lucide-react |
| Fonts | Hind Siliguri and Noto Serif Bengali (Google Fonts) |
| Auth | BetterAuth (email + password, Google provider, JWT plugin, MongoDB adapter) |
| Server | Node.js 18.18+, Express 4, MongoDB native driver, jose (JWT verification), multer (image upload in memory), helmet, cors, express-rate-limit |
| Database | MongoDB Atlas |
| AI at runtime | Google Gemini API: text and vision (JSON output) and text-to-speech |
| Browser APIs | Web Speech API (`speechSynthesis`) for on-device Bangla voice |
| Hosting | Vercel (two projects: client and server) |

## AI tools used

**While building the project** (all free versions, no paid plan):

| Tool | Used for |
|---|---|
| Claude | Project planning and most of the code (frontend, backend, README) |
| ChatGPT | Ideas, debugging help and review |
| OpenAI tools | Ideas, debugging help and review |
| Google Gemini | Ideas, debugging help and review |

**Inside the app (runtime):** the Google Gemini API (free tier) powers text simplification, notice explanation, image description and Bangla audio.

We reviewed, ran and tested the code ourselves, and we are responsible for the submitted application, including AI-generated code.

---

## Project structure

The project is split into two repositories.

```
sohoj-client/                    Next.js app (this is also where BetterAuth runs)
  src/app/                       pages: home, try, guides, s/[shareId], about,
                                 sign-in, sign-up, dashboard/(simplify, explain,
                                 describe, library, settings, profile, admin/...)
  src/app/api/auth/[...all]/     BetterAuth route handler
  src/components/                Navbar, Footer, AuthForm, ResultView,
                                 ReadAloudText, DashboardShell, providers ...
  src/lib/                       auth.js (server config), auth-client.js,
                                 api.js (fetch helper + token cache), bn.js (Bangla UI text)

sohoj-server/                    Express API
  api/index.js                   Vercel entry point
  src/app.js                     middleware and route mounting
  src/routes/                    ai, documents, guides, feedback, users, admin
  src/middleware/auth.js         verifyToken, verifyUser, verifyAdmin
  src/services/gemini.js         Gemini text, vision and TTS calls
  src/utils/helpers.js           validation, pagination, error helpers
  src/scripts/                   seed.js (guides), seedUsers.js, makeAdmin.js
```

## API overview

Base URL: `https://sohoj-server-ten.vercel.app`

| Method and path | Access | Purpose |
|---|---|---|
| `GET /api/health` | Public | Health check |
| `POST /api/ai/try` | Public (3 per day) | Guest simplify, not saved |
| `POST /api/ai/speak` | Public (40 per hour) | Bangla text to WAV audio |
| `GET /api/shared/:shareId` | Public | A result the owner made public |
| `GET /api/guides`, `/api/guides/categories`, `/api/guides/:id` | Public | Guides with search, category filter, pagination |
| `POST /api/ai/simplify`, `/explain` | User (12 per minute) | Run a tool and save the result |
| `POST /api/ai/describe` | User (12 per minute) | Image upload (multipart), describe and save |
| `GET /api/documents`, `/summary`, `/:id` | User | Library with search, type filter, pagination; own items only |
| `PATCH /api/documents/:id/steps`, `/share` | User | Tick a step; turn sharing on or off |
| `DELETE /api/documents/:id` | User | Delete own item |
| `POST /api/feedback` | User | Helpful / not helpful |
| `GET`, `PATCH /api/users/me` | User | Profile and reading settings |
| `POST`, `PUT`, `DELETE /api/guides` | Admin | Guide management |
| `GET /api/admin/stats`, `/users`, `/feedback`; `PATCH /api/admin/users/:id/role` | Admin | Admin dashboard |

## Database (MongoDB)

Our collections: `users` (BetterAuth user + profile + reading settings + role), `documents` (all AI results), `guides`, `feedback`.
BetterAuth also creates `session`, `account`, `verification` and `jwks` for its own use.

## Security notes

- Secrets and API keys live only in environment variables. `.env` files are in `.gitignore`; only `.env.example` files are committed.
- The Gemini key is used only on the server.
- Helmet, CORS limited to the client URL, request body size limit, and rate limits on AI and audio routes.
- Input is checked and cut to safe lengths. Search text is escaped before it is used in a regular expression.
- Every library item is tied to its owner's email. Other users cannot read, change or delete it.
- Shared pages hide the owner's email and the original text.
- Role changes and guide management are admin-only, and an admin cannot change their own role.

---

## Run it locally

You need Node.js 18.18 or newer (20 LTS recommended), a MongoDB Atlas database, a Google OAuth client, and a Gemini API key (free from https://aistudio.google.com/apikey).

### 1. Server

```bash
git clone https://github.com/hasib50/sohoj-server.git
cd sohoj-server
cp .env.example .env        # then fill in the values
npm install
npm run seed                # adds the 40 guides
npm run dev                 # http://localhost:5000
```

| Variable | Meaning |
|---|---|
| `PORT` | Port for local run (default 5000) |
| `MONGODB_URI` | MongoDB Atlas connection string |
| `DB_NAME` | Database name (`sohoj`) |
| `CLIENT_URL` | Client URL, no trailing slash (used for CORS and to read BetterAuth's public keys) |
| `GEMINI_API_KEY` | Gemini API key |
| `GEMINI_MODEL` | Gemini model for text and vision |
| `GEMINI_TTS_MODEL`, `GEMINI_TTS_VOICE` | Optional: text-to-speech model and voice |
| `AI_MOCK` | `true` returns sample AI answers (no key needed) |

### 2. Client

```bash
git clone https://github.com/hasib50/sohoj-client.git
cd sohoj-client
cp .env.example .env.local  # then fill in the values
npm install
npm run dev                 # http://localhost:3000
```

| Variable | Meaning |
|---|---|
| `NEXT_PUBLIC_API_URL` | Server URL |
| `BETTER_AUTH_URL` | This app's own URL |
| `BETTER_AUTH_SECRET` | Long random string (`openssl rand -base64 32`) |
| `MONGODB_URI`, `DB_NAME` | Same database as the server |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google OAuth client |
| `ADMIN_EMAIL` | The account that signs up with this email becomes admin |
| `NEXT_PUBLIC_DEMO_LOGIN` | Optional: `true` shows the Quick demo login buttons |

### 3. Google login

In Google Cloud Console, create an OAuth client (Web application) and add:

- Authorized JavaScript origin: `http://localhost:3000` (and the live client URL)
- Authorized redirect URI: `http://localhost:3000/api/auth/callback/google` (and `https://<live-client-url>/api/auth/callback/google`)

### 4. Make an admin

Set `ADMIN_EMAIL` **before** signing up with that email. Or sign up first, then run `npm run make-admin -- you@example.com` in the server folder.

## Deployment

Both apps are deployed on Vercel as two projects (client repo and server repo). The server includes `vercel.json` and `api/index.js` for Vercel. Set the environment variables above in each Vercel project, add the live redirect URI in Google Cloud Console, allow Vercel's access in MongoDB Atlas network access, then redeploy after any environment change.

---

## Credits and licences

Sohoj is built with open-source libraries and frameworks listed in each `package.json`, and Google Fonts (Hind Siliguri, Noto Serif Bengali), all used under their own licences. AI-generated code was reviewed and tested by the team.

---

*Sohoj makes hard things simple, but it is a helper, not an expert. For legal, medical or money decisions, please confirm with a trusted person or the official source.*