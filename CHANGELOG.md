# Decision log — Mini-shop (Task 3)

## 2026-12-24 — State management library

- **Did:** Selected Zustand for the mini-shop.
- **Options considered:** Redux Toolkit and Zustand. Compared setup, structure, selective subscriptions, persistence, testing and learning goals using docs/state-management.md.
- **Decision & justification:** I chose Zustand because its zero-provider architecture, built-in persist middleware, and hook-based testing fit a small application with minimal overhead.
- **Concepts explained:** Lifting state up, prop drilling and selecting the state each component needs.
- **TODO:** Decide how to model products and cart quantities, then plan selectors for the item count and total price.

## 2026-12-24 — Cart item structure

- **Did:** Confirmed Zustand 5.1.1 is installed and selected the fields for each cart item.
- **Options considered:** Full product copies with quantities or product IDs with quantities. Considered price changes, storage size, totals and reload behavior. See the Zustand guide in docs/state-management.md.
- **Decision & justification:** I chose to store only productId and quantity because it keeps the persisted cart compact, avoids stale product data and establishes a single source of truth.
- **Concepts explained:** The cart holds quantities while the catalog supplies current prices.
- **TODO:** Decide how to calculate the item count and total price, including while products are loading.

## 2026-12-24 — Cart totals

- **Did:** Planned selectors for total quantity and total price.
- **Options considered:** Store totals explicitly or calculate them with selectors. Compared consistency after cart and price changes and the cost of recalculation. See the Zustand guide in docs/state-management.md.
- **Decision & justification:** I chose selectors because they avoid keeping separate totals in sync and I expect the calculation cost to be negligible for a small cart.
- **Concepts explained:** Quantity depends on cart items alone. Total price also depends on catalog prices.
- **TODO:** Decide what the summary displays if the cart is restored before prices are available.

## 2026-12-24 — Product data source

- **Did:** Confirmed that docs/TASK.md allows local JSON and has no separate grading criterion for asynchronous loading states.
- **Options considered:** Fake Store API or local products.json. Compared reliability, testing, content control and learning goals.
- **Decision & justification:** I chose local products.json because it avoids external network flakiness while still letting me practise async fetching and clean architecture.
- **Concepts explained:** A static import bundles data with the app. Fetching a local file requests it from the app’s own server at runtime.
- **TODO:** Sketch the product model and decide how to load the file.

## 2026-12-24 — Runtime catalog and mini-shop layout

- **Did:** Sketched a minimalist developer desk and mechanical keyboard shop with typed models, a Zustand store, selectors, theme context, component folders and tests.
- **Options considered:** Static JSON import or fetching public/products.json at runtime. Considered asynchronous loading, errors and testing against docs/TASK.md.
- **Decision & justification:** I chose public/products.json with fetch so I can practise asynchronous fetching without relying on an external API.
- **Concepts explained:** The cart can be restored before product prices arrive. Navigation and reload persistence need separate checks.
- **TODO:** Define Product and CartItem, plan navigation and cover theme context and Playwright journeys.

## 2026-12-24 — Price units

- **Did:** Defined the price convention for catalog data, cart calculations and display.
- **Options considered:** Decimal dollars or integer cents, considering JavaScript floating-point arithmetic.
- **Decision & justification:** I chose integer cents for storage and calculations and will format prices into dollars only when rendering. The reason for choosing cents is still open.
- **Concepts explained:** Storage units and display formatting can differ.
- **TODO:** Check the price and cart item types and explain the arithmetic trade-off.

## 2026-12-24 — Store types

- **Did:** Planned separate state and action interfaces combined into ShopStore.
- **Options considered:** One interface or separate interfaces, comparing readability, maintenance and testing. See docs/state-management.md for the Zustand TypeScript guide.
- **Decision & justification:** I chose separate ShopState and ShopActions interfaces combined into ShopStore because it makes testing, persistence and selector typing cleaner.
- **Concepts explained:** State describes data and actions describe operations. Type declarations alone do not determine what gets persisted.
- **TODO:** Define ShopState and ShopActions and combine them into ShopStore.

## 2026-12-24 — Minimum cart quantity

- **Did:** Implemented clearCart, removeFromCart and updateQuantity. The quantity update rounds down and enforces a minimum of one for finite inputs.
- **Options considered:** Remove at zero or require explicit removal. Compared what happens when a shopper decreases the last unit.
- **Decision & justification:** Chose a minimum of one and explicit removal. The UX rationale is still open.
- **Concepts explained:** map preserves unchanged item references. Math.floor handles fractions and Math.max enforces the lower bound.
- **TODO:** Decide how to handle non-finite inputs and implement addToCart and fetchProducts.
- **Skills used:** /state-review, /debug-coach

## 2026-12-24 — Separate shop responsibilities

- **Did:** Reviewed `addToCart` and `fetchProducts` and planned the refactor.
- **Options considered:** Separate initial state, extract API and cart logic, or combine both. Compared test isolation and store resets using the Zustand section of `docs/state-management.md`.
- **Decision & justification:** I chose a combination of A and B to separate responsibilities and make testing easier.
- **Concepts explained:** Pure cart functions can run independently of Zustand. TypeScript annotations alone don’t validate JSON.
- **TODO:** Extract fetching and validation into `api/products.ts` and cart transformations into `utils/cart.ts`. Choose where to define the initial state for resets.
- **Skills used:** /log-decision
