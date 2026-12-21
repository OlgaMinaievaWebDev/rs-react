# Decision log — Character Catalog (Task 2)

## 2026-12-16 — Router and character details

- **Did:** Verified the starter setup and planned how to open and close a character beside the list.
- **Options considered:** React Router and TanStack Router. Compared nested layouts, URL parameters, data loading and future state management. Considered query-only and path-based detail URLs using [Getting Started and URL values](docs/router.md#L28).
- **Decision & justification:** I chose React Router because path-based nested routes with Outlet are straightforward to set up and keep URLs human-readable. Opening an item changes the path for Back and Forward navigation. Closing it returns to the parent route.
- **Concepts explained:** The list can stay mounted while the detail component unmounts. The URL must preserve the current page and search.
- **TODO:** Choose the page and search URL format, React Router mode and testing strategy.

## 2026-12-16 — Pagination in the URL

- **Did:** Planned to keep the page number in the query string, including page 1.
- **Options considered:** Query parameters, path parameters and local state. Compared refresh, sharing, browser history and resource paths using [URL values](docs/router.md#L37).
- **Decision & justification:** I prefer `useSearchParams` because it stores pagination in the URL query string (`?page=2`), keeping the list view persistent, shareable and synced with browser history without coupling page numbers to a resource's path.
- **Concepts explained:** Back and Forward can restore the visible page when the list reads its page number from the URL.
- **TODO:** Choose React Router mode and confirm how search terms appear in the URL.

## 2026-12-16 — React Router Data Mode

- **Did:** Planned route-based fetching and a catalog URL with page and name query parameters.
- **Options considered:** Declarative Mode with component-driven fetching or Data Mode with loaders. Compared loading, cancellation, error handling and testing using [React Router modes](https://reactrouter.com/start/modes).
- **Decision & justification:** I chose Data Mode with `createBrowserRouter` to tie requests to `?page=1&name=...`, use `request.signal` for cancellation and centralize route errors with `errorElement`.
- **Concepts explained:** Task 1 used an ignore flag. For a loader's fetch to receive cancellation, pass the request signal through to fetch.
- **TODO:** Install React Router and sketch the shared layout, list and detail routes.

## 2026-12-16 — Catalog architecture

- **Did:** Installed React Router and sketched the project structure. No routes implemented yet.
- **Options considered:** Shared layout versus repeated navigation, and nested details versus replacing the list. Reviewed [Navigation and Outlet](docs/router.md#L45).
- **Decision & justification:** RootLayout keeps the header and navigation shared. CharactersPage has its own Outlet so the character list stays visible beside the details.
- **Concepts explained:** A detail loader can be pending before the detail component mounts. Closing details must preserve the list URL parameters.
- **TODO:** Map the routes and decide what opening the root URL should display.

## 2026-12-16 — List, errors and test organization

- **Did:** Revised the planned folder tree to include CharacterList, colocated unit tests and a Playwright catalog spec.
- **Options considered:** Render the grid in CharactersPage or extract it. Compare page-wide and inline error displays. Reviewed [detail and test requirements](docs/TASK.md#L64).
- **Decision & justification:** CharacterList handles the grid and empty state. ErrorFallback supports both full-page and inline detail errors so the same UI can be reused.
- **Concepts explained:** Loader tests alone cannot show whether the list stays visible when a detail route opens.
- **TODO:** Decide where to test rendered routes and details, how to mock requests, and how to organize Playwright journeys. The root URL remains open.

## 2026-12-16 — Dedicated catalog route

- **Did:** Planned a redirect from `/` to `/characters?page=1` and a nested detail URL such as `/characters/42?page=2`.
- **Options considered:** Serve the catalog at the root or under `/characters`. Compared URL clarity, dynamic IDs and unknown paths using [Basic Routing](docs/router.md#L33).
- **Decision & justification:** I chose a dedicated `/characters` namespace to avoid route collisions with top-level pages and the catch-all 404 while keeping the URL hierarchy intuitive.
- **Concepts explained:** The namespace limits where a character ID can match. A bad ID inside the catalog is different from an unknown top-level path.
- **TODO:** Sketch the route tree, including the root redirect, both outlets and the catch-all route.
- **Review:** Checked Header, RootLayout and AboutPage. The course link, page parameter and main landmark structure still need attention before routing integration.
- **Skills used:** /review, /routing-review

## 2026-12-16 — About page visual direction

- **Did:** Selected a visual direction for the About page.
- **Options considered:** Dark sci-fi, minimal, cosmic and editorial styles. Discussed readability, contrast and consistency.
- **Decision & justification:** The student chose dark sci-fi. The reason is still open.
- **Concepts explained:** Global CSS can share styles across pages. CSS Modules scope class names to individual components.
- **TODO:** Confirm the reason for the theme and choose how to organize the CSS.

## 2026-12-16 — CSS organization

- **Did:** Planned shared styling and an About page CSS Module.
- **Options considered:** Global CSS, CSS Modules, or both. Compared reuse across pages and the scope of component styles.
- **Decision & justification:** I chose both so brand colors, fonts, spacing, radii, resets, typography and shared layout styles can be reused across pages.
- **Concepts explained:** A shared component can reuse its own scoped styles wherever it renders.
- **TODO:** Define shared defaults and identify styles specific to the About page.

## 2026-12-16 — First navigation test

- **Did:** Selected the scope of the first navigation test.
- **Options considered:** Render Header in isolation or navigate through App. Compared observable behavior, initial URL and component interactions using the [testing resources](docs/README.md#L18).
- **Decision & justification:** The student chose to test navigation through App. Their reason is still open.
- **Concepts explained:** NavLink exposes active state for styling and marks the current page for assistive technology.
- **TODO:** Record the reason and replace the starter heading assertion with an About navigation test.

## 2026-12-17 — Catalog entry and navigation

- **Did:** Added the Characters page, a root index loader redirect and page 1 links in the header. Build, lint and formatting passed.
- **Options considered:** Navigate or a loader redirect. Compared timing, history and Data Mode using [routing resources](docs/router.md#L33).
- **Decision & justification:** The student implemented a loader redirect. Their reason is still open.
- **Concepts explained:** The initial redirect can finish after the test first queries the page.
- **TODO:** Wait for the About link in the navigation test and handle direct visits without a page parameter.
- **Student’s justification:** I chose redirect() because it fits the createBrowserRouter setup and runs in a loader.
- **Verification:** The About navigation test now waits for the link with findByRole and passes.

## 2026-12-17 — 404 page within the shared layout

- **Did:** Planned where to render the 404 page for unknown URLs.
- **Options considered:** A catch-all child of RootLayout or a separate top-level catch-all. Compared navigation visibility and recovery using [Feature 7](docs/TASK.md#L78).
- **Decision & justification:** I chose a child route because the header will stay visible, so users can recover using the navigation in the header.
- **Concepts explained:** The layout keeps the header visible while its Outlet renders the matched child.
- **TODO:** Create NotFoundPage with a recovery link, register the catch-all child and verify unknown URLs on localhost.

## 2026-12-17 — 404 recovery test placement

- **Did:** Planned a second navigation test alongside the About test.
- **Options considered:** App.test.tsx or NotFoundPage.test.tsx. Compared testing the page alone with testing navigation across routes using [Features 8 and 9](docs/TASK.md#L82).
- **Decision & justification:** I chose App.test.tsx because we are testing navigation recovery from an unknown URL back to the catalog.
- **Concepts explained:** A memory router exercises route integration in jsdom. Playwright covers the browser journey separately.
- **TODO:** Test the recovery link from /home and verify the catalog appears.

## 2026-12-17 — Playwright redirect review

- **Did:** Verified that the new redirect and navigation test passes in Chromium. The starter heading assertion still fails.
- **Skills used:** /e2e-review

## 2026-12-17 — Character API types

- **Did:** Identified Character, PaginationInfo and CharactersResponse. The updated Playwright redirect test also passed after removal of the obsolete starter test.
- **Options considered:** Model the full API response or only fields used in the catalog and detail view. Considered maintainability and type safety against [Features 3 and 4](docs/TASK.md#L58).
- **Decision & justification:** The student chose to model only fields the app uses. Their reason is still open.
- **Concepts explained:** The info object contains pagination metadata and results holds the character array.
- **TODO:** Identify the fields for the list and detail view and record the reason for the chosen scope.

## 2026-12-17 — Character list request URL

- **Did:** Planned the URL for paginated character searches.
- **Options considered:** Template literals with encodeURIComponent or URL and URLSearchParams. Compared readability, optional filters and encoding for [pagination and search](docs/TASK.md#L58).
- **Decision & justification:** I chose URL and URLSearchParams because I find them easier and cleaner.
- **Concepts explained:** The URL object's searchParams property provides a URLSearchParams instance for editing the query string.
- **TODO:** Build the list URL and check it with and without a name filter.

## 2026-12-17 — Empty character searches

- **Did:** Added an empty list response for a 404 with a nonblank name filter.
- **Options considered:** Empty results or an error fallback. Considered how users recover and change the search in [Feature 5](docs/TASK.md#L70).
- **Decision & justification:** I chose an empty-results message so the user stays in the flow and can immediately type a new query or click Clear search.
- **Concepts explained:** A search with no matches and an unknown application route are separate cases.
- **TODO:** Display the empty state and check how out-of-range filtered pages should behave.

## 2026-12-17 — Invalid pagination

- **Did:** Planned how the catalog loader handles missing or invalid page numbers.
- **Options considered:** Redirect to page 1, use page 1 internally or show an error. Compared recovery and URL consistency against [Feature 3](docs/TASK.md#L58).
- **Decision & justification:** I chose a redirect so the address bar updates to `?page=1` and the user automatically recovers to page 1.
- **Concepts explained:** A redirect updates the visible URL. An internal default alone leaves it unchanged.
- **TODO:** Decide whether to preserve the name filter during recovery and implement page validation in the loader.

## 2026-12-18 — Character loader data typing

- **Did:** Planned how CharactersPage will type the data it reads from the route.
- **Options considered:** Supply CharactersResponse explicitly or infer from the loader. Compared duplication and how changes to loader results affect the page using [useLoaderData](https://reactrouter.com/api/hooks/useLoaderData).
- **Decision & justification:** I chose inference because it derives the type straight from the loader function.
- **Concepts explained:** TypeScript's typeof can reference the function type without calling it.
- **TODO:** Apply the generic and verify the inferred type of each character.

## 2026-12-18 — CharacterCard props

- **Did:** Planned how the catalog passes data to each card.
- **Options considered:** Pass the whole Character object or individual fields. Compared readability, reuse and changes to the card as the list evolves. See [Feature 3](docs/TASK.md#L58).
- **Decision & justification:** I chose the whole Character object because adding a field already available on the character only requires editing CharacterCard.tsx.
- **Concepts explained:** The parent can keep passing the same object. A field missing from the shared type still requires a type update.
- **TODO:** Define the card props and render a card for each list item.

## 2026-12-18 — Character card navigation

- **Did:** Reviewed the first card markup and its link destination.
- **Options considered:** Link, button or clickable div. Considered navigation semantics and accessibility using [Navigation and Outlet](docs/router.md#L45).
- **Decision & justification:** The student chose Link. Their reason is still open.
- **Concepts explained:** Relative destinations resolve from the catalog route. A literal id segment does not identify the clicked character.
- **TODO:** Use the character ID and preserve the page and search, address the image alternative and connect the card to the list and nested route.
- **Skills used:** /review, /routing-review

## 2026-12-18 — Mocking catalog requests

- **Did:** Identified when the browser and memory routers can start loading catalog data.
- **Options considered:** Mock fetchCharacters, stub global fetch with Vitest or intercept requests with MSW. Compared test scope, failure simulation and dependencies using the [unit testing resources](docs/README.md#L18).
- **Decision & justification:** The student chose to stub global fetch with Vitest. Their reason is still open.
- **Concepts explained:** Importing the routes module also creates the browser router, which can start navigation before a test begins.
- **TODO:** Record the reason, ensure requests are intercepted before router initialization and restore mocks between tests.
- **Student’s justification:** I chose to mock global fetch because it lets the tests execute the real application logic.

## 2026-12-20 — Task 2 deployment and submission review

- **Did:** Published the production build to a separate Netlify site with an SPA fallback. Verified the live catalog and a direct nested URL. Captured the catalog screenshot for the PR.
- **Options considered:** Reviewed the existing unit tests and Playwright redirect test against Features 8 and 9 in docs/TASK.md.
- **Decision & justification:** Unresolved (not student's call) — Playwright spec organization was not discussed before this review.
- **Concepts explained:** The 404 recovery test reads the URL before the catalog loader completes. Coverage and test pass status are separate checks.
- **TODO:** Complete pagination controls, search UI, nested details, mocked network tests and remaining Playwright journeys.

## 2026-12-21 — Pagination controls

- **Did:** Planned Previous and Next controls for the catalog.
- **Options considered:** Previous and Next alone, adding numbered buttons, or adding a page input. Considered clarity and ease of use. See docs/TASK.md Feature 3 and docs/router.md under Hooks.
- **Decision & justification:** I chose Previous and Next because they are easy to use and avoid confusion.
- **Concepts explained:** Current page versus total pages, boundary checks and nullable API links.
- **TODO:** Choose how to detect boundaries, implement the controls and verify that changing pages preserves the search filter.

## 2026-12-21 — Pagination boundaries

- **Did:** Planned to reuse PaginationInfo for the buttons.
- **Options considered:** Compare page numbers or check nullable API links, weighing calculation and API dependence. Reviewed src/types/character.ts.
- **Decision & justification:** Chose null checks on info.prev and info.next. The reason is still open.
- **Concepts explained:** The loader reads the page from the URL. Browser navigation can change that value independently of local state.
- **TODO:** Clarify what local state would hold and why the student chose null checks.

## 2026-12-21 — Current page in Pagination

- **Did:** Revisited where Pagination will read the current page.
- **Options considered:** Local state alongside the URL or useSearchParams alone. Considered browser Back behavior. See docs/router.md under Hooks.
- **Decision & justification:** Chose useSearchParams because it keeps pagination in the URL, shareable and synced with browser history, as explained earlier.
- **Concepts explained:** Browser Back can change the URL without running a button click handler.
- **TODO:** Define the info prop and verify navigation preserves the name filter.

## 2026-12-21 — Preserve search filters during pagination

- **Did:** Planned how the page-change handler will update the URL.
- **Options considered:** Replace all parameters with page alone or copy the current parameters and update page. Considered what happens to name when moving between pages. See docs/router.md under Hooks.
- **Decision & justification:** Copy the existing parameters and update only page because it preserves active search filters.
- **Concepts explained:** Replacing the full query string drops omitted parameters.
- **TODO:** Implement the handler and verify that name survives page changes.

## 2026-12-21 — Pagination navigation test

- **Did:** Tested Next from page 2 with an active name filter. Coverage reached 83.67% for statements and lines with network access.
- **Options considered:** MemoryRouter or createMemoryRouter with RouterProvider. Compared setup and URL assertions. See docs/README.md on Vitest and RTL.
- **Decision & justification:** The student used createMemoryRouter with RouterProvider. Their reason is still open.
- **Concepts explained:** An exact query string assertion also checks parameter order.
- **TODO:** Cover Prev and single-page results. Mock the network in App tests.

## 2026-12-21 — Catalog and detail layout

- **Did:** Planned the outer layout for the list and nested detail view.
- **Options considered:** CSS Grid and Flexbox, considering column proportions and the layout with no selection. See docs/TASK.md Feature 4.
- **Decision & justification:** I chose CSS Grid because I can define exact column proportions on the parent and collapse back to one column when no character is selected.
- **Concepts explained:** Direct children become grid items. An empty aside can still occupy a column.
- **TODO:** Group the list and pagination, then verify the layout with and without a selected character.

## 2026-12-21 — Conditional detail panel

- **Did:** Grouped cards and pagination and conditionally rendered the aside using useOutlet.
- **Options considered:** React Router useOutlet or CSS :has() and :empty. Compared where to control the layout. See docs/router.md under Navigation and Outlet.
- **Decision & justification:** The student used useOutlet. Their reason is still open.
- **Concepts explained:** An unmatched child route leaves the list in a single column.
- **TODO:** Verify the responsive layout and replace the placeholder with loaded character data.

- **Student’s justification:** I chose useOutlet() because it prevents rendering an empty bordered aside when no character is selected.

## 2026-12-21 — Single-character API response and cancellation

- **Did:** Defined the intended return type and cancellation behavior for fetchCharacterById.
- **Options considered:** Character versus CharactersResponse, based on whether the endpoint returns a single record or a paginated list. Reviewed rapid navigation and the existing API helper.
- **Decision & justification:** I chose Promise<Character> for one character and AbortSignal to cancel stale in-flight requests on rapid navigation.
- **Concepts explained:** The router can abort a pending fetch when the loader passes its request signal through the API helper.
- **TODO:** Implement the helper and connect it to the detail loader.

## 2026-12-21 — Missing character response

- **Did:** Implemented fetchCharacterById with signal forwarding and HTTP error handling.
- **Options considered:** Return an empty result or throw on a missing ID. Compared the list and detail response types.
- **Decision & justification:** The student chose to throw a 404 Response. The reason is still open.
- **Concepts explained:** A route parameter can be undefined even when the API helper requires a string.
- **TODO:** Validate the ID in the loader and connect the helper to the detail route.

## 2026-12-21 — Invalid detail route IDs

- **Did:** Added ID validation to the detail loader and read its typed result in the page.
- **Options considered:** Redirect to the list or throw a 404 for invalid IDs. Considered where the user can recover from a bad link.
- **Decision & justification:** The student chose to throw a 404 before fetching. The reason is still open.
- **Concepts explained:** Typing useLoaderData does not register the loader with the route.
- **TODO:** Register the detail loader and handle errors within the panel.

## 2026-12-21 — Closing character details

- **Did:** Registered the detail loader and planned the Close link.
- **Options considered:** History back or a parent route link preserving search parameters. Considered direct links and switching between characters. See docs/router.md under Navigation and Outlet.
- **Decision & justification:** I chose a Link to the parent route with search parameters because going back can fail to return to the list after opening a shared URL in a new tab or clicking between characters.
- **Concepts explained:** The previous history entry and the parent route can be different destinations.
- **TODO:** Add Close and verify that page and name survive direct entry and character switches.

## 2026-12-21 — Detail loading indicator

- **Did:** Planned pending navigation feedback in CharactersPage.
- **Options considered:** Global feedback in RootLayout or local feedback in the detail panel. Compared what stays visible and interactive while loading. See docs/router.md under Hooks.
- **Decision & justification:** I chose the details panel so the list stays visible and interactive while the loading state appears where the new character data will be shown.
- **Concepts explained:** The current outlet may be empty or still show the previous character while a child loader runs.
- **TODO:** Detect pending detail destinations and check first selection, switching characters and pagination.
