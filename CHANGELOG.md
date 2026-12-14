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
