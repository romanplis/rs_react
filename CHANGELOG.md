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
