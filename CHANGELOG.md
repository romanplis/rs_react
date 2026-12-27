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
