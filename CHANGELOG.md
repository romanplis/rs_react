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
