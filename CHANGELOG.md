# Decision log — Character Catalog (Task 2)

## 2026-12-21 — Router choice

- **Did:** Read the task spec; chose the router. No code yet.
- **Options considered:** React Router vs TanStack Router. Criteria: API needed (nested layout + `Outlet`, params, search params), data-loading model, learning/bundle cost, pairing with later state/query choices. Reading: `docs/router.md` → Getting Started / API Reference; TanStack Router official docs.
- **Decision & justification:** React Router — "it's more widespread, and it's enough for a simple SPA."
- **Concepts explained:** Why the visible state should live in the URL (shareable links, back/forward).
- **TODO:** Choose data vs declarative mode; design the URL schema.

## 2026-12-21 — React Router mode

- **Did:** Chose the React Router mode. No code yet.
- **Options considered:** Declarative mode (`BrowserRouter` + `Routes`, fetching in components) vs data mode (`createBrowserRouter` + `RouterProvider`, route `loader`/`errorElement`). Criteria: where loading/errors are handled, app size, testability, what to learn for later tasks. Reading: `docs/router.md` → Getting Started ("Picking a Mode"), Installation Declarative Mode, RouterProvider.
- **Decision & justification:** Declarative mode — "it's simpler, so it fits me."
- **Concepts explained:** Difference between the modes: in declarative mode the router only maps URL → component; data loading, loading indicators and errors live in components.
- **TODO:** Design the URL schema for page / search / selected detail.

## 2026-12-21 — URL schema

- **Did:** Designed the URL schema. No code yet.
- **Options considered:** A) everything in query (`/?page=2&search=rick&details=5`); B) detail in path, page/search in query (`/<detail>/5?page=2&search=rick`); C) everything in path (`/2/5`). Criteria: shareable links, back/forward, closing the detail without losing page/search, nested route + `Outlet` for the detail, resetting page on new search. Reading: `docs/router.md` → URL values, `useParams`, `useSearchParams`.
- **Decision & justification:** B — selected character as a path param, `page` and `search` as query params. "A card in the URL lets you share a link."
- **Concepts explained:** Path params (`useParams`) vs search params (`useSearchParams`).
- **TODO:** Pin down the exact path segment and full example URLs; check the "close detail keeps page/search" scenario.

## 2026-12-21 — Route tree

- **Did:** Installed `react-router` (v8.5.5; v7+ merged `react-router-dom` into `react-router`). Planned the route tree. No routing code yet.
- **Options considered:** Where the layout, detail and 404 routes sit in the tree; 404 inside or outside the shared layout. Reading: `docs/router.md` → Routing (nested / layout / index routes), Outlet.
- **Decision & justification:** Layout (header with Characters + About links) → children: Characters, About, 404 (`*`). Detail is a child of Characters, rendered through an `<Outlet />` inside Characters so it shows beside the list. 404 is under the header — "the 404 error shows under the header."
- **Concepts explained:** `react-router` vs `react-router-dom`; nested routes and two levels of `Outlet` (layout → page, Characters → detail); an unmatched child route renders nothing in its `Outlet`.
- **TODO:** Name the detail path segment; build the skeleton with placeholder components.

## 2026-12-21 — Routing skeleton, root redirect

- **Did:** Wrapped the app in `BrowserRouter`; built the route tree with placeholder components (`Layout` with `<nav>` of `NavLink`s + `<Outlet />`, `Characters`, `About`, `PageNotFound` with a link back); added `main.css` (flex layout for the nav). Root `/` redirects to `/characters` via an index route with `<Navigate>`.
- **Options considered:** Characters on `/` as an `index` route vs on `/characters`; for the bare `/`: `index` rendering the list, `index` with `<Navigate>` to `/characters`, or a separate start page. Criteria: one canonical URL per page, what the user sees on the root link, Back behavior after a redirect, who puts `?page=1` into the URL. Reading: `docs/router.md` → Routing (layout / index routes), Navigate, Outlet, NavLink.
- **Decision & justification:** Declined by student — chose list at `/characters` and a `<Navigate>` redirect from `/`, but gave no reason yet. Justification still owed.
- **Concepts explained:** `Route` vs `Routes`; layout routes without `path`; `index` routes; `Outlet` as the slot for child routes; a splat `*` route also matches the bare `/` when there is no index route (it showed 404 on `/` — the student found this in the browser, correcting the coach); `Link`/`NavLink` vs `<a href>`; `MemoryRouter` for tests; CRLF vs LF line endings for Oxfmt.
- **TODO:** Decide on `replace` for the redirect; fix `main.css` formatting; fix the failing smoke test (`App` rendered without a router); detail route + segment name.

