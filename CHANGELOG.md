# Decision log — Weather Dashboard (Task 1)

## 2026-12-14 — Search form state

- **Did:** Planned where the city and units live before submission.
- **Options considered:** Keep both values in App or SearchBar. Consider which components need draft values and when. See [Basic Hooks](docs/hooks.md#L28).
- **Decision & justification:** I chose SearchBar because other components don't need to know what I'm typing. SearchBar will pass the city and units to App on submit.
- **Concepts explained:** Direct props, prop drilling, and draft versus submitted values.
- **TODO:** Build the controlled form and connect its submit callback to App.
- **Skills used:** /review

## 2026-12-14 — SearchBar submission

- **Did:** Reviewed the controlled form. It defaults to metric, skips blank cities and passes the trimmed city and units to onSearch.
- **Options considered:** Type assertion or narrowing for the select value. Compared runtime validation and future option changes against the allowed units in [Feature 4](docs/TASK.md#L81).
- **Decision & justification:** The student used narrowing. Their reason is still open.
- **Concepts explained:** Controlled inputs, label association and narrowing a string to a union.
- **TODO:** Discuss the narrowing choice, address lint and formatting, and connect SearchBar to App.
- **Skills used:** /review

## 2026-12-14 — Submitted search state in App

- **Did:** Planned how App will store a submitted search.
- **Options considered:** Separate state variables or one object. Consider whether the values change together on submission. See [Basic Hooks](docs/hooks.md#L28).
- **Decision & justification:** I chose one object because the user submits both the city and the unit together.
- **Concepts explained:** The difference between editing the form and submitting a search.
- **TODO:** Choose how to represent the initial state and pass the onSearch callback to SearchBar.
- **Skills used:** /review

## 2026-12-14 — Search form integration

- **Did:** Connected SearchBar to App and displayed the submitted city and units conditionally. Build, lint, formatting and the starter test passed.
- **Options considered:** Start with null or an object with an empty city. Consider how to distinguish the initial state from a submitted search.
- **Decision & justification:** The student used null. Their reason is still open.
- **Concepts explained:** Callback arguments, state updates and conditional rendering.
- **TODO:** Confirm the reason for null and verify the submission behavior beyond the starter heading test.
- **Skills used:** /review

## 2026-12-14 — Netlify deployment and coverage review

- **Did:** Verified the Netlify bundle against the local build and confirmed PR #1 includes the deployment and screenshot. Reproduced the coverage failure.
- **Options considered:** Netlify, GitHub Pages and Vercel for hosting (docs/TASK.md, Technical Requirements). For tests, compare App integration and isolated SearchBar interactions using the testing links in docs/README.md.
- **Decision & justification:** The student deployed on Netlify. The hosting rationale and testing strategy are still open.
- **Concepts explained:** The heading test passes without exercising search submission, unit changes or blank input handling.
- **TODO:** Choose the first interaction tests and rerun coverage.
- **Skills used:** /review, /test-ideas

## 2026-12-14 — SearchBar testing strategy

- **Did:** Reviewed the coverage gap and selected a starting test scope.
- **Options considered:** Test App, isolate SearchBar or combine both. Compared callback checks with visible results using the testing resources in docs/README.md.
- **Decision & justification:** The student chose isolated SearchBar tests (B). The reason is still open.
- **Concepts explained:** An isolated callback test cannot detect a broken parent handler.
- **TODO:** Test submission and remeasure coverage before choosing further cases.
- **Review:** Ran the student's pasted metric submission test alongside the starter test in a temporary copy. Both passed. Statement coverage reached 64.28%. The new test is not yet in the repository.
- **Skills used:** /review
- **Follow-up:** Both metric and imperial submission tests now pass alongside the heading test in commit ae3576a. Coverage meets all thresholds with 85.71% statements, 70% branches, 83.33% functions and 92.3% lines.

## 2026-12-14 — Weather data source

- **Did:** Verified that Open-Meteo returns coordinates for Toronto.
- **Options considered:** Open-Meteo, another public API or a local mock. Compared setup time, key requirements and live data in docs/TASK.md.
- **Decision & justification:** The student selected Open-Meteo. Their reason is still open.
- **Concepts explained:** Geocoding maps a city name to coordinates for a weather request.
- **TODO:** Record the reason for the choice and model the location response, including a search with no matches.
- **Student’s justification:** I chose Open-Meteo because it doesn’t require an API key.
- **Follow-up:** A lookup for a fictional city returned only generationtime_ms. The results field was absent.
- **Review:** The response type still requires results. Discussed how optional fields represent missing data.
- **Skills used:** /review

## 2026-12-14 — Search request cleanup

- **Did:** Planned cancellation for the geocoding and weather requests.
- **Options considered:** AbortController or an ignore flag. Compared network activity, implementation complexity and stale results. See [useEffect](docs/hooks.md#L29).
- **Decision & justification:** I chose AbortController for a better user experience.
- **Concepts explained:** A signal connects a fetch request to its controller. Disabling the search button alone does not handle unmounting.
- **TODO:** Pass the same signal to both requests, abort during effect cleanup and avoid displaying cancellation as a search error.

## 2026-12-14 — Revised search cleanup

- **Did:** Replaced the earlier AbortController plan before implementation.
- **Options considered:** Compare request cancellation with ignoring stale responses, including changes to the API functions. See [useEffect](docs/hooks.md#L29).
- **Decision & justification:** I switched to an ignore flag because it is simpler to implement.
- **Concepts explained:** Cleanup marks a search as stale while its request may continue.
- **TODO:** Check the flag before starting the forecast request and before updating results, errors or loading state. Check for duplicate requests separately.
- **Review:** Checked the App imports and state declarations. The weather state needs to match the current object returned by getWeather.
- **Skills used:** /review

## 2026-12-14 — WeatherCard component

- **Did:** Planned a separate component for a successful weather result.
- **Options considered:** Render in App or extract WeatherCard. Considered readability and possible reuse for saved locations. See docs/TASK.md, Technical Requirements.
- **Decision & justification:** I chose a separate WeatherCard for better readability.
- **Concepts explained:** App can pass the submitted city, temperature and units to the card through props.
- **TODO:** Define the card props, render the result and handle loading and errors in App.
- **Progress:** Added WeatherCardProps in src/components/WeatherCard.tsx. Rendering and integration remain open.
- **Progress:** Scaffolded temperature output and unit labels. City markup and App integration remain open.

**2026-12-14 — Note:** Student asked the coach to finish the card for them. Declined and continued coaching on the city heading and temperature layout.

**2026-12-14 — WeatherCard integration:** Connected the submitted city, temperature and units to the card. App clears the previous result on submission and displays loading and error messages. Interaction tests remain open.

## 2026-12-14 — Extract useWeather

- **Did:** Planned to move the existing search state, submission handler and weather effect together.
- **Options considered:** Extract a custom hook or separate the results UI and simplify App. Compared reuse, readability and testing using [Custom Hooks](docs/hooks.md#L38).
- **Decision & justification:** I chose a custom hook for reusability and easier testing.
- **Concepts explained:** The hook owns the request lifecycle and App renders its returned state.
- **TODO:** Verify the refactor and add mocked tests for search behavior.
- **Progress:** Extracted useWeather. Its handleSearch clears the previous result before submitting the next query.

## 2026-12-14 — Mock weather requests

- **Did:** Identified the two responses needed for a successful search test.
- **Options considered:** Vitest fetch mocks or MSW handlers. Compared setup time, dependencies and request simulation using the [testing resources](docs/README.md#L18).
- **Decision & justification:** The student chose Vitest mocks. Their reason is still open.
- **Concepts explained:** A successful search requests coordinates first and current weather second.
- **TODO:** Record the reason, test the displayed result and restore the original fetch after each test.

**2026-12-14 — Note:** Student asked the coach to write the test for them. Declined and continued coaching. Vitest mocks remain the student’s choice. Justification is still open.

**2026-12-14 — Note:** Student again asked the coach to finish the test. Declined and continued with guidance on mocked responses.

- **Decision & justification:** Declined by student — chose Vitest mocks but left the reason unanswered after follow-up. Justification still owed.

**2026-12-14 — Note:** Student asked the coach to complete the test due to deadline pressure. Declined and continued coaching.
