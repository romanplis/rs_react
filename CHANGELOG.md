# Decision log — Weather Dashboard (Task 1)

## 2026-12-13 — Component tree & where the search input text lives

- **Did:** Sketched the UI in Figma and built a component tree (no code yet): `App` (holds state) →
  `ErrorBoundary` → `AppContent` → `SearchBar`, `CurrentWeather`, `SavedLocations` → `SavedLocationItem`.
  Moved all content under the boundary and lifted shared state into `App`.
- **Options considered:** A — input text in `App` state, `SearchBar` receives it via props and reports each
  change through a callback; B — input text in `SearchBar`'s own state, `App` learns the city only via
  `onSearch` on submit. Criteria: who else needs the text while it's typed; what happens to the field after a
  search; which is easier to test. Reading: react.dev — Thinking in React, Sharing State Between Components,
  Reacting to Input with State.
- **Decision & justification:** A — «Состояние нужно хранить у родителя».
- **Concepts explained:** props vs state (who owns the data); data flows down via props, events flow up via
  callbacks; lifting state up to the closest common parent; siblings can't pass data to each other directly;
  an Error Boundary only catches render errors from its descendants; TypeScript function-type syntax
  (`(arg: T) => void`); a controlled input with no change callback can't be edited.
- **TODO:** name + type of the text-change callback and the units-change callback; concrete types for
  `currentWeather`, `savedCities` (`SavedLocation[]`) and `error` (human-readable message vs boolean); which
  process `loading`/`error` in `App` belong to; what `onSave` needs to pass up (coordinates already in
  `currentWeather`?); props of `SavedLocations` / `SavedLocationItem`. Not yet reached: `useState` vs
  `useReducer` for saved locations, Error Boundary fallback/recovery, test strategy, `useEffect` cleanup.

## 2026-12-13 — Folder structure

- **Did:** Chose how to lay out files in `src/` before creating the first components.
- **Options considered:** flat `src/components/` (all components + tests side by side); a folder per
  component (`SearchBar/SearchBar.tsx`, `.test.tsx`, `.css`); grouping by app area (`search/`, `saved/`,
  `shared/`). Criteria: how easy it is to find a component's test; how crowded one folder gets at 6–8
  components; where non-component code goes (hooks, types, API calls).
- **Decision & justification:** Folder per component — «хочу чтобы каждый компонент был локализован, лежал на
  отдельной полочке».
- **Concepts explained:** —
- **TODO:** decide where hooks / types / API helpers live; create folders; first slice = `SearchBar`.

## 2026-12-14 — Search input state: revised from A to B

- **Did:** Wrote `SearchBar` (controlled text input, metric/imperial radio group, submit button). Its text and
  units live in `SearchBar`'s own `useState`; `App` receives them only via `onSearch(city, units)` on submit.
  `App` doesn't pass `onSearch` yet (type error TS2741 open).
- **Options considered:** same as 2026-12-13 — A (text in `App`, change callback) vs B (text in `SearchBar`,
  reported on submit). The code was written as B, so the student was asked to either align the code with A
  or consciously revise the decision.
- **Decision & justification:** Revised to B — «текст пишут в [SearchBar] и как будто это его состояние
  меняется».
- **Concepts explained:** `event.preventDefault()` on form submit (student explained: stops the browser's
  default reload); `.trim()` + empty check (student explained); props as a contract enforced by TypeScript
  (missing required prop → TS2741).
- **TODO:** student to explain `name="units"`, `key` in `.map()`, `<fieldset>`/`<legend>`, and where
  `disabled` comes from; check whether Enter submits when the button is disabled; move inline comments in
  `types.ts` to their own lines (3 lint warnings); wire `onSearch` in `App`.

## 2026-12-14 — App holds the submitted search

- **Did:** `App` now keeps the submitted search in `useState<SearchQuery | null>(null)` (new `SearchQuery`
  type in `types.ts`) and passes `handleSearch` to `SearchBar` as `onSearch`; `handleSearch` calls
  `setQuery({ city, units })`. Type check passes except the expected unused `query` (used by the fetch step).
