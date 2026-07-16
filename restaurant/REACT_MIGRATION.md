# React frontend migration

## What changed

- **Nothing in the existing Java backend was modified.** Every original file under
  `restaurant/src/main/java/...` (controllers, services, repositories, entities,
  security config) is untouched.
- **New files only:** a small set of JSON REST controllers were added under
  `restaurant/src/main/java/com/rms/restaurant/controller/api/` (`Api*Controller.java`).
  They reuse the existing `*Service` classes, they don't replace the old
  `@Controller` classes.
- **Templates replaced:** every file in `restaurant/src/main/resources/templates/`
  now contains the same tiny HTML shell that loads the compiled React app. The
  Java controllers still return the exact same view names they always did
  (`"index"`, `"customers"`, `"customer-form"`, etc.) - only the HTML behind
  those view names changed, which is the actual "frontend" being replaced.
- **New `frontend/` folder** (sibling of `restaurant/`) contains the full React
  app (Vite + React Router), one page per screen, matching the original
  Bootstrap look (navbar, cards, tables, background videos).

## Why it's wired this way

- `SecurityConfig` (untouched) only allows unauthenticated access to
  `/login`, `/register`, `/css/**`, `/js/**`, `/images/**`. So the React build
  is configured (`frontend/vite.config.js`) to output its JS/CSS under `/js/`,
  which keeps the login/register pages loadable before the user is signed in,
  without changing a single security rule.
- Login still does a plain `<form method="post" action="/login">` POST, so it
  goes through Spring Security's existing form-login flow unmodified. Logout
  is a plain `<a href="/logout">` link, exactly like the original templates.
- Registration goes through the new `POST /api/auth/register` JSON endpoint
  (the old `/register` Thymeleaf-model-based error handling doesn't translate
  to a plain JSON API, so a new endpoint was the cleanest additive fix).
- Everything else (customers, employees, menu, orders, bills, payments) is
  driven by `fetch` calls to the new `/api/...` endpoints, same-origin, using
  the session cookie - no CORS config needed.

## How to build and run

1. Build the React app (needs internet access for `npm install`, which this
   sandbox didn't have, so it hasn't been built/tested here):

   ```bash
   cd frontend
   npm install
   npm run build
   ```

   This compiles straight into
   `restaurant/src/main/resources/static/js/app.js` and `app.css`.

2. Run the Spring Boot app as usual:

   ```bash
   cd restaurant
   ./mvnw spring-boot:run
   ```

3. Open `http://localhost:8080`. You'll land on `/login` (React login page,
   still calling the real `/login` endpoint), then the React dashboard after
   signing in.

### Frontend-only dev loop (optional)

`frontend/vite.config.js` proxies `/api`, `/login`, `/register`, `/logout`,
`/videos` to `http://localhost:8080`, so you can run the backend
(`./mvnw spring-boot:run`) and, in another terminal:

```bash
cd frontend
npm run dev
```

and browse `http://localhost:5173` with hot reload while the JSON API is
served by the real backend.

## Note

`npm install` / `npm run build` could not be run in this environment (no
network access), so the React source hasn't been compiled or executed here.
Please run the build step above locally before starting the app.
