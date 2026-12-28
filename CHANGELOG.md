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

## 2026-12-24 — Initial state location

- **Did:** Reviewed the four defaults in `src/store/initialState.ts` against `ShopState`.
- **Options considered:** Define defaults in the store module or a separate file for reuse in tests.
- **Decision & justification:** I chose a separate file for the store and test resets to separate responsibilities and make testing easier.
- **Concepts explained:** Empty arrays can infer as `never[]` without a contextual type.
- **TODO:** Check the exported type, connect the defaults to the store and format the file.
- **Skills used:** /state-review

## 2026-12-24 — First cart utility

- **Did:** Verified the named export of `sanitizeQuantity` in `src/utils/cart.ts`.
- **Options considered:** Start with quantity sanitization or cart array transformations. Considered how to test each independently.
- **Decision & justification:** I chose `sanitizeQuantity` first because it’s a utility function.
- **Concepts explained:** A test can call a pure function with a number and check its return value without setting up the store.
- **TODO:** Format `src/utils/cart.ts` and address the 51-line store callback.
- **Skills used:** /log-decision, /state-review

## 2026-12-24 — Cart utility return values

- **Did:** Verified that all four cart actions call the array helpers. TypeScript and formatting passed.
- **Options considered:** Return a cart array or an object shaped like a store update. Compared how much each helper needs to know about the store.
- **Decision & justification:** Cart transformations should work with arrays so they know nothing about the store’s object structure.
- **Concepts explained:** Clearing the cart requires no input. The store assigns the returned array to `cart`.
- **TODO:** Verify cart behavior in tests. The empty products API file still fails lint.
- **Skills used:** /log-decision, /state-review

## 2026-12-24 — Product response validation

- **Did:** Reviewed the API validation and the store call to `fetchProductsAPI`. TypeScript and lint passed.
- **Options considered:** A custom type guard or Zod, comparing maintenance and dependency size.
- **Decision & justification:** I chose `isProduct` because it’s easy to maintain for one flat `Product` type and adds no external dependency.
- **Concepts explained:** The guard’s JavaScript checks run at runtime. Its TypeScript type predicate helps narrow `unknown` to `Product`.
- **TODO:** Verify loading and error behavior in tests.
- **Skills used:** /log-decision, /review

## 2026-12-24 — Cart count selector

- **Did:** Verified `selectCartCount` uses `reduce()` and returns 0 for an empty cart and 5 for quantities 3 and 2.
- **Options considered:** Keep selectors in `useShopStore.ts` or `selectors.ts`. Considered test setup and function length.
- **Decision & justification:** I chose `src/store/selectors.ts` so I can test selectors without setting up the store.
- **Concepts explained:** The 50-line warning applies to individual functions. A top-level selector in either file sits outside the store callback.
- **TODO:** Cover these cases in unit tests.
- **Skills used:** /log-decision, /state-review

## 2026-12-26 — Cart subtotal with missing products

- **Did:** Planned `selectCartTotal` using `reduce()` and `find()`.
- **Options considered:** Skip missing products, return `null`, or return zero until all prices are available.
- **Decision & justification:** I chose to skip missing products so the selector returns a number during loading and preserves the subtotal for available items when products leave the catalog.
- **Concepts explained:** `find()` can return `undefined`. A subtotal may include fewer items than the cart count.
- **TODO:** Implement the selector and check empty, partially loaded, and complete carts.
- **Skills used:** /log-decision, /state-review

## 2026-12-26 — Cart display items

- **Did:** Defined the flat fields for `selectCartItems` and when the UI shows the subtotal.
- **Options considered:** Flat or nested product data, with calculations in the selector or component.
- **Decision & justification:** I chose a flat view model tailored to the UI. The selector always calculates the subtotal so the component handles presentation.
- **Concepts explained:** The UI shows the subtotal only when quantity exceeds one.
- **TODO:** Decide how to display a cart item when its product is unavailable.
- **Skills used:** /log-decision

## 2026-12-26 — Unavailable cart items

- **Did:** Defined how `selectCartItems` should handle missing products and loading.
- **Options considered:** Hide or show missing items, use zero or `null` for unknown prices, and show or withhold rows while loading.
- **Decision & justification:** I’ll keep unavailable items visible so users can remove them, use `null` so an unknown price doesn’t look free, and return `[]` while loading to avoid flashing false warnings.
- **Concepts explained:** `isLoading` is also false before the first request and after a failure.
- **TODO:** Allow both availability values and distinguish a successful fetch from an unstarted or failed one.
- **Skills used:** /log-decision, /state-review

## 2026-12-27 — Request status naming

- **Did:** Selected names for the existing four-value request type and property.
- **Options considered:** Keep `hasLoaded` and `isLoading` or use `RequestStatus` and `status`.
- **Decision & justification:** Requested `RequestStatus` and `status` because the previous names sound like booleans.
- **Concepts explained:** Renaming a field does not convert boolean assignments to string literals.
- **TODO:** Finish the request transitions and explain the choice of four states.

## 2026-12-27 — Product request states