## 2026-12-21 — Where `?page=1` is set

- **Did:** Redirect from `/` now goes to `characters?page=1`; the 404 "Go back" link points to `/characters?page=1`.
- **Options considered:** Put `?page=1` into the links / `Navigate` targets vs fill in a missing `page` inside the list component. Criteria: a user typing `/characters` by hand, the header link, the FAQ rule "page is always in the URL". Reading: `docs/router.md` → `useSearchParams`.
- **Decision & justification:** In the entry points (redirect + links) — "we set `?page=1` at the start, as soon as we enter the site it's the first page."
- **Concepts explained:** Query string is not part of a route `path`; it is read in the component via `useSearchParams`.
- **TODO:** Header `NavLink` to Characters still has no `?page=1`; a hand-typed `/characters` is not covered yet; full URL examples with search + detail; `replace` on the redirect; failing smoke test.

## 2026-12-21 — Session wrap-up

- **Did:** Committed the routing skeleton locally. Not pushed: the pre-push hook runs `pnpm test`, and the smoke test still fails (`App` is rendered without a router).
- **Options considered:** Open decision points reconciled against the task:
  - Router choice — decided (React Router).
  - React Router mode — decided (declarative).
  - URL schema — decided (detail in path, `page`/`search` in query); detail segment name not chosen yet.
  - `?page=1` for a hand-typed `/characters` — open, student may defer until pagination with `useSearchParams`.
  - `replace` on the root redirect — open.
  - Unit testing strategy — Unresolved (not student's call): not discussed yet this session.
  - E2E scope & structure — Unresolved (not student's call): not reached this session.
- **Decision & justification:** Unresolved (not student's call) — session ended at the student's request for a break.
- **Concepts explained:** Pre-commit vs pre-push hooks (lint/format vs tests).
- **TODO:** Fix the smoke test with `MemoryRouter` + `initialEntries` ("on `/` the user lands on the characters list"), then push; justification for `/characters` + redirect still owed; header `NavLink` without `?page=1`.

## 2026-12-21 — First routing test

- **Did:** Replaced the starter smoke test with a routing test: `App` rendered in `MemoryRouter` at `/`, asserts the "Characters" heading is shown (covers the `/` → `/characters` redirect). `Characters` placeholder now renders an `<h1>`.
- **Options considered:** Querying by text vs by role (`getByRole('heading')`); changing the markup vs changing the assertion. Reading: RTL → Queries → Priority; React Router → `MemoryRouter`.
- **Decision & justification:** Student made the page title a real `<h1>` and queried it by role, naming the test after the behavior it checks.
- **Concepts explained:** Why `<Routes>` needs a router in tests; `MemoryRouter` + `initialEntries` vs `BrowserRouter` in `main.tsx`; reading the DOM dump RTL prints on a failed query; exact string vs regex in `name`.
- **TODO:** Unit testing strategy (what else to cover, how to mock the network) — not discussed yet.

## 2026-12-21 — `replace` on the root redirect

- **Did:** Added `replace` to `<Navigate to="characters?page=1" />` on the index route.
- **Options considered:** Redirect with push (default) vs `replace`. Criteria: what the Back button does after landing on `/`. Reading: `docs/router.md` → Navigate.
- **Decision & justification:** `replace` — "replace swaps the plain link for `characters?page=1`."
- **Concepts explained:** History stack push vs replace: without `replace` the `/` entry stays in history, so Back returns to `/` and gets redirected again (user is stuck); with `replace` the `/` entry is replaced and Back goes to the previous page.
- **TODO:** Commit and push (previous `git commit` skipped `git add`).

## 2026-12-21 — Detail path segment

- **Did:** Chose the detail URL. No code yet.
- **Options considered:** `/characters/5`, `/characters/details/5`, `/details/5`; (`?details=5` from the task example is the query-based schema, already rejected). Criteria: readability, nesting under the Characters route so the detail renders in its `Outlet`.
- **Decision & justification:** `/characters/5` (child route `:id` under `characters`) — "where did `details` even come from?": an extra word in the path isn't needed.
- **Concepts explained:** `details` in earlier examples came from the task's query-based example (`?details=1`), not a requirement.
- **TODO:** Add the child route + `<Outlet />` in Characters; header link without `?page=1`.

## 2026-12-21 — Detail route skeleton

- **Did:** Added child route `:id` under `characters` rendering `CharacterDetails` (reads `id` via `useParams`); `<Outlet />` in `Characters` below the heading; header `NavLink` now points to `/characters?page=1`; restored `replace` on the root redirect (it had been lost before the previous commit).
- **Options considered:** n/a for design — implements the logged decisions (URL schema, detail segment `/characters/5`, `?page=1` at entry points). Reading: `docs/router.md` → URL values (dynamic segments), `useParams`.
- **Decision & justification:** Implementation of earlier decisions; student named the component `CharacterDetails` because it serves any character, not just #5.
- **Concepts explained:** `path="id"` (literal word) vs `path=":id"` (dynamic segment); `useParams()` returns `string | undefined` — URL values are text, and the hook can't know it runs under a route with `:id`; stray `(`/`)` inside JSX is rendered as text; letting `pnpm format:fix` do the formatting.
- **TODO:** Decide how to handle `id` that is missing / non-numeric / not found once it goes to the API. Next: plan the list fetching (API URL, states, where to fetch, `page`/`search` from URL).

## 2026-12-22 — Plan for loading the list

- **Did:** Explored the Rick & Morty API by hand (`/api/character?page=2&name=rick`; `info.count/pages/next/prev`; `?name=zzzzzz` → 404 `{"error":"There is nothing here"}`). Planned the data flow. No code yet.
- **Options considered:** Fetch inside the component vs a custom hook vs a separate API module; how to treat 404 vs other HTTP errors. Criteria: testability / mocking, separation of concerns, what the user sees for "nothing found" vs "server failed". Reading: Rick & Morty API docs (Filter characters, Info and pagination); MDN — `fetch` resolves on HTTP errors, check `response.ok`.
- **Decision & justification:** API module builds the URL, calls `fetch` and checks the status: 404 becomes an empty list ("Nothing found" on screen); 500 and other errors are thrown, caught by a `useAsync` hook, and shown as a message with `role="alert"`. A separate component renders the results. `page` and `search` are read from the URL.
- **Concepts explained:** `fetch` only rejects on network errors; 404 from a search is a normal "empty" state for the user, not a failure; app param `search` ↔ API param `name`.
- **TODO:** `useAsync` doesn't exist in the repo yet — to be written; handling `page` that is missing / `abc` / beyond `pages`; loading state; stale responses when page/search change quickly; character TypeScript types.

## 2026-12-22 — API module and `useAsync` design

- **Did:** Wrote `src/api/charactersAPI.ts`: `Character` / `CharactersPageData` types, `fetchCharacters(page, search, signal)` — builds the URL with `URLSearchParams` (`search` → API `name`), 404 → empty result, other non-ok → `throw`, accepts an `AbortSignal`. Renamed `src/API` → `src/api` to match folder casing.
- **Options considered:** `useAsync` state shape: A) separate `data` / `loading` / `error` fields vs B) discriminated union on `status`. When the hook reloads: deps array passed to the hook vs re-run when the `load` function reference changes (caller memoizes with `useCallback`). Criteria: impossible states, TS narrowing, ease of misuse, `exhaustive-deps`. Reading: TS Handbook → Discriminated unions; React → `useCallback`, Removing Effect Dependencies.
- **Decision & justification:** B (discriminated union) — "impossible combinations (loading together with error, or data without success) simply can't be written." Reload when `load` changes — "the hook takes a function and re-runs when it changes"; consequence: the caller must wrap `load` in `useCallback([page, search])` or it loops forever.
- **Concepts explained:** `URLSearchParams` handles encoding; `as` is a promise to the compiler, not a runtime check; a case-only folder rename can break imports on Linux CI; `fetch` rejects with `AbortError` when aborted.
- **TODO:** How `useAsync` ignores `AbortError` (not shown as an error); how `load` receives the `AbortSignal`; `?page=999` also returns 404 → shown as "Nothing found"?; format `charactersAPI.ts` (CRLF).

## 2026-12-22 — `useAsync` hook

- **Did:** Wrote `src/hooks/useAsync.ts`: generic `useAsync<T>(load)`, `load: (signal) => Promise<T>`; state is a discriminated union (`loading` | `success` with `data` | `error` with `message`); effect re-runs on `[load]`, creates an `AbortController`, aborts in cleanup, and skips `setState` when the signal is aborted. Not wired to a component yet.
- **Options considered:** Storing `loading` in state (set at the start of the effect) vs deriving it; filtering stale results by `error.name === 'AbortError'` vs by `signal.aborted`. Reading: React → Fetching data with Effects (cleanup); MDN → AbortController.
- **Decision & justification:** Store the settled result together with the `load` that produced it — "a result alone doesn't say which parameters it was fetched for; `load` is created by `useCallback([page, search])`, so it works as a label." Loading is derived — "if the stored result wasn't produced by the current `load`, there is no result for the current parameters yet, so it's loading." Check `signal.aborted` — "checking the error name only works when there is an error, but a stale request can also succeed."
- **Concepts explained:** The label is only as reliable as the `useCallback` deps — a missing dep makes a stale result look current; while loading, previous data is not shown (list is replaced by the indicator).
- **TODO:** Format `useAsync.ts`; wire into `Characters` (read `page`/`search` via `useSearchParams`, `useCallback`); decide how to parse/validate `page`.

## 2026-12-22 — List, search, pagination and detail wired up (self-check against the rubric)

- **Did:** Between check-ins the student added `CharacterResults` (`useCallback` + `useAsync` + `fetchCharacters`; loading / `role="alert"` error / "Nothing found" / list + pagination), `CharacterList` (`NavLink` cards keeping `?page`/`?search`), `Pagination` (Previous/Next `Link`s via `buildListSearch`), `SearchForm` (submit-based, `key={search}`, resets page to 1 via `navigate`), `Loader` (`<output>`), `fetchCharacter` + real `CharacterDetails` (loader, error, Close link keeping the query), and a full `main.css`. Invalid `page` is fixed in the URL with `<Navigate replace>`. Ran a rubric self-check (score estimate).
- **Options considered:** Not discussed before writing: search on submit vs on typing; pagination as `Link`s vs buttons + `setSearchParams`; `key` to reset the form vs controlled input.
- **Decision & justification:** Unresolved (not student's call) — these components were written before the choices were talked through; student to explain them. Invalid `page` → fix the URL: Declined by student — chose it but gave no reason yet. Justification still owed.
- **Concepts explained:** Rubric gaps: About page lacks author info + RS School link; only one unit test, coverage 42% (below thresholds); E2E spec is still the outdated starter; app not deployed; Oxfmt fails on 8 files; work is uncommitted.
- **TODO:** About page; unit testing strategy + tests (`parsePage`/`buildListSearch`, routing, pagination, detail with mocked network); E2E scope & structure + specs; deploy with SPA fallback; format + commit.
