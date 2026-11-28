# Ani Adda 🎌

A modern, high-performance streaming web application for **Ani Adda** — the premier streaming hub for Japanese anime dubbed in Indian regional languages (Hindi, Tamil, Telugu, Malayalam, Bengali, and Multi-Audio).

![Ani Adda](https://s4.anilist.co/file/anilistcdn/media/anime/banner/151807-37yfQA3ym8PA.jpg)

---

## ✨ Features Implemented

1. **Exact Visual Identity & Theme:**
   - Deep dark aesthetic (`#0e1117` / `#181b24`) with Sky Cyan accents (`#00a8e8`).
   - Clean Nunito typography and smooth glassmorphism effects.
   - Status indicators: Airing (Emerald Green), Completed (Vivid Red), Star Rating (Amber Yellow).

2. **Sticky Header & Search:**
   - Brand logo with gradient monogram `D`.
   - Desktop navigation (`Home`, `Movies`, `TV Series`, `Hindi Dubs`, `Popular`).
   - Real-time search autocomplete with dropdown previews.
   - Random Anime shuffle button.
   - Watchlist counter with persistent storage.
   - User account login modal.

3. **Slide-Out Left Navigation Drawer:**
   - Full mobile & desktop drawer with search.
   - Regional Dub language counts (Hindi 379, Telugu 19, Tamil 13, Malayalam 4, Bengali 6, Multi-Audio 18).
   - Genre explorer (Action, Adventure, Fantasy, Shounen, Supernatural, etc.).
   - Telegram community channel quick link.

4. **Hero Spotlight Carousel:**
   - Cinematic hero slides with auto-play, manual arrows, and dot indicators.
   - `#1 Spotlight` badge, dual English & Japanese titles, format, duration, audio languages, and synopsis.
   - Instant "Watch Now", "Detail", and "+ Watchlist" actions.

5. **Top 10 Ranked Slider & Three-Column Lists:**
   - Horizontal marquee with large rank numbers (`01`, `02`, ...).
   - Three-column ranked leaderboards: **Top Airing**, **Most Popular**, and **Completed Series** with views flame counters.

6. **Interactive Streaming Grid:**
   - Filter tabs: `All`, `Hindi Dubbed`, `Tamil Dubbed`, `Telugu Dubbed`, `Multi-Audio`, `Movies`, `Airing`, `Completed`.
   - Cards with hover zoom, play overlay, audio badges, bookmarking, and episode counters.

7. **Anime Detail Modal:**
   - Backdrop cover, synopsis, studio, rating, release season, age rating.
   - Interactive Season & Episode guide.
   - 480p / 720p / 1080p download mirrors.
   - Full anime specifications.

8. **Cinema Mode Video Player:**
   - Embedded HTML5 video stream with custom controls.
   - Audio dub language switcher (Hindi, Tamil, Telugu, Japanese).
   - Streaming server selector: Abyss (Primary HD), SRuby, Vidara, VMoly, SubStream Alpha/Beta.
   - Interactive episode list sidebar for instant episode switching.

9. **A-Z Anime Directory:**
   - Alphabetical directory bar (`All`, `#`, `0-9`, `A` to `Z`).

10. **Persistence & Feedback:**
    - Watchlist saved to `localStorage`.
    - Toast notifications for user interactions.

---

## 🛠️ Backend & Database Architecture

Ani Adda includes a complete, high-performance Node.js backend server (`server.js`) backed by native **SQLite (`aniadda_users.db`)** with zero external npm dependencies required:

### 🗄️ Database Tables (`aniadda_users.db`)
1. **`users`**:
   - `id`, `username`, `email`, `password_hash` (PBKDF2-SHA512 + 16-byte random salt), `password_salt`, `preferred_lang`, `avatar`, `role`, `created_at`, `last_login`
2. **`watchlists`**:
   - `user_id`, `anime_id`, `added_at` (Foreign Key cascade to `users`)
3. **`user_settings`**:
   - `user_id`, `default_server`, `default_quality`, `autoplay_next`, `alerts_enabled`, `updated_at`
4. **`sessions`**:
   - `token` (32-byte cryptographically secure random token), `user_id`, `created_at`

### 📡 REST API Endpoints
* `POST /api/auth/register` — Create user account, hash credentials, and generate session token
* `POST /api/auth/login` — Authenticate user and return session token, profile, and watchlist
* `GET  /api/auth/me` — Retrieve active user session, settings, and synced watchlist
* `POST /api/auth/logout` — Terminate session token
* `PUT  /api/user/profile` — Update username, email, and preferred regional dub language
* `PUT  /api/user/settings` — Save default streaming server, resolution, and playback options
* `POST /api/user/watchlist/toggle` — Add or remove an anime from the user's persistent watchlist
* `GET  /api/admin/users` — Inspect all registered users and their stats directly from SQLite

---

## 🚀 How to Run

### Option 1: Full Backend & Frontend Server (Recommended)
```bash
npm start
```
*(Runs `node server.js` which boots up the SQLite database and serves the website and API at `http://localhost:3000`)*

### Option 2: Direct Browser (Local Mode)
Simply double-click [index.html](file:///d:/OneDrive/Desktop/code/anime%20website/index.html) to open in any web browser. When opened without a server, Ani Adda seamlessly falls back to `localStorage`.
