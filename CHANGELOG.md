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
