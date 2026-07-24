# Shop Vibe — Auth / API / Hooks Implementation Notes

This build adds the pieces that were missing: React Router pages for
Login/Register, a `useAuth` hook + Context (built on `useState`,
`useEffect`, `useContext`, `useCallback`), `localStorage` session
persistence, an Axios client wired to your MockAPI project, and the
premium Login button in the navbar's top-right corner with a
"Welcome, <username>!" banner on the home page.

## 1. Run it

```bash
npm install
cp .env.example .env    # already pre-filled with your MockAPI + EmailJS values
npm run dev
```

## 2. What you need to change in MockAPI

Your endpoint `https://6a44f44baab3faec3f6919af.mockapi.io/Test` is live
but currently has **no fields defined** (it returns `[]`). Since this
project uses it as the "Users" table for register/login, go to your
MockAPI project dashboard → the `Test` resource → **Schema**, and add
these fields:

| Field       | Type   | Notes                                   |
|-------------|--------|------------------------------------------|
| `username`  | String | shown in navbar + "Welcome, X!" banner   |
| `email`     | String | used to look up the account on login     |
| `password`  | String | demo only — MockAPI stores it in plain text |
| `createdAt` | String | ISO date, set automatically by the app   |

`id` is created automatically by MockAPI — you don't need to add it.

You don't have to pre-populate any rows; registering through the app's
`/register` page will `POST` a new row into this resource, and `/login`
does a `GET` on the same resource and matches on `email` + `password`
client-side (MockAPI has no built-in auth, so this is the standard way
of faking login against it).

⚠️ **Important caveat:** MockAPI is a mock/prototyping backend — there's
no password hashing, no real auth tokens, and anyone with the endpoint
URL can read all rows (including the plain-text passwords). This is
fine for a demo/project, but don't reuse real passwords when testing,
and don't ship this pattern to a real production app without swapping
in a real backend with hashed passwords + server-side sessions/JWT.

## 3. Where things live

- `src/api/client.js` – Axios instance, base URL from `VITE_API_URL`
- `src/context/AuthContext.jsx` – `AuthProvider` + `useAuth()` hook
  (register / login / logout, restores session from `localStorage` on
  load via `useEffect`)
- `src/AuthSection/Login.jsx`, `Register.jsx`, `Auth.css` – the auth pages
- `src/HeroSection/Navbar.jsx` – Login button (logged out) / avatar +
  dropdown with Logout (logged in), top-right corner
- `src/HeroSection/Home.jsx` – "Welcome, `<username>` !" banner, reads
  the logged-in user from `useAuth()` (which itself is backed by
  `localStorage`)
- `.env` – holds `VITE_API_URL` (MockAPI) and the three EmailJS keys
  that were already wired into `ContactSection/Contact.jsx` (now read
  from env instead of being hardcoded)

## 4. Concepts covered

- **Hooks**: `useState`, `useEffect`, `useContext`, `useCallback`, `useRef`
  (custom `useAuth` hook wraps them)
- **localStorage**: session persistence (`shopvibe_user` key), restored
  on app load
- **API (Axios)**: `src/api/client.js` talks to your MockAPI `Test`
  resource for register/login
- **EmailJS**: already present in `Contact.jsx`, now driven by `.env`
- **React Router**: `/login` and `/register` added to the existing router
  setup in `App.jsx` / `main.jsx`

## 5. Latest update — Customize Order Flow + Shop Filters + Cursive Welcome

**Home page**
- The "Welcome, `<username>`!" banner is now a premium script (Great Vibes
  cursive font) with a shimmering gold gradient and a subtle glass-card
  background — see `.welcome-banner` in `src/App.css`.

**Customize page**
- `src/CustomizePage/customizeCatalog.js` is the single source of truth for
  the 3 customizable products (Mug, Frame, Lamp) — each with a base price
  and a list of personalization options (name, initials, photo upload),
  each with its own extra cost.
- Clicking **"Customize Now"** on any product now routes to
  `/customize-order/:slug` (`src/CustomizePage/CustomizeOrder.jsx`), where
  the customer:
  1. Ticks the personalization options they want (price updates live)
  2. Fills in their contact + delivery details
  3. Clicks **"Review & Place Order"**, which opens a popup
     (`OrderSummaryModal.jsx`) showing the full itemized order + total
  4. Clicks **"Confirm & Submit Order"** — this sends the order to your
     inbox via EmailJS, then shows a **"Thank You For Ordering!"** success
     screen with an order reference number.
- The EmailJS call uses the exact same `VITE_EMAILJS_*` env vars as the
  Contact form, now pointed at your new credentials (see `.env`).

**Shop page**
- `src/ShopPage/productsData.js` now holds the product catalog with a real
  `category` and `inStock` flag per item.
- The sidebar categories (Accessories, Home Decors, Stationery, etc.) and
  the In Stock / Out of Stock checkboxes are now fully wired — clicking a
  category or toggling stock instantly filters `Products.jsx`'s grid.