- **Options considered:** — (follows the 2026-12-14 decision B; no new design choice)
- **Decision & justification:** Unresolved (not student's call) — implementation step, no decision point.
- **Concepts explained:** passing a function as a prop (data up through callbacks); required vs optional props
  (`?`); importing hooks from `react`; a lint warning (`consistent-function-scoping`) that disappears once the
  handler uses component state; `null` as "nothing searched yet".
- **TODO:** student to explain why `| null` is needed; open questions from the `SearchBar` entry; next —
  fetch through `useEffect` (Geocoding → Forecast).

## 2026-12-15 — API layer (`src/api/weather.ts`) & how temperature is stored

- **Did:** Added `src/api/weather.ts`: `getJson<T>` (fetch + HTTP/network error handling, re-throws
  `AbortError`), `findCity` (Open-Meteo Geocoding, "not found" when `results` is missing), `fetchWeather`
  (Forecast, maps `temperature_2m`/`weather_code` to `{ tempC, code, fetchedAt }`), `WeatherApiError`,
  `formatTemp`. The file arrived as a complete layer (the requested step was a single Geocoding function); its
  origin wasn't stated. Student explained key lines in review (see Concepts).
- **Options considered:** temperature for imperial — A: always request °C, store °C, convert on display;
  B: request in chosen units, store as-is (`tempC` holds °F for imperial); C: request in chosen units,
  normalise to °C, convert back on display. Criteria: should `tempC` mean the same for every saved item; how
  many conversions / rounding; what the field name `tempC` implies; what's easiest to test.
- **Decision & justification:** C — «Температура всегда хранится в цельсиях, это удобно то что одна единица
  измерения».
- **Concepts explained:** explored real Geocoding/Forecast responses (missing `results` for an unknown city is
  a successful response, not an HTTP error); generics `<T>` vs type assertion `as T` (no runtime check) —
  student: «позволяет заранее довериться типу»; `AbortError` is a deliberate cancel, not a failure — student:
  «скорее действие пользователя» (refined: our code aborts, e.g. in effect cleanup); custom error class marks
  user-facing messages — student: «свой класс для ошибок, текст которых предназначен пользователю»; optional
  chaining `?.` (student: `undefined` instead of a crash); `URLSearchParams` encodes `&`, `#`, `=` etc.
- **TODO:** the single-unit argument also holds for A — what does C's request-in-°F step add? (open, not
  blocking); cancelling stale requests (abort vs ignore flag) — Unresolved (not student's call), to be
  decided at the `useEffect` step; `formatTemp` placement (API file vs display helper) not discussed.

## 2026-12-15 — Cancelling stale search requests

- **Did:** Decision only, before writing the search `useEffect`.
- **Options considered:** A — `AbortController` created in the effect, `signal` passed to
  `findCity`/`fetchWeather`, `controller.abort()` in cleanup; B — `let ignore = false` flag set to `true` in
  cleanup, checked before `setState`. Criteria: does the network request itself stop; amount of code / room
  for mistakes; what the API layer already supports; behaviour on unmount. Reading: react.dev `useEffect`
  (Fetching data with Effects, cleanup), `docs/hooks.md` → A Complete Guide to useEffect.
- **Decision & justification:** A (`AbortController`) — «он как будто прерывает отправку и не нужно лишний раз
  грузить сеть».
- **Concepts explained:** race condition between two searches (late "London" response overwriting "Paris");
  effect cleanup runs before the next effect and on unmount.
- **TODO:** write the search effect in `App` (states for result / loading / error; ignore `AbortError` in
  `catch`).

## 2026-12-15 — Search effect & session close

- **Did:** `App` now holds `result: SearchResult | null`, `isLoading: boolean`, `error: string | null` and runs
  the search in a `useEffect` on `[query]`: `AbortController` + cleanup `abort()`, `AbortError` ignored,
  `WeatherApiError` message shown, other errors → generic text; `SearchBar` disabled while loading;
  `CurrentWeather` renders the result (`weatherCodes.ts` maps WMO codes to text; `App.css` added). Requested
  step was only the three `useState`s; the effect, `searchWeather` helper and rendering arrived complete. Student
  explained `??` (refined: falls back only on `null`/`undefined`). Questions on the effect (why `if (!query)`,
  `[query]` with a repeated city, no `setIsLoading(false)` on abort, `void load()`, `disabled` vs the race /
  StrictMode) were asked but not answered before the session ended. Status at close: types OK; lint 1 warning
  (`App` > 50 lines); `pnpm format` fails on 6 files; 1 smoke test passes; coverage 28% statements (below
  threshold); not deployed.
- **Options considered:** — (implements the 2026-12-15 `AbortController` decision)
- **Decision & justification:** Unresolved (not student's call) — implementation step, no new decision point.
- **Concepts explained:** `??` vs `||`; `?? 'Unknown'` fallback for codes missing from the map.
- **TODO:** answer the five effect questions; verify in browser (valid city, `asdfgh`, offline; console clean);
  rename `WeatherCard` / `CurrentWeather` consistently; `pnpm format:fix`.
- **Open decision points at session close:**
  - `useState` vs `useReducer` for saved locations — Unresolved (not student's call): not reached.
  - Custom-hook boundary (`useLocalStorage`, possible search hook prompted by the lint warning) — Unresolved
    (not student's call): raised, not yet asked.
  - Error Boundary design (placement in tree decided under `App`; fallback, recovery, logging, test button) —
    Unresolved (not student's call): not reached.
  - Testing strategy — Unresolved (not student's call): not reached.
  - Per-item refetch `useEffect` — Unresolved (not student's call): not reached.
