# X Clone (Web Track)

A text-based clone of X (Twitter) built with React and Node.js + Express using X's Light Theme. This is my first full-stack project, completed up to **Task A (Stages 1 & 2)**.

## What's Working Right Now
- **Light Theme & Responsive Layout:** 3-column desktop layout (left sidebar, center feed, right sidebar) with X's Light Theme colors (`#FFFFFF`, `#0F1419`, `#EFF3F4`, `#1D9BF0`) that adjusts for smaller screens.
- **Auth & Onboarding:** Sign up and log in with username + password, followed by an onboarding page to pick a display name, unique `@handle`, bio, and initial accounts to follow. Passwords are hashed using Node's built-in `crypto` (SHA-256).
- **Home Feed:** `For you` and `Following` tabs with pre-seeded posts on first load (data resets when the backend restarts since Stage 2 uses an in-memory store).
- **Composer:** Text posts up to 280 characters with a live character counter, plus clickable `@mentions` and `#hashtags`.
- **Interactions:** Like, Repost, Bookmark, Reply / Thread view, view count increment on open, and delete your own posts.
- **Profiles & Follow Graph:** Profile pages with avatar initials, bio, join date, follower/following counts, `Posts` / `Replies` / `Likes` tabs, Edit Profile, and Follow/Unfollow.
- **Explore & Search:** Search users and posts, plus trending `#hashtags` and news cards in the right sidebar (and on Explore).
- **Notifications:** In-app notifications for likes, reposts, follows, replies, `@mentions`, and `@grok` replies, with an unread bell badge in the sidebar that clears when opened.
- **Grok Page:** Dedicated tab showing AI posts/replies and a quick composer to start a thread tagging `@grok`, `@gemini`, `@groq`, or `@openrouter` *(live LLM API calls are Stage 4 and not added yet)*.

## Tech Stack
- **Frontend:** React + Vite, React Router DOM, Context API, plain CSS + Flexbox
- **Backend:** Node.js, Express.js (CommonJS), `cors`, built-in `crypto`
- **Storage (Stage 2):** In-memory arrays in `backend/data/store.js`

## Project Structure
```text
X_clone/
├── backend/
│   ├── controllers/   # auth, users, posts, explore logic
│   ├── data/          # store.js (in-memory data + helpers)
│   ├── middleware/    # requireUser.js (reads x-user-id header)
│   ├── routes/        # auth, users, posts, explore routers
│   ├── .env.example   # placeholder environment variables
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/        # favicon (icons.svg)
    └── src/
        ├── components/ # Layout, LeftSidebar, RightSidebar, PostCard, PostComposer, UserAvatar, ProtectedRoute
        ├── context/    # AuthContext.jsx
        ├── pages/      # Auth, Onboarding, Home, Thread, Profile, Explore, Notifications, Bookmarks, Grok
        ├── services/   # api.js (fetch wrappers)
        └── styles/     # theme.css, layout.css, components.css
```

## How to Run Locally

Make sure you have **Node.js** and **npm** installed.

### 1. Start the Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```
*(On Windows PowerShell, use `Copy-Item .env.example .env` instead of `cp`.)*
The backend runs on `http://localhost:8000` (check `http://localhost:8000/api/health`).

### 2. Start the Frontend (in a second terminal)
```bash
cd frontend
npm install
npm run dev
```
Open the URL shown in the terminal (usually `http://localhost:5173`).

> **Note on `.env` and `npm run seed`:** Only `PORT=8000` is needed for Stages 1 & 2. The extra keys in `backend/.env.example` (`MONGODB_URI`, `GEMINI_API_KEY`, `GROQ_API_KEY`, `OPENROUTER_API_KEY`) and the `npm run seed` script in `backend/package.json` are placeholders for Stages 3 & 4, which I haven't implemented yet. Never commit your real `.env` file.

## Demo Accounts
You can sign up as a new user, or log in with any pre-seeded account:
- `aniket_X` / `aniket1`
- `ved_X` / `ved1`
- `arav_X` / `arav1`
- `pranav_X` / `pranav1`

## What I Learned / Notes
- Kept the backend modular by splitting `routes/` and `controllers/`.
- Used React's `localStorage` + `AuthContext` to keep users logged in across refreshes (and synced `api.getMe()` on startup so stale sessions clear cleanly if the backend restarts).
- Handled React `StrictMode` double-running `useEffect` in dev on `ThreadPage` using a `useRef` guard so view counts go up by `1` instead of `2`.
- Wrapped the conditional Font Awesome bell icon in a `<span>` inside `LeftSidebar` so Font Awesome replacing `<i>` with `<svg>` doesn't crash React when unmounting it.
