# Flickora

An intelligent OTT movie discovery and recommendation web application built with **React**, **Redux Toolkit**, **Tailwind CSS**, **Firebase** (Authentication, Firestore, Hosting), **TMDB API**, and **AI-powered recommendations** (Google Gemini with OpenAI fallback).

---

## Features

- **Authentication & Sessions**
  - Email/password sign up and sign in, Google OAuth sign-in, password reset emails, and "Remember me" session persistence (`browserLocalPersistence` vs `browserSessionPersistence`) powered by Firebase Auth.
- **Home & Discovery**
  - Hero trailer/backdrop carousel (`MainContainer`) and curated horizontal movie shelves (`Now Playing`, `Popular`, `Top Rated`, `Upcoming`) fetched from TMDB.
  - Interactive movie cards with hover preview popups and inline hover trailers.
- **Flickora AI Assistant (`/AiAssistant`)**
  - Natural-language movie recommendations by mood, genre, era, director style, or similar films.
  - Authenticated serverless proxy (`api/recommend.js`) that verifies Firebase ID tokens, enforces per-user rate limiting (10 requests/minute), and queries **Google Gemini** (`gemini-2.5-flash` and fallback models) with **OpenAI** (`gpt-4o-mini`) fallback.
  - Recommended titles are resolved against TMDB and displayed in an interactive spotlight card and results shelf.
- **Movie Details (`/MovieDetails/:id`)**
  - Full film overview, trailers, cast & crew, available languages, user reviews, watch providers (streaming/rent/buy), and similar movies.
- **Trending & Watch Providers**
  - Dedicated **Trending** (`/Trending`) and **Watch Providers** (`/WatchProviders`) discovery pages.
- **Personal Watchlist & Profile (`/Profile`, `/Watchlist`)**
  - Persistent per-user watchlist synced between Redux Toolkit and Cloud Firestore (`users/{userId}/watchlist/{movieId}`) with strict Firestore security rules.
  - User profile header with customizable profile photo.
- **Multi-Language UI**
  - Supports **English** (`en`), **Hindi** (`hindi`), and **Malayalam** (`malayalam`).
- **Performance & UX**
  - Route-level code splitting with `React.lazy` and `Suspense`, shimmer loading placeholders, and route error boundaries.

---

## Tech Stack

- **Frontend:** React 19, React Router v7, Redux Toolkit, React Redux, Tailwind CSS 3
- **Backend / Services:** Firebase Authentication, Cloud Firestore, Firebase Hosting, Serverless AI Proxy (`api/recommend.js`)
- **APIs & AI:** TMDB API v3, Google Gemini API (`@google/genai` / REST), OpenAI API (`openai` / REST)
- **Testing:** React Testing Library, Jest (`react-scripts test`)

---

## Project Structure

```text
flickora/
├── api/
│   └── recommend.js              # Serverless AI recommendation proxy (Firebase token auth + rate limit + Gemini/OpenAI)
├── public/                       # Static assets & CRA HTML template
├── src/
│   ├── app/
│   │   ├── errors/               # RouteErrorBoundary
│   │   ├── layout/               # AppLayout, Header (Nav, Search, AccountMenu), Footer
│   │   ├── App.js
│   │   ├── router.js             # Lazy-loaded routes
│   │   └── store.js              # Redux store (user, movies, ai, watchlist)
│   ├── assets/                   # Logos, icons, backgrounds
│   ├── components/shimmers/      # Skeleton shimmer loaders
│   ├── features/
│   │   ├── auth/                 # Sign-in/up, validation, Firebase Auth service & session hooks
│   │   ├── home/                 # Hero carousel & movie shelves
│   │   ├── movies/               # Movie cards, hover popup/trailer, details page, search API
│   │   ├── profile/              # Profile page & photo management
│   │   ├── providers/            # Watch providers directory
│   │   ├── recommendations/      # Flickora AI Assistant UI, hooks, Redux slice
│   │   ├── trending/             # Trending page & hooks
│   │   └── watchlist/            # Watchlist section, hooks, Firestore-synced Redux slice
│   ├── hooks/                    # Shared hooks (useFetchAndDispatch, useHeaderSearch)
│   ├── shared/
│   │   ├── api/tmdbClient.js     # Shared TMDB fetch wrapper with timeout & abort handling
│   │   ├── components/           # PageLoader
│   │   ├── config/firebase.js    # Firebase app, Auth, Firestore, GoogleAuthProvider
│   │   └── lib/                  # Image utilities
│   └── utils/                    # Constants & multi-language dictionaries (en, hindi, malayalam)
├── firebase.json                 # Firebase Hosting & Firestore configuration
├── firestore.rules               # Firestore security rules for users & watchlists
├── firestore.indexes.json        # Firestore composite indexes
├── tailwind.config.js            # Custom Flickora dark/purple/pink theme tokens
└── package.json
```

---

## Routes

| Path | Page | Description |
| :--- | :--- | :--- |
| `/` | `SigninupPage` | Sign in, sign up, password reset, and Google OAuth |
| `/Home` | `HomePage` | Featured trailer carousel and curated movie shelves |
| `/Trending` | `TrendingPage` | Trending movies discovery |
| `/WatchProviders` | `WatchProvidersPage` | Streaming & watch provider directory |
| `/AiAssistant` | `AiAssistantPage` | AI-powered mood & prompt movie recommendations |
| `/Profile` | `ProfilePage` | User profile and saved watchlist |
| `/Watchlist` | `ProfilePage` | Direct view focused on the user's watchlist |
| `/MovieDetails/:id` | `MovieDetailsPage` | Movie metadata, trailers, cast, reviews, providers, and similar titles |

---

## Prerequisites

- **Node.js** (v18+ recommended) and **npm**
- A **Firebase** project with **Authentication** (Email/Password & Google enabled) and **Cloud Firestore**
- A **TMDB API** Read Access Token (v3/v4 Bearer token)
- A **Google Gemini API key** and/or **OpenAI API key** (for `api/recommend.js`)

---

## Environment Variables

Create a `.env` file inside the `flickora/` directory with the following variables:

### Frontend (`.env`)

```env
# Firebase Client Configuration
REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id

# TMDB API
REACT_APP_TMDP_APITOKEN=your_tmdb_bearer_token
REACT_APP_TMDP_APIKEY=your_tmdb_api_key

# Serverless AI Proxy Endpoint (defaults to /api/recommend if omitted)
REACT_APP_AI_PROXY_URL=/api/recommend
```

### Serverless AI Proxy (`api/recommend.js`)

Configure these in your serverless hosting environment (e.g., Vercel / Cloud Functions):

```env
FIREBASE_WEB_API_KEY=your_firebase_web_api_key
GEMINI_API_KEY=your_gemini_api_key
OPENAI_API_KEY=your_openai_api_key
AI_PROVIDER=gemini   # "gemini" (default) or "openai"
```

---

## Getting Started

1. **Navigate to the app directory and install dependencies:**
   ```bash
   cd flickora
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Run tests:**
   ```bash
   npm test
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## Firebase Deployment

The project is configured for **Firebase Hosting** and **Cloud Firestore** (`firebase.json`, `.firebaserc`):

- Hosting serves from `build/` with SPA rewrites (`** -> /index.html`) and security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`).
- Firestore is configured in `asia-south1` with strict per-user read/write rules in `firestore.rules`.

To deploy:

```bash
cd flickora
npm run build
firebase deploy
```

> **Note:** Make sure `api/recommend.js` is deployed to a serverless runtime (such as Vercel) and `REACT_APP_AI_PROXY_URL` points to that endpoint if hosted separately from Firebase Hosting.

Don't forget
