# Decision log — Mini-shop (Task 3)

## 2026-12-27 — State library

- **Did:** read the task and the starter, agreed on the order of work, installed `zustand`. No store code yet.
- **Options considered:** Redux Toolkit vs Zustand. Criteria: setup and conventions, selective subscriptions, immutability, DevTools/persistence, testing and store reset, pairing with the Task 4 query library (RTK Query / TanStack Query). Reading: `docs/state-management.md` → _Theory_, _Questions to weigh_.
- **Decision & justification:** Zustand — «в интернете сказано что он проще и его достаточно для маленького приложения».
- **Concepts explained:** none in depth yet.
- **TODO:** after writing the first store, the student explains from their own code what exactly is simpler. Next decision: store shape.

## 2026-12-27 — Store shape

- **Did:** discussed what goes into the store. No store code yet.
- **Options considered:** product source (FakeStore API / local `products.json`); one store vs separate stores for products and cart; cart item as `id` + quantity vs product copy + quantity; stored vs derived totals. Criteria: loading/errors and testability, who owns the data and what must be persisted, stale prices after reload, values getting out of sync. Reading: Zustand updating-state and TypeScript guides, React "Choosing the state structure".
- **Decision & justification:**
  - Product source: FakeStore API, with an error check in the component. Reason for choosing it over local JSON not given yet.
  - Server vs client data: «Товары приходят извне а корзину создает пользователь. Корзину нельзя повторно загрузить, её нужно сохранить в localstorage».
  - Cart item: «Копию товара и обновлять в ней цену». Reason not given yet.
  - Item count and totals: derived, not stored. Reason not given yet.
- **Concepts explained:** what a Zustand store and a selector are.
- **TODO:** one store or two; when and how the price in the copy is updated; short reasons for the three choices above.

## 2026-12-27 — Store shape: open questions closed

- **Did:** settled the remaining store shape questions. No store code yet.
- **Options considered:** one store vs two (criteria: effect on persistence and on resetting state in tests); when to update the price in the cart copy; what the user sees if the API fails.
- **Decision & justification:**
  - Two stores: «один для корзины, другой для товаров». Reason for the split not stated separately; earlier the student noted that the cart must be persisted and products can be reloaded.
  - Price sync: after the API returns a new price it is written to the store, then the component re-renders and the new value goes to `localStorage`.
  - FakeStore API: «больше похож на реальную загрузку с бекенда».
  - Product copy, not `id`: «сумма видна сразу и без сети, а устаревание копии исправляет синхронизация».
  - Derived totals: «сумма всегда соответствует items, её нельзя забыть обновить».
