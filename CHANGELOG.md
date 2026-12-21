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
