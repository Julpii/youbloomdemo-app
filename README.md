# youbloom Community Profiles

A small React application built for the youbloom technical assessment. It has three pages: a phone-number **login**, a searchable **list** of profiles loaded from a public REST API, and a **detail** page for each profile.

> **About the data:** the profiles come from [JSONPlaceholder](https://jsonplaceholder.typicode.com), a free fake API. They are placeholder records, not real musicians or youbloom members, and the app labels them as sample data.

## Technologies

| Area | Choice |
|---|---|
| UI | React 19 (function components and Hooks), JavaScript (no TypeScript) |
| Build tool | Vite 8 |
| Routing | React Router 7 |
| Styling | Tailwind CSS 4 with design tokens in `src/index.css` |
| Icons | Lucide React (only where they help usability) |
| Fonts | Archivo, Instrument Sans, IBM Plex Mono, self-hosted via Fontsource |
| State | React Context for authentication only; everything else is local state |
| Tests | Vitest + React Testing Library + user-event (Jest-compatible API) |
| Linting | oxlint |

## Main features

- **Login:** phone number field with validation (required, must start with a country code such as `+254`, digits only, sensible length). Invalid input gets a specific, readable error. A valid mock number logs you in and redirects to the list.
- **Protected pages:** logged-out visitors are sent to the login page; logged-in visitors skip it. Login survives a page refresh (`localStorage`).
- **List page:** fetches `GET /users`, with skeleton loading rows, an error state with a "Try again" button, and live search (case-insensitive, matches name, email or organisation). Clearing the search or finding nothing is handled with an empty state. Every row links to its profile.
- **Detail page:** reads the ID from the URL. If the list was already loaded the profile is taken from it with no extra request; on a refresh or direct link it fetches `GET /users/:id`. Unknown or invalid IDs show a "Profile not found" page. A prominent "Back to profiles" button returns to the list.
- **Quality:** responsive from 320px up, keyboard accessible with visible focus, labelled form fields, per-page document titles, and layouts that survive large system text sizes.

## Getting started

**Requirements:** Node.js **22.12 or newer** (the test runner needs it; Vite alone needs 20.19+) and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (http://localhost:5173)
npm run dev

# 3. Run the tests
npm test

# 4. Check the code with the linter
npm run lint

# 5. Create a production build (output in dist/)
npm run build

# 6. Preview the production build locally
npm run preview
```

Other scripts: `npm run test:watch` re-runs tests as you edit.

## Mock login

There is no real backend. Log in with:

| Field | Value |
|---|---|
| Phone number | `+254712345678` |

Spaces and dashes are ignored, so `+254 712 345 678` also works. Any other number is rejected. The login page repeats this number as a hint.

## API

- **Source:** [JSONPlaceholder](https://jsonplaceholder.typicode.com) (`https://jsonplaceholder.typicode.com`)
- **Endpoints used:** `GET /users` (list) and `GET /users/:id` (single profile, only when it is not already loaded)
- No API key or environment variables are required. No `.env` file is needed, and `.env*` files are git-ignored.

## Project structure

```
src/
├── main.jsx                 # entry point: router + auth provider
├── App.jsx                  # route table
├── index.css                # Tailwind import, fonts, design tokens
├── pages/                   # one component per screen
│   ├── LoginPage.jsx
│   ├── MainPage.jsx         # list + search
│   └── DetailPage.jsx
├── components/              # reusable UI pieces
│   ├── Layout.jsx           # top bar, footer, scroll/focus reset on navigation
│   ├── ProtectedRoute.jsx   # login required
│   ├── GuestRoute.jsx       # redirects logged-in users away from /login
│   ├── Button.jsx, SearchBar.jsx, Monogram.jsx, Wordmark.jsx
│   ├── UserList.jsx, UserRow.jsx, UserListSkeleton.jsx
│   ├── ProfileHero.jsx, FactGroup.jsx, ProfileSkeleton.jsx
│   └── ErrorMessage.jsx, EmptyState.jsx
├── context/                 # AuthContext.js + AuthProvider.jsx (login state)
├── hooks/
│   ├── useAuth.js           # read the auth context
│   ├── useFetch.js          # loading / error / retry / cancel for any request
│   ├── useUsers.js          # the list (uses the cache when possible)
│   ├── useUser.js           # one profile (cache first, otherwise fetch)
│   └── useDocumentTitle.js
├── services/
│   ├── api.js               # all network calls, errors, and the list cache
│   └── auth.js              # mock credential check
├── utils/                   # pure functions: validatePhone, filterUsers, getInitials, getProfileFacts
├── assets/images/           # login photo
├── tests/                   # test files (*.test.js / *.test.jsx)
└── test-utils/              # test setup, fetch mocks, sample data shaped like the API
```

## How it works (key decisions)

- **State management:** only authentication is shared, so only authentication uses Context. The list, search text and profile data stay in the components that need them. The search result is derived from the list and the query on every render rather than stored.
- **Data fetching:** a small `useFetch` hook gives every request the same loading, error, retry and cleanup behaviour. Requests are cancelled with `AbortController` when a component unmounts, so a late response can never update a screen that is gone.
- **Avoiding extra requests:** `services/api.js` remembers the list after it loads. Opening a profile from the list reads it from there. Only a refresh or a pasted link triggers `GET /users/:id`.
- **Route protection:** `ProtectedRoute` and `GuestRoute` wrap groups of routes, so no page has to check for login itself.
- **Validation is separate from login:** `validatePhone` only checks format (a pure, easily tested function); `services/auth.js` decides whether a well-formed number may log in.

## Testing

Tests describe behaviour (what a person types, clicks and sees) rather than implementation details. They cover phone validation, the login flow, route protection, loading / error / retry states, search filtering and the empty state, the detail page (from the list, direct visit, unknown IDs, failures), page titles, and blocked browser storage. The network is replaced with test doubles, so the suite runs offline.

```bash
npm test
```

## Deploying

This is a single-page app, so a static host must serve `index.html` for any unknown path, otherwise refreshing `/users/3` returns a 404. Vite's dev and preview servers already do this. On other hosts add a rewrite rule, for example:

- **Netlify:** a `public/_redirects` file containing `/* /index.html 200`
- **Vercel:** a `vercel.json` with `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`

## Notes and limitations

- **Login photo:** `src/assets/images/stage.webp` is taken from the youbloom briefing document supplied with the assessment. Replace it with an image you have rights to if the project is reused elsewhere.
- Logging out in one browser tab does not update other open tabs until they reload.
- After login you always land on the list, even if you originally opened a deeper link.
- Tests use Vitest, whose API is Jest-compatible (`describe`, `it`, `expect`, `vi.fn`).