- **Did:** Implemented four product request states. Verified success and failure transitions with mocked responses and confirmed the build passed.
- **Options considered:** Boolean flags or a single request status.
- **Decision & justification:** I chose four states because loading products involves several distinct stages.
- **Concepts explained:** `idle`, `success`, and `error` all mean no request is running, but each tells the UI something different.
- **TODO:** Add unit tests for request transitions.
- **Skills used:** /log-decision

## 2026-12-27 — Shop UI and styling

- **Did:** Chose a modern tech store style with blue accents and simple product cards.
- **Options considered:** Minimalist, modern tech, premium electronics, or gaming styles. Compared global CSS, CSS Modules, and a combination for design time and maintainability.
- **Decision & justification:** I want to focus on React. Global CSS handles shared styles and theme variables, while CSS Modules keep component styles isolated and easier to maintain.
- **Concepts explained:** Components can use shared theme variables in their own CSS Modules.
- **TODO:** Format global.css and build the header.
- **Skills used:** /log-decision, /review

## 2026-12-27 — Header composition

- **Did:** Created `Header`, `ThemeToggle`, and `CartButton` with CSS Modules. Verified the cart count updates after adding, changing quantity and clearing.
- **Options considered:** A single header component or separate components.
- **Decision & justification:** I chose composition to separate layout, theme, and cart responsibilities and allow independent state subscriptions.
- **Concepts explained:** Component composition, selective subscriptions, and accessible button names.
- **TODO:** Connect the theme toggle and cart flyout, then build `ProductCard` and `ProductList`.
- **Skills used:** /log-decision, /review, /state-review

## 2026-12-27 — ProductCard props

- **Did:** Defined what `ProductCard` receives from its parent.
- **Options considered:** Subscribe to `addToCart` inside the card or accept a callback through props.
- **Decision & justification:** I chose `product` and `onAddToCart` props to keep the card independent of Zustand, reusable, and easy to unit-test.
- **Concepts explained:** A test can pass a callback and check what the card sends when clicked.
- **TODO:** Define the props and build the card.
- **Skills used:** /log-decision

## 2026-12-27 — Product list status

- **Did:** Extracted `ProductListStatus` and used `<output>` for loading.
- **Options considered:** Render request states inline or pass them to a separate component.
- **Decision & justification:** I separated presentation from store logic to stay within the 50-line limit and kept the component independent of Zustand for easier testing and maintenance.
- **Concepts explained:** Semantic status messages and retry callbacks.
- **TODO:** Expand coverage beyond the catalogue heading. The updated unit test and Playwright smoke test passed.
- **Skills used:** /review, /log-decision, /e2e-review

## 2026-12-27 — Theme toggle review

- **Did:** Reviewed the provider, toggle, dark theme variables and tests. After the import and subscription fixes, all three toggle tests and the catalogue test passed.
- **Options considered:** Reviewed the existing subscriptions in App and ThemeToggle against the earlier component composition decision.
- **Decision & justification:** Revisited independent state subscriptions for the header controls.
- **Concepts explained:** A relative import starts in the importing file's directory. Context changes also update consumers that ignore the returned values.
- **TODO:** Format ThemeProvider.tsx and ThemeToggle.test.tsx.
- **Skills used:** /state-review

## 2026-12-27 — Cart persistence review

- **Did:** Verified cart-only storage and restoration of quantity 3 in isolated storage. A saved null cart caused the count selector to throw.
- **Options considered:** Reviewed Zustand persist and partialize against the earlier choice to keep stored data compact.
- **Decision & justification:** Revisited the choice to save only product IDs and quantities to avoid stale product data.
- **Concepts explained:** Filtering writes does not validate restored data.
- **TODO:** Decide how to handle invalid saved carts and test a browser reload.
- **Skills used:** /state-review

## 2026-12-27 — Store-level cart persistence

- **Did:** Documented how the store saves and restores the cart.
- **Options considered:** Zustand `persist` or a custom React effect. Compared lifecycle dependencies, boilerplate, and control over saved fields.
- **Decision & justification:** I chose `persist` because the cart is global state. It saves and restores the cart independently of React’s lifecycle, reduces boilerplate, and lets me save only the cart with `partialize`.
- **Concepts explained:** Selecting fields to save and validating restored values are separate concerns.
- **TODO:** Decide how to handle invalid saved carts and test a browser reload.
- **Skills used:** /log-decision

## 2026-12-27 — Testing strategy

- **Did:** Defined what each test layer covers and measured the baseline.
- **Options considered:** Pure functions, store actions, or a combination of utility, selector, store, and component tests. Compared isolation, duplication and confidence using the testing resources in `docs/README.md`.
- **Decision & justification:** I’ll test detailed business logic and edge cases in isolation, use store tests for integration, and check user-visible behavior in components. This avoids duplication and keeps tests maintainable.
- **Concepts explained:** Passing tests can still leave entire functions untested.
- **TODO:** Cover store integration. With clearCart covered, all 36 tests passed with 84.78% statement coverage.
- **Skills used:** /log-decision, /review