- **Concepts explained:** per-item quantity vs total item count (question raised, student's answer pending).
- **TODO:** which code triggers the price sync between the two stores; per-item quantity vs total count; product and cart item types.

## 2026-12-27 — Product and cart item types

- **Did:** the student wrote `Product` and `CartItem` in `src/types.ts` and started `src/store/cartStore.ts` (empty state, no actions yet).
- **Options considered:** `CartItem` extending `Product` vs a nested `product` field. Criteria: reading the price, finding an item by `id`, replacing product data during price sync.
- **Decision & justification:** nested `product: Product` plus `quantity`. Reason not given yet.
- **Concepts explained:** interface `extends` vs nesting; LF/CRLF line endings and `files.eol`.
- **TODO:** reason for the nested variant; `items` as an array or an object keyed by `id`; store type; "add product" action.

## 2026-12-28 — Cart store: "add product" action

- **Did:** the student wrote `CartState` and `addItem` in `src/store/cartStore.ts`. The update logic is immutable and covers both cases (new product / already in the cart). Type check and lint do not pass yet: the type of `items` is wrong and `get` is unused.
- **Options considered:** `items` as `CartItem[]` vs an object keyed by product `id`. Criteria: lookup, changing quantity, removing, rendering the list, totals, display order.
- **Decision & justification:** object keyed by `id` (seen in the code). Reason not given yet.
- **Concepts explained:** typing the store state; functional `set`.
- **TODO:** fix the type of `items`; reasons for the object and for the nested `product`; check display order of items; store testing strategy.

## 2026-12-28 — Cart store: structure justified, "add product" done

- **Did:** the student fixed the type of `items` (`Record<number, CartItem>`), removed the unused `get`, switched to `create<CartState>()(...)`. Lint and type check pass.
- **Options considered:** array vs object keyed by `id`, including the display order of items (`Object.values` sorts numeric keys).
- **Decision & justification:** object keyed by `id`: «Товар по id находится сразу, items[5], без перебора через find, и один и тот же товар не может попасть в корзину дважды». Items shown in `id` order, not in the order they were added: «Для меня устраивает».
- **Concepts explained:** the student explained why `...state.items` is needed: without it only the last added product stays in the cart.
- **TODO:** reason for the nested `product`; behavior of quantity at 0; remove and change-quantity actions; store testing strategy.

## 2026-12-28 — Cart store: changing quantity

- **Did:** the student decided how quantity changes behave.
- **Options considered:** «−» at quantity 1 removes the item vs stops at 1; `setQuantity` vs `increment`/`decrement`. Criteria: user expectations, the UI controls, where the 0/negative check lives, number of cases to test.
- **Decision & justification:**
  - «−» at 1 removes the item: «Пользователь жмёт «−», чтобы товара стало меньше, а меньше одного это ноль, то есть товара нет».
  - Both `setQuantity` and `increment`/`decrement`, because the UI has buttons and an input. Shared logic in one `updateQuantity` function: «проверка на 0 и отрицательные числа написана один раз, и подробно тестировать нужно только её».
- **Concepts explained:** removing a key without mutation, copying on two levels (reading suggested).
- **TODO:** empty, fractional and non-numeric input values; unknown `id`; reason for the nested `product`; store testing strategy.

## 2026-12-28 — Cart store: remove and change quantity

- **Did:** the student wrote `removeItem`, `setQuantity`, `increment`, `decrement` and the helpers `withoutItem` and `updateQuantity`. Updates are immutable; an unknown `id` changes nothing; 0 or less removes the item. Type check passes; formatting still needs a fix. Review found that `NaN` and fractional quantities get into the store.
- **Options considered:** where to handle unusual input values: in the store, in the input field, or both.
- **Decision & justification:** Unresolved (not student's call) — input handling raised, the student has not answered yet.
- **Concepts explained:** `NaN <= 0` is `false`; `Number('')` is `0`.
- **TODO:** decide on empty, fractional and `NaN` values; reason for the nested `product`; store testing strategy.

## 2026-12-28 — Cart item: nested product justified

- **Did:** the student explained the choice made earlier in `src/types.ts`.
- **Options considered:** `CartItem extends Product` vs a nested `product` field.
- **Decision & justification:** nested: «Запись корзины это не разновидность товара, она содержит товар и количество. Вложенный товар легко заменить целиком на свежий из каталога, и quantity не смешивается с его полями».
- **Concepts explained:** the student described composition vs inheritance in their own words.
- **TODO:** why `Number(key)` is needed in `withoutItem`; store testing strategy.

## 2026-12-28 — Cart store: unusual quantities

- **Did:** the student changed `updateQuantity`: `NaN` and `Infinity` are ignored, fractions are rounded down.
- **Options considered:** handle in the store, in the input field, or both; ignore, round or remove.
- **Decision & justification:** the store ignores non-finite numbers and rounds down (seen in the code). Reason not given yet.
- **Concepts explained:** none new.
- **TODO:** reason for the choice; empty input (`Number('')` is `0`, which removes the item) to be handled when the input field is built.

## 2026-12-28 — Cart store: testing strategy

- **Did:** the student chose the testing approach and wrote the list of cases. No tests yet.
- **Options considered:** through the store vs exported helpers vs components; `setState` in `beforeEach` vs a shared Zustand mock. Criteria: surviving refactoring, locating a failure, setup cost. Reading: Zustand Testing guide.
- **Decision & justification:**
  - Mostly through `useCartStore.getState()`, plus a few component tests: «проверяется то, чем реально пользуются компоненты, и тесты не сломаются, если я перепишу updateQuantity внутри».
  - Reset with `useCartStore.setState({ items: {} })` in `beforeEach`: «без сброса товары из одного теста попадут в следующий. Общий мок для одного маленького store лишний».
  - Unusual quantities are filtered in the store: «setQuantity может вызвать любой код, не только поле ввода. Store последний, кто видит число перед записью». The empty string is the input field's job.
- **Concepts explained:** the student explained that object keys are strings, so `Number(key)` is needed in `withoutItem`.
- **TODO:** write the store tests; handle empty input when the field is built.

## 2026-12-28 — Cart store: first unit tests

- **Did:** the student wrote two `addItem` tests in `src/store/cartStore.test.ts` (new product; same product twice). `items` in `CartState` now uses the `CartItems` type. Lint, format, type check and tests pass.
- **Options considered:** none new, follows the testing strategy above.
- **Decision & justification:** covered by the testing strategy entry.
- **Concepts explained:** `setState` merges by default, so actions survive the reset; `toEqual` vs `toBe`; breaking the code on purpose to check a test.
- **TODO:** remaining cases from the student's list; decide whether `removeItem` with an unknown `id` may create a new `items` object.

## 2026-12-28 — Cart store: tests complete

- **Did:** the student covered all cases from their list (19 cart store tests, 100% coverage) and changed `withoutItem` to return the same object when the `id` is unknown. All checks pass.
- **Options considered:** `removeItem` with an unknown `id`: return a new equal object vs the same object. Criteria: needless re-renders of components subscribed to `items`, consistency with `updateQuantity`.
- **Decision & justification:** return the same object (seen in the code, checked with `toBe`). Reason in the student's own words not given yet.
- **Concepts explained:** reference equality and re-renders; `it.each`.
- **TODO:** products store: where the request lives, how loading/error state is described, who triggers the price sync.

## 2026-12-28 — Products store: request, status, price sync

- **Did:** the student designed the products store. No code yet.
- **Options considered:** request in a store action vs in a component/hook; separate `isLoading`/`error` fields vs one `status`; price sync from the fetch action, from a component/hook, or through `subscribe`. Criteria: reuse across pages, meaningless state combinations, coupling between stores, testing in isolation. Reading: MDN `Response.ok`.
- **Decision & justification:**
  - Request in the store action `fetchProducts()`: «Товары нужны на нескольких страницах, а так список и загрузка общие, и второй раз запрашивать не нужно»; can be tested without rendering.
  - One `status` field with `products` and `error` next to it: separate fields allow «бессмысленные сочетания: isLoading: true вместе с error». `response.ok` is checked by hand, «иначе ответ 404 или 500 попадёт в success».
  - A component or hook in a shared Layout calls `syncProducts(products)`: «Сторы не знают друг о друге, поэтому их можно тестировать по отдельности. Связь видна в одном месте».
  - A product missing from the API response stays in the cart with its old data: «Его положил пользователь, и молча удалять его нельзя». `syncProducts` never changes the quantity.
- **Concepts explained:** `fetch` does not reject on 404/500.
- **TODO:** repeated `fetchProducts` calls; retry after an error; router decision (a shared Layout depends on it).

## 2026-12-28 — Products store: code and API module

- **Did:** the student wrote `src/store/productsStore.ts` (`status`, `items`, `error`, `load`) and started `src/api/products.ts` (signature only, so the type check and lint do not pass yet).
- **Options considered:** network code inside the store action vs a separate API file. Criteria: future requests, what tests replace, what survives the move to TanStack Query in Task 4, cost of an extra file.
- **Decision & justification:** separate API file, proposed by the student. Reason not given yet. `load` does nothing while `loading` or after `success`, and runs again after `error` (seen in the code).
- **Concepts explained:** the difference between the network request and managing its state.
- **TODO:** body of `fetchProducts`; whether `signal` is needed; reason for the separate file; how to replace the request in tests.

## 2026-12-29 — API module justified

- **Did:** the student explained why the request lives in `src/api/products.ts`.
- **Options considered:** see the previous entry.
- **Decision & justification:** separate file: «она отвечает за сеть и так можно отдельно тестировать».
- **Concepts explained:** none new.
- **TODO:** whether `signal` is needed; how to replace the request in tests.

## 2026-12-29 — API module: no request cancellation

- **Did:** the student wrote `fetchProducts` with a `response.ok` check and runtime validation of products (`isProduct`), and decided not to support cancellation.
- **Options considered:** keep the unused `signal` parameter vs remove it. Criteria: who owns a shared request, what `status` would be left after an abort.
- **Decision & justification:** remove `signal`: «Каталог загружается один раз в глобальный стор и нужен и каталогу, и корзине, поэтому при уходе со страницы отменять запрос незачем. От повторной загрузки защищает проверка status в load()». To be brought back if a search with a request per keystroke appears.
- **Concepts explained:** none new.
- **TODO:** what to do with invalid products (now silently skipped); how to replace the request in tests; the student explains the type guard, the `null` check and the `map` after `filter`.

## 2026-12-29 — API and products store tests postponed

- **Did:** the student chose to move on to components first.
- **Options considered:** invalid products: skip silently / fail on any / fail if none are left; tests: replace `fetch` or the API module.
- **Decision & justification:** Deferred by student — revisit after the product list is on the screen.
- **Concepts explained:** none new.
- **TODO:** invalid products; tests for `fetchProducts` and `load`; explanation of the type guard, the `null` check and the `map` after `filter`; `syncProducts` in the cart store.

## 2026-12-29 — API and products store: tests written, not running yet

- **Did:** the student returned to the postponed tests and wrote `src/api/products.test.ts` and `src/store/productsStore.test.ts`. Neither file runs yet: both import `src/test/fixtures`, which does not exist. The type check fails for the same reason.
- **Options considered:** replacing `fetch` vs the API module; invalid products: skip / fail on any / fail if none are left.
- **Decision & justification:** API tests replace the global `fetch`, `load` tests replace the API module, invalid products are skipped silently (all seen in the code). Reasons not given yet.
- **Concepts explained:** `vi.stubGlobal`, `vi.mock`, awaiting `rejects`.
- **TODO:** create the fixtures file; reasons for the choices above; what the user sees if every product is invalid; explanation of the type guard, the `null` check and the `map` after `filter`.

## 2026-12-29 — API and products store: tests pass

- **Did:** the student added `src/test/fixtures.ts` with shared products and `resetStores()`, and fixed the failing tests. All 32 tests pass, 100% coverage. Formatting of `productsStore.test.ts` still needs a fix.
- **Options considered:** none new.
- **Decision & justification:** stores are reset in `beforeEach`, the same approach and reason as for the cart store.
- **Concepts explained:** state leaking between tests: `status: 'success'` left by one test made `load()` skip the request in the next ones.
- **TODO:** reasons for replacing `fetch` in one file and the module in the other, and for skipping invalid products silently; explanation of the type guard, the `null` check and the `map` after `filter`; `syncProducts` in the cart store.

## 2026-12-29 — Product list: components, selectors, states

- **Did:** the student designed `ProductCard` and the product list. No component code yet.
- **Options considered:** the card reads `addItem` from the store vs gets it through props; whether the card shows the quantity in the cart; what is shown for each `status`. Criteria: ease of testing, data passed through the list, re-renders after adding an item.
- **Decision & justification:**
  - The card gets only `product` through props and takes `addItem` from the store: «Списку корзина не нужна, и ему не приходится передавать через себя addItem и количество». Accepted downside: the card is tied to the cart.
  - The card shows its quantity through a selector that returns one number, `state.items[product.id]?.quantity ?? 0`: «Пользователь сразу видит, что товар добавлен».
  - `idle` and `loading` show a loading text («иначе до начала запроса мелькнёт пустой экран»); `error` shows a message and a retry button; an empty list has no retry button, «потому что ошибки не было».
- **Concepts explained:** none new; the student wrote the selector on their own.
- **TODO:** where `load()` is called from; check re-renders in React DevTools; styling approach.

## 2026-12-29 — ProductCard draft

- **Did:** the student wrote a draft of `ProductCard` and `src/store/cartSelectors.ts`. `App.tsx` was changed to the structure of the finished app (router, theme provider, layout, three pages), but those files and the `react-router` package are not in the project, so the app does not build and the `App` test fails.
- **Options considered:** none discussed for the router, the theme or the quantity control in the card yet.
- **Decision & justification:** Unresolved (not student's call) — the router and theme appear in the code before these decisions were discussed.
- **Concepts explained:** none new.
- **TODO:** get the app running with a single card; router decision; theme decision; reason for `memo` and for quantity controls in the card.

## 2026-12-29 — App skeleton and router

- **Did:** the student installed `react-router` and created empty files for the layout, theme provider and pages. The app does not build yet: the files export nothing.
- **Options considered:** React Router, TanStack Router or no router. Criteria: what «persists across navigation» needs, setup cost, what the student knows from the Routing task, fit with the rest of the stack. Reading: `docs/router.md`.
- **Decision & justification:** React Router, declarative `Routes` with a shared `Layout` (seen in the code). Reason not asked before the student added it; asked now.
- **Concepts explained:** none new.
- **TODO:** reason for the router choice; minimal components in the empty files; theme decision before writing `ThemeProvider`; `QuantityControl`.

## 2026-12-29 — Router choice justified

- **Did:** the student explained the choice of React Router.
- **Options considered:** see the previous entry.
- **Decision & justification:** React Router: «каталогу и корзине нужны свои адреса и переход без перезагрузки страницы, при котором store остаётся в памяти и корзина сохраняется, а с этой библиотекой я уже работал в прошлой задаче, и для двух простых страниц строгая типизация маршрутов из TanStack Router не нужна».
- **Concepts explained:** the student explained why client-side navigation keeps the store in memory.
- **TODO:** working skeleton (pages, layout); where `load()` is called from; theme decision; `QuantityControl`.

## 2026-12-29 — Pages, cart UI and theme drafted; progress review

- **Did:** the student added the catalog and cart pages, layout, header, cart summary, quantity control, theme (Context, provider, toggle), `syncProducts` and `clear`. Type check and build pass; `App.test.tsx` fails (there is no `Mini-shop` heading any more) and `cartStore.ts` needs formatting. Progress against the task was reviewed.
- **Options considered:** theme in Context vs the store, shape of the Context value and `load()` in the layout vs the catalog page: not discussed before the code was written.
- **Decision & justification:** Unresolved (not student's call) — theme in Context with `localStorage` and the system preference as the initial value, `load()` called from both `Layout` and `CatalogPage` (seen in the code); reasons asked now.
- **Concepts explained:** none new.
- **TODO:** cart persistence; styles, including the dark theme; price format; empty catalog message; quantity limit; tests for selectors, `syncProducts`, `clear`, components and theme; Context-vs-store rationale; E2E; deployment.

## 2026-12-29 — Context vs store rationale

- **Did:** the student explained why the theme is in Context and the cart is in the store (Feature 6).
- **Options considered:** theme and cart each in Context or in the store. Criteria: how often the value changes, how many components read it, selective subscriptions. Reading: `docs/context-api.md`.
- **Decision & justification:** «Тема в Context, корзина и товары в Zustand. Тема это одно простое значение, меняется редко и нужна всему приложению, поэтому хватает встроенного в React Context. Корзина меняется часто, у неё много действий, и разным компонентам нужны разные её части. Zustand позволяет подписаться только на нужную часть, поэтому при добавлении рюкзака карточка футболки не перерисовывается».
- **Concepts explained:** none new.
- **TODO:** the student adds what would happen to the product cards if the cart were in Context; confirm the re-render claim in React DevTools; `useMemo`/`useCallback` in `ThemeProvider`; whether both `load()` calls are needed.

## 2026-12-29 — Styles and E2E specs added

- **Did:** the student added `src/index.css` with light and dark themes and E2E specs for the cart, persistence and theme. The specs have not run yet: the Playwright browser is not installed. Compared with the code, the specs expect features the app does not have yet: formatted prices, a cart saved in `localStorage`, `aria-pressed` on the theme button. `App.test.tsx` still fails.
- **Options considered:** which journeys to cover; stubbed API (`page.route`) vs the real one; shared helpers vs inline selectors: not discussed before the specs were written.
- **Decision & justification:** Unresolved (not student's call) — stubbed API and shared helpers in `e2e/support.ts` (seen in the code); reasons asked now.
- **Concepts explained:** none new.
- **TODO:** install the browser and run the specs; cart persistence decision; price format; `App.test.tsx`; empty catalog message; quantity limit; tests for components, theme, selectors, `syncProducts`, `clear`; deployment.

## 2026-12-29 — E2E: stubbed API justified

- **Did:** the student explained why the specs do not call the real API.
- **Options considered:** stub with `page.route` vs the real FakeStore API. Criteria: reliability in CI, what the spec proves.
- **Decision & justification:** stub: «Чтобы тест проверял моё приложение, а не чужой сервер. Настоящий FakeStore API может упасть, ответить медленно или поменять цены, и тест сломается, хотя мой код в порядке».
- **Concepts explained:** the cost of a stub: specs will not notice if the real API changes its format.
- **TODO:** cart persistence decision; the student explains the changed price spec.

## 2026-12-29 — Price format and progress estimate

- **Did:** the student added `formatPrice` and fixed the failing `App` tests: 37 tests pass, statement coverage is 90%. Progress against the task's points was estimated together.
- **Options considered:** none new.
- **Decision & justification:** one shared `formatPrice` for all prices, as suggested in review.
- **Concepts explained:** none new.
- **TODO:** cart persistence; theme button label vs `aria-pressed`; install the browser and run E2E; empty catalog message; quantity limit; commit; deployment.

## 2026-12-29 — Cart persistence

- **Did:** the student wrapped the cart store in `persist` (only `items` are saved, `version: 1`) and removed the starter E2E spec. The app does not build yet: the `CART_STORAGE_KEY` constant is used but not defined.
- **Options considered:** Zustand `persist` middleware vs own code (as for the theme). Criteria: amount of code, restoring before the first render, invalid saved data, testability. Reading: Zustand "Persisting store data".
- **Decision & justification:** `persist` with `partialize` (seen in the code). Reason not given yet.
- **Concepts explained:** saving state needs three parts: write, read, check what was read.
- **TODO:** define the key; reason for `persist`; test that the cart is saved and restored; theme button label vs `aria-pressed`; install the browser and run E2E.
